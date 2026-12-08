import { ItemStack, Player } from "@minecraft/server";

function normalizeRecipeResultEntry(result: any) {
    if (typeof result === "string") {
        return { id: result, count: 1 };
    }

    return {
        id: result.id,
        count: result.count ?? 1
    };
}

// 結果が配列のレシピ(鶏がらスープ+コップなど)は、先頭が料理そのもの、2つ目以降が戻ってくる器などの副産物 (2026-11-25 #1454)
export function resolveRecipeResult(result: any) {
    return normalizeRecipeResultEntry(Array.isArray(result) ? result[0] : result);
}

export function resolveRecipeByproducts(result: any, quantity: number) {
    if (!Array.isArray(result)) return [];
    return result.slice(1).map(normalizeRecipeResultEntry).map((entry) => ({ id: entry.id, count: entry.count * quantity }));
}

export function giveRecipeByproducts(player: Player, byproducts: { id: string, count: number }[] | undefined) {
    const inv = player.getComponent("inventory")?.container;
    for (const byproduct of byproducts ?? []) {
        for (const item of createResultStacks(byproduct.id, byproduct.count)) {
            const leftover = inv?.addItem(item) ?? item;
            if (leftover) player.dimension.spawnItem(leftover, player.location);
        }
    }
}

export function createResultStacks(id: any, count: any) {
    const stacks = [];

    while (count > 0) {
        const stack = new ItemStack(id);
        const stackSize = Math.min(stack.maxAmount, count);
        stack.amount = stackSize;
        stacks.push(stack);
        count -= stackSize;
    }

    return stacks;
}
