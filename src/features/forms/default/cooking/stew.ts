import { resolveCookingCategoryPreference } from "@/shared/ui/artisan-filter-preferences.js";
import { addCraftableFilterButton, craftableOnly, toggleCraftableOnly, filterCraftableRecipeIds, CRAFTABLE_FILTER_SLOT } from "@/shared/ui/craftable-filter.js";
import { openCookingRecipeCategory } from "@/shared/ui/artisan-recipe-filter.js";
import { cancelArtisanCraft, runArtisanCraft } from "@/domain/jobs/pending-artisan-rewards.js";
import { recipeListName, recipeTitleParts } from "@/domain/recipes/recipe-display.js";
import { captureCookingEquipment, requireCookingEquipment } from '@/domain/cooking/cookware.js';
import { CraftingModalFormData as ModalFormData } from "@/shared/ui/purpose-forms.js";
import { ItemStack, Player, world } from "@minecraft/server";
import { ChestFormData } from "@/shared/ui/chest-form.js";
import { addLastCraftedRecipeButton, getLastCraftedRecipeId, rememberLastCraftedRecipe } from "@/shared/ui/last-crafted-recipe.js";
import { StewRecipes } from "@/content/cooking/stew-recipe.js";
import { itemIdToPath } from "@/config/textures.js";
import jobs_config from "@/config/jobs.js";
import { JobLevel } from "@/domain/jobs/job-level.js";
import { RewardBuff } from "@/domain/rewards/reward-buff.js";
import { getRandomInteger, langChangeItemName } from "@/shared/utils/minecraft.js";
import { getGameplayRandomValue } from "@/shared/utils/gameplay-random.js";
import { createResultStacks, giveRecipeByproducts, resolveRecipeByproducts, resolveRecipeResult } from "@/domain/recipes/recipe-result.js";
import { buildCookingEffectRawtext } from "@/domain/recipes/recipe-effect-lore.js";
import { capCookingRankByRecipe } from "@/domain/cooking/quality-cap.js";
import {
    adjacentRecipeCategory,
    recipeCategoryLabel,
    filterRecipeIds,
    getAvailableRecipeCategories,
} from "@/domain/cooking/recipe-category.js";
import {
    cleanRecipeSearchQuery,
    filterUnlockedRecipesForSearch,
    isRecipeSearchActive,
    sortRecipeIdsByLevel,
} from "@/domain/recipes/recipe-list.js";

import {
    addComplexCookingMinigameUi,
    beginComplexCookingAction,
    canCompleteComplexCooking,
    endComplexCookingAction,
    ensureComplexCookingRoute,
    getComplexCookingAdjustment,
    getComplexCookingCompletionLore,
    getComplexCookingCompletionMessage,
    getComplexCookingResultInfo,
    initializeComplexCookingMinigame,
} from "@/features/forms/default/cooking/complex-station-minigame.js";
import { buildCookingMasteryLore } from "@/features/forms/default/cooking/cooking-mastery-ui.js";
import {
    hasAnyUnreservedCookingIngredient,
    hasUnreservedCookingIngredient,
} from "@/features/forms/default/cooking/complex-station-ingredients.js";

/* ===============================
   Init
================================ */
let buff: any;

world.afterEvents.worldLoad.subscribe(() => {
    buff = new RewardBuff();
});

/* ===============================
   Session
================================ */
const potSessions = new Map();

/* ===============================
   Inventory Utils
================================ */
function countInventory(player: any) {
    const inv = player.getComponent("inventory").container;
    const counts = {};
    for (let i = 0; i < inv.size; i++) {
        const it = inv.getItem(i);
        if (!it) continue;
        // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
        counts[it.typeId] = (counts[it.typeId] ?? 0) + it.amount;
    }
    return counts;
}

function hasAll(player: any, req: any) {
    const inv = countInventory(player);
    // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
    return Object.entries(req).every(([id, n]) => (inv[id] ?? 0) >= n);
}

function consume(player: any, req: any) {
    const inv = player.getComponent("inventory").container;
    for (const [id, need] of Object.entries(req)) {
        let remain = need;
        // @ts-ignore TS(2571): Object is of type 'unknown'.
        for (let i = 0; i < inv.size && remain > 0; i++) {
            const item = inv.getItem(i);
            if (!item || item.typeId !== id) continue;
            // @ts-ignore TS(2571): Object is of type 'unknown'.
            if (item.amount > remain) {
                // @ts-ignore TS(2571): Object is of type 'unknown'.
                item.amount -= remain;
                inv.setItem(i, item);
                remain = 0;
            } else {
                // @ts-ignore TS(2571): Object is of type 'unknown'.
                remain -= item.amount;
                inv.setItem(i, undefined);
            }
        }
    }
}

function checkIngredients(player: any, required: any) {
    const inv = countInventory(player);
    const missing = [];

    for (const [id, amount] of Object.entries(required)) {
        // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
        const have = inv[id] ?? 0;
        // @ts-ignore TS(2571): Object is of type 'unknown'.
        if (have < amount) {
            // @ts-ignore TS(2571): Object is of type 'unknown'.
            missing.push({ id, need: amount - have });
        }
    }

    if (missing.length > 0) {
        const lines = missing.map(m => {
            return { rawtext: [{ text: '\n- ' }, { translate: langChangeItemName(m.id) }, { text: ` x ${m.need}` }] };
        });
        player.sendMessage({
            rawtext: [{ translate: "cooking.error.insufficient_materials" }, ...lines]
        });
        return false;
    }

    return true;
}

/* ===============================
   Utils
================================ */

const RECIPES_PER_PAGE = 21;
const RECIPE_SLOTS = [
    10, 11, 12, 13, 14, 15, 16,
    19, 20, 21, 22, 23, 24, 25,
    28, 29, 30, 31, 32, 33, 34
];

function fill(form: any, slots: any, itemId: any, name = " ", lore = []) {
    slots.forEach((s: any) => {
        form.setButton(s, {
            // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
            iconPath: itemIdToPath[itemId],
            name,
            lore,
            editedName: true
        });
    });
}

function getIconPath(itemId: string) {
    return (itemIdToPath as Record<string, string>)[itemId] ?? itemId;
}

function isBurnDanger(pot: any, recipe: any) {
    return (
        pot.heat > recipe.needHeat[1] + 50 ||
        pot.burned >= 80 ||
        pot.actions >= pot.maxActions - 1
    );
}

function calcMaxActions(player: any, recipe: any) {
    const lv = new JobLevel(player, "chef").getLevel();
    return Math.max(10, recipe.baseActions + Math.min(Math.floor(lv / 5), 30 + (recipe.requiredLevel * 3)));
}

function heatVariance(player: any, recipe: any) {
    const lv = new JobLevel(player, "chef").getLevel();
    const diff = lv - recipe.requiredLevel;
    return getGameplayRandomValue(
        -Math.max(1, 8 - Math.floor(diff / 3)),
        Math.max(1, 8 - Math.floor(diff / 3))
    );
}

function seasoningSuccessRate(pot: any, recipe: any) {
    let rate = 1;

    if (pot.heat < recipe.needHeat[0]) rate -= 0.15;
    if (pot.heat > recipe.needHeat[1]) rate -= 0.15;
    if (pot.progress < 40) rate -= 0.2;

    rate -= pot.usedSeasonings.length * 0.1; // 使うほど成功率低下

    return Math.max(0.1, rate);
}

const RANK_QUALITY_TABLE = {
    "KARON": 10,
    "IMPOSSIBLE": 9,
    "EXTRA": 8,
    "LEGENDARY": 7,
    "SSS": 6,
    "SS": 5,
    "S": 4,
    "A": 3,
    "B": 2,
    "C": 1,
    "D": 1,
    "E": 0,
    "F": 0,
};

/**
 * 
 * @param {ItemStack} item 
 * @returns 
 */
function getItemQuality(item: any) {
    if (item?.getRawLore().length == 0) return 0;

    const lore = item.getRawLore() ?? [];

    for (const line of lore) {
        if (!line.rawtext) continue;

        for (const part of line.rawtext) {
            if (part.with && part.with.length > 0) {
                const rank = part.with[0]
                if (rank in RANK_QUALITY_TABLE) {
                    // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
                    return RANK_QUALITY_TABLE[rank];
                }
            }
        }
    }
    return 0;
}

/* ===============================
   Actions (鍋用)
================================ */
const PotActions = [
    /* ===== 基本操作 ===== */
    {
        key: "increase_heat",
        slot: 20,
        name: "cooking.action.increase_heat",
        icon: "minecraft:blaze_powder",
        unlockLv: 1,
        cost: 1,
        run(pot: any, recipe: any, ctx: any, player: any) {
            pot.heat += getGameplayRandomValue(40, 70) + ctx.heatVariance();
            pot.progress += pot.heat >= recipe.needHeat[0] ? 12 : 4;
            if (pot.heat > recipe.needHeat[1]) {
                pot.burned += 8;
            }
            pot.phase = "cooking";
            player.stopSound('cooking.idle');
            player.stopSound('cooking.stir');
            player.stopSound('cooking.cool');
            player.stopSound('cooking.boil');
            player.playSound('cooking.fire', player.location);
        }
    },
    {
        key: "stir",
        slot: 21,
        name: "cooking.action.stir",
        icon: "minecraft:stick",
        unlockLv: 1,
        cost: 1,
        run(pot: any, recipe: any, ctx: any, player: any) {
            pot.phase = "cooking";
            pot.progress += getGameplayRandomValue(10, 18);
            pot.consistency += 8;
            pot.burned -= 5;
            player.stopSound('cooking.fire');
            player.stopSound('cooking.boil');
            player.playSound('cooking.stir', player.location);
        }
    },
    {
        key: "add_seasoning",
        slot: 22,
        name: "cooking.action.add_seasoning",
        icon: "minecraft:sugar",
        unlockLv: 2,
        cost: 1,
        run(pot: any, recipe: any, ctx: any, player: any) {
            pot.phase = "cooking";
            if (pot.usedSeasonings.length >= recipe.maxSeasonings) {
                pot.score -= 1;
                return;
            }

            for (const s of Object.keys(recipe.seasonings ?? {})) {
                if (!hasUnreservedCookingIngredient(player, s, pot.scaledIngredients)) continue;

                const inv = player.getComponent("inventory").container;
                let usedItem;

                for (let i = 0; i < inv.size; i++) {
                    const it = inv.getItem(i);
                    if (it && it.typeId === s) {
                        usedItem = it;
                        break;
                    }
                }

                const q = usedItem ? getItemQuality(usedItem) : 0;
                pot.seasoningQuality += q;
                pot.seasoningCount += 1;

                consume(player, { [s]: 1 });

                const rate = seasoningSuccessRate(pot, recipe);
                if (Math.random() <= rate) {
                    pot.score += recipe.seasonings[s];
                    pot.flavor += 10;
                } else {
                    pot.score -= recipe.seasonings[s];
                    pot.heat += 15;
                    pot.flavor -= 5;
                }
                pot.usedSeasonings.push(s);
                player.stopSound('cooking.fire');
                player.playSound('cooking.seasoning', player.location);
                return;
            }
        }
    },

    /* ===== 拡張アクション ===== */
    {
        key: "reduce_heat",
        slot: 27,
        name: "cooking.action.reduce_heat",
        icon: "minecraft:ice",
        unlockLv: 5,
        cost: 1,
        run(pot: any, recipe: any, ctx: any, player: any) {
            pot.phase = "cooking";
            pot.heat -= getGameplayRandomValue(30, 50);
            pot.progress += 5;
            pot.burned -= 10;
            player.stopSound('cooking.fire');
            player.stopSound('cooking.boil');
            player.stopSound('cooking.stir');
            player.playSound('cooking.cool', player.location);
        }
    },
    {
        key: "vigorous_stir",
        slot: 28,
        name: "cooking.action.vigorous_stir",
        icon: "minecraft:wooden_shovel",
        unlockLv: 10,
        cost: 1,
        run(pot: any, recipe: any, ctx: any, player: any) {
            pot.phase = "cooking";
            pot.progress += getGameplayRandomValue(15, 25);
            pot.consistency += 15;
            pot.burned -= 8;
            pot.heat -= 5;
            player.stopSound('cooking.fire');
            player.stopSound('cooking.boil');
            player.playSound('cooking.stir', player.location);
        }
    },
    {
        key: "simmer",
        slot: 29,
        name: "cooking.action.simmer",
        icon: "minecraft:cauldron",
        unlockLv: 15,
        cost: 2,
        run(pot: any, recipe: any, ctx: any, player: any) {
            pot.phase = "cooking";
            pot.progress += 20;
            pot.consistency += 10;
            pot.flavor += 8;
            pot.score += 2;
            if (pot.heat > recipe.needHeat[1]) {
                pot.burned += 3;
            }
            player.stopSound('cooking.fire');
            player.stopSound('cooking.stir');
            player.stopSound('cooking.cool');
            player.playSound('cooking.boil', player.location);
        }
    },
    {
        key: "rapid_boil",
        slot: 30,
        name: "cooking.action.rapid_boil",
        icon: "minecraft:magma_cream",
        unlockLv: 20,
        cost: 2,
        run(pot: any, recipe: any, ctx: any, player: any) {
            pot.phase = "cooking";
            pot.heat += getGameplayRandomValue(80, 120) + ctx.heatVariance();
            pot.progress += 25;
            pot.consistency += 12;
            pot.burned += 15;
            player.stopSound('cooking.idle');
            player.stopSound('cooking.stir');
            player.stopSound('cooking.cool');
            player.playSound('cooking.boil', player.location);
        }
    },
    {
        key: "skim_foam",
        slot: 31,
        name: "cooking.action.skim_foam",
        icon: "minecraft:bowl",
        unlockLv: 25,
        cost: 1,
        run(pot: any, recipe: any, ctx: any, player: any) {
            pot.phase = "cooking";
            pot.progress += 8;
            pot.clarity += 15;
            pot.score += 3;
            player.playSound('cooking.skim', player.location);
        }
    },
    {
        key: "taste_test",
        slot: 32,
        name: "cooking.action.taste_test",
        icon: "minecraft:honey_bottle",
        unlockLv: 30,
        cost: 1,
        run(pot: any, recipe: any, ctx: any, player: any) {
            pot.phase = "cooking";
            const add = Math.random() * 0.35;
            pot.precision = Math.min(1, pot.precision + add);
            pot.flavor += 5;
            player.playSound('cooking.taste', player.location);
        }
    },
    {
        key: "rest",
        slot: 33,
        name: "cooking.action.rest",
        icon: "minecraft:clock",
        unlockLv: 35,
        cost: 2,
        run(pot: any, recipe: any, ctx: any, player: any) {
            pot.phase = "resting";
            pot.heat -= 8;
            pot.consistency += 5;
            pot.clarity += 8;
            pot.flavor += 3;
            pot.score += 1;
            player.stopSound('cooking.fire');
            player.stopSound('cooking.boil');
            player.stopSound('cooking.stir');
            player.playSound('cooking.idle', player.location);
        }
    }
];

/* ===============================
   UI
================================ */
export function openRecipeSelect(player: any, page = 0, categoryId: string | undefined = undefined, searchQuery = "") {
    if (potSessions.has(player.id)) {
        openPot(player);
        return;
    }

    const form = new ChestFormData("large").enableLoreLineBreaks()
        .setTitle({ rawtext: [{ translate: "cooking.title.pot" }] });

    const lv = new JobLevel(player, "chef").getLevel();
    const recipes = StewRecipes as Record<string, any>;
    const cleanSearchQuery = cleanRecipeSearchQuery(searchQuery);
    const searchActive = isRecipeSearchActive(cleanSearchQuery);
    const selectedCategory = resolveCookingCategoryPreference(player, "cooking:stew", recipes, categoryId);
    const availableCategories = getAvailableRecipeCategories(recipes, selectedCategory.id);
    const recipeIds = filterCraftableRecipeIds(filterUnlockedRecipesForSearch(
        filterRecipeIds(sortRecipeIdsByLevel(Object.keys(recipes), recipes), recipes, selectedCategory.id),
        recipes,
        cleanSearchQuery,
        lv
    ), recipes, player, lv);

    // ==== 枠装飾 ====
    fill(form,
        [
            0, 1, 2, 3, 4, 5, 6, 7, 8,
            9, 17, 18, 26, 27, 35,
            36, 37, 38, 39, 40, 41, 42, 43, 44
        ],
        "minecraft:black_stained_glass_pane"
    );

    // ==== ページ計算 ====
    addCraftableFilterButton(form, player, recipeIds.length);
    const totalPages = Math.max(1, Math.ceil(recipeIds.length / RECIPES_PER_PAGE));
    const safePage = Math.min(Math.max(0, page), totalPages - 1);
    const start = safePage * RECIPES_PER_PAGE;
    const pageRecipes = recipeIds.slice(start, start + RECIPES_PER_PAGE);

    pageRecipes.forEach((id, i) => {
        // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
        const r = recipes[id];
        const slot = RECIPE_SLOTS[i];

        const materials = [];
        for (const key of Object.keys(r.ingredients)) {
            materials.push(
                { text: '\n§7- ' },
                { translate: langChangeItemName(key) },
                { text: ` x${r.ingredients[key]}` }
            );
        }

        const seasonings = [];
        for (const key of Object.keys(r.seasonings ?? {})) {
            seasonings.push(
                { text: '\n§7- ' },
                { translate: langChangeItemName(key) },
                { text: `` }
            );
        }

        // @ts-ignore TS(2532): Object is possibly 'undefined'.
        form.setButton(slot, {
            iconPath: lv >= r.requiredLevel
                // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
                ? itemIdToPath[r.name]
                : itemIdToPath["minecraft:barrier"],
            name: lv >= r.requiredLevel
                ? recipeListName(r)
                : "cooking.locked",
            lore: lv >= r.requiredLevel
                ? [{
                    rawtext: [
                        { translate: "cooking.heat_range" },
                        { text: `: ${r.needHeat[0]}-${r.needHeat[1]}°\n§9` },
                        { translate: "cooking.material" },
                        { text: ":" },
                        ...materials,
                        { text: "\n§9" },
                        { translate: "cooking.seasonings" },
                        { text: ":" },
                        ...seasonings,
                        ...buildCookingEffectRawtext(r.result),
                    ]
                }, ...buildCookingMasteryLore(lv, r.requiredLevel)]
                : [{
                    rawtext: [
                        { translate: "cooking.unlock_level" },
                        { text: ` ${r.requiredLevel}` }
                    ]
                }],
            editedName: true
        });
    });

    // ==== ページ操作 ====
    if (safePage > 0) {
        // @ts-ignore TS(2532): Object is possibly 'undefined'.
        form.setButton(45, {
            iconPath: itemIdToPath["minecraft:arrow"],
            name: "cooking.page.prev",
            editedName: true
        });
    }

    if ((safePage + 1) * RECIPES_PER_PAGE < recipeIds.length) {
        // @ts-ignore TS(2532): Object is possibly 'undefined'.
        form.setButton(53, {
            iconPath: itemIdToPath["minecraft:arrow"],
            name: "cooking.page.next",
            editedName: true
        });
    }

    if (availableCategories.length > 1) {
        const previousCategory = adjacentRecipeCategory(recipes, selectedCategory.id, -1);
        const nextCategory = adjacentRecipeCategory(recipes, selectedCategory.id, 1);

        // @ts-ignore TS(18048): Form creation follows the existing ChestFormData chain pattern.
        form.setButton(47, {
            iconPath: getIconPath(previousCategory.icon),
            name: [{ translate: "cooking.category.prev" }, { text: "\n§7" }, recipeCategoryLabel(previousCategory)],
            editedName: true
        });

        // @ts-ignore TS(18048): Form creation follows the existing ChestFormData chain pattern.
        form.setButton(51, {
            iconPath: getIconPath(nextCategory.icon),
            name: [{ translate: "cooking.category.next" }, { text: "\n§7" }, recipeCategoryLabel(nextCategory)],
            editedName: true
        });
    }

    // @ts-ignore TS(2532): Object is possibly 'undefined'.
    form.setButton(48, {
        iconPath: itemIdToPath["minecraft:compass"],
        name: searchActive ? `§e検索: ${cleanSearchQuery}` : "§e検索",
        lore: [{ rawtext: [{ text: "§7ID/素材/完成品で検索" }] }],
        editedName: true
    });

    if (searchActive) {
        // @ts-ignore TS(2532): Object is possibly 'undefined'.
        form.setButton(50, {
            iconPath: itemIdToPath["minecraft:barrier"],
            name: "§c検索を解除",
            editedName: true
        });
    }

    const pageLore: any[] = [{ rawtext: [{ text: "§b" }, recipeCategoryLabel(selectedCategory)] }];
    if (searchActive) pageLore.push({ rawtext: [{ text: `§e検索: ${cleanSearchQuery}` }] });

    // @ts-ignore TS(2532): Object is possibly 'undefined'.
    form!.setButton(52, {
        iconPath: itemIdToPath["minecraft:hopper"],
        name: "§bジャンルで絞り込み",
        lore: pageLore,
        editedName: true
    });

    // @ts-ignore TS(2532): Object is possibly undefined.
    form.setButton(49, {
        iconPath: itemIdToPath["minecraft:paper"],
        name: [{ translate: "cooking.page.current", with: [`${safePage + 1}`, `${totalPages}`] }],
        lore: pageLore,
        editedName: true
    });

    if (!craftableOnly(player) || recipeIds.includes(getLastCraftedRecipeId(player.id, "cooking:stew") ?? "")) addLastCraftedRecipeButton(form, player.id, "cooking:stew", recipes);

    // @ts-ignore TS(2532): Object is possibly 'undefined'.
    form.show(player).then(r => {
        if (r.canceled) return;

        if (r.selection === CRAFTABLE_FILTER_SLOT) {
            toggleCraftableOnly(player);
            openRecipeSelect(player, 0, selectedCategory.id, cleanSearchQuery);
            return;
        }

        if (r.selection === 46) {
            const lastRecipeId = getLastCraftedRecipeId(player.id, "cooking:stew");
            if (lastRecipeId && (!craftableOnly(player) || recipeIds.includes(lastRecipeId)) && recipes[lastRecipeId] && lv >= recipes[lastRecipeId].requiredLevel) {
                openQuantitySelect(player, lastRecipeId);
            }
            return;
        }

        if (r.selection === 45) {
            openRecipeSelect(player, safePage - 1, selectedCategory.id, cleanSearchQuery);
            return;
        }
        if (r.selection === 53) {
            openRecipeSelect(player, safePage + 1, selectedCategory.id, cleanSearchQuery);
            return;
        }
        if (r.selection === 47) {
            openRecipeSelect(player, 0, adjacentRecipeCategory(recipes, selectedCategory.id, -1).id, cleanSearchQuery);
            return;
        }
        if (r.selection === 51) {
            openRecipeSelect(player, 0, adjacentRecipeCategory(recipes, selectedCategory.id, 1).id, cleanSearchQuery);
            return;
        }
        if (r.selection === 52) {
            openCookingRecipeCategory(player, recipes, selectedCategory.id, next => openRecipeSelect(player, 0, next, cleanSearchQuery));
            return;
        }

        if (r.selection === 48) {
            openRecipeSearch(player, selectedCategory.id, cleanSearchQuery);
            return;
        }
        if (r.selection === 50 && searchActive) {
            openRecipeSelect(player, 0, selectedCategory.id);
            return;
        }

        const index = RECIPE_SLOTS.indexOf(r.selection);
        if (index === -1) return;

        const recipeId = pageRecipes[index];
        if (!recipeId) return;

        const recipe = recipes[recipeId];
        if (!recipe || lv < recipe.requiredLevel) {
            openRecipeSelect(player, safePage, selectedCategory.id, cleanSearchQuery);
            return;
        }

        openQuantitySelect(player, recipeId);
    });
}

function openRecipeSearch(player: any, categoryId: string, searchQuery = "") {
    const form = new ModalFormData()
        .title({ text: "レシピ検索" })
        .textField({ text: "検索語句" }, { text: "ID・素材・完成品" }, { defaultValue: searchQuery });

    form.show(player).then(r => {
        if (r.canceled) return;
        openRecipeSelect(player, 0, categoryId, String(r.formValues?.[0] ?? ""));
    });
}

function openQuantitySelect(player: any, recipeId: any) {
    // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
    const recipe = StewRecipes[recipeId];
    const result = resolveRecipeResult(recipe.result).id;
    const form = new ModalFormData()
        .title({ translate: 'cooking.title.amount' })
        .slider({ translate: 'cooking.status.amount' }, 1, new ItemStack(result).maxAmount, { valueStep: 1, defaultValue: 1 });

    form.show(player).then(r => {
        if (r.canceled) return;
        // @ts-ignore TS(2532): Object is possibly 'undefined'.
        startCooking(player, recipeId, r.formValues[0]);
    });
}

function calcAverageMaterialQuality(player: any, req: any) {
    const inv = player.getComponent("inventory").container;

    let totalQ = 0;
    let totalCount = 0;

    for (const [id, need] of Object.entries(req)) {
        let remain = need;

        // @ts-ignore TS(2571): Object is of type 'unknown'.
        for (let i = 0; i < inv.size && remain > 0; i++) {
            const it = inv.getItem(i);
            if (!it || it.typeId !== id) continue;

            // @ts-ignore TS(2345): Argument of type 'unknown' is not assignable to pa... Remove this comment to see the full error message
            const take = Math.min(it.amount, remain);
            const q = getItemQuality(it);

            totalQ += q * take;
            totalCount += take;
            // @ts-ignore TS(2571): Object is of type 'unknown'.
            remain -= take;
        }
    }

    return totalCount === 0 ? 0 : Math.floor(totalQ / totalCount);
}

function startCooking(player: any, recipeId: any, quantity: any) {
    // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
    const recipe = StewRecipes[recipeId];

    const scaledIngredients = {};
    for (const k in recipe.ingredients) {
        // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
        scaledIngredients[k] = recipe.ingredients[k] * quantity;
    }

    if (!checkIngredients(player, scaledIngredients)) return;

    const materialQuality = calcAverageMaterialQuality(player, scaledIngredients);

    cancelArtisanCraft(potSessions.get(player.id));
    potSessions.set(player.id, initializeComplexCookingMinigame({
        recipeId,
        cookware: captureCookingEquipment(player, "stew"),
        quantity,
        scaledIngredients,
        heat: 0,
        progress: 0,
        actions: 0,
        maxActions: calcMaxActions(player, recipe),
        score: 0,
        phase: "raw",
        burned: 0,
        consistency: 0,
        flavor: 0,
        clarity: 0,
        usedSeasonings: [],
        precision: Math.random(),
        materialQuality,
        seasoningQuality: 0,
        seasoningCount: 0,

        ctx: { heatVariance: () => heatVariance(player, recipe) }
    }));

    openPot(player);
}

function openPot(player: any) {
    const pot = potSessions.get(player.id);
    if (!ensureComplexCookingRoute(player, "stew", pot, PotActions, openPot)) return;
    // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
    const recipe = StewRecipes[pot.recipeId];
    const lv = new JobLevel(player, "chef").getLevel();
    const predictedRank = capCookingRankByRecipe(
        player,
        calcRank({ ...pot, score: pot.score + getComplexCookingAdjustment(player, "stew", pot) }, recipe),
        recipe.requiredLevel,
    ).rank;

    const form = new ChestFormData("large").enableLoreLineBreaks().setTitle({ rawtext: recipeTitleParts(recipe) });

    fill(form, [...Array(9).keys(), ...Array(9).keys()].map(i => i),
        "minecraft:black_stained_glass_pane"
    );
    fill(form, [...Array(9).keys(), ...Array(9).keys()].map(i => i + 45),
        "minecraft:black_stained_glass_pane"
    );
    addComplexCookingMinigameUi(form, player, "stew", pot);

    const burnDanger = isBurnDanger(pot, recipe);
    if (burnDanger) {
        fill(form, [9, 10, 11, 12, 13, 14, 15, 16, 17],
            "minecraft:orange_stained_glass_pane",
            "cooking.burn.warning.title",
            // @ts-ignore TS(2322): Type 'string' is not assignable to type 'never'.
            [{ translate: 'cooking.burn.warning.lore' }]
        );
    }

    // @ts-ignore TS(2532): Object is possibly 'undefined'.
    form.setButton(18, {
        iconPath: itemIdToPath["minecraft:book"],
        name: "cooking.status.title",
        lore: [
            { rawtext: [{ text: '§9' }, { translate: "cooking.status.phase" }, { text: `: ${pot.phase}\n` }] },
            { rawtext: [{ text: '§c' }, { translate: "cooking.status.heat" }, { text: `: ${pot.heat}°(${Math.floor((recipe.needHeat[0] + recipe.needHeat[1]) / 2)}°)\n` }] },
            { rawtext: [{ text: '§a' }, { translate: "cooking.status.progress" }, { text: `: ${pot.progress}%\n` }] },
            { rawtext: [{ text: '§6' }, { translate: "cooking.status.burned" }, { text: `: ${Math.max(0, pot.burned)}%\n` }] },
            { rawtext: [{ text: '§e' }, { translate: "cooking.status.consistency" }, { text: `: ${Math.max(0, pot.consistency)}%\n` }] },
            { rawtext: [{ text: '§d' }, { translate: "cooking.status.flavor" }, { text: `: ${Math.max(0, pot.flavor)}\n` }] },
            { rawtext: [{ text: '§b' }, { translate: "cooking.status.actions" }, { text: `: ${pot.actions}/${pot.maxActions}\n` }] },
            { rawtext: [{ text: '§f' }, { translate: "cooking.status.amount" }, { text: `: ${pot.quantity}\n` }] },
            { rawtext: [{ text: '§5' }, { translate: "cooking.lore.quality", with: [predictedRank] }] },
            ...buildCookingMasteryLore(lv, recipe.requiredLevel),
        ],
        editedName: true
    });

    for (const action of PotActions) {
        if (lv < action.unlockLv) {
            // @ts-ignore TS(2532): Object is possibly 'undefined'.
            form.setButton(action.slot, {
                iconPath: itemIdToPath["minecraft:barrier"],
                name: "cooking.locked",
                lore: [{ rawtext: [{ translate: "cooking.unlock_level" }, { text: `${action.unlockLv}` }] }],
                editedName: true
            });
        } else {
            // @ts-ignore TS(2532): Object is possibly 'undefined'.
            form.setButton(action.slot, {
                // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
                iconPath: itemIdToPath[action.icon],
                name: action.name,
                lore: [{ rawtext: [{ text: '§7' }, { translate: "cooking.action.cost" }, { text: `: ${action.cost}` }] }],
                editedName: true
            });
        }
    }

    // @ts-ignore TS(2532): Object is possibly 'undefined'.
    form.setButton(49, {
        iconPath: itemIdToPath[canCompleteComplexCooking(pot) ? "minecraft:lime_dye" : "minecraft:barrier"],
        name: canCompleteComplexCooking(pot) ? "cooking.button.complete" : "cooking.minigame.finish.locked",
        lore: [
            ...buildCookingMasteryLore(lv, recipe.requiredLevel),
            ...getComplexCookingCompletionLore(pot),
        ],
        editedName: true
    });

    // @ts-ignore TS(2532): Object is possibly 'undefined'.
    form.show(player).then(r => {
        if (r.canceled || r.selection === undefined) return;
        handleAction(player, r.selection);
    });
}

/* ===============================
   Logic
================================ */
function handleAction(player: any, slot: any) {
    const pot = potSessions.get(player.id);
    if (!pot) return;
    if (pot.artisanFinish) { finish(player); return; }
    // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
    const recipe = StewRecipes[pot.recipeId];

    if (slot === 49 && pot.phase != 'raw' && canCompleteComplexCooking(pot)) {
        finish(player);
        return;
    }
    if (slot === 49) {
        player.onScreenDisplay.setActionBar(getComplexCookingCompletionMessage(pot));
        openPot(player);
        return;
    }

    const action = PotActions.find(a => a.slot === slot);
    if (!action) {
        openPot(player);
        return;
    }

    const lv = new JobLevel(player, "chef").getLevel();
    if (lv < action.unlockLv) {
        openPot(player);
        return;
    }
    if (pot.actions + action.cost > pot.maxActions) {
        pot.phase = "burned";
        finish(player);
        return;
    }
    if (
        action.key === "add_seasoning"
        && pot.usedSeasonings.length < recipe.maxSeasonings
        && !hasAnyUnreservedCookingIngredient(player, Object.keys(recipe.seasonings ?? {}), pot.scaledIngredients)
    ) {
        player.onScreenDisplay.setActionBar({ rawtext: [{ translate: "cooking.error.optional_requires_surplus" }] });
        openPot(player);
        return;
    }

    const hadTrouble = beginComplexCookingAction("stew", pot, action.key);
    action.run(pot, recipe, pot.ctx, player);
    pot.actions += action.cost;
    pot.heat = Math.floor(pot.heat * 100) / 100;
    pot.progress = Math.floor(pot.progress * 100) / 100;
    pot.burned = Math.max(0, Math.floor(pot.burned * 100) / 100);
    pot.consistency = Math.max(0, Math.floor(pot.consistency * 100) / 100);
    pot.flavor = Math.max(0, Math.floor(pot.flavor * 100) / 100);
    pot.clarity = Math.max(0, Math.floor(pot.clarity * 100) / 100);
    endComplexCookingAction(player, "stew", pot, PotActions, hadTrouble);

    openPot(player);
}

function calcHeatScore(heat: any, needHeat: any, maxScore = 5) {
    const min = needHeat[0];
    const max = needHeat[1];

    if (heat < min || heat > max) return 0;

    const mid = Math.floor((min + max) / 2);
    const distance = Math.abs(heat - mid);
    const score = maxScore - Math.floor(distance / 15);

    return Math.max(0, score);
}

function calcEfficiencyBonus(pot: any, recipe: any) {
    const heatScore = calcHeatScore(pot.heat, recipe.needHeat, 12);

    if (heatScore < 10) return 0;

    const used = pot.actions;
    const max = pot.maxActions;

    if (used <= max * 0.4) return 8;
    if (used <= max * 0.6) return 6;
    if (used <= max * 0.8) return 4;
    return 0;
}

function calcRank(pot: any, recipe: any) {
    let score = pot.score;

    // progress
    score += Math.min(5, Math.floor(pot.progress / 25));

    // heat
    score += calcHeatScore(pot.heat, recipe.needHeat, 12);

    // burned (焦げが少ないほど高評価)
    score += Math.floor((100 - Math.max(0, pot.burned)) / 10);

    // consistency (濃度)
    score += Math.min(5, Math.floor(pot.consistency / 20));

    // flavor (風味)
    score += Math.min(5, Math.floor(pot.flavor / 15));

    // clarity (透明度/純度)
    score += Math.min(3, Math.floor(pot.clarity / 20));

    // efficiency bonus
    score += calcEfficiencyBonus(pot, recipe);

    // precision
    score += Math.min(3, Math.floor(pot.precision * 3));

    // material quality
    score += pot.materialQuality * 1.5;

    // seasoning quality (平均)
    if (pot.seasoningCount > 0) {
        score += Math.floor(
            pot.seasoningQuality / pot.seasoningCount
        );
    }

    // burned は即死
    if (pot.phase === "burned") {
        return { rank: "F", mul: 0.4 };
    }

    if (score >= 75) return { rank: "KARON", mul: 10 };
    if (score >= 60) return { rank: "IMPOSSIBLE", mul: 5 };
    if (score >= 55) return { rank: "EXTRA", mul: 3 };
    if (score >= 44) return { rank: "LEGENDARY", mul: 2.0 };
    if (score >= 41) return { rank: "SSS", mul: 1.8 };
    if (score >= 38) return { rank: "SS", mul: 1.7 };
    if (score >= 35) return { rank: "S", mul: 1.6 };
    if (score >= 32) return { rank: "A", mul: 1.5 };
    if (score >= 29) return { rank: "B", mul: 1.4 };
    if (score >= 26) return { rank: "C", mul: 1.3 };
    if (score >= 13) return { rank: "D", mul: 1.2 };
    if (score >= 10) return { rank: "E", mul: 1.0 };
    return { rank: "F", mul: 0.4 };
}

/* ===============================
   Finish
================================ */
/**
 * 
 * @param {Player} player 
 * @returns 
 */
function finish(player: any) {
    const pot = potSessions.get(player.id);
    if (!pot || pot.artisanCraftStarted) return;
    if (!requireCookingEquipment(player, pot?.cookware)) return;
    // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
    const recipe = StewRecipes[pot.recipeId];

    if (!checkIngredients(player, pot.scaledIngredients)) {
        cancelArtisanCraft(pot);
        potSessions.delete(player.id);
        return;
    }

    const { minigameResult, rank, mul, itemId, totalCount, byproducts } = pot.artisanFinish ??= (() => {
        const minigameResult = getComplexCookingResultInfo(player, "stew", pot);
        const finalResult = calcRank({
            ...pot,
            score: pot.score + getComplexCookingAdjustment(player, "stew", pot),
        }, recipe);
        const { rank, mul } = capCookingRankByRecipe(player, finalResult, recipe.requiredLevel);

        const resolved = resolveRecipeResult(recipe.result);
        const isFailure = rank === "F" && pot.phase === "burned";
        const itemId = isFailure ? "minecraft:charcoal" : resolved.id;
        const totalCount = isFailure ? pot.quantity : pot.quantity * resolved.count;
        const byproducts = isFailure ? [] : resolveRecipeByproducts(recipe.result, pot.quantity);
        return { minigameResult, rank, mul, itemId, totalCount, byproducts };
    })();
    if (!runArtisanCraft(player, pot, () => {
        if (!jobs_config.validity || !player.hasTag('mcjobs_chef')) return undefined;
        const job = new JobLevel(player, "chef");
        const level = job.getLevel();

        const baseMoney = recipe.baseMoney * mul;
        const random = getRandomInteger(
            jobs_config.chefReward.min,
            jobs_config.chefReward.max
        );

        const reward =
            Math.floor(
                baseMoney *
                100 *
                random *
                job.getReward(level) *
                buff.getMultiplier("chef") *
                5
            ) / 100;
        const xpReward = recipe.baseXp * mul * Math.min(pot.quantity, 25) * buff.getMultiplier("chef"); // 職業ブーストを経験値にも (2026-11-21)
        return { job: "chef", money: reward, xp: xpReward, rank, display: "cooking" };
    }, () => {
        consume(player, pot.scaledIngredients);
        rememberLastCraftedRecipe(player.id, "cooking:stew", pot.recipeId);

        const inv = player.getComponent("inventory").container;

        giveRecipeByproducts(player, byproducts);
        for (const item of createResultStacks(itemId, totalCount)) {
            item.setLore([
                { rawtext: [{ text: '§r§a==============' }] },
                { rawtext: [{ text: '§r§e' }, { translate: "cooking.lore.quality", with: [`${rank}`] }] },
                { rawtext: [{ text: '§r§6' }, { translate: "cooking.minigame.result.level_technique", with: [`${minigameResult.levelTechnique}`] }] },
                { rawtext: [{ text: '§r§d' }, { translate: "cooking.minigame.result.route_bonus", with: [`${minigameResult.routeBonus}`] }] },
                { rawtext: [{ text: '§r§a==============' }] },
            ]);

            const leftover = inv.addItem(item);
            if (leftover) {
                player.dimension.spawnItem(leftover, player.location);
            }
        }

        potSessions.delete(player.id);
    })) return;

    player.stopSound('cooking.idle');
    player.stopSound('cooking.fire');
    player.stopSound('cooking.stir');
    player.stopSound('cooking.boil');
    player.stopSound('cooking.cool');
    player.playSound('cooking.complete', player.location);

}
