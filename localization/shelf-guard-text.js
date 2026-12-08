import entries from './catalog/shelf-guard-text.js';
import { locales } from './catalog/primitive-text.js';
import { getPrimitiveLocale } from './primitive-text.js';
const rows = new Map(entries.map(([key, ...values]) => [key, values]));
/** 他人の棚の注意を、見る人の端末の言語で返す。差し込み値はそのまま */
export function shelfGuardText(viewer, key, parameters = []) {
    const row = rows.get(key);
    if (!row) return key;
    const index = Math.max(0, locales.indexOf(getPrimitiveLocale(viewer)));
    let sequential = 0;
    return (row[index] ?? row[0]).replace(/%%|%(?:(\d+)(?:\$s)?|s)/g, (match, number) => {
        if (match === '%%') return '%';
        const position = number ? Number(number) - 1 : sequential++;
        if (position >= parameters.length) throw Error('Missing shelf guard text parameter: ' + key);
        return String(parameters[position] ?? '');
    });
}
