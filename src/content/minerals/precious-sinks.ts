// Surplus gold, copper, redstone, diamond, flint, amethyst and netherite (2026-11-18): every forge and lab
// recipe accepts a precious additive/catalyst. They are listed first so a
// player who carries one uses it before the ordinary flux or catalyst; a
// player who does not carry one keeps the old behaviour.
export const PRECIOUS_FORGE_ADDITIVES: Readonly<Record<string, number>> = {
    "mc:netherite_temper": 8,
    "mc:diamond_grit": 6,
    "mc:gold_brazing_alloy": 4,
    "mc:calcined_flint": 3,
};

export const PRECIOUS_LAB_CATALYSTS: Readonly<Record<string, number>> = {
    "mc:gold_catalyst": 5,
    "mc:amethyst_resonator": 4,
};

function resultId(recipe: any): string | undefined {
    return typeof recipe.result === "string" ? recipe.result : recipe.result?.id;
}

function withPrecious<T extends Record<string, any>>(
    recipes: T,
    field: "additives" | "catalysts",
    limitField: "maxAdditives" | "maxCatalysts",
    extras: Readonly<Record<string, number>>,
): T {
    for (const recipe of Object.values(recipes)) {
        const current: Record<string, number> = recipe[field] ?? {};
        // Keep the old limit explicit so adding options never raises it.
        const limit = recipe[limitField] ?? Object.keys(current).length;
        if (limit <= 0) continue;
        const result = resultId(recipe);
        const added = Object.fromEntries(
            Object.entries(extras).filter(([id]) => id !== result && !(id in current)),
        );
        recipe[limitField] = limit;
        recipe[field] = { ...added, ...current };
    }
    return recipes;
}

export function withPreciousForgeAdditives<T extends Record<string, any>>(recipes: T): T {
    return withPrecious(recipes, "additives", "maxAdditives", PRECIOUS_FORGE_ADDITIVES);
}

export function withPreciousLabCatalysts<T extends Record<string, any>>(recipes: T): T {
    return withPrecious(recipes, "catalysts", "maxCatalysts", PRECIOUS_LAB_CATALYSTS);
}
