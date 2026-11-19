/**
 * 自動生産機で選べるレシピ。手作業のレシピ表をそのまま使う（品質は F 固定）。
 */
import { FurnaceRecipes } from "@/content/smelting/furnace-recipe.js";
import { ChemistryRecipes } from "@/content/chemical/chemical-recipe.js";
import { CuttingBoardRecipes } from "@/content/cooking/cuttingboard-recipe.js";
import { DeepStewRecipes } from "@/content/cooking/deepstew-recipe.js";
import { FermentationMachineRecipes } from "@/content/cooking/fermentationmachine-recipe.js";
import { FryingPanRecipes } from "@/content/cooking/fryingpan-recipe.js";
import { FryStewRecipes } from "@/content/cooking/frystew-recipe.js";
import { IronBoardRecipes } from "@/content/cooking/ironboard-recipe.js";
import { MixerRecipes } from "@/content/cooking/mixer-recipe.js";
import { OvenRecipes } from "@/content/cooking/oven-recipe.js";
import { RiceCookerRecipes } from "@/content/cooking/ricecooker-recipe.js";
import { ShavedIceMachineRecipes } from "@/content/cooking/shavedicemachine-recipe.js";
import { SteamerRecipes } from "@/content/cooking/steamer-recipe.js";
import { StewRecipes } from "@/content/cooking/stew-recipe.js";
import type { IndustrialKind } from "./config.js";
import type { IndustrialRecipe } from "@/domain/industrial/simulation.js";

export type IndustrialCatalogEntry = IndustrialRecipe & {
    /** 表のキー（料理は「設備:レシピ」） */
    key: string;
    /** 料理の設備（翻訳キー industrial.station.<station>） */
    station?: string;
    requiredLevel: number;
    /** 手作業の画面でアイコンに使う品（レシピ表の name） */
    name?: string;
};

const COOKING_TABLES: ReadonlyArray<[string, Record<string, any>]> = [
    ["cuttingboard", CuttingBoardRecipes],
    ["ironboard", IronBoardRecipes],
    ["fryingpan", FryingPanRecipes],
    ["stew", StewRecipes],
    ["deepstew", DeepStewRecipes],
    ["frystew", FryStewRecipes],
    ["mixer", MixerRecipes],
    ["ovenrange", OvenRecipes],
    ["ricecooker", RiceCookerRecipes],
    ["steamer", SteamerRecipes],
    ["fermentationmachine", FermentationMachineRecipes],
    ["shavedicemachine", ShavedIceMachineRecipes],
];

function entry(key: string, recipe: any, station?: string): IndustrialCatalogEntry | undefined {
    if (!recipe || typeof recipe !== "object" || !recipe.result || !recipe.ingredients) return undefined;
    if (Object.keys(recipe.ingredients).length === 0) return undefined;
    return {
        key,
        station,
        ingredients: recipe.ingredients,
        result: recipe.result,
        requiredLevel: Math.max(1, Number(recipe.requiredLevel) || 1),
        name: typeof recipe.name === "string" ? recipe.name : undefined,
    };
}

function build(kind: IndustrialKind): Map<string, IndustrialCatalogEntry> {
    const map = new Map<string, IndustrialCatalogEntry>();
    const add = (value: IndustrialCatalogEntry | undefined) => { if (value) map.set(value.key, value); };
    if (kind === "forge") {
        for (const [id, recipe] of Object.entries(FurnaceRecipes as Record<string, any>)) add(entry(id, recipe));
    } else if (kind === "reactor") {
        for (const [id, recipe] of Object.entries(ChemistryRecipes as Record<string, any>)) add(entry(id, recipe));
    } else {
        for (const [station, table] of COOKING_TABLES) {
            for (const [id, recipe] of Object.entries(table)) add(entry(`${station}:${id}`, recipe, station));
        }
    }
    return map;
}

const cache = new Map<IndustrialKind, Map<string, IndustrialCatalogEntry>>();

export function industrialCatalog(kind: IndustrialKind): Map<string, IndustrialCatalogEntry> {
    let map = cache.get(kind);
    if (!map) {
        map = build(kind);
        cache.set(kind, map);
    }
    return map;
}

export function industrialRecipe(kind: IndustrialKind, key: string | undefined): IndustrialCatalogEntry | undefined {
    return key ? industrialCatalog(kind).get(key) : undefined;
}
