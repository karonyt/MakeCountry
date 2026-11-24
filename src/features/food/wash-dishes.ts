import { FluidType, GameMode, ItemStack, system, world, type Player } from '@minecraft/server';
import { addItemsExactly } from '@/shared/minecraft/inventory-delivery.js';

/**
 * 汚れた皿・汚れたお椀を水で洗う（2026-11-24 運営の依頼）。
 * - 水（水源・流れている水）に向けて使う: 手に持っている枚数ぶんを全部洗う。水は減らない。
 * - 水の入った大釜に使う: 1 回で 1 枚。大釜の水は減らない（洗い物で減ると面倒なため）。
 * 作業台でも「汚れた皿 + 水バケツ」で洗える（recipes/catalog/wash_*.json）。
 */
const CLEAN: Record<string, string> = {
    'mc:dirty_plate': 'mc:plate',
    'mc:dirty_bowl': 'minecraft:bowl',
};

function wash(player: Player, slot: number, typeId: string, all: boolean) {
    const inv = player.getComponent('inventory')?.container;
    const current = inv?.getItem(slot);
    const clean = CLEAN[typeId];
    if (!inv || !current || current.typeId !== typeId || !clean) return;
    const n = all ? current.amount : 1;
    if (n >= current.amount) inv.setItem(slot, undefined);
    else {
        current.amount -= n;
        inv.setItem(slot, current);
    }
    const out = new ItemStack(clean, n);
    if (!addItemsExactly(inv, [out])) player.dimension.spawnItem(out, player.location);
    player.dimension.playSound('bucket.empty_water', player.location, { volume: 0.5, pitch: 1.3 });
    player.onScreenDisplay.setActionBar({ translate: 'food.wash.done', with: [String(n)] });
}

// 水の入った大釜
world.beforeEvents.playerInteractWithBlock.subscribe((event) => {
    const item = event.itemStack;
    if (!event.isFirstEvent || !item || !CLEAN[item.typeId]) return;
    if (event.block.typeId !== 'minecraft:cauldron') return;
    const fluid = event.block.getComponent('minecraft:fluid_container');
    if (!fluid || fluid.fillLevel <= 0 || fluid.getFluidType() !== FluidType.Water) return;
    event.cancel = true;
    const { player } = event;
    const slot = player.selectedSlotIndex;
    const typeId = item.typeId;
    system.run(() => {
        try { wash(player, slot, typeId, false); }
        catch (error) { console.warn('[WashDishes] cauldron', error); }
    });
});

// 水に向けて使う
world.beforeEvents.itemUse.subscribe((event) => {
    const item = event.itemStack;
    if (!CLEAN[item.typeId]) return;
    const player = event.source;
    const typeId = item.typeId;
    const slot = player.selectedSlotIndex;
    system.run(() => {
        try {
            if (!player.isValid) return;
            const hit = player.getBlockFromViewDirection({ includeLiquidBlocks: true, maxDistance: 5 });
            const id = hit?.block.typeId;
            if (id !== 'minecraft:water' && id !== 'minecraft:flowing_water') return;
            if (player.getGameMode() === GameMode.Spectator) return;
            wash(player, slot, typeId, true);
        } catch (error) { console.warn('[WashDishes] water', error); }
    });
});
