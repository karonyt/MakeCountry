/**
 * 自動生産機の計算（Minecraft の API を使わない部分）。
 * 経過時間から、作れた回数をまとめて計算する。
 */
import {
    INDUSTRIAL_CYCLE_MS,
    industrialCycleMs,
    INDUSTRIAL_FUELS,
    INDUSTRIAL_FUEL_ORDER,
    INDUSTRIAL_LOG_LIMIT,
    INDUSTRIAL_OFFLINE_CAP_MS,
    INDUSTRIAL_OUTPUT_BUFFER_LIMIT,
    type IndustrialKind,
} from "@/content/industrial/config.js";

export type IndustrialLogEntry = {
    /** 時刻（ms） */
    t: number;
    /** 入れた人の名前 */
    who: string;
    /** アイテム ID */
    item: string;
    /** 個数 */
    n: number;
    /** 入った先 */
    to: "stock" | "fuel";
};

export type IndustrialState = {
    v: 1;
    kind: IndustrialKind;
    owner: string;
    ownerName: string;
    recipe?: string;
    /** 最後に計算した時刻（ms） */
    last: number;
    /** 今の 1 回の進み具合（ms） */
    progress: number;
    /** 今燃えている燃料 1 個の残り（回数） */
    fuel: number;
    /** まだ燃やしていない燃料（ID -> 個数）。取り出せる */
    fuelItems: Record<string, number>;
    /** 吸い込んだ素材の在庫 */
    stock: Record<string, number>;
    /** 出来上がったが、まだ取り出し口に出していない品 */
    out: Record<string, number>;
    /** 作った回数の合計 */
    made: number;
    log: IndustrialLogEntry[];
    /** 機械が取り出し口に置いた品（枠番号 -> [ID, 個数]）。人が入れた品を見分けるため */
    placed: Record<string, [string, number]>;
    /** 使える人: public = その場所でコンテナを開ける権限がある人（初期値）/ owner = 持ち主だけ / list = 持ち主と指定した人 */
    access: IndustrialAccess;
    /** access が list のときに使える人（プレイヤー ID -> 名前） */
    shared: Record<string, string>;
};

export type IndustrialAccess = "public" | "owner" | "list";

export type IndustrialResult = string | { id: string; count?: number };

export type IndustrialRecipe = {
    ingredients?: Record<string, number>;
    result: IndustrialResult | readonly IndustrialResult[];
    requiredLevel?: number;
};

export type IndustrialStatus = "running" | "no_recipe" | "no_material" | "no_fuel" | "output_full";

export function newIndustrialState(kind: IndustrialKind, owner: string, ownerName: string, now: number): IndustrialState {
    return { v: 1, kind, owner, ownerName, last: now, progress: 0, fuel: 0, fuelItems: {}, stock: {}, out: {}, made: 0, log: [], placed: {}, access: "public", shared: {} };
}

function nonNegativeInteger(value: unknown): number {
    return typeof value === "number" && Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}

function countMap(value: unknown): Record<string, number> {
    const result: Record<string, number> = {};
    if (!value || typeof value !== "object") return result;
    for (const [key, amount] of Object.entries(value as Record<string, unknown>)) {
        const n = nonNegativeInteger(amount);
        if (n > 0 && typeof key === "string" && key.length > 0) result[key] = n;
    }
    return result;
}

export function parseIndustrialState(raw: unknown, kind: IndustrialKind): IndustrialState | undefined {
    if (typeof raw !== "string") return undefined;
    let data: any;
    try {
        data = JSON.parse(raw);
    } catch {
        return undefined;
    }
    if (!data || typeof data !== "object" || data.v !== 1 || typeof data.owner !== "string") return undefined;
    return {
        v: 1,
        kind,
        owner: data.owner,
        ownerName: typeof data.ownerName === "string" ? data.ownerName : "",
        recipe: typeof data.recipe === "string" ? data.recipe : undefined,
        last: typeof data.last === "number" && Number.isFinite(data.last) ? data.last : Date.now(),
        progress: Math.max(0, Math.min(INDUSTRIAL_OFFLINE_CAP_MS, Number(data.progress) || 0)),
        fuel: nonNegativeInteger(data.fuel),
        fuelItems: countMap(data.fuelItems),
        stock: countMap(data.stock),
        out: countMap(data.out),
        made: nonNegativeInteger(data.made),
        log: Array.isArray(data.log)
            ? data.log.filter((entry: any) => entry && typeof entry.item === "string" && typeof entry.who === "string")
                .slice(-INDUSTRIAL_LOG_LIMIT)
                .map((entry: any) => ({ t: Number(entry.t) || 0, who: entry.who, item: entry.item, n: nonNegativeInteger(entry.n), to: entry.to === "fuel" ? "fuel" : "stock" }))
            : [],
        placed: parsePlaced(data.placed),
        access: data.access === "owner" || data.access === "list" ? data.access : "public",
        shared: parseShared(data.shared),
    };
}

function parseShared(value: unknown): Record<string, string> {
    const result: Record<string, string> = {};
    if (!value || typeof value !== "object") return result;
    for (const [id, name] of Object.entries(value as Record<string, unknown>)) if (typeof name === "string") result[id] = name;
    return result;
}

function parsePlaced(value: unknown): Record<string, [string, number]> {
    const result: Record<string, [string, number]> = {};
    if (!value || typeof value !== "object") return result;
    for (const [slot, entry] of Object.entries(value as Record<string, unknown>)) {
        if (Array.isArray(entry) && typeof entry[0] === "string" && typeof entry[1] === "number") result[slot] = [entry[0], entry[1]];
    }
    return result;
}

/**
 * 取り出し口の枠を見て、人が入れた品かどうかを決める。
 * 機械が置いた品と違う種類、または置いたときより個数が増えていたら「人が入れた」。
 * 取り出して減った分は、記録を今の個数に合わせる。
 */
export function judgeOutputSlot(placed: [string, number] | undefined, current: { typeId: string; amount: number } | undefined): "empty" | "ok" | "foreign" {
    if (!current) return "empty";
    if (!placed || placed[0] !== current.typeId || current.amount > placed[1]) return "foreign";
    return "ok";
}

/** 出来上がる品の一覧。先頭が本命の品（料理の空き瓶などは 2 番目以降）。 */
export function resolveIndustrialResults(result: IndustrialRecipe["result"]): Array<{ id: string; count: number }> {
    const list: readonly IndustrialResult[] = Array.isArray(result) ? result : [result as IndustrialResult];
    return list
        .map((item) => typeof item === "string"
            ? { id: item, count: 1 }
            : { id: item.id, count: Math.max(1, Math.floor(item.count ?? 1)) })
        .filter((item) => typeof item.id === "string" && item.id.length > 0);
}

export function industrialResultCount(recipe: IndustrialRecipe): number {
    return resolveIndustrialResults(recipe.result).reduce((sum, item) => sum + item.count, 0);
}

export function recipeIngredients(recipe: IndustrialRecipe | undefined): Record<string, number> {
    return countMap(recipe?.ingredients ?? {});
}

export function outputTotal(state: IndustrialState): number {
    let total = 0;
    for (const n of Object.values(state.out)) total += n;
    return total;
}

export function hasIngredients(state: IndustrialState, recipe: IndustrialRecipe): boolean {
    const ingredients = recipeIngredients(recipe);
    const entries = Object.entries(ingredients);
    if (entries.length === 0) return false;
    return entries.every(([id, n]) => (state.stock[id] ?? 0) >= n);
}

export function industrialStatus(state: IndustrialState, recipe: IndustrialRecipe | undefined): IndustrialStatus {
    if (!recipe) return "no_recipe";
    if (!hasIngredients(state, recipe)) return "no_material";
    if (totalFuel(state) < 1) return "no_fuel";
    if (resolveIndustrialResults(recipe.result).length === 0) return "no_recipe";
    if (outputTotal(state) + industrialResultCount(recipe) > INDUSTRIAL_OUTPUT_BUFFER_LIMIT) return "output_full";
    return "running";
}

/**
 * 前回から今までの時間を進める。
 * 1 回分の時間がたつごとに、素材と燃料を 1 回分使い、出来上がりを out に足す。
 * 素材・燃料が切れたり、置き場がいっぱいになったら、その時点で止まる（途中の進みは捨てる）。
 */
export function advanceIndustrial(state: IndustrialState, recipe: IndustrialRecipe | undefined, now: number): number {
    let elapsed = Math.max(0, Math.min(INDUSTRIAL_OFFLINE_CAP_MS, now - state.last));
    state.last = now;
    let crafted = 0;
    while (true) {
        if (industrialStatus(state, recipe) !== "running" || !recipe) {
            state.progress = 0;
            break;
        }
        const need = Math.max(0, industrialCycleMs(recipe.requiredLevel) - state.progress);
        if (elapsed < need) {
            state.progress += elapsed;
            break;
        }
        elapsed -= need;
        state.progress = 0;
        for (const [id, n] of Object.entries(recipeIngredients(recipe))) {
            const left = (state.stock[id] ?? 0) - n;
            if (left > 0) state.stock[id] = left;
            else delete state.stock[id];
        }
        if (state.fuel < 1) igniteNextFuel(state);
        state.fuel -= 1;
        for (const [index, result] of resolveIndustrialResults(recipe.result).entries()) {
            const key = outputKey(result.id, index > 0);
            state.out[key] = (state.out[key] ?? 0) + result.count;
        }
        state.made += 1;
        crafted += 1;
    }
    return crafted;
}

/** 置き場の鍵。2 番目以降の品（空き瓶・バケツなど）は品質の説明を付けないので印を付ける。 */
export const PLAIN_OUTPUT_SUFFIX = "#plain";
export function outputKey(id: string, plain: boolean): string {
    return plain ? `${id}${PLAIN_OUTPUT_SUFFIX}` : id;
}
export function parseOutputKey(key: string): { id: string; plain: boolean } {
    return key.endsWith(PLAIN_OUTPUT_SUFFIX)
        ? { id: key.slice(0, -PLAIN_OUTPUT_SUFFIX.length), plain: true }
        : { id: key, plain: false };
}

/** 燃料の残り（回数）。燃えている分＋まだ燃やしていない燃料。 */
export function totalFuel(state: IndustrialState): number {
    let total = state.fuel;
    for (const [id, n] of Object.entries(state.fuelItems)) total += fuelValue(id) * n;
    return total;
}

/** 次の燃料を 1 個燃やす。燃費の悪い（安い）燃料から使う。 */
export function igniteNextFuel(state: IndustrialState): boolean {
    for (const id of INDUSTRIAL_FUEL_ORDER) {
        const n = state.fuelItems[id] ?? 0;
        if (n <= 0) continue;
        if (n > 1) state.fuelItems[id] = n - 1;
        else delete state.fuelItems[id];
        state.fuel += fuelValue(id);
        return true;
    }
    // 表に無い古い燃料（設定を変えた場合など）
    for (const id of Object.keys(state.fuelItems)) {
        const value = fuelValue(id);
        delete state.fuelItems[id];
        if (value > 0) {
            state.fuel += value;
            return true;
        }
    }
    return false;
}

export function fuelValue(typeId: string): number {
    return INDUSTRIAL_FUELS[typeId] ?? 0;
}

/**
 * 投入口に入った品を、在庫と燃料のどちらに入れるか。
 * - 燃料口: 燃料なら燃料。
 * - 素材口: 今のレシピの素材なら在庫。素材でなく燃料なら燃料。どちらでもなければ吸い込まない。
 */
export function absorbTarget(typeId: string, fromFuelSlot: boolean, recipe: IndustrialRecipe | undefined): "stock" | "fuel" | undefined {
    const isFuel = fuelValue(typeId) > 0;
    if (fromFuelSlot) return isFuel ? "fuel" : undefined;
    if (recipe && recipeIngredients(recipe)[typeId]) return "stock";
    if (isFuel) return "fuel";
    return undefined;
}

export function stockTotal(state: IndustrialState): number {
    let total = 0;
    for (const n of Object.values(state.stock)) total += n;
    return total;
}

/** 吸い込める数。素材・燃料とも上限なし（2026-11-19 運営の指示）。燃料でない品は燃料に入れない。 */
export function absorbableAmount(_state: IndustrialState, typeId: string, amount: number, to: "stock" | "fuel"): number {
    if (to === "fuel" && fuelValue(typeId) <= 0) return 0;
    return Math.max(0, amount);
}

export function applyAbsorb(state: IndustrialState, typeId: string, amount: number, to: "stock" | "fuel", who: string, now: number): void {
    if (amount <= 0) return;
    if (to === "fuel") state.fuelItems[typeId] = (state.fuelItems[typeId] ?? 0) + amount;
    else state.stock[typeId] = (state.stock[typeId] ?? 0) + amount;
    const last = state.log[state.log.length - 1];
    // 同じ人が同じ品を続けて入れたときは 1 件にまとめる（1 分以内）。
    if (last && last.who === who && last.item === typeId && last.to === to && now - last.t < 60_000) {
        last.n += amount;
        last.t = now;
    } else {
        state.log.push({ t: now, who, item: typeId, n: amount, to });
    }
    if (state.log.length > INDUSTRIAL_LOG_LIMIT) state.log.splice(0, state.log.length - INDUSTRIAL_LOG_LIMIT);
}

/** 置き場から取り出し口へ出す分を取る（1 回で最大 maxStacks 個の束）。 */
export function takeOutputs(state: IndustrialState, maxPerStack: (id: string) => number, freeSlots: number): Array<{ key: string; id: string; plain: boolean; amount: number }> {
    const taken: Array<{ key: string; id: string; plain: boolean; amount: number }> = [];
    for (const key of Object.keys(state.out).sort()) {
        const { id, plain } = parseOutputKey(key);
        while (freeSlots > 0 && (state.out[key] ?? 0) > 0) {
            const amount = Math.min(Math.max(1, maxPerStack(id)), state.out[key]);
            state.out[key] -= amount;
            if (state.out[key] <= 0) delete state.out[key];
            taken.push({ key, id, plain, amount });
            freeSlots--;
        }
        if (freeSlots <= 0) break;
    }
    return taken;
}

export function cyclesUntilEmpty(state: IndustrialState, recipe: IndustrialRecipe | undefined): number {
    if (!recipe) return 0;
    let cycles = totalFuel(state);
    for (const [id, n] of Object.entries(recipeIngredients(recipe))) {
        cycles = Math.min(cycles, Math.floor((state.stock[id] ?? 0) / n));
    }
    return Math.max(0, cycles);
}
