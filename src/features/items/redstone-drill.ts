import { EntityComponentTypes, ItemComponentTypes, Player, system, world, type Container, type ItemStack, type RawMessage, type Vector3 } from "@minecraft/server";
import { getArtisanQuality } from "@/domain/professions/artisan-quality.js";
import { CheckPermissionFromLocation } from "@/shared/utils/minecraft.js";
import { addLog } from "@/plugins/karoearth/server-net.js";
import config from "@/config/server.js";
import { isGateBlockProtected } from "../../../../karoearth/src/solo-leveling/gates/gate-block-protection-query.js";

// Redstone drill (2026-11-18 要望「整地が楽になる採掘アイテムをコスト激重で」).
// - Mines 3x3 facing the player; sneaking mines only the targeted block.
// - Every mined block uses 1 fuel. Fuel is refilled with conductive paste by
//   right-clicking the drill; better paste gives more fuel. Fuel is shown in Lore.
// - Durability wears per mined block; drill quality raises the tank and saves wear.
export const DRILL_ID = "mc:redstone_drill_pickaxe";
const PASTE_ID = "mc:redstone_paste";
const FUEL_PROPERTY = "mc:drill_fuel";
const FUEL_LORE_KEY = "mc.drill.fuel";

// Only natural terrain is mined around the target, so builds, containers and
// valuables are never swept up. Modded ores are left out because some of them
// drop through scripts that only run on a normal player break.
const NATURAL_BLOCKS: ReadonlySet<string> = new Set([
    "stone", "deepslate", "granite", "diorite", "andesite", "tuff", "calcite", "dripstone_block", "smooth_basalt",
    "dirt", "coarse_dirt", "grass_block", "podzol", "mycelium", "rooted_dirt", "mud", "clay", "gravel", "sand", "red_sand",
    "sandstone", "red_sandstone", "terracotta", "netherrack", "end_stone", "blackstone", "basalt", "soul_sand", "soul_soil", "magma",
    "coal_ore", "iron_ore", "copper_ore", "gold_ore", "redstone_ore", "lit_redstone_ore", "lapis_ore", "diamond_ore", "emerald_ore",
    "deepslate_coal_ore", "deepslate_iron_ore", "deepslate_copper_ore", "deepslate_gold_ore", "deepslate_redstone_ore",
    "lit_deepslate_redstone_ore", "deepslate_lapis_ore", "deepslate_diamond_ore", "deepslate_emerald_ore",
    "nether_gold_ore", "quartz_ore",
].map(id => `minecraft:${id}`));

const clampQuality = (quality: number) => Math.max(0, Math.min(12, Number.isFinite(quality) ? Math.floor(quality) : 0));
/** Fuel tank: 2000 at F, +200 per quality step (4400 at KARON). */
export function drillFuelCapacity(drillQuality: number): number {
    return 2000 + clampQuality(drillQuality) * 200;
}
/** Fuel per conductive paste: 16 at F, +4 per quality step (64 at KARON). */
export function pasteFuelValue(pasteQuality: number): number {
    return 16 + clampQuality(pasteQuality) * 4;
}
/** Chance that a mined block does not wear the drill: 5% per quality step (60% at KARON). */
export function drillWearSaveChance(drillQuality: number): number {
    return clampQuality(drillQuality) * 0.05;
}
export function isDrillNaturalBlock(typeId: string): boolean {
    return NATURAL_BLOCKS.has(typeId);
}
/** The eight neighbours on the plane facing the player's view. */
export function drillNeighbourOffsets(view: Vector3): Vector3[] {
    const ax = Math.abs(view.x), ay = Math.abs(view.y), az = Math.abs(view.z);
    const offsets: Vector3[] = [];
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
        if (a === 0 && b === 0) continue;
        if (ay >= ax && ay >= az) offsets.push({ x: a, y: 0, z: b });
        else if (ax >= az) offsets.push({ x: 0, y: a, z: b });
        else offsets.push({ x: a, y: b, z: 0 });
    }
    return offsets;
}

export function getDrillFuel(item: ItemStack): number {
    const value = item.getDynamicProperty(FUEL_PROPERTY);
    return typeof value === "number" && Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
}

function setDrillFuel(item: ItemStack, fuel: number, capacity: number): void {
    item.setDynamicProperty(FUEL_PROPERTY, fuel);
    // Keep the artisan quality line and any other Lore; replace only the fuel line.
    const others = item.getRawLore().filter(line => (line as RawMessage).translate !== FUEL_LORE_KEY);
    item.setLore([...others, { translate: FUEL_LORE_KEY, with: [String(fuel), String(capacity)] }]);
}

function heldDrill(player: Player): { container: Container; slot: number; item: ItemStack } | undefined {
    const container = player.getComponent(EntityComponentTypes.Inventory)?.container;
    const slot = player.selectedSlotIndex;
    const item = container?.getItem(slot);
    return container && item?.typeId === DRILL_ID ? { container, slot, item } : undefined;
}

function logBreak(player: Player, typeId: string, location: Vector3): void {
    if (config.world == "dev") return;
    const date = new Date();
    date.setTime(date.getTime() - date.getTimezoneOffset() * 60 * 1000);
    void addLog({
        server: config.world,
        table: "break_logs",
        data: {
            player_name: `${player.name}`, block: typeId, x: location.x, y: location.y, z: location.z,
            dimension: `${player.dimension.id}`, timestamp: date.toISOString(),
        },
    });
}

function mineWithDrill(player: Player, center: Vector3): void {
    const held = heldDrill(player);
    if (!held) return;
    const { container, slot, item } = held;
    const quality = getArtisanQuality(item);
    const capacity = drillFuelCapacity(quality);
    let fuel = getDrillFuel(item);
    let mined = 1;
    if (!player.isSneaking) {
        const dimension = player.dimension;
        for (const offset of drillNeighbourOffsets(player.getViewDirection())) {
            if (fuel - mined <= 0) break;
            const location = { x: center.x + offset.x, y: center.y + offset.y, z: center.z + offset.z };
            let block;
            try { block = dimension.getBlock(location); } catch { continue; }
            if (!block || !NATURAL_BLOCKS.has(block.typeId)) continue;
            if (CheckPermissionFromLocation(player, location.x, location.z, dimension.id, "break")) continue;
            if (isGateBlockProtected(dimension, location)) continue;
            const typeId = block.typeId;
            try {
                // Drops as if mined with a plain netherite pickaxe (no Fortune/Silk Touch copies).
                dimension.runCommand(`loot spawn ${location.x} ${location.y} ${location.z} mine ${location.x} ${location.y} ${location.z} netherite_pickaxe`);
                block.setType("minecraft:air");
            } catch { continue; }
            logBreak(player, typeId, location);
            mined++;
        }
    }
    fuel = Math.max(0, fuel - mined);

    const durability = item.getComponent(ItemComponentTypes.Durability);
    if (durability) {
        const saveChance = drillWearSaveChance(quality);
        let wear = 0;
        for (let i = 0; i < mined; i++) if (Math.random() >= saveChance) wear++;
        if (durability.damage + wear >= durability.maxDurability) {
            container.setItem(slot, undefined);
            try { player.dimension.playSound("random.break", player.location); } catch {}
            return;
        }
        durability.damage += wear;
    }
    setDrillFuel(item, fuel, capacity);
    container.setItem(slot, item);
    if (fuel <= 0) player.sendMessage({ translate: "mc.drill.empty" });
}

function refuel(player: Player): void {
    const held = heldDrill(player);
    if (!held) return;
    const { container, slot, item } = held;
    const capacity = drillFuelCapacity(getArtisanQuality(item));
    let fuel = getDrillFuel(item);
    if (fuel >= capacity) { player.sendMessage({ translate: "mc.drill.full" }); return; }
    let used = 0;
    for (let i = 0; i < container.size && fuel < capacity; i++) {
        const stack = container.getItem(i);
        if (!stack || stack.typeId !== PASTE_ID || stack.lockMode !== "none") continue;
        const value = pasteFuelValue(getArtisanQuality(stack));
        let amount = stack.amount;
        while (amount > 0 && fuel < capacity) { amount--; used++; fuel = Math.min(capacity, fuel + value); }
        if (amount > 0) { stack.amount = amount; container.setItem(i, stack); }
        else container.setItem(i, undefined);
    }
    if (!used) { player.sendMessage({ translate: "mc.drill.no_paste" }); return; }
    // Re-read the drill: the loop above never touches its slot, but keep the write explicit.
    const drill = container.getItem(slot);
    if (!drill || drill.typeId !== DRILL_ID) return;
    setDrillFuel(drill, fuel, capacity);
    container.setItem(slot, drill);
    player.sendMessage({ translate: "mc.drill.refueled", with: [String(used), String(fuel), String(capacity)] });
}

system.beforeEvents.startup.subscribe(ev => {
    ev.itemComponentRegistry.registerCustomComponent("mc:drill", {
        onMineBlock: event => {
            if (event.source instanceof Player) mineWithDrill(event.source, event.block.location);
        },
    });
});

world.beforeEvents.playerBreakBlock.subscribe(ev => {
    if (ev.itemStack?.typeId !== DRILL_ID || getDrillFuel(ev.itemStack) > 0) return;
    ev.cancel = true;
    const player = ev.player;
    system.run(() => { if (player.isValid) player.sendMessage({ translate: "mc.drill.empty" }); });
});

const lastRefuel = new Map<string, number>();
world.afterEvents.itemUse.subscribe(event => {
    if (!(event.source instanceof Player) || event.itemStack.typeId !== DRILL_ID) return;
    const player = event.source;
    if (lastRefuel.get(player.id) === system.currentTick) return;
    lastRefuel.set(player.id, system.currentTick);
    refuel(player);
});
world.afterEvents.playerLeave.subscribe(event => { lastRefuel.delete(event.playerId); });
