import { Direction, GameMode, ItemStack, system, world, type Block, type Player } from '@minecraft/server';
import { PLACEABLE_FOOD_BLOCKS } from '@/content/food-catalog/generated.js';
import { CheckPermissionFromLocation } from '@/shared/utils/minecraft.js';
import { addItemsExactly } from '@/shared/minecraft/inventory-delivery.js';
import { restorePortableItem, serializePortableItem } from '@/shared/minecraft/portable-item-codec.js';
import { isGateBlockProtected } from '@/shared/integration/standalone.js';

/**
 * 料理を地面に置く・拾う（2026-11-24 運営の依頼）。
 * - スニークしながらブロックの上面を使うと、持っている料理を 1 つ置く。立ったまま使えば普通に食べる。
 * - 置いた料理を壊すと、置いたときの名前・説明（品質・隠し味など）のまま持ち物へ戻る（いっぱいなら足元に落ちる）。
 * - 中身はブロックの dynamic_properties に保存する（packaging と同じ作り）。
 */
const SHELL = 'mc:placed_food_item';
const blockToItem = new Map<string, string>(Object.entries(PLACEABLE_FOOD_BLOCKS).map(([item, block]) => [block, item]));

interface BlockProperties { get(key: string): unknown; set(key: string, value: string | undefined): void }
function properties(block: Block): BlockProperties | undefined {
    return block.getComponent('minecraft:dynamic_properties') as unknown as BlockProperties | undefined;
}

export function isPlacedFood(typeId: string) {
    return blockToItem.has(typeId);
}

function encode(item: ItemStack): string {
    // 名前・説明・dynamic property まで丸ごと（包装と同じ書き方）
    return JSON.stringify(serializePortableItem(item));
}

function decode(block: Block): ItemStack | undefined {
    const itemId = blockToItem.get(block.typeId);
    if (!itemId) return undefined;
    const item = new ItemStack(itemId, 1);
    const raw = properties(block)?.get(SHELL);
    if (typeof raw !== 'string') return item;      // コマンドで置いたものなど
    try {
        const restored = restorePortableItem(JSON.parse(raw)) as ItemStack | undefined;
        if (restored && restored.typeId === itemId) {
            restored.amount = 1;
            return restored;
        }
    } catch { /* 壊れた記録は素の料理として返す */ }
    return item;
}

function denied(player: Player, block: Block, permission: 'place' | 'break') {
    return !player.isValid || player.dimension.id !== block.dimension.id
        || isGateBlockProtected(block.dimension, block.location)
        || CheckPermissionFromLocation(player, block.x, block.z, block.dimension.id, permission);
}

function place(player: Player, below: Block, slot: number, held: ItemStack) {
    const mode = player.getGameMode();
    if (mode === GameMode.Adventure || mode === GameMode.Spectator) return;
    const blockId = PLACEABLE_FOOD_BLOCKS[held.typeId];
    const target = below.above();
    if (!blockId || !target || !target.isAir) return;
    if (!below.isSolid) return;
    if (denied(player, target, 'place')) {
        player.sendMessage({ translate: 'food.placed.denied' });
        return;
    }
    const inv = player.getComponent('inventory')?.container;
    const current = inv?.getItem(slot);
    if (!inv || !current || current.typeId !== held.typeId || current.amount < 1) return;
    const one = current.clone();
    one.amount = 1;
    const shell = encode(one);
    target.setType(blockId);
    try {
        properties(target)?.set(SHELL, shell);
    } catch (error) {
        target.setType('minecraft:air');
        console.warn('[PlacedFood] save failed', error);
        return;
    }
    if (player.getGameMode() !== GameMode.Creative) {
        if (current.amount <= 1) inv.setItem(slot, undefined);
        else {
            current.amount -= 1;
            inv.setItem(slot, current);
        }
    }
    target.dimension.playSound('dig.wood', target.center(), { volume: 0.6, pitch: 1.4 });
}

function pickup(player: Player, block: Block) {
    if (!block.isValid || !isPlacedFood(block.typeId)) return;
    if (denied(player, block, 'break')) {
        player.sendMessage({ translate: 'food.placed.denied' });
        return;
    }
    const item = decode(block);
    if (!item) return;
    const location = block.center();
    block.setType('minecraft:air');
    if (player.getGameMode() === GameMode.Creative) return;
    const inv = player.getComponent('inventory')?.container;
    if (!inv || !addItemsExactly(inv, [item])) block.dimension.spawnItem(item, location);
}

world.beforeEvents.playerInteractWithBlock.subscribe((event) => {
    const item = event.itemStack;
    if (!event.isFirstEvent || !item || !PLACEABLE_FOOD_BLOCKS[item.typeId]) return;
    if (!event.player.isSneaking || event.blockFace !== Direction.Up) return;
    // 冒険・観戦モード (ロビーなど) では置かない。置けても本人が壊せず残ってしまう (2026-12-07 #1513)。そのまま食べる動きに任せる
    const mode = event.player.getGameMode();
    if (mode === GameMode.Adventure || mode === GameMode.Spectator) return;
    event.cancel = true;
    const { player, block } = event;
    const slot = player.selectedSlotIndex;
    const held = item.clone();
    system.run(() => {
        try { place(player, block, slot, held); }
        catch (error) { console.warn('[PlacedFood] place', error); }
    });
});

world.beforeEvents.playerBreakBlock.subscribe((event) => {
    if (!isPlacedFood(event.block.typeId)) return;
    const alreadyDenied = event.cancel;
    event.cancel = true;
    if (alreadyDenied) return;
    const { player, block } = event;
    system.run(() => {
        try { pickup(player, block); }
        catch (error) { console.warn('[PlacedFood] pickup', error); }
    });
});
