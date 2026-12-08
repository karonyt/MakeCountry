import { world } from "@minecraft/server";
import { DynamicProperties } from "@/shared/storage/dynamic-properties.js";

/**
 * 国・役職・区画グループの番号を配る (2026-12-02)。
 *
 * 次の番号はワールドの動的プロパティ (countryId / roleId / plotgroupId) にあり、
 * データ本体は Core にある。12/2 にワールドだけを 22:31 へ戻したとき数字も戻り、
 * 22:31〜1:16 に作られた国 319 と役職 1052〜1055 が、あとから作られた国に上書きされた。
 * そこで、配る番号がすでに使われていたら飛ばす。数字は戻さない (進めるだけ)。
 */
export type IdCounterKey = "countryId" | "roleId" | "plotgroupId";

const NAMESPACE: Record<IdCounterKey, string> = { countryId: "country", roleId: "role", plotgroupId: "plotgroup" };
const databases: Partial<Record<IdCounterKey, DynamicProperties>> = {};

function database(key: IdCounterKey): DynamicProperties {
    return databases[key] ??= new DynamicProperties(NAMESPACE[key]);
}

export function readIdCounter(key: IdCounterKey): number {
    const value = Number(world.getDynamicProperty(key) ?? "1");
    return Number.isSafeInteger(value) && value > 0 ? value : 1;
}

/** その番号のデータがあるか */
export function isIdUsed(key: IdCounterKey, id: number): boolean {
    return database(key).rawGet(`${NAMESPACE[key]}_${id}`) !== undefined;
}

/** 使われている番号のうちいちばん大きいもの (無ければ 0) */
export function maxUsedId(key: IdCounterKey): number {
    const prefix = `${NAMESPACE[key]}_`;
    let max = 0;
    for (const raw of database(key).idList) {
        const text = `${raw}`;
        if (!text.startsWith(prefix)) continue;
        const id = Number(text.slice(prefix.length));
        if (Number.isSafeInteger(id) && id > max) max = id;
    }
    return max;
}

/** 空いている番号を count 個取り、数字を最後に取った番号 + 1 へ進める */
export function takeFreeIds(key: IdCounterKey, count = 1): number[] {
    const ids: number[] = [];
    let id = readIdCounter(key);
    while (ids.length < count) {
        if (!isIdUsed(key, id)) ids.push(id);
        else console.warn(`[id-counter] ${key} ${id} は使われているので飛ばします`);
        id++;
    }
    world.setDynamicProperty(key, `${id}`);
    return ids;
}

/** 数字を next 以上にする (下げない)。戻り値は前と後 */
export function raiseIdCounter(key: IdCounterKey, next: number): { before: number; after: number } {
    const before = readIdCounter(key);
    const after = Math.max(before, Math.floor(next));
    if (after !== before) world.setDynamicProperty(key, `${after}`);
    return { before, after };
}
