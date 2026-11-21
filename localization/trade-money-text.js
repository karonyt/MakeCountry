import entries from './catalog/trade-money-text.js';
import { locales } from './catalog/primitive-text.js';
import { getPrimitiveLocale } from './primitive-text.js';
const rows = new Map(entries.map(([key, ...values]) => [key, values]));
/** お金の預かり取引・送金確認の文を、見る人の端末の言語で返す。差し込み値はそのまま */
export function tradeMoneyText(viewer, key, parameters = []) {
    const row = rows.get(key);
    if (!row) return key;
    const index = Math.max(0, locales.indexOf(getPrimitiveLocale(viewer)));
    let sequential = 0;
    return (row[index] ?? row[0]).replace(/%%|%(?:(\d+)(?:\$s)?|s)/g, (match, number) => {
        if (match === '%%') return '%';
        const position = number ? Number(number) - 1 : sequential++;
        if (position >= parameters.length) throw Error('Missing trade money text parameter: ' + key);
        return String(parameters[position] ?? '');
    });
}
