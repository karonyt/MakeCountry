import { EntityComponentTypes, EquipmentSlot, ItemComponentTypes, Player, system, world, type Container, type ItemStack } from "@minecraft/server";
import { getArtisanQuality } from "@/domain/professions/artisan-quality.js";
import { captureHunterCombatLock } from "@/plugins/karoearth/transfer-hunter-combat.js";
import { CheckPermissionFromLocation } from "@/shared/utils/minecraft.js";

// Everyday consumables made from surplus gold, copper, redstone, diamond,
// flint and netherite (2026-11-18). Each use consumes one item.
// Artisan quality (F=0 … KARON=12) scales every tool (2026-11-18 運営指示).
interface EffectSpec { readonly id: string; readonly amplifier: number; readonly maxAmplifier: number; readonly ticks: number; }
const EFFECT_TOOLS: Readonly<Record<string, readonly EffectSpec[]>> = {
    "mc:redstone_accelerator": [{ id: "speed", amplifier: 1, maxAmplifier: 2, ticks: 12000 }, { id: "haste", amplifier: 0, maxAmplifier: 2, ticks: 12000 }],
    // Resistance stops at II so a top-quality charm cannot make PvP/war damage negligible.
    "mc:diamond_ward_charm": [{ id: "fire_resistance", amplifier: 0, maxAmplifier: 0, ticks: 12000 }, { id: "resistance", amplifier: 0, maxAmplifier: 1, ticks: 12000 }],
    "mc:copper_spring": [{ id: "jump_boost", amplifier: 1, maxAmplifier: 2, ticks: 12000 }],
    "mc:gold_night_goggles": [{ id: "night_vision", amplifier: 0, maxAmplifier: 0, ticks: 24000 }],
    "mc:conduit_lamp": [{ id: "conduit_power", amplifier: 0, maxAmplifier: 0, ticks: 12000 }],
};
const MAGNET = "mc:gold_magnet", REPAIR = "mc:netherite_repair_kit";
export const EVERYDAY_TOOL_IDS: ReadonlySet<string> = new Set([...Object.keys(EFFECT_TOOLS), MAGNET, REPAIR]);
const ARMOR_SLOTS = [EquipmentSlot.Head, EquipmentSlot.Chest, EquipmentSlot.Legs, EquipmentSlot.Feet, EquipmentSlot.Offhand] as const;
const lastUse = new Map<string, number>();

const clampQuality = (quality: number) => Math.max(0, Math.min(12, Number.isFinite(quality) ? Math.floor(quality) : 0));
/** Duration +5% per quality step (KARON = 1.6x). */
export function everydayEffectTicks(ticks: number, quality: number): number {
    return Math.round(ticks * (1 + clampQuality(quality) * 0.05));
}
/** One level stronger from SSS (8), another at KARON (12), never above the effect's cap. */
export function everydayEffectAmplifier(spec: Pick<EffectSpec, "amplifier" | "maxAmplifier">, quality: number): number {
    const q = clampQuality(quality);
    return Math.min(spec.maxAmplifier, spec.amplifier + (q >= 8 ? 1 : 0) + (q >= 12 ? 1 : 0));
}
/** Fraction of maximum durability restored per item: 40% at F, +5% per step, full at KARON. */
export function everydayRepairFraction(quality: number): number {
    return Math.min(1, 0.4 + clampQuality(quality) * 0.05);
}
/** Magnet reach 8 + quality blocks (20 at KARON), up to 32 + 8 x quality entities (128 at KARON). */
export function everydayMagnetReach(quality: number): { radius: number; limit: number } {
    const q = clampQuality(quality);
    return { radius: 8 + q, limit: 32 + q * 8 };
}
export function everydayEffectNeeded(current: { amplifier: number; duration: number } | undefined, amplifier: number, ticks: number): boolean {
    return !current || current.amplifier < amplifier || current.amplifier === amplifier && current.duration < ticks;
}

function consumeHeld(container: Container, slot: number, typeId: string): boolean {
    const held = container.getItem(slot);
    if (!held || held.typeId !== typeId || held.lockMode !== "none") return false;
    if (held.amount > 1) { held.amount -= 1; container.setItem(slot, held); }
    else container.setItem(slot, undefined);
    return true;
}

function repairable(item: ItemStack | undefined) {
    // Same rule as the portable repair kit: forged/custom tools keep their own repair policy.
    // The redstone drill (2026-11-18) is the one custom tool this kit also repairs.
    if (!item || !(item.typeId.startsWith("minecraft:") || item.typeId === "mc:redstone_drill_pickaxe") || item.lockMode !== "none") return undefined;
    const durability = item.getComponent(ItemComponentTypes.Durability);
    return durability && durability.maxDurability > 0 && durability.damage > 0 ? durability : undefined;
}

function useRepairKit(player: Player, container: Container, slot: number, quality: number): void {
    const fraction = everydayRepairFraction(quality);
    const equippable = player.getComponent(EntityComponentTypes.Equippable);
    const restore = (item: ItemStack) => {
        const durability = repairable(item)!;
        durability.damage -= Math.min(durability.damage, Math.max(1, Math.floor(durability.maxDurability * fraction)));
    };
    const hotbar = [...Array(Math.min(9, container.size)).keys()].filter(i => i !== slot && repairable(container.getItem(i)));
    const worn = ARMOR_SLOTS.filter(equipment => repairable(equippable?.getEquipment(equipment)));
    if (!hotbar.length && !worn.length) { player.sendMessage("§7ホットバーと装備に、修理できるバニラの道具・防具がありません。"); return; }
    if (!consumeHeld(container, slot, REPAIR)) { player.sendMessage("§7所持品がロック中か利用できません。"); return; }
    for (const i of hotbar) { const item = container.getItem(i)!; restore(item); container.setItem(i, item); }
    for (const equipment of worn) { const item = equippable!.getEquipment(equipment)!; restore(item); equippable!.setEquipment(equipment, item); }
    player.sendMessage(`§a[万能修理] ${hotbar.length + worn.length}個の道具・防具を修理しました。`);
}

function useMagnet(player: Player, container: Container, slot: number, quality: number): void {
    const { radius, limit } = everydayMagnetReach(quality);
    const dimension = player.dimension, origin = player.location, allowed = new Map<string, boolean>();
    const canPull = (x: number, z: number) => {
        const key = `${Math.floor(x / 16)},${Math.floor(z / 16)}`;
        if (!allowed.has(key)) allowed.set(key, !CheckPermissionFromLocation(player, x, z, dimension.id, "openContainer"));
        return allowed.get(key)!;
    };
    const targets = [
        ...dimension.getEntities({ type: "minecraft:item", location: origin, maxDistance: radius }),
        ...dimension.getEntities({ type: "minecraft:xp_orb", location: origin, maxDistance: radius }),
    ].filter(entity => entity.isValid && canPull(entity.location.x, entity.location.z)).slice(0, limit);
    // The player's own spot must allow it too, so items cannot be dragged out of a protected area.
    if (!targets.length || !canPull(origin.x, origin.z)) { player.sendMessage("§7近くに引き寄せられる落とし物がありません。"); return; }
    if (!consumeHeld(container, slot, MAGNET)) { player.sendMessage("§7所持品がロック中か利用できません。"); return; }
    let moved = 0;
    for (const entity of targets) {
        try { if (entity.isValid) { entity.teleport(origin, { dimension }); moved++; } } catch { /* Unloaded or already picked up. */ }
    }
    try { dimension.playSound("random.orb", origin, { volume: 0.6, pitch: 0.8 }); } catch {}
    player.sendMessage(`§e[金の磁石] 落とし物${moved}個を引き寄せました。`);
}

function useEffectTool(player: Player, container: Container, slot: number, typeId: string, quality: number): void {
    const ticks = (spec: EffectSpec) => everydayEffectTicks(spec.ticks, quality);
    const effects = EFFECT_TOOLS[typeId].filter(spec => everydayEffectNeeded(player.getEffect(spec.id), everydayEffectAmplifier(spec, quality), ticks(spec)));
    if (!effects.length) { player.sendMessage("§7同等以上の効果が十分に残っています。"); return; }
    if (!consumeHeld(container, slot, typeId)) { player.sendMessage("§7所持品がロック中か利用できません。"); return; }
    for (const spec of effects) player.addEffect(spec.id, ticks(spec), { amplifier: everydayEffectAmplifier(spec, quality), showParticles: false });
    player.sendMessage("§b[道具使用] 効果を得ました。");
}

export function useEverydayTool(player: Player, typeId: string): void {
    if (!EVERYDAY_TOOL_IDS.has(typeId) || !player.isValid) return;
    if (player.hasTag("status:loading") || player.hasTag("status:transferring")) return;
    if (lastUse.get(player.id) === system.currentTick) return;
    lastUse.set(player.id, system.currentTick);
    if (captureHunterCombatLock(player) !== undefined) { player.sendMessage("§7通常PvP中・終了後30秒間は使用できません。"); return; }
    const container = player.getComponent(EntityComponentTypes.Inventory)?.container;
    const slot = player.selectedSlotIndex, held = container?.getItem(slot);
    if (!container || held?.typeId !== typeId) return;
    const quality = getArtisanQuality(held);
    if (typeId === REPAIR) useRepairKit(player, container, slot, quality);
    else if (typeId === MAGNET) useMagnet(player, container, slot, quality);
    else useEffectTool(player, container, slot, typeId, quality);
}

world.afterEvents.itemUse.subscribe(event => {
    if (event.source instanceof Player) useEverydayTool(event.source, event.itemStack.typeId);
});
world.afterEvents.playerLeave.subscribe(event => { lastUse.delete(event.playerId); });
