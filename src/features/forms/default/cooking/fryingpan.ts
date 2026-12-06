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
import { FryingPanRecipes } from "@/content/cooking/fryingpan-recipe.js";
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
const panSessions = new Map();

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
            rawtext: [{ translate: "cooking.error.insufficient_ingredients" }, ...lines]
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

function isBurnDanger(pan: any, recipe: any) {
    return (
        pan.heat > recipe.needHeat[1] + 10 ||
        pan.actions >= pan.maxActions - 1
    );
}

// 休ませる仕上げ: 上限はレシピの必要Lvをどれだけ超えたかで伸びる
export function getFryingPanRefinementCap(level: unknown, requiredLevel: unknown): number {
    const surplus = Math.max(0, Math.floor(Number(level) || 0) - Math.floor(Number(requiredLevel) || 0));
    return 4 + Math.floor(surplus * 0.05);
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

function seasoningSuccessRate(pan: any, recipe: any) {
    let rate = 1;

    if (pan.heat < recipe.needHeat[0]) rate -= 0.1;
    if (pan.heat > recipe.needHeat[1]) rate -= 0.1;
    if (pan.progress < 50) rate -= 0.1;

    rate -= pan.usedSeasonings.length * 0.15; // 使うほど成功率低下

    return Math.max(0.1, rate);
}

const RANK_QUALITY_TABLE = {
    "KARON": 15,
    "IMPOSSIBLE": 12,
    "EXTRA": 10,
    "LEGENDARY": 8,
    "SSS": 7,
    "SS": 6,
    "S": 5,
    "A": 4,
    "B": 3,
    "C": 2,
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
   Actions (完全統合)
================================ */
const PanActions = [
    /* ===== 基本操作 ===== */
    {
        key: "fire_up",
        slot: 20,
        name: "cooking.action.fire_up",
        icon: "minecraft:fire_charge",
        unlockLv: 1,
        cost: 1,
        run(pan: any, recipe: any, ctx: any, player: any) {
            pan.heat += getGameplayRandomValue(12, 22) + ctx.heatVariance();
            pan.progress += pan.heat >= recipe.needHeat[0] ? 20 : 8;
            pan.phase = "cooking";
            player.stopSound('cooking.yowabi');
            player.stopSound('cooking.fire');
            player.stopSound('cooking.fry');
            player.stopSound('cooking.karyoku');
            player.stopSound('cooking.timer');
            player.playSound('cooking.karyoku', player.location);
        }
    },
    {
        key: "flip",
        slot: 21,
        name: "cooking.action.flip",
        icon: "minecraft:stick",
        unlockLv: 1,
        cost: 1,
        run(pan: any, recipe: any, ctx: any, player: any) {
            pan.phase = "cooking";
            pan.progress += getGameplayRandomValue(10, 18);
            pan.heat = Math.round(pan.heat);
            player.stopSound('cooking.timer');
            player.playSound('cooking.kaesi', player.location);
        }
    },
    {
        key: "seasoning",
        slot: 22,
        name: "cooking.action.seasoning",
        icon: "minecraft:sugar",
        unlockLv: 2,
        cost: 1,
        run(pan: any, recipe: any, ctx: any, player: any) {
            pan.phase = "cooking";
            if (pan.usedSeasonings.length >= recipe.maxSeasonings) {
                pan.score -= 1;
                return;
            }

            for (const s of Object.keys(recipe.seasonings ?? {})) {
                if (!hasUnreservedCookingIngredient(player, s, pan.scaledIngredients)) continue;

                consume(player, { [s]: 1 });

                const rate = seasoningSuccessRate(pan, recipe);
                if (Math.random() <= rate) {
                    pan.score += recipe.seasonings[s];
                } else {
                    pan.score -= recipe.seasonings[s];
                    pan.heat += 5; // 焦がす
                }
                pan.usedSeasonings.push(s);
                player.stopSound('cooking.timer');
                player.playSound('cooking.tyoumiryou', player.location);
                return;
            }
        }

    },

    /* ===== 拡張アクション ===== */
    {
        key: "gentle_fire",
        slot: 27,
        name: "cooking.action.gentle_fire",
        icon: "minecraft:campfire",
        unlockLv: 5,
        cost: 1,
        run(pan: any, recipe: any, ctx: any, player: any) {
            pan.phase = "cooking";
            pan.heat += getGameplayRandomValue(4, 6) + ctx.heatVariance();
            pan.progress += 5;
            player.stopSound('cooking.yowabi');
            player.stopSound('cooking.fire');
            player.stopSound('cooking.fry');
            player.stopSound('cooking.timer');
            player.stopSound('cooking.karyoku');
            player.playSound('cooking.yowabi', player.location);
        }
    },
    {
        key: "cool_down",
        slot: 28,
        name: "cooking.action.cool_down",
        icon: "minecraft:snowball",
        unlockLv: 10,
        cost: 1,
        run(pan: any, recipe: any, ctx: any, player: any) {
            pan.phase = "cooking";
            pan.heat -= getGameplayRandomValue(8, 12);
            pan.progress += 2;
            player.playSound('cooking.stop', player.location);
            player.stopSound('cooking.yowabi');
            player.stopSound('cooking.fire');
            player.stopSound('cooking.timer');
            player.stopSound('cooking.fry');
            player.stopSound('cooking.karyoku');
        }
    },
    {
        key: "careful_flip",
        slot: 29,
        name: "cooking.action.careful_flip",
        icon: "minecraft:feather",
        unlockLv: 15,
        cost: 1,
        run(pan: any, recipe: any, ctx: any, player: any) {
            pan.phase = "cooking";
            pan.progress += 8;
            pan.heat -= 3;
            player.playSound('cooking.teinei_kaesi', player.location);
            player.stopSound('cooking.timer');
        }
    },
    {
        key: "strong_fire",
        slot: 30,
        name: "cooking.action.strong_fire",
        icon: "minecraft:blaze_powder",
        unlockLv: 20,
        cost: 2,
        run(pan: any, recipe: any, ctx: any, player: any) {
            pan.phase = "cooking";
            pan.heat += getGameplayRandomValue(25, 40) + ctx.heatVariance();
            pan.progress += 15;
            player.stopSound('cooking.yowabi');
            player.stopSound('cooking.fire');
            player.stopSound('cooking.fry');
            player.stopSound('cooking.timer');
            player.stopSound('cooking.karyoku');
            player.playSound('cooking.fire', player.location);
        }
    },
    {
        key: "hard_press",
        slot: 31,
        name: "cooking.action.hard_press",
        icon: "minecraft:cauldron",
        unlockLv: 25,
        cost: 2,
        run(pan: any, recipe: any, ctx: any, player: any) {
            pan.phase = "cooking";
            pan.progress += 30;
            pan.heat += 18;
            player.stopSound('cooking.yowabi');
            player.stopSound('cooking.fire');
            player.stopSound('cooking.fry');
            player.stopSound('cooking.timer');
            player.stopSound('cooking.karyoku');
            player.playSound('cooking.fry', player.location);
        }
    },
    {
        key: "rest_pan",
        slot: 32,
        name: "cooking.action.rest_pan",
        icon: "minecraft:clock",
        unlockLv: 30,
        cost: 2,
        run(pan: any, recipe: any, ctx: any, player: any) {
            pan.phase = "cooking";
            pan.heat -= 5;
            pan.refinement = (Number(pan.refinement) || 0) + 2;
            player.stopSound('cooking.yowabi');
            player.stopSound('cooking.fire');
            player.stopSound('cooking.fry');
            player.stopSound('cooking.karyoku');
            player.stopSound('cooking.timer');
            player.playSound('cooking.timer', player.location);
        }
    },
    {
        key: "timing_check",
        slot: 33,
        name: "cooking.action.timing_check",
        icon: "minecraft:spyglass",
        unlockLv: 35,
        cost: 1,
        run(pan: any, recipe: any, ctx: any, player: any) {
            pan.phase = "cooking";
            const add = Math.random() * 0.3; // 0.0 ～ 0.3
            pan.luck = Math.min(1, pan.luck + add);
            player.playSound('cooking.glass', player.location);
        }
    }
];

/* ===============================
   UI
================================ */
export function openRecipeSelect(player: any, page = 0, categoryId: string | undefined = undefined, searchQuery = "") {
    if (panSessions.has(player.id)) {
        openPan(player);
        return;
    }

    const form = new ChestFormData("large").enableLoreLineBreaks()
        .setTitle({ rawtext: [{ translate: "cooking.title.fryingpan" }] });

    const lv = new JobLevel(player, "chef").getLevel();
    const recipes = FryingPanRecipes as Record<string, any>;
    const cleanSearchQuery = cleanRecipeSearchQuery(searchQuery);
    const searchActive = isRecipeSearchActive(cleanSearchQuery);
    const selectedCategory = resolveCookingCategoryPreference(player, "cooking:fryingpan", recipes, categoryId);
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
        for (const key of Object.keys(r.seasonings)) {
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
                        { text: `: ${r.needHeat[0]}-${r.needHeat[1]}\n§9` },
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

    if (!craftableOnly(player) || recipeIds.includes(getLastCraftedRecipeId(player.id, "cooking:fryingpan") ?? "")) addLastCraftedRecipeButton(form, player.id, "cooking:fryingpan", recipes);

    // @ts-ignore TS(2532): Object is possibly 'undefined'.
    form.show(player).then(r => {
        if (r.canceled) return;

        if (r.selection === CRAFTABLE_FILTER_SLOT) {
            toggleCraftableOnly(player);
            openRecipeSelect(player, 0, selectedCategory.id, cleanSearchQuery);
            return;
        }

        if (r.selection === 46) {
            const lastRecipeId = getLastCraftedRecipeId(player.id, "cooking:fryingpan");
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
    const recipe = FryingPanRecipes[recipeId];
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
    const recipe = FryingPanRecipes[recipeId];

    const scaledIngredients = {};
    for (const k in recipe.ingredients) {
        // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
        scaledIngredients[k] = recipe.ingredients[k] * quantity;
    }

    if (!checkIngredients(player, scaledIngredients)) return;

    const materialQuality = calcAverageMaterialQuality(player, scaledIngredients);

    cancelArtisanCraft(panSessions.get(player.id));
    panSessions.set(player.id, initializeComplexCookingMinigame({
        recipeId,
        cookware: captureCookingEquipment(player, "frying_pan"),
        quantity,
        scaledIngredients,
        seasoningQuality: 0,
        seasoningCount: 0,
        materialQuality,
        heat: 0,
        progress: 0,
        actions: 0,
        maxActions: calcMaxActions(player, recipe),
        chefLevel: new JobLevel(player, "chef").getLevel(),
        refinement: 0,
        score: 0,
        phase: "raw",
        usedSeasonings: [],
        luck: Math.random(),
        ctx: { heatVariance: () => heatVariance(player, recipe) }
    }));

    openPan(player);
}

function openPan(player: any) {
    const pan = panSessions.get(player.id);
    if (!ensureComplexCookingRoute(player, "frying_pan", pan, PanActions, openPan)) return;
    // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
    const recipe = FryingPanRecipes[pan.recipeId];
    const lv = new JobLevel(player, "chef").getLevel();
    const predictedRank = capCookingRankByRecipe(
        player,
        calcRank({ ...pan, score: pan.score + getComplexCookingAdjustment(player, "frying_pan", pan) }, recipe),
        recipe.requiredLevel,
    ).rank;

    const form = new ChestFormData("large").enableLoreLineBreaks().setTitle({ rawtext: recipeTitleParts(recipe) });

    fill(form, [...Array(9).keys(), ...Array(9).keys()].map(i => i),
        "minecraft:black_stained_glass_pane"
    );
    fill(form, [...Array(9).keys(), ...Array(9).keys()].map(i => i + 45),
        "minecraft:black_stained_glass_pane"
    );
    addComplexCookingMinigameUi(form, player, "frying_pan", pan);

    // @ts-ignore TS(2322): Type 'string' is not assignable to type 'never'.
    const burnDanger = isBurnDanger(pan, recipe); if (burnDanger) { fill(form, [9, 10, 11, 12, 13, 14, 15, 16, 17], "minecraft:red_stained_glass_pane", "cooking.burnt.warning.title", [{ translate: 'cooking.burnt.warning.lore' }]); };
    // @ts-ignore TS(2532): Object is possibly 'undefined'.
    form.setButton(18, {
        iconPath: itemIdToPath["minecraft:book"],
        name: "cooking.status.title",
        lore: [
            { rawtext: [{ text: '§9' }, { translate: "cooking.status.title" }, { translate: `: ${pan.phase}\n` }] },
            { rawtext: [{ text: '§c' }, { translate: "cooking.status.heat" }, { text: `: ${pan.heat}(${Math.floor((recipe.needHeat[0] + recipe.needHeat[1]) / 2)})\n` }] },
            { rawtext: [{ text: '§a' }, { translate: "cooking.status.progress" }, { text: `: ${pan.progress}%\n` }] },
            { rawtext: [{ text: '§b' }, { translate: "cooking.status.actions" }, { text: `: ${pan.actions}/${pan.maxActions}\n` }] },
            { rawtext: [{ text: '§e' }, { translate: "cooking.status.amount" }, { text: `: ${pan.quantity}\n` }] },
            { rawtext: [{ text: '§d' }, { translate: "cooking.lore.quality", with: [predictedRank] }] },
            ...buildCookingMasteryLore(lv, recipe.requiredLevel),
        ],
        editedName: true
    });

    for (const action of PanActions) {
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
        iconPath: itemIdToPath[canCompleteComplexCooking(pan) ? "minecraft:lime_dye" : "minecraft:barrier"],
        name: canCompleteComplexCooking(pan) ? "cooking.button.complete" : "cooking.minigame.finish.locked",
        lore: [
            ...buildCookingMasteryLore(lv, recipe.requiredLevel),
            ...getComplexCookingCompletionLore(pan),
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
    const pan = panSessions.get(player.id);
    if (!pan) return;
    if (pan.artisanFinish) { finish(player); return; }
    // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
    const recipe = FryingPanRecipes[pan.recipeId];

    if (slot === 49 && pan.phase != 'raw' && canCompleteComplexCooking(pan)) {
        finish(player);
        return;
    }
    if (slot === 49) {
        player.onScreenDisplay.setActionBar(getComplexCookingCompletionMessage(pan));
        openPan(player);
        return;
    }

    const action = PanActions.find(a => a.slot === slot);
    if (!action) {
        openPan(player);
        return;
    };

    const lv = new JobLevel(player, "chef").getLevel();
    if (lv < action.unlockLv) {
        openPan(player);
        return;
    }
    if (pan.actions + action.cost > pan.maxActions) {
        pan.phase = "burned";
        finish(player);
        return;
    }
    if (
        action.key === "seasoning"
        && pan.usedSeasonings.length < recipe.maxSeasonings
        && !hasAnyUnreservedCookingIngredient(player, Object.keys(recipe.seasonings ?? {}), pan.scaledIngredients)
    ) {
        player.onScreenDisplay.setActionBar({ rawtext: [{ translate: "cooking.error.optional_requires_surplus" }] });
        openPan(player);
        return;
    }

    const hadTrouble = beginComplexCookingAction("frying_pan", pan, action.key);
    action.run(pan, recipe, pan.ctx, player);
    pan.actions += action.cost;
    pan.heat = Math.floor(pan.heat * 100) / 100;
    pan.progress = Math.floor(pan.progress * 100) / 100;
    endComplexCookingAction(player, "frying_pan", pan, PanActions, hadTrouble);

    openPan(player);
}

function calcHeatScore(heat: any, needHeat: any, maxScore = 5) {
    const min = needHeat[0];
    const max = needHeat[1];

    if (heat < min || heat > max) return 0;

    const mid = Math.floor((min + max) / 2);

    // 中央からの距離
    const distance = Math.abs(heat - mid);

    // 距離0のみ満点
    const score = maxScore - distance;

    return Math.max(0, score);
}

function calcTurnBonus(pan: any, recipe: any) {
    const heatScore = calcHeatScore(pan.heat, recipe.needHeat, 12);

    // 焼き加減が中央付近（12点中8点以上）でなければ評価しない
    if (heatScore < 8) return 0;

    const used = pan.actions;
    const max = pan.maxActions;

    if (used <= max * 0.4) return 8;
    if (used <= max * 0.6) return 6;
    if (used <= max * 0.8) return 4;
    return 0;
}

function calcRank(pan: any, recipe: any) {
    let score = pan.score;

    // progress
    score += Math.min(5, Math.floor(pan.progress / 25));

    // heat
    score += calcHeatScore(pan.heat, recipe.needHeat, 12);

    // turn bonus
    score += calcTurnBonus(pan, recipe);

    // luck
    score += Math.min(3, Math.floor((Number(pan.luck) || 0) * 3));

    // refinement (休ませる仕上げ)
    score += Math.min(Number(pan.refinement) || 0, getFryingPanRefinementCap(pan.chefLevel, recipe.requiredLevel));

    // material quality
    score += pan.materialQuality * 2;

    // seasoning quality (平均)
    if (pan.seasoningCount > 0) {
        score += Math.floor(
            pan.seasoningQuality / pan.seasoningCount * 1.5
        );
    }

    // burned は即死
    if (pan.phase === "burned") {
        return { rank: "F", mul: 0.4 };
    }

    if (score >= 55) return { rank: "KARON", mul: 10 };
    if (score >= 45) return { rank: "IMPOSSIBLE", mul: 5 };
    if (score >= 30) return { rank: "EXTRA", mul: 3 };
    if (score >= 27) return { rank: "LEGEND", mul: 2.0 };
    if (score >= 24) return { rank: "SSS", mul: 1.8 };
    if (score >= 21) return { rank: "SS", mul: 1.7 };
    if (score >= 18) return { rank: "S", mul: 1.6 };
    if (score >= 15) return { rank: "A", mul: 1.5 };
    if (score >= 13) return { rank: "B", mul: 1.4 };
    if (score >= 10) return { rank: "C", mul: 1.3 };
    if (score >= 7) return { rank: "D", mul: 1.2 };
    if (score >= 4) return { rank: "E", mul: 1.0 };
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
    const pan = panSessions.get(player.id);
    if (!pan || pan.artisanCraftStarted) return;
    if (!requireCookingEquipment(player, pan?.cookware)) return;
    // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
    const recipe = FryingPanRecipes[pan.recipeId];

    if (!checkIngredients(player, pan.scaledIngredients)) {
        cancelArtisanCraft(pan);
        panSessions.delete(player.id);
        return;
    }

    const { minigameResult, rank, mul, itemId, totalCount, byproducts } = pan.artisanFinish ??= (() => {
        const minigameResult = getComplexCookingResultInfo(player, "frying_pan", pan);
        const finalResult = calcRank({
            ...pan,
            score: pan.score + getComplexCookingAdjustment(player, "frying_pan", pan),
        }, recipe);
        const { rank, mul } = capCookingRankByRecipe(player, finalResult, recipe.requiredLevel);

        const resolved = resolveRecipeResult(recipe.result);
        const isFailure = rank === "F" && pan.phase === "burned";
        const itemId = isFailure ? "minecraft:charcoal" : resolved.id;
        const totalCount = isFailure ? pan.quantity : pan.quantity * resolved.count;
        const byproducts = isFailure ? [] : resolveRecipeByproducts(recipe.result, pan.quantity);
        return { minigameResult, rank, mul, itemId, totalCount, byproducts };
    })();
    if (!runArtisanCraft(player, pan, () => {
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
                5 // 11/24 の料理の作り直しで baseMoney/baseXp が他の調理器具と同じ桁になったので、昔の ×50・×100 をやめてオーブン・鍋とそろえる (2026-12-06)
            ) / 100;
        const xpReward = recipe.baseXp * mul * Math.min(pan.quantity, 25) * buff.getMultiplier("chef"); // 職業ブーストを経験値にも (2026-11-21)
        return { job: "chef", money: reward, xp: xpReward, rank, display: "cooking" };
    }, () => {
        consume(player, pan.scaledIngredients);
        rememberLastCraftedRecipe(player.id, "cooking:fryingpan", pan.recipeId);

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

        panSessions.delete(player.id);
    })) return;

    player.stopSound('cooking.yowabi');
    player.stopSound('cooking.fire');
    player.stopSound('cooking.karyoku');
    player.stopSound('cooking.kaesi');
    player.stopSound('cooking.timer');
    player.playSound('cooking.ovenrange', player.location);

;
}
