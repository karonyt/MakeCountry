import { ScriptEventSource, system } from "@minecraft/server";
import { maxUsedId, raiseIdCounter, readIdCounter, type IdCounterKey } from "@/shared/storage/id-counter.js";

/**
 * 運営用: 国・役職・区画グループの「次の番号」を見る・上げる。サーバーのコンソールからだけ動く。
 *   scriptevent karoearth:ops_idcounter {"mode":"scan"}
 *     3 つの数字と、使われている番号の最大を表示する
 *   scriptevent karoearth:ops_idcounter {"mode":"apply"}
 *     3 つとも「使われている最大 + 1」まで上げる (下げない)
 *   scriptevent karoearth:ops_idcounter {"mode":"apply","key":"countryId","min":400}
 *     1 つだけ min まで上げる (下げない)
 * ワールドを控えから戻したあとは、まずこれを打つ (12/2 国 319 の上書き。RECOVERY-world-crash.md)。
 */
const KEYS: IdCounterKey[] = ["countryId", "roleId", "plotgroupId"];
type Request = { mode: "scan" | "apply"; key?: IdCounterKey; min?: number; tag?: string };

function log(tag: string, text: string) {
    console.warn(`[ops-idcounter ${tag}] ${text}`);
}

function run(request: Request) {
    const tag = `${request.tag ?? "-"}`;
    if (!["scan", "apply"].includes(request.mode)) { log(tag, `rejected: mode=${request.mode}`); return; }
    if (request.key !== undefined && !KEYS.includes(request.key)) { log(tag, `rejected: key=${request.key}`); return; }
    const keys = request.key ? [request.key] : KEYS;
    for (const key of keys) {
        const counter = readIdCounter(key);
        const max = maxUsedId(key);
        if (request.mode === "scan") {
            log(tag, `${key}: 次 ${counter} / 使用中の最大 ${max}${counter <= max ? " ← ぶつかるおそれ" : ""}`);
            continue;
        }
        const target = request.min !== undefined && request.key ? Number(request.min) : max + 1;
        if (!Number.isSafeInteger(target) || target < 1) { log(tag, `rejected: ${key} min=${request.min}`); continue; }
        const { before, after } = raiseIdCounter(key, target);
        log(tag, `${key}: ${before} -> ${after} (使用中の最大 ${max})`);
    }
}

system.afterEvents.scriptEventReceive.subscribe((event) => {
    if (event.id !== "karoearth:ops_idcounter") return;
    if (event.sourceType !== ScriptEventSource.Server) return;
    let request: Request;
    try {
        request = JSON.parse(event.message || '{"mode":"scan"}');
    } catch (error) {
        log("-", `bad message: ${String(error)}`);
        return;
    }
    run(request);
});
