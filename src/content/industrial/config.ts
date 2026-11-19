/**
 * 工業（自動生産機）の設定。
 *
 * - 鍛冶・化学の既存レシピをそのまま使い、出来上がりの品質は F に固定する。
 * - お金と職業経験値は入らない。
 * - 生産は毎 tick 動かさず、開いたとき・近くで見ている間に経過時間からまとめて計算する。
 */

export type IndustrialKind = "forge" | "reactor" | "kitchen";
export const INDUSTRIAL_KINDS: readonly IndustrialKind[] = ["forge", "reactor", "kitchen"];

export const INDUSTRIAL_MACHINES = {
    forge: {
        kind: "forge",
        block: "mc:industrial_forge",
        entity: "mc:industrial_forge_core",
        job: "blacksmith",
    },
    reactor: {
        kind: "reactor",
        block: "mc:industrial_reactor",
        entity: "mc:industrial_reactor_core",
        job: "chemist",
    },
    kitchen: {
        kind: "kitchen",
        block: "mc:industrial_kitchen",
        entity: "mc:industrial_kitchen_core",
        job: "chef",
    },
} as const;

export const INDUSTRIAL_BLOCK_IDS: readonly string[] = INDUSTRIAL_KINDS.map((kind) => INDUSTRIAL_MACHINES[kind].block);
export const INDUSTRIAL_ENTITY_IDS: readonly string[] = INDUSTRIAL_KINDS.map((kind) => INDUSTRIAL_MACHINES[kind].entity);

export function industrialKindFromBlock(typeId: string): IndustrialKind | undefined {
    return INDUSTRIAL_KINDS.find((kind) => INDUSTRIAL_MACHINES[kind].block === typeId);
}

export function industrialKindFromEntity(typeId: string): IndustrialKind | undefined {
    return INDUSTRIAL_KINDS.find((kind) => INDUSTRIAL_MACHINES[kind].entity === typeId);
}

/** 1 回の生産にかかる時間。 */
/** 1 回あたりの基本時間。実際の時間はレシピの解放レベル × これ（運営指定 11/19: Lv×5 秒）。 */
export const INDUSTRIAL_SECONDS_PER_LEVEL = 5;
export const INDUSTRIAL_CYCLE_MS = INDUSTRIAL_SECONDS_PER_LEVEL * 1000;
/** レシピ 1 回にかかる時間（ミリ秒）。解放レベル × 5 秒。 */
export function industrialCycleMs(requiredLevel: number | undefined): number {
    return Math.max(1, Math.floor(Number(requiredLevel) || 1)) * INDUSTRIAL_CYCLE_MS;
}
/** 放置している間に進む時間の上限（開いた時点から数えて最大 12 時間分）。 */
export const INDUSTRIAL_OFFLINE_CAP_MS = 12 * 60 * 60 * 1000;
/** 出来上がった品を機械の中に貯めておける上限（個数）。超えると止まる。 */
export const INDUSTRIAL_OUTPUT_BUFFER_LIMIT = 27 * 64;
/** 1 人が置ける台数（鯖ごと）。 */
export const INDUSTRIAL_MACHINES_PER_PLAYER = 10;
/** 投入の記録を何件まで残すか。 */
export const INDUSTRIAL_LOG_LIMIT = 40;

/**
 * 燃料 1 個で何回生産できるか。
 * 木炭 < マグマブロック < マナ石 < 石炭 ≪ 工業燃料（石油から化学で作る。桁違い）
 */
export const INDUSTRIAL_FUELS: Readonly<Record<string, number>> = {
    "minecraft:charcoal": 1,
    "minecraft:magma": 2,
    "mc:mana_stone": 3,
    "minecraft:coal": 4,
    "mc:industrial_fuel": 64,
};

export const INDUSTRIAL_FUEL_ORDER: readonly string[] = [
    "minecraft:charcoal",
    "minecraft:magma",
    "mc:mana_stone",
    "minecraft:coal",
    "mc:industrial_fuel",
];

/* ===== コンテナの並び（27 枠） =====
 * 画面はバニラと同じ 9×3 の格子で出す（格子なら番号が確実に振られる）。番号 = 行×9＋列。
 *   列0〜2: 投入口 / 列3・5: 埋め草 / 列4: 上から 進み具合・炎・燃料口 / 列6〜8: 取り出し口
 */
export const SLOT_INPUTS: readonly number[] = [0, 1, 2, 9, 10, 11, 18, 19, 20];
export const SLOT_FUEL = 22;
export const SLOT_PROGRESS = 4;
export const SLOT_FLAME = 13;
export const SLOT_OUTPUTS: readonly number[] = [6, 7, 8, 15, 16, 17, 24, 25, 26];
export const SLOT_FILLERS: readonly number[] = [3, 5, 12, 14, 21, 23];
export const INDUSTRIAL_CONTAINER_SIZE = 27;

/** 画面の表示用アイテム（取り出せない）。 */
export const PROGRESS_FRAMES = 9; // 0..8
export const FLAME_FRAMES = 5; // 0..4
export const progressItemId = (frame: number) => `mc:industrial_gauge_progress_${frame}`;
export const flameItemId = (frame: number) => `mc:industrial_gauge_flame_${frame}`;
export const FILLER_ITEM_ID = "mc:industrial_gauge_blank";

export const INDUSTRIAL_GAUGE_IDS: readonly string[] = [
    ...Array.from({ length: PROGRESS_FRAMES }, (_, i) => progressItemId(i)),
    ...Array.from({ length: FLAME_FRAMES }, (_, i) => flameItemId(i)),
    FILLER_ITEM_ID,
];

export function isIndustrialGauge(typeId: string | undefined): boolean {
    return typeof typeId === "string" && typeId.startsWith("mc:industrial_gauge_");
}

/** 燃料の残り（回数）を炎の段階 0..4 にする。 */
export function flameFrame(fuelCycles: number): number {
    if (fuelCycles <= 0) return 0;
    if (fuelCycles < 4) return 1;
    if (fuelCycles < 16) return 2;
    if (fuelCycles < 64) return 3;
    return 4;
}

export function progressFrame(progressMs: number, running: boolean, cycleMs = INDUSTRIAL_CYCLE_MS): number {
    if (!running) return 0;
    const ratio = Math.max(0, Math.min(1, progressMs / cycleMs));
    return Math.min(PROGRESS_FRAMES - 1, Math.floor(ratio * (PROGRESS_FRAMES - 1)) + 1);
}

export const INDUSTRIAL_ITEM_TEXTURES: Readonly<Record<string, string>> = {
    "mc:industrial_forge": "textures/blocks/industrial/industrial_forge_front",
    "mc:industrial_reactor": "textures/blocks/industrial/industrial_reactor_front",
    "mc:industrial_kitchen": "textures/blocks/industrial/industrial_kitchen_front",
    "mc:industrial_fuel": "textures/items/industrial/industrial_fuel",
};
