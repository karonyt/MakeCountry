/**
 * プロット・プロットグループごとの消費税。
 * plot.consumptionTax (0〜100 の数) があればそれを使い、無ければ国の consumptionTax を使う。
 * 決めるのは国の taxAdmin (持ち主が自分の店の税を 0 にできないように)。
 */
export const MAX_CONSUMPTION_TAX = 100;

/** 0〜100、小数は 2 桁まで。「5%」も受ける。それ以外は null */
export function parseConsumptionTax(input: unknown): number | null {
    const text = String(input ?? "").trim().replace(/[%％]$/, "");
    if (!/^\d{1,3}(\.\d{1,2})?$/.test(text)) return null;
    const value = Number(text);
    return Number.isFinite(value) && value >= 0 && value <= MAX_CONSUMPTION_TAX ? value : null;
}

export function isValidConsumptionTax(value: unknown): value is number {
    return typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= MAX_CONSUMPTION_TAX;
}

/** プロット (またはグループ) だけの税率。設定が無い・壊れているときは undefined */
export function plotConsumptionTaxOverride(plot: any): number | undefined {
    return isValidConsumptionTax(plot?.consumptionTax) ? plot.consumptionTax : undefined;
}

export type ConsumptionTaxSource = "plot" | "group" | "country";

/**
 * チャンクで効く消費税。グループに入っているチャンクはグループの設定が効く (ほかの決まりと同じ)。
 * readGroup はグループのデータを返す。国の税率が壊れているときは呼び出し側の検証に任せるため、そのまま返す。
 */
export function resolveConsumptionTax(chunk: any, country: any, readGroup: (id: unknown) => any): { rate: unknown; source: ConsumptionTaxSource } {
    const groupId = chunk?.plot?.group;
    if (groupId !== undefined && groupId !== null) {
        const group = readGroup(groupId);
        const override = plotConsumptionTaxOverride(group);
        if (override !== undefined) return { rate: override, source: "group" };
    } else {
        const override = plotConsumptionTaxOverride(chunk?.plot);
        if (override !== undefined) return { rate: override, source: "plot" };
    }
    return { rate: country?.consumptionTax ?? 0, source: "country" };
}

/** 表示用。整数ならそのまま、小数は 2 桁まで */
export function formatConsumptionTax(value: unknown): string {
    const n = Number(value) || 0;
    return Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100);
}
