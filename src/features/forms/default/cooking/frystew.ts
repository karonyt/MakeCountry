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
import { FryStewRecipes } from "@/content/cooking/frystew-recipe.js";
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
const fryingSessions = new Map();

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

function isFryingDanger(fryer: any, recipe: any) {
    return (
        fryer.oilTemp > recipe.needTemp[1] + 50 ||
        fryer.burned >= 70 ||
        fryer.actions >= fryer.maxActions - 2 ||
        fryer.oilDegradation >= 80
    );
}

function calcMaxActions(player: any, recipe: any) {
    const lv = new JobLevel(player, "chef").getLevel();
    return Math.max(10, recipe.baseActions + Math.min(Math.floor(lv / 4), 40 + (recipe.requiredLevel * 4)));
}

function tempVariance(player: any, recipe: any) {
    const lv = new JobLevel(player, "chef").getLevel();
    const diff = lv - recipe.requiredLevel;
    return getGameplayRandomValue(
        -Math.max(1, 8 - Math.floor(diff / 5)),
        Math.max(1, 8 - Math.floor(diff / 5))
    );
}

function coatingSuccessRate(fryer: any, recipe: any) {
    let rate = 1;

    if (fryer.oilTemp < recipe.needTemp[0]) rate -= 0.25;
    if (fryer.oilTemp > recipe.needTemp[1]) rate -= 0.25;
    if (fryer.moisture > 60) rate -= 0.2;
    if (fryer.oilDegradation > 50) rate -= 0.15;

    rate -= fryer.usedCoatings.length * 0.1;

    return Math.max(0.05, rate);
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

const FRY_STEW_RANK_MULTIPLIER = {
    "KARON": 15,
    "IMPOSSIBLE": 8,
    "EXTRA": 5,
    "LEGENDARY": 3.0,
    "SSS": 2.5,
    "SS": 2.2,
    "S": 2.0,
    "A": 1.8,
    "B": 1.6,
    "C": 1.4,
    "D": 1.2,
    "E": 1.0,
    "F": 0.3,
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
   Actions (揚げ物用)
================================ */
const FryingActions = [
    /* ===== 基本操作 ===== */
    {
        key: "increase_heat",
        slot: 20,
        name: "cooking.action.increase_heat",
        icon: "minecraft:blaze_powder",
        unlockLv: 1,
        cost: 1,
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.oilTemp += getGameplayRandomValue(30, 50) + ctx.tempVariance();
            fryer.progress += fryer.oilTemp >= recipe.needTemp[0] ? 12 : 4;
            if (fryer.oilTemp > recipe.needTemp[1]) {
                fryer.burned += 12;
                fryer.oilDegradation += 8;
            }
            fryer.phase = "frying";
            player.stopSound('cooking.frying_idle');
            player.stopSound('cooking.oil_bubble');
            player.playSound('cooking.fire', player.location);
        }
    },
    {
        key: "drain_oil",
        slot: 21,
        name: "cooking.action.drain_oil",
        icon: "minecraft:bucket",
        unlockLv: 1,
        cost: 1,
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.phase = "draining";
            fryer.progress += 8;
            fryer.crispiness += 10;
            fryer.oilContent -= 15;
            fryer.moisture -= 8;
            player.stopSound('cooking.fire');
            player.stopSound('cooking.oil_bubble');
            player.playSound('cooking.drain', player.location);
        }
    },
    {
        key: "add_coating",
        slot: 22,
        name: "cooking.action.add_coating",
        icon: "minecraft:wheat",
        unlockLv: 2,
        cost: 1,
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.phase = "coating";
            if (fryer.usedCoatings.length >= recipe.maxCoatings) {
                fryer.score -= 2;
                return;
            }

            for (const c of Object.keys(recipe.coatings ?? {})) {
                if (!hasUnreservedCookingIngredient(player, c, fryer.scaledIngredients)) continue;

                const inv = player.getComponent("inventory").container;
                let usedItem;

                for (let i = 0; i < inv.size; i++) {
                    const it = inv.getItem(i);
                    if (it && it.typeId === c) {
                        usedItem = it;
                        break;
                    }
                }

                const q = usedItem ? getItemQuality(usedItem) : 0;
                fryer.coatingQuality += q;
                fryer.coatingCount += 1;

                consume(player, { [c]: 1 });

                const rate = coatingSuccessRate(fryer, recipe);
                if (Math.random() <= rate) {
                    fryer.score += recipe.coatings[c] * 1.5;
                    fryer.crispiness += 15;
                    fryer.texture += 10;
                } else {
                    fryer.score -= recipe.coatings[c];
                    fryer.oilTemp += 15;
                    fryer.moisture += 10;
                }
                fryer.usedCoatings.push(c);
                player.playSound('cooking.coating', player.location);
                return;
            }
        }
    },

    /* ===== 揚げ物専用アクション ===== */
    {
        key: "flip",
        slot: 23,
        name: "cooking.action.flip",
        icon: "minecraft:wooden_shovel",
        unlockLv: 1,
        cost: 1,
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.phase = "frying";
            fryer.progress += 10;
            fryer.evenness += 12;
            fryer.crispiness += 8;
            fryer.score += 2;
            player.playSound('cooking.flip', player.location);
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
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.phase = "frying";
            fryer.oilTemp -= getGameplayRandomValue(20, 40);
            fryer.progress += 5;
            fryer.burned -= 10;
            fryer.oilDegradation -= 5;
            player.stopSound('cooking.fire');
            player.stopSound('cooking.oil_bubble');
            player.playSound('cooking.cool', player.location);
        }
    },
    {
        key: "shake_basket",
        slot: 28,
        name: "cooking.action.shake_basket",
        icon: "minecraft:hopper",
        unlockLv: 8,
        cost: 1,
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.phase = "frying";
            fryer.progress += 8;
            fryer.evenness += 15;
            fryer.oilContent -= 8;
            fryer.crispiness += 6;
            player.playSound('cooking.shake', player.location);
        }
    },
    {
        key: "remove_excess_moisture",
        slot: 29,
        name: "cooking.action.remove_moisture",
        icon: "minecraft:sponge",
        unlockLv: 10,
        cost: 1,
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.phase = "preparing";
            fryer.moisture -= 20;
            fryer.crispiness += 12;
            fryer.score += 3;
            player.playSound('cooking.pat', player.location);
        }
    },
    {
        key: "double_fry",
        slot: 30,
        name: "cooking.action.double_fry",
        icon: "minecraft:golden_carrot",
        unlockLv: 12,
        cost: 2,
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.phase = "frying";
            fryer.progress += 20;
            fryer.crispiness += 20;
            fryer.texture += 15;
            fryer.goldenColor += 15;
            fryer.score += 5;
            fryer.oilDegradation += 10;
            player.stopSound('cooking.frying_idle');
            player.playSound('cooking.oil_bubble', player.location);
        }
    },
    {
        key: "temperature_control",
        slot: 31,
        name: "cooking.action.temp_control",
        icon: "minecraft:comparator",
        unlockLv: 15,
        cost: 2,
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.phase = "frying";
            const targetTemp = Math.floor((recipe.needTemp[0] + recipe.needTemp[1]) / 2);
            const diff = fryer.oilTemp - targetTemp;
            fryer.oilTemp -= Math.floor(diff * 0.6);
            fryer.progress += 15;
            fryer.precision = Math.min(1, fryer.precision + 0.3);
            fryer.score += 4;
            player.playSound('cooking.adjust', player.location);
        }
    },
    {
        key: "add_aromatics",
        slot: 32,
        name: "cooking.action.add_aromatics",
        icon: "minecraft:sweet_berries",
        unlockLv: 18,
        cost: 1,
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.phase = "frying";
            fryer.aroma += 18;
            fryer.flavor += 12;
            fryer.score += 4;
            player.playSound('cooking.infuse', player.location);
        }
    },
    {
        key: "skim_debris",
        slot: 33,
        name: "cooking.action.skim_debris",
        icon: "minecraft:bowl",
        unlockLv: 20,
        cost: 1,
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.phase = "maintaining";
            fryer.oilDegradation -= 15;
            fryer.clarity += 12;
            fryer.score += 3;
            player.playSound('cooking.skim', player.location);
        }
    },
    {
        key: "rest_on_rack",
        slot: 34,
        name: "cooking.action.rest_rack",
        icon: "minecraft:iron_bars",
        unlockLv: 22,
        cost: 1,
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.phase = "resting";
            fryer.progress += 6;
            fryer.oilContent -= 12;
            fryer.crispiness += 10;
            fryer.texture += 8;
            fryer.score += 3;
            player.stopSound('cooking.fire');
            player.stopSound('cooking.oil_bubble');
            player.playSound('cooking.frying_idle', player.location);
        }
    },
    {
        key: "flash_fry",
        slot: 35,
        name: "cooking.action.flash_fry",
        icon: "minecraft:fire_charge",
        unlockLv: 25,
        cost: 2,
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.phase = "frying";
            fryer.oilTemp += getGameplayRandomValue(60, 90) + ctx.tempVariance();
            fryer.progress += 25;
            fryer.goldenColor += 20;
            fryer.crispiness += 15;
            fryer.burned += 15;
            fryer.oilDegradation += 12;
            player.stopSound('cooking.frying_idle');
            player.playSound('cooking.oil_bubble', player.location);
        }
    },
    {
        key: "batter_test",
        slot: 36,
        name: "cooking.action.batter_test",
        icon: "minecraft:glass_bottle",
        unlockLv: 28,
        cost: 1,
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.phase = "testing";
            const add = Math.random() * 0.35;
            fryer.precision = Math.min(1, fryer.precision + add);
            fryer.texture += 5;
            player.playSound('cooking.test', player.location);
        }
    },
    {
        key: "gentle_fry",
        slot: 37,
        name: "cooking.action.gentle_fry",
        icon: "minecraft:torch",
        unlockLv: 30,
        cost: 2,
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.phase = "frying";
            fryer.progress += 18;
            fryer.texture += 12;
            fryer.moisture -= 10;
            fryer.evenness += 10;
            fryer.score += 4;
            fryer.oilDegradation += 3;
            player.stopSound('cooking.fire');
            player.playSound('cooking.oil_bubble', player.location);
        }
    },
    {
        key: "season_hot",
        slot: 38,
        name: "cooking.action.season_hot",
        icon: "minecraft:glowstone_dust",
        unlockLv: 35,
        cost: 1,
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.phase = "seasoning";
            fryer.flavor += 15;
            fryer.aroma += 10;
            fryer.score += 5;
            player.playSound('cooking.seasoning', player.location);
        }
    },
    {
        key: "perfect_drain",
        slot: 39,
        name: "cooking.action.perfect_drain",
        icon: "minecraft:chain",
        unlockLv: 40,
        cost: 2,
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.phase = "draining";
            fryer.oilContent -= 25;
            fryer.crispiness += 18;
            fryer.texture += 12;
            fryer.score += 6;
            player.playSound('cooking.drain', player.location);
        }
    },
    {
        key: "oil_refresh",
        slot: 40,
        name: "cooking.action.oil_refresh",
        icon: "minecraft:honey_bottle",
        unlockLv: 45,
        cost: 3,
        run(fryer: any, recipe: any, ctx: any, player: any) {
            fryer.phase = "maintaining";
            fryer.oilDegradation = Math.max(0, fryer.oilDegradation - 30);
            fryer.clarity += 20;
            fryer.score += 7;
            player.playSound('cooking.refresh', player.location);
        }
    }
];

/* ===============================
   UI
================================ */
export function openFryStewRecipeSelect(player: any, page = 0, categoryId: string | undefined = undefined, searchQuery = "") {
    if (fryingSessions.has(player.id)) {
        openFryer(player);
        return;
    }

    const form = new ChestFormData("large").enableLoreLineBreaks()
        .setTitle({ rawtext: [{ translate: "cooking.title.deep_fryer" }] });

    const lv = new JobLevel(player, "chef").getLevel();
    const recipes = FryStewRecipes as Record<string, any>;
    const cleanSearchQuery = cleanRecipeSearchQuery(searchQuery);
    const searchActive = isRecipeSearchActive(cleanSearchQuery);
    const selectedCategory = resolveCookingCategoryPreference(player, "cooking:frystew", recipes, categoryId);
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
        "minecraft:orange_stained_glass_pane"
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

        const coatings = [];
        for (const key of Object.keys(r.coatings ?? {})) {
            coatings.push(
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
                        { translate: "cooking.temp_range" },
                        { text: `: ${r.needTemp[0]}-${r.needTemp[1]}°\n§9` },
                        { translate: "cooking.material" },
                        { text: ":" },
                        ...materials,
                        { text: "\n§9" },
                        { translate: "cooking.coatings" },
                        { text: ":" },
                        ...coatings,
                        { text: "\n§6" },
                        { translate: "cooking.fried.specialty" },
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

    if (!craftableOnly(player) || recipeIds.includes(getLastCraftedRecipeId(player.id, "cooking:frystew") ?? "")) addLastCraftedRecipeButton(form, player.id, "cooking:frystew", recipes);

    // @ts-ignore TS(2532): Object is possibly 'undefined'.
    form.show(player).then(r => {
        if (r.canceled) return;

        if (r.selection === CRAFTABLE_FILTER_SLOT) {
            toggleCraftableOnly(player);
            openFryStewRecipeSelect(player, 0, selectedCategory.id, cleanSearchQuery);
            return;
        }

        if (r.selection === 46) {
            const lastRecipeId = getLastCraftedRecipeId(player.id, "cooking:frystew");
            if (lastRecipeId && (!craftableOnly(player) || recipeIds.includes(lastRecipeId)) && recipes[lastRecipeId] && lv >= recipes[lastRecipeId].requiredLevel) {
                openQuantitySelect(player, lastRecipeId);
            }
            return;
        }

        if (r.selection === 45) {
            openFryStewRecipeSelect(player, safePage - 1, selectedCategory.id, cleanSearchQuery);
            return;
        }
        if (r.selection === 53) {
            openFryStewRecipeSelect(player, safePage + 1, selectedCategory.id, cleanSearchQuery);
            return;
        }
        if (r.selection === 47) {
            openFryStewRecipeSelect(player, 0, adjacentRecipeCategory(recipes, selectedCategory.id, -1).id, cleanSearchQuery);
            return;
        }
        if (r.selection === 51) {
            openFryStewRecipeSelect(player, 0, adjacentRecipeCategory(recipes, selectedCategory.id, 1).id, cleanSearchQuery);
            return;
        }
        if (r.selection === 52) {
            openCookingRecipeCategory(player, recipes, selectedCategory.id, next => openFryStewRecipeSelect(player, 0, next, cleanSearchQuery));
            return;
        }

        if (r.selection === 48) {
            openFryStewRecipeSearch(player, selectedCategory.id, cleanSearchQuery);
            return;
        }
        if (r.selection === 50 && searchActive) {
            openFryStewRecipeSelect(player, 0, selectedCategory.id);
            return;
        }

        const index = RECIPE_SLOTS.indexOf(r.selection);
        if (index === -1) return;

        const recipeId = pageRecipes[index];
        if (!recipeId) return;

        const recipe = recipes[recipeId];
        if (!recipe || lv < recipe.requiredLevel) {
            openFryStewRecipeSelect(player, safePage, selectedCategory.id, cleanSearchQuery);
            return;
        }

        openQuantitySelect(player, recipeId);
    });
}

function openFryStewRecipeSearch(player: any, categoryId: string, searchQuery = "") {
    const form = new ModalFormData()
        .title({ text: "レシピ検索" })
        .textField({ text: "検索語句" }, { text: "ID・素材・完成品" }, { defaultValue: searchQuery });

    form.show(player).then(r => {
        if (r.canceled) return;
        openFryStewRecipeSelect(player, 0, categoryId, String(r.formValues?.[0] ?? ""));
    });
}

function openQuantitySelect(player: any, recipeId: any) {
    // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
    const recipe = FryStewRecipes[recipeId];
    const result = resolveRecipeResult(recipe.result).id;
    const form = new ModalFormData()
        .title({ translate: 'cooking.title.amount' })
        .slider({ translate: 'cooking.status.amount' }, 1, new ItemStack(result).maxAmount, { valueStep: 1, defaultValue: 1 });

    form.show(player).then(r => {
        if (r.canceled) return;
        // @ts-ignore TS(2532): Object is possibly 'undefined'.
        startFrying(player, recipeId, r.formValues[0]);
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

function startFrying(player: any, recipeId: any, quantity: any) {
    // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
    const recipe = FryStewRecipes[recipeId];

    const scaledIngredients = {};
    for (const k in recipe.ingredients) {
        // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
        scaledIngredients[k] = recipe.ingredients[k] * quantity;
    }

    if (!checkIngredients(player, scaledIngredients)) return;

    const materialQuality = calcAverageMaterialQuality(player, scaledIngredients);

    cancelArtisanCraft(fryingSessions.get(player.id));
    fryingSessions.set(player.id, initializeComplexCookingMinigame({
        recipeId,
        cookware: captureCookingEquipment(player, "deep_fryer"),
        quantity,
        scaledIngredients,
        oilTemp: 20,
        progress: 0,
        actions: 0,
        maxActions: calcMaxActions(player, recipe),
        score: 0,
        phase: "preparing",
        burned: 0,
        crispiness: 0,
        texture: 0,
        goldenColor: 0,
        oilContent: 50,
        moisture: 80,
        evenness: 0,
        aroma: 0,
        flavor: 0,
        clarity: 100,
        oilDegradation: 0,
        usedCoatings: [],
        precision: Math.random(),
        materialQuality,
        coatingQuality: 0,
        coatingCount: 0,

        ctx: { tempVariance: () => tempVariance(player, recipe) }
    }));

    openFryer(player);
}

function openFryer(player: any) {
    const fryer = fryingSessions.get(player.id);
    if (!ensureComplexCookingRoute(player, "deep_fryer", fryer, FryingActions, openFryer)) return;
    // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
    const recipe = FryStewRecipes[fryer.recipeId];
    const lv = new JobLevel(player, "chef").getLevel();
    const predictedRank = capCookingRankByRecipe(
        player,
        calcRank({ ...fryer, score: fryer.score + getComplexCookingAdjustment(player, "deep_fryer", fryer) }, recipe),
        recipe.requiredLevel,
        FRY_STEW_RANK_MULTIPLIER,
    ).rank;

    const form = new ChestFormData("large").enableLoreLineBreaks().setTitle({ rawtext: recipeTitleParts(recipe) });

    fill(form, [...Array(9).keys()],
        "minecraft:orange_stained_glass_pane"
    );
    fill(form, [...Array(9).keys()].map(i => i + 45),
        "minecraft:orange_stained_glass_pane"
    );
    addComplexCookingMinigameUi(form, player, "deep_fryer", fryer);

    const fryingDanger = isFryingDanger(fryer, recipe);
    if (fryingDanger) {
        fill(form, [9, 10, 11, 12, 13, 14, 15, 16, 17],
            "minecraft:red_stained_glass_pane",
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
            { rawtext: [{ text: '§9' }, { translate: "cooking.status.phase" }, { text: `: ${fryer.phase}\n` }] },
            { rawtext: [{ text: '§c' }, { translate: "cooking.status.oil_temp" }, { text: `: ${fryer.oilTemp}°(${Math.floor((recipe.needTemp[0] + recipe.needTemp[1]) / 2)}°)\n` }] },
            { rawtext: [{ text: '§a' }, { translate: "cooking.status.progress" }, { text: `: ${fryer.progress}%\n` }] },
            { rawtext: [{ text: '§6' }, { translate: "cooking.status.burned" }, { text: `: ${Math.max(0, fryer.burned)}%\n` }] },
            { rawtext: [{ text: '§e' }, { translate: "cooking.status.crispiness" }, { text: `: ${Math.max(0, fryer.crispiness)}%\n` }] },
            { rawtext: [{ text: '§d' }, { translate: "cooking.status.texture" }, { text: `: ${Math.max(0, fryer.texture)}\n` }] },
            { rawtext: [{ text: '§6' }, { translate: "cooking.status.golden" }, { text: `: ${Math.max(0, fryer.goldenColor)}\n` }] },
            { rawtext: [{ text: '§7' }, { translate: "cooking.status.oil_content" }, { text: `: ${Math.max(0, fryer.oilContent)}%\n` }] },
            { rawtext: [{ text: '§3' }, { translate: "cooking.status.moisture" }, { text: `: ${Math.max(0, fryer.moisture)}%\n` }] },
            { rawtext: [{ text: '§2' }, { translate: "cooking.status.evenness" }, { text: `: ${Math.max(0, fryer.evenness)}%\n` }] },
            { rawtext: [{ text: '§5' }, { translate: "cooking.status.aroma" }, { text: `: ${Math.max(0, fryer.aroma)}\n` }] },
            { rawtext: [{ text: '§b' }, { translate: "cooking.status.actions" }, { text: `: ${fryer.actions}/${fryer.maxActions}\n` }] },
            { rawtext: [{ text: '§f' }, { translate: "cooking.status.amount" }, { text: `: ${fryer.quantity}\n` }] },
            { rawtext: [{ text: '§5' }, { translate: "cooking.lore.quality", with: [predictedRank] }] },
            ...buildCookingMasteryLore(lv, recipe.requiredLevel),
        ],
        editedName: true
    });

    for (const action of FryingActions) {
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
        iconPath: itemIdToPath[canCompleteComplexCooking(fryer) ? "minecraft:lime_dye" : "minecraft:barrier"],
        name: canCompleteComplexCooking(fryer) ? "cooking.button.complete" : "cooking.minigame.finish.locked",
        lore: [
            ...buildCookingMasteryLore(lv, recipe.requiredLevel),
            ...getComplexCookingCompletionLore(fryer),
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
    const fryer = fryingSessions.get(player.id);
    if (!fryer) return;
    if (fryer.artisanFinish) { finish(player); return; }
    // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
    const recipe = FryStewRecipes[fryer.recipeId];

    if (slot === 49 && fryer.phase != 'preparing' && canCompleteComplexCooking(fryer)) {
        finish(player);
        return;
    }
    if (slot === 49) {
        player.onScreenDisplay.setActionBar(getComplexCookingCompletionMessage(fryer));
        openFryer(player);
        return;
    }

    const action = FryingActions.find(a => a.slot === slot);
    if (!action) {
        openFryer(player);
        return;
    }

    const lv = new JobLevel(player, "chef").getLevel();
    if (lv < action.unlockLv) {
        openFryer(player);
        return;
    }
    if (fryer.actions + action.cost > fryer.maxActions) {
        fryer.phase = "burned";
        finish(player);
        return;
    }
    if (
        action.key === "add_coating"
        && fryer.usedCoatings.length < recipe.maxCoatings
        && !hasAnyUnreservedCookingIngredient(player, Object.keys(recipe.coatings ?? {}), fryer.scaledIngredients)
    ) {
        player.onScreenDisplay.setActionBar({ rawtext: [{ translate: "cooking.error.optional_requires_surplus" }] });
        openFryer(player);
        return;
    }

    const hadTrouble = beginComplexCookingAction("deep_fryer", fryer, action.key);
    action.run(fryer, recipe, fryer.ctx, player);
    fryer.actions += action.cost;
    fryer.oilTemp = Math.floor(fryer.oilTemp * 100) / 100;
    fryer.progress = Math.floor(fryer.progress * 100) / 100;
    fryer.burned = Math.max(0, Math.floor(fryer.burned * 100) / 100);
    fryer.crispiness = Math.max(0, Math.floor(fryer.crispiness * 100) / 100);
    fryer.texture = Math.max(0, Math.floor(fryer.texture * 100) / 100);
    fryer.goldenColor = Math.max(0, Math.floor(fryer.goldenColor * 100) / 100);
    fryer.oilContent = Math.max(0, Math.floor(fryer.oilContent * 100) / 100);
    fryer.moisture = Math.max(0, Math.floor(fryer.moisture * 100) / 100);
    fryer.evenness = Math.max(0, Math.floor(fryer.evenness * 100) / 100);
    fryer.aroma = Math.max(0, Math.floor(fryer.aroma * 100) / 100);
    fryer.flavor = Math.max(0, Math.floor(fryer.flavor * 100) / 100);
    fryer.clarity = Math.max(0, Math.floor(fryer.clarity * 100) / 100);
    fryer.oilDegradation = Math.max(0, Math.floor(fryer.oilDegradation * 100) / 100);
    endComplexCookingAction(player, "deep_fryer", fryer, FryingActions, hadTrouble);

    openFryer(player);
}

function calcTempScore(temp: any, needTemp: any, maxScore = 5) {
    const min = needTemp[0];
    const max = needTemp[1];

    if (temp < min || temp > max) return 0;

    const mid = Math.floor((min + max) / 2);
    const distance = Math.abs(temp - mid);
    const score = maxScore - Math.floor(distance / 10);

    return Math.max(0, score);
}

function calcEfficiencyBonus(fryer: any, recipe: any) {
    const tempScore = calcTempScore(fryer.oilTemp, recipe.needTemp, 15);

    if (tempScore < 12) return 0;

    const used = fryer.actions;
    const max = fryer.maxActions;

    if (used <= max * 0.35) return 10;
    if (used <= max * 0.55) return 8;
    if (used <= max * 0.75) return 5;
    return 0;
}

function calcRank(fryer: any, recipe: any) {
    let score = fryer.score;

    // progress
    score += Math.min(6, Math.floor(fryer.progress / 20));

    // temperature
    score += calcTempScore(fryer.oilTemp, recipe.needTemp, 15);

    // burned (焦げが少ないほど高評価)
    score += Math.floor((100 - Math.max(0, fryer.burned)) / 8);

    // crispiness (カリカリ度)
    score += Math.min(8, Math.floor(fryer.crispiness / 15));

    // texture (食感)
    score += Math.min(6, Math.floor(fryer.texture / 12));

    // golden color (きつね色)
    score += Math.min(6, Math.floor(fryer.goldenColor / 15));

    // oil content (油の含有量が少ないほど高評価)
    score += Math.floor((100 - Math.max(0, fryer.oilContent)) / 15);

    // moisture (水分が少ないほど高評価)
    score += Math.floor((100 - Math.max(0, fryer.moisture)) / 12);

    // evenness (均一性)
    score += Math.min(6, Math.floor(fryer.evenness / 15));

    // aroma (香り)
    score += Math.min(5, Math.floor(fryer.aroma / 12));

    // flavor (風味)
    score += Math.min(5, Math.floor(fryer.flavor / 12));

    // oil quality (油の劣化が少ないほど高評価)
    score += Math.floor((100 - Math.max(0, fryer.oilDegradation)) / 15);

    // efficiency bonus
    score += calcEfficiencyBonus(fryer, recipe);

    // precision
    score += Math.min(4, Math.floor(fryer.precision * 4));

    // material quality
    score += fryer.materialQuality * 2;

    // coating quality (平均)
    if (fryer.coatingCount > 0) {
        score += Math.floor(
            fryer.coatingQuality / fryer.coatingCount * 1.5
        );
    }

    // burned は即死
    if (fryer.phase === "burned") {
        return { rank: "F", mul: 0.3 };
    }

    if (score >= 85) return { rank: "KARON", mul: 15 };
    if (score >= 70) return { rank: "IMPOSSIBLE", mul: 8 };
    if (score >= 63) return { rank: "EXTRA", mul: 5 };
    if (score >= 52) return { rank: "LEGENDARY", mul: 3.0 };
    if (score >= 48) return { rank: "SSS", mul: 2.5 };
    if (score >= 44) return { rank: "SS", mul: 2.2 };
    if (score >= 40) return { rank: "S", mul: 2.0 };
    if (score >= 36) return { rank: "A", mul: 1.8 };
    if (score >= 32) return { rank: "B", mul: 1.6 };
    if (score >= 28) return { rank: "C", mul: 1.4 };
    if (score >= 15) return { rank: "D", mul: 1.2 };
    if (score >= 10) return { rank: "E", mul: 1.0 };
    return { rank: "F", mul: 0.3 };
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
    const fryer = fryingSessions.get(player.id);
    if (!fryer || fryer.artisanCraftStarted) return;
    if (!requireCookingEquipment(player, fryer?.cookware)) return;
    // @ts-ignore TS(7053): Element implicitly has an 'any' type because expre... Remove this comment to see the full error message
    const recipe = FryStewRecipes[fryer.recipeId];

    if (!checkIngredients(player, fryer.scaledIngredients)) {
        cancelArtisanCraft(fryer);
        fryingSessions.delete(player.id);
        return;
    }

    const { minigameResult, rank, mul, itemId, totalCount, byproducts } = fryer.artisanFinish ??= (() => {
        const minigameResult = getComplexCookingResultInfo(player, "deep_fryer", fryer);
        const finalResult = calcRank({
            ...fryer,
            score: fryer.score + getComplexCookingAdjustment(player, "deep_fryer", fryer),
        }, recipe);
        const { rank, mul } = capCookingRankByRecipe(
            player,
            finalResult,
            recipe.requiredLevel,
            FRY_STEW_RANK_MULTIPLIER,
        );

        const resolved = resolveRecipeResult(recipe.result);
        const isFailure = rank === "F" && fryer.phase === "burned";
        const itemId = isFailure ? "minecraft:charcoal" : resolved.id;
        const totalCount = isFailure ? fryer.quantity : fryer.quantity * resolved.count;
        const byproducts = isFailure ? [] : resolveRecipeByproducts(recipe.result, fryer.quantity);
        return { minigameResult, rank, mul, itemId, totalCount, byproducts };
    })();
    if (!runArtisanCraft(player, fryer, () => {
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
                6
            ) / 100;
        const xpReward = recipe.baseXp * mul * 1.5 * Math.min(fryer.quantity, 25) * buff.getMultiplier("chef"); // 職業ブーストを経験値にも (2026-11-21)
        return { job: "chef", money: reward, xp: xpReward, rank, display: "cooking" };
    }, () => {
        consume(player, fryer.scaledIngredients);
        rememberLastCraftedRecipe(player.id, "cooking:frystew", fryer.recipeId);

        const inv = player.getComponent("inventory").container;

        giveRecipeByproducts(player, byproducts);
        for (const item of createResultStacks(itemId, totalCount)) {
            item.setLore([
                { rawtext: [{ text: '§r§3==============' }] },
                { rawtext: [{ text: '§r§e' }, { translate: "cooking.lore.quality", with: [`${rank}`] }] },
                { rawtext: [{ text: '§r§6' }, { translate: "cooking.minigame.result.level_technique", with: [`${minigameResult.levelTechnique}`] }] },
                { rawtext: [{ text: '§r§d' }, { translate: "cooking.minigame.result.route_bonus", with: [`${minigameResult.routeBonus}`] }] },
                { rawtext: [{ text: '§r§6' }, { translate: "cooking.fried.specialty" }] },
                { rawtext: [{ text: '§r§3==============' }] },
            ]);

            const leftover = inv.addItem(item);
            if (leftover) {
                player.dimension.spawnItem(leftover, player.location);
            }
        }

        fryingSessions.delete(player.id);
    })) return;

    player.stopSound('cooking.frying_idle');
    player.stopSound('cooking.fire');
    player.stopSound('cooking.oil_bubble');
    player.stopSound('cooking.cool');
    player.playSound('cooking.complete', player.location);

}
