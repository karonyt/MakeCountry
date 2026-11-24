import { Dimension, Entity, ItemStack, Player, RawMessage, Vector3, system, world } from "@minecraft/server";
import { JobLevel } from "@/domain/jobs/job-level.js";
import jobs_config from "@/config/jobs.js";

/** Quality of harvested crops. F is the most common and KARON is extremely rare. */
export const CROP_QUALITY_RANKS = ["F", "E", "D", "C", "B", "A", "S", "SS", "SSS", "LEGENDARY", "EXTRA", "IMPOSSIBLE", "KARON"] as const;
export type CropQualityRank = typeof CROP_QUALITY_RANKS[number];
export const CROP_QUALITY_KEY = "crop.lore.quality";

const LEVEL_WEIGHT = 0.75; // farmer level weighs most
const HOE_WEIGHT = 0.25;
const MAX_HOE_QUALITY = 12;
const MAX_NATURAL_DROP = 16; // carrots with Fortune III drop at most 8
const BASE_DECAY = 1.3;    // unskilled: each higher rank is ~0.27x as likely
const SKILL_DECAY = 0.85;  // max skill: each higher rank is ~0.64x as likely

/** 0..1: farmer level 75%, hoe quality 25%. */
export function cropSkill(farmerLevel: number, hoeQuality: number, maxLevel: number): number {
    const level = Math.min(1, Math.max(0, (Number(farmerLevel) || 0) / Math.max(1, maxLevel)));
    const hoe = Math.min(1, Math.max(0, (Number(hoeQuality) || 0) / MAX_HOE_QUALITY));
    return LEVEL_WEIGHT * level + HOE_WEIGHT * hoe;
}

/** Probability of each rank (sums to 1). F stays the most likely at every skill. */
export function cropQualityWeights(skill: number): number[] {
    const decay = BASE_DECAY - SKILL_DECAY * Math.min(1, Math.max(0, skill));
    const weights = CROP_QUALITY_RANKS.map((_, i) => Math.exp(-decay * i));
    const total = weights.reduce((a, b) => a + b, 0);
    return weights.map(w => w / total);
}

export function rollCropQuality(skill: number, random: () => number = Math.random): CropQualityRank {
    const weights = cropQualityWeights(skill);
    let r = random();
    for (let i = 0; i < weights.length; i++) {
        r -= weights[i];
        if (r < 0) return CROP_QUALITY_RANKS[i];
    }
    return CROP_QUALITY_RANKS[0];
}

export function cropQualityLore(rank: CropQualityRank): RawMessage[] {
    return [{ rawtext: [{ text: "§r§e" }, { translate: CROP_QUALITY_KEY, with: [rank] }] }];
}

/** Player setting (menu > settings > basic): do not grade harvested crops. */
export const CROP_QUALITY_OFF_PROPERTY = "isCropQualityOff";
export function isCropQualityOff(player: Player): boolean {
    try { return player.getDynamicProperty(CROP_QUALITY_OFF_PROPERTY) === "true"; } catch { return false; }
}

export function rollPlayerCropQuality(player: Player, hoeQuality: number): CropQualityRank {
    const level = new JobLevel(player, "farmer").getLevel();
    return rollCropQuality(cropSkill(level, hoeQuality, jobs_config.jobsLevelMax));
}

// Only grade item entities spawned around the break tick, so crops that were
// already lying on the ground (or thrown in) never get a quality.
const recentItemSpawns = new Map<string, number>();
world.afterEvents.entitySpawn.subscribe((ev) => {
    try {
        if (ev.entity.typeId === "minecraft:item") recentItemSpawns.set(ev.entity.id, system.currentTick);
    } catch { /* entity already gone */ }
});
system.runInterval(() => {
    const limit = system.currentTick - 40;
    for (const [id, tick] of recentItemSpawns) if (tick < limit) recentItemSpawns.delete(id);
}, 40);

function itemStackOf(entity: Entity): ItemStack | undefined {
    try { return entity.getComponent("minecraft:item")?.itemStack; } catch { return undefined; }
}

/** Grade freshly dropped crops (no lore) on the next tick by replacing the item entity. */
export function applyCropQualityToDrops(dimension: Dimension, blockLocation: Vector3, cropItemId: string, rank: CropQualityRank) {
    const breakTick = system.currentTick;
    const center = { x: blockLocation.x + 0.5, y: blockLocation.y + 0.5, z: blockLocation.z + 0.5 };
    system.run(() => {
        let entities: Entity[] = [];
        try { entities = dimension.getEntities({ type: "minecraft:item", location: center, maxDistance: 1.5 }); } catch { return; }
        for (const entity of entities) {
            const spawnedAt = recentItemSpawns.get(entity.id);
            if (spawnedAt === undefined || Math.abs(spawnedAt - breakTick) > 1) continue;
            const stack = itemStackOf(entity);
            if (!stack || stack.typeId !== cropItemId || stack.amount > MAX_NATURAL_DROP) continue;
            if (stack.nameTag || stack.getRawLore().length || stack.getDynamicPropertyIds().length) continue;
            recentItemSpawns.delete(entity.id);
            const graded = stack.clone();
            graded.setLore(cropQualityLore(rank));
            if (!entity.isValid) continue;
            let spawned: Entity | undefined;
            try { spawned = dimension.spawnItem(graded, entity.location); } catch { continue; }
            try { entity.remove(); } catch { try { spawned?.remove(); } catch { /* could not undo the copy */ } }
        }
    });
}
