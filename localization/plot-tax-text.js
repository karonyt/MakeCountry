import entries from './catalog/plot-tax-text.js';
import { locales } from './catalog/primitive-text.js';
import { getPrimitiveLocale } from './primitive-text.js';
const rows = new Map(entries.map(([key, ...values]) => [key, values]));
/** プロットの消費税の固定文を、見る人の端末の言語で返す。差し込み値はそのまま */
export function plotTaxText(viewer, key, parameters = []) {
    const row = rows.get(key);
    if (!row) return key;
    const index = Math.max(0, locales.indexOf(getPrimitiveLocale(viewer)));
    let sequential = 0;
    return (row[index] ?? row[0]).replace(/%%|%(?:(\d+)(?:\$s)?|s)/g, (match, number) => {
        if (match === '%%') return '%';
        const position = number ? Number(number) - 1 : sequential++;
        if (position >= parameters.length) throw Error('Missing plot tax text parameter: ' + key);
        return String(parameters[position] ?? '');
    });
}
