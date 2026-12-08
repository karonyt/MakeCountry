import { MineralSmeltingRecipes } from "@/content/smelting/mineral-recipes.js";
import { MineralChemistryRecipes } from "@/content/chemical/mineral-recipes.js";

// 2026-11-18: players could not tell how the surplus-metal intermediates are made.
// Recipe screens append "(Smithing Lv12)" / "(Chemistry Lv4)" after these materials.
const PRECIOUS_INTERMEDIATES = [
    "copper_wire", "gold_leaf", "gold_brazing_alloy", "gold_contact", "netherite_temper",
    "redstone_paste", "gold_catalyst", "diamond_grit", "calcined_flint", "amethyst_resonator", "circuit_board",
] as const;

const HOW_TO = new Map<string, { key: string; level: number }>();
for (const id of PRECIOUS_INTERMEDIATES) {
    const forge = (MineralSmeltingRecipes as Record<string, any>)[id];
    const lab = (MineralChemistryRecipes as Record<string, any>)[id];
    if (forge) HOW_TO.set(`mc:${id}`, { key: "artisan.howto.forge", level: forge.requiredLevel });
    else if (lab) HOW_TO.set(`mc:${id}`, { key: "artisan.howto.lab", level: lab.requiredLevel });
}

/** Rawtext hint for where an intermediate material is made; empty for anything else. */
export function preciousHowToRawtext(itemId: string): any[] {
    const how = HOW_TO.get(itemId);
    return how ? [{ text: " §8(" }, { translate: how.key, with: [String(how.level)] }, { text: "§8)" }] : [];
}
