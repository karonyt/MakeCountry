// 工業（自動生産機）のブロック・エンティティ・アイテム・画像を作る。
// 使い方: node tools/generate-industrial.mjs [RP の MakeCountryResourcePack のパス]
// 既定は ../../development_resource_packs/MakeCountryResourcePack（BP と同じ階層の RP）。
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { encodePng } from '../../karoearth/tools/lib/solo-png.mjs';

const bp = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const rp = resolve(process.argv[2] ?? join(bp, '../../development_resource_packs/MakeCountryResourcePack'));
if (!existsSync(join(rp, 'manifest.json'))) throw Error(`resource pack not found: ${rp}`);

const json = (file) => JSON.parse(readFileSync(file, 'utf8'));
function write(file, value) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, typeof value === 'string' || value instanceof Uint8Array ? value : JSON.stringify(value, null, 2) + '\n');
}

/* ---------- 画像の道具 ---------- */
function canvas(width, height) {
    const pixels = new Uint8Array(width * height * 4);
    return {
        width, height, pixels,
        set(x, y, rgb, a = 255) {
            if (x < 0 || y < 0 || x >= width || y >= height) return;
            pixels.set([...rgb.map((n) => Math.max(0, Math.min(255, Math.round(n)))), a], (y * width + x) * 4);
        },
        png() { return encodePng({ width, height, pixels }); },
    };
}
const mix = (a, b, t) => a.map((n, i) => n + (b[i] - n) * t);
const shade = (rgb, k) => rgb.map((n) => n * k);

/* ---------- 機械 ---------- */
const MACHINES = [
    { id: 'industrial_forge', accent: [236, 120, 38], glow: [255, 196, 64], ja: '自動鍛造機', en: 'Automatic Forge', ko: '자동 단조기', zhCN: '自动锻造机', zhTW: '自動鍛造機' },
    { id: 'industrial_reactor', accent: [52, 196, 132], glow: [150, 255, 200], ja: '自動反応槽', en: 'Automatic Reactor', ko: '자동 반응조', zhCN: '自动反应槽', zhTW: '自動反應槽' },
    { id: 'industrial_kitchen', accent: [222, 70, 70], glow: [255, 236, 200], ja: '自動調理機', en: 'Automatic Kitchen', ko: '자동 조리기', zhCN: '自动烹饪机', zhTW: '自動烹飪機' },
];

function machineFace(machine, index, face) {
    const c = canvas(32, 32);
    const steel = [74, 80, 90], dark = [34, 38, 46], rivet = [190, 196, 206];
    for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) {
        const noise = ((x * 7 + y * 13 + x * y) % 5) - 2;
        let rgb = steel.map((n) => n + noise * 2);
        const border = x < 2 || x > 29 || y < 2 || y > 29;
        if (border) rgb = shade(steel, 0.7);
        if ((x === 3 || x === 28) && (y === 3 || y === 28)) rgb = rivet;
        // 黄色と黒の注意帯（下の縁）
        if (face !== 'top' && face !== 'bottom' && y >= 26 && y <= 28 && x > 2 && x < 29) rgb = ((x + y) >> 1) % 2 ? [230, 190, 40] : [30, 30, 30];
        if (face === 'front') {
            if (index === 0) {
                // 炉の口
                if (x > 7 && x < 24 && y > 9 && y < 23) {
                    const t = (y - 10) / 12;
                    rgb = mix(machine.glow, machine.accent, t);
                    if ((x + y) % 5 === 0) rgb = shade(rgb, 0.85);
                }
                if ((x === 7 || x === 24) && y > 8 && y < 24 || (y === 9 || y === 23) && x > 6 && x < 25) rgb = dark;
                if (y === 6 && x > 8 && x < 23 && x % 3 === 0) rgb = dark; // 排気口
            } else if (index === 1) {
                // ガラスの槽
                if (x > 8 && x < 23 && y > 5 && y < 24) {
                    rgb = y > 12 ? mix(machine.accent, machine.glow, ((x * 3 + y) % 7) / 14) : [170, 200, 210];
                    if (y > 12 && (x * y) % 11 === 0) rgb = [235, 255, 245]; // 泡
                }
                if ((x === 8 || x === 23) && y > 4 && y < 25 || y === 24 && x > 7 && x < 24 || y === 5 && x > 7 && x < 24) rgb = dark;
            } else {
                // 窓と鍋
                if (x > 6 && x < 25 && y > 6 && y < 22) rgb = [44, 34, 30];
                if (x > 9 && x < 22 && y > 13 && y < 20) rgb = [120, 120, 128];
                if (x > 10 && x < 21 && y === 13) rgb = machine.glow;
                if (y > 8 && y < 13 && (x === 12 || x === 16 || x === 20) && (y + x) % 2) rgb = [220, 220, 220]; // 湯気
                if ((x === 6 || x === 25) && y > 5 && y < 23 || (y === 6 || y === 22) && x > 5 && x < 26) rgb = machine.accent;
            }
            if (y === 3 && x > 11 && x < 20) rgb = machine.accent; // 表示灯
        } else if (face === 'top') {
            const dx = x - 15.5, dy = y - 15.5, r = Math.hypot(dx, dy);
            if (r < 10 && r > 8) rgb = machine.accent;
            if (r < 8) rgb = shade(steel, 0.8);
            // 歯車
            const angle = Math.atan2(dy, dx);
            if (r > 9.5 && r < 12 && Math.cos(angle * 8) > 0.3) rgb = shade(steel, 1.25);
            if (r < 3) rgb = rivet;
        } else if (face === 'bottom') {
            rgb = border ? shade(steel, 0.7) : dark;
        } else {
            // 横: 配管
            if (y > 8 && y < 12 && x > 2 && x < 29) rgb = [150, 104, 70];
            if (x > 18 && x < 22 && y > 8 && y < 24) rgb = [150, 104, 70];
            if (y > 14 && y < 22 && x > 4 && x < 14) rgb = (x + y) % 3 ? dark : machine.accent; // 通気口
        }
        c.set(x, y, rgb);
    }
    return c.png();
}

const terrainPath = join(rp, 'textures/terrain_texture.json');
const terrain = json(terrainPath);
const blocksPath = join(rp, 'blocks.json');
const blocks = json(blocksPath);
const blacksmith = json(join(bp, 'blocks/blacksmith.json'));

for (const [index, machine] of MACHINES.entries()) {
    const keys = {};
    for (const face of ['top', 'front', 'side', 'bottom']) {
        const key = `${machine.id}_${face}`, relative = `textures/blocks/industrial/${key}`;
        write(join(rp, relative + '.png'), machineFace(machine, index, face));
        terrain.texture_data[key] = { textures: relative };
        keys[face] = key;
    }
    const definition = structuredClone(blacksmith);
    // ブロック自体のコンテナ（段ボール箱と同じ仕組み）。タイトルのキーで画面を切り替える。
    definition.format_version = '1.26.20';
    const block = definition['minecraft:block'];
    block.description.identifier = `mc:${machine.id}`;
    const c = block.components;
    delete c['tag:blacksmith'];
    delete c['minecraft:crafting_table'];
    c['minecraft:tags'] = ['industrial_machine'];
    c['minecraft:loot'] = `loot_tables/blocks/${machine.id}.json`;
    c['minecraft:destructible_by_mining'] = { seconds_to_destroy: 3 };
    c['minecraft:destructible_by_explosion'] = false;
    c['minecraft:map_color'] = '#' + machine.accent.map((n) => n.toString(16).padStart(2, '0')).join('');
    c['minecraft:light_emission'] = 4;
    c['minecraft:block_entity'] = { container: { slot_count: 27, title: machine.id } };
    c['minecraft:material_instances'] = Object.fromEntries(['up', 'down', 'north', 'south', 'east', 'west'].map((face) => [face, {
        texture: face === 'up' ? keys.top : face === 'down' ? keys.bottom : face === 'north' ? keys.front : keys.side,
        render_method: 'opaque',
    }]));
    write(join(bp, `blocks/${machine.id}.json`), definition);
    write(join(bp, `loot_tables/blocks/${machine.id}.json`), { pools: [{ rolls: 1, entries: [{ type: 'item', name: `mc:${machine.id}`, weight: 1 }] }] });
    blocks[`mc:${machine.id}`] = { sound: 'metal' };

    // 旧版の中身（見えないエンティティ）。11/19 10:41 の版で置かれたものを、ブロックのコンテナへ移すためだけに残す。
    const core = `mc:${machine.id}_core`;
    write(join(bp, `entities/${machine.id}_core.json`), {
        format_version: '1.21.0',
        'minecraft:entity': {
            description: { identifier: core, is_spawnable: false, is_summonable: true, is_experimental: false },
            component_groups: {},
            components: {
                'minecraft:type_family': { family: ['industrial_machine', 'inanimate'] },
                'minecraft:collision_box': { width: 1.02, height: 1.02 },
                'minecraft:physics': { has_gravity: false, has_collision: false },
                'minecraft:pushable': { is_pushable: false, is_pushable_by_piston: false },
                'minecraft:knockback_resistance': { value: 1 },
                'minecraft:health': { value: 1, max: 1 },
                'minecraft:damage_sensor': { triggers: [{ cause: 'all', deals_damage: false }] },
                'minecraft:fire_immune': {},
                'minecraft:persistent': {},
                'minecraft:inventory': { container_type: 'container', inventory_size: 27, private: false },
                'minecraft:nameable': { always_show: false, allow_name_tag_renaming: false },
                'minecraft:conditional_bandwidth_optimization': {},
            },
            events: {},
        },
    });
    write(join(rp, `entity/${machine.id}_core.json`), JSON.stringify({
        format_version: '1.8.0',
        'minecraft:client_entity': {
            description: {
                identifier: core,
                materials: { default: 'skeleton' },
                textures: { default: 'textures/empty' },
                geometry: { default: 'geometry.core' },
                render_controllers: ['controller.render.core'],
            },
        },
    }));
}

/* ---------- アイテム ---------- */
const itemTexturePath = join(rp, 'textures/item_texture.json');
const itemTexture = json(itemTexturePath);
function addItem(id, png, { hidden = false, stack = 64 } = {}) {
    const relative = `textures/items/industrial/${id}`;
    write(join(rp, relative + '.png'), png);
    itemTexture.texture_data[id] = { textures: relative };
    const description = { identifier: `mc:${id}` };
    if (hidden) description.menu_category = { category: 'none', is_hidden_in_commands: true };
    write(join(bp, `items/industrial/${id}.json`), {
        format_version: '1.21.40',
        'minecraft:item': {
            description,
            components: {
                'minecraft:icon': { textures: { default: id } },
                'minecraft:max_stack_size': stack,
                ...(hidden ? { 'minecraft:should_despawn': true } : {}),
            },
        },
    });
}

// 工業燃料（金属の缶）
{
    const c = canvas(16, 16);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
        let rgb, a = 0;
        if (x >= 3 && x <= 12 && y >= 3 && y <= 14) { rgb = x < 5 ? [150, 30, 30] : x > 10 ? [120, 20, 20] : [200, 44, 40]; a = 255; }
        if (x >= 9 && x <= 11 && y >= 1 && y <= 2) { rgb = [90, 90, 96]; a = 255; } // 口
        if (x >= 4 && x <= 7 && y === 2) { rgb = [90, 90, 96]; a = 255; } // 取っ手
        if (y === 8 && x >= 4 && x <= 11) { rgb = [250, 210, 60]; a = 255; } // 帯
        if (y >= 10 && y <= 12 && x >= 6 && x <= 9 && (x + y) % 2) { rgb = [30, 30, 30]; a = 255; }
        if (a) c.set(x, y, rgb, a);
    }
    addItem('industrial_fuel', c.png());
}

// 進み具合の矢印 0..8
for (let frame = 0; frame <= 8; frame++) {
    const c = canvas(16, 16);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
        const inShaft = y >= 6 && y <= 9 && x >= 1 && x <= 9;
        const inHead = x >= 10 && x <= 14 && Math.abs(y - 7.5) <= 14 - x + 0.5;
        if (!inShaft && !inHead) continue;
        const filled = x <= Math.round(frame / 8 * 14);
        c.set(x, y, filled && frame > 0 ? (x % 3 === 0 ? [140, 255, 140] : [90, 220, 90]) : [110, 110, 110]);
    }
    addItem(`industrial_gauge_progress_${frame}`, c.png(), { hidden: true, stack: 1 });
}

// 燃料の炎 0..4
for (let frame = 0; frame <= 4; frame++) {
    const c = canvas(16, 16);
    const level = 15 - Math.round(frame / 4 * 13);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
        const cy = 15 - y;
        const width = cy < 8 ? 5.5 - Math.abs(cy - 4) * 0.2 : 5.5 - (cy - 7) * 0.75;
        if (Math.abs(x - 7.5) > width) continue;
        if (cy > 13) continue;
        if (y >= level && frame > 0) {
            const t = (y - 2) / 13;
            c.set(x, y, mix([255, 240, 120], [240, 90, 20], 1 - t));
        } else {
            c.set(x, y, [80, 80, 80]);
        }
    }
    addItem(`industrial_gauge_flame_${frame}`, c.png(), { hidden: true, stack: 1 });
}

// 空き枠（透明）
addItem('industrial_gauge_blank', canvas(16, 16).png(), { hidden: true, stack: 1 });

/* ---------- 画面の背景 ---------- */
// 上半分（176x74）。左に投入口 3x3（x=8,y=20）、真ん中に矢印・炎・燃料口（x=79）、右に取り出し口 3x3（x=114）。
// 下の「インベントリ」の見出し（y=76）にかからないよう 74 で止める。
// 画面の背景（176x74）。マスはバニラと同じ 9×3 の格子（左上 7,18・18px 間隔）に置く。
// 列0〜2 投入口・列4 上から 進み具合/炎/燃料口・列6〜8 取り出し口。列3・5 は埋め草（枠を描かない）。
const GRID_X = 7, GRID_Y = 18;
function background(machine, index) {
    const c = canvas(176, 74);
    const base = index === 0 ? [96, 92, 90] : index === 1 ? [84, 104, 104] : [112, 96, 92];
    for (let y = 0; y < 74; y++) for (let x = 0; x < 176; x++) {
        let rgb, a = 0;
        if (x >= 4 && x <= 171 && y >= 16 && y <= 73) {
            const noise = ((x * 7 + y * 3) % 5) - 2;
            rgb = base.map((v) => v + noise);
            if (y === 16 || y === 73 || x === 4 || x === 171) rgb = shade(rgb, 0.6);
            a = 255;
        }
        if (y >= 12 && y <= 14 && x >= 4 && x <= 171) { rgb = machine.accent; a = 255; }
        // 真ん中の列（進み具合・炎・燃料）の帯
        const midX = GRID_X + 4 * 18;
        if (x >= midX - 1 && x <= midX + 18 && y >= GRID_Y - 1 && y <= GRID_Y + 54) {
            const t = (y - GRID_Y) / 80;
            rgb = mix(shade(base, 0.55), machine.accent, t);
            if (x === midX - 1 || x === midX + 18 || y === GRID_Y - 1 || y === GRID_Y + 54) rgb = [40, 40, 44];
            a = 255;
        }
        // 投入口→機械→取り出し口 の管
        if (y >= GRID_Y + 25 && y <= GRID_Y + 28 && (x >= GRID_X + 54 && x < midX - 1 || x > midX + 18 && x < GRID_X + 108)) { rgb = [150, 104, 70]; a = 255; }
        if (a) c.set(x, y, rgb, a);
    }
    const real = [0, 1, 2, 6, 7, 8].flatMap((col) => [0, 1, 2].map((row) => [col, row])).concat([[4, 2]]);
    for (const [col, row] of real) {
        const x0 = GRID_X + col * 18, y0 = GRID_Y + row * 18;
        for (let y = 0; y < 18; y++) for (let x = 0; x < 18; x++) {
            let rgb = [139, 139, 139];
            if (x === 0 || y === 0) rgb = [55, 55, 55];
            else if (x === 17 || y === 17) rgb = [255, 255, 255];
            c.set(x0 + x, y0 + y, rgb, 255);
        }
    }
    return c.png();
}
for (const [index, machine] of MACHINES.entries()) {
    write(join(rp, `textures/ui/industrial/${machine.id}_bg.png`), background(machine, index));
}

write(terrainPath, terrain);
write(blocksPath, blocks);
write(itemTexturePath, itemTexture);

/* ---------- 文言（6 言語） ---------- */
const TEXT = {
    ja: {
        'industrial.station.cuttingboard': 'まな板', 'industrial.station.ironboard': '鉄板', 'industrial.station.fryingpan': 'フライパン', 'industrial.station.stew': '鍋', 'industrial.station.deepstew': '深鍋', 'industrial.station.frystew': '揚げ鍋', 'industrial.station.mixer': 'ミキサー', 'industrial.station.ovenrange': 'オーブン', 'industrial.station.ricecooker': '炊飯器', 'industrial.station.steamer': '蒸し器', 'industrial.station.fermentationmachine': '発酵機', 'industrial.station.shavedicemachine': 'かき氷機',
        'industrial.status.running': '稼働中', 'industrial.status.no_recipe': 'レシピ未設定（しゃがみ＋右クリックで設定）', 'industrial.status.no_material': '素材が足りません', 'industrial.status.no_fuel': '燃料がありません', 'industrial.status.output_full': '置き場がいっぱいです（受け取ってください）',
        'industrial.lore.recipe': 'レシピ: %s', 'industrial.lore.next': '次の完成まで: %s', 'industrial.lore.pending': '受け取り待ち: %s 個', 'industrial.lore.quality_fixed': '自動生産の品質は F で固定です', 'industrial.lore.fuel': '燃料: あと %s 回分', 'industrial.lore.cycles_left': '今の在庫で: あと %s 回（%s）', 'industrial.lore.fuel_hint': '木炭2 / マナ石3 / 石炭4 / 工業燃料64 回', 'industrial.lore.automated': '自動生産品',
        'industrial.menu.recipe': 'レシピ: %s', 'industrial.menu.recipe_none': '未設定', 'industrial.menu.fuel': '燃料: あと %s 回分', 'industrial.menu.made': 'これまでに作った回数: %s', 'industrial.menu.help': '§7右クリックで機械の画面を開きます。左の投入口に素材、中央下に燃料を入れると、機械が吸い込んで在庫に記録します。出来上がりは右の取り出し口から受け取れます。1回にかかる時間はレシピの解放レベル×5秒、品質はF固定、お金と経験値は入りません。',
        'industrial.menu.select_recipe': 'レシピを選ぶ', 'industrial.menu.collect': 'まとめて受け取る', 'industrial.menu.stock': '在庫', 'industrial.menu.log': '投入の記録', 'industrial.menu.dismantle': '撤去する',
        'industrial.recipe.body': '職業Lv %s までのレシピ: %s 件（%s / %s ページ）', 'industrial.recipe.search': '検索', 'industrial.recipe.search_label': '品の名前・ID', 'industrial.recipe.prev': '前のページ', 'industrial.recipe.next': '次のページ', 'industrial.recipe.ingredients': '1回に使う素材:', 'industrial.recipe.results': '1回で出来る品:', 'industrial.recipe.note': '§7品質はF固定です。添加剤・触媒・トッピングは使いません。', 'industrial.recipe.set': 'このレシピにする', 'industrial.recipe.back': '戻る', 'industrial.recipe.time': '1回 %s（解放Lv%s×5秒）', 'industrial.recipe.search_clear': '検索を解除', 'industrial.recipe.filter': 'ジャンルで絞り込み', 'industrial.recipe.all_stations': 'すべての設備', 'industrial.menu.owner': '持ち主: %s', 'industrial.menu.share': '共有設定', 'industrial.share.current': '今の設定:', 'industrial.share.mode.public': '権限のある人みんな', 'industrial.share.mode.owner': '自分だけ', 'industrial.share.mode.list': '指定した人だけ', 'industrial.share.desc.public': 'この場所でチェストなどを開ける権限がある人は、誰でも使えます。', 'industrial.share.desc.owner': '持ち主だけが使えます。', 'industrial.share.desc.list': '持ち主と、下の一覧の人だけが使えます。', 'industrial.share.members': '指定した人: %s', 'industrial.share.add': '人を追加', 'industrial.share.remove': '人を外す', 'industrial.share.pick': '追加する人（今いるプレイヤー）', 'industrial.share.no_candidates': '§e追加できる人がいません（同じサーバーにいる人だけ追加できます）。', 'industrial.message.share_set': '§a共有設定を「%s」にしました。', 'industrial.message.share_added': '§a%s さんを追加しました。', 'industrial.message.share_removed': '§e%s さんを外しました。',
        'industrial.stock.title_line': '機械の中の素材（%s 個）:', 'industrial.menu.stock_total': '素材の在庫: %s 個', 'industrial.stock.empty': '（なし）', 'industrial.stock.note': '§7取り出すと品質の説明は消え、F・素材Lv1の扱いになります。', 'industrial.stock.withdraw': '素材をすべて取り出す', 'industrial.stock.withdraw_fuel': '燃料をすべて取り出す', 'industrial.stock.withdraw_one': '取り出す:', 'industrial.stock.fuel_line': '燃料（あと %s 回分）:', 'industrial.stock.burning': '燃えている分: あと %s 回（取り出せません）', 'industrial.message.withdrawn_fuel': '§a燃料 %s 個を取り出しました。',
        'industrial.log.empty': 'まだ記録はありません', 'industrial.log.to_stock': '在庫', 'industrial.log.to_fuel': '燃料',
        'industrial.dismantle.body': '機械を撤去して、ブロックを足元に落とします。中の素材・燃料・出来上がった品は、先に取り出してください（燃えている途中の燃料 1 個分は戻りません）。',
        'industrial.dismantle.yes': '撤去する',
        'industrial.message.placed': '§a機械を置きました。しゃがみ＋右クリックでレシピを選んでください。', 'industrial.message.limit': '§c機械はこのサーバーで1人 %s 台までです。', 'industrial.message.not_owner': '§cこの機械は %s さんのものです。', 'industrial.message.rebuilt': '§e機械の中身が見つからなかったので作り直しました（中の在庫は戻りません）。', 'industrial.message.dismantled': '§a機械を撤去しました。', 'industrial.message.collected': '§a%s 個を受け取りました。', 'industrial.message.withdrawn': '§a素材 %s 個を取り出しました。', 'industrial.message.level': '§cこのレシピには職業Lv %s が必要です。', 'industrial.message.recipe_set': '§aレシピを「%s」にしました。', 'industrial.message.output_only': '§e取り出し口には品を入れられません。手持ちに戻しました。', 'industrial.message.inventory_full': '§e手持ちがいっぱいです。残りは機械の中にあります。', 'industrial.message.not_empty': '§c中に素材・燃料・出来上がった品が残っています。先に取り出してから撤去してください。', 'industrial.message.no_hopper': '§c機械の真下にはホッパーを置けません。',
        'industrial.ui.input': '投入口', 'industrial.ui.output': '取り出し口', 'industrial.ui.fuel': '燃料',
        'item.mc:industrial_fuel': '工業燃料',
        'item.mc:industrial_gauge_progress': '進み具合', 'item.mc:industrial_gauge_flame': '燃料', 'item.mc:industrial_gauge_blank': '§8―',
    },
    en: {
        'industrial.station.cuttingboard': 'Cutting Board', 'industrial.station.ironboard': 'Griddle', 'industrial.station.fryingpan': 'Frying Pan', 'industrial.station.stew': 'Pot', 'industrial.station.deepstew': 'Deep Pot', 'industrial.station.frystew': 'Fryer', 'industrial.station.mixer': 'Mixer', 'industrial.station.ovenrange': 'Oven', 'industrial.station.ricecooker': 'Rice Cooker', 'industrial.station.steamer': 'Steamer', 'industrial.station.fermentationmachine': 'Fermenter', 'industrial.station.shavedicemachine': 'Shaved Ice Machine',
        'industrial.status.running': 'Running', 'industrial.status.no_recipe': 'No recipe (sneak + right-click to set)', 'industrial.status.no_material': 'Not enough materials', 'industrial.status.no_fuel': 'Out of fuel', 'industrial.status.output_full': 'Output storage is full (collect items)',
        'industrial.lore.recipe': 'Recipe: %s', 'industrial.lore.next': 'Next product in: %s', 'industrial.lore.pending': 'Waiting to collect: %s', 'industrial.lore.quality_fixed': 'Automated products are always F quality', 'industrial.lore.fuel': 'Fuel: %s runs left', 'industrial.lore.cycles_left': 'With current stock: %s runs (%s)', 'industrial.lore.fuel_hint': 'Charcoal 2 / Mana Stone 3 / Coal 4 / Industrial Fuel 64 runs', 'industrial.lore.automated': 'Automated product',
        'industrial.menu.recipe': 'Recipe: %s', 'industrial.menu.recipe_none': 'Not set', 'industrial.menu.fuel': 'Fuel: %s runs left', 'industrial.menu.made': 'Total runs: %s', 'industrial.menu.help': '§7Right-click to open the machine. Put materials in the input on the left and fuel in the bottom middle; the machine takes them in and records them as stock. Collect products from the output on the right. Each run takes the recipe unlock level × 5 seconds, always F quality, no money or XP.',
        'industrial.menu.select_recipe': 'Choose recipe', 'industrial.menu.collect': 'Collect all', 'industrial.menu.stock': 'Stock', 'industrial.menu.log': 'Input log', 'industrial.menu.dismantle': 'Remove machine',
        'industrial.recipe.body': 'Recipes up to job Lv %s: %s (page %s / %s)', 'industrial.recipe.search': 'Search', 'industrial.recipe.search_label': 'Item name or ID', 'industrial.recipe.prev': 'Previous page', 'industrial.recipe.next': 'Next page', 'industrial.recipe.ingredients': 'Materials per run:', 'industrial.recipe.results': 'Products per run:', 'industrial.recipe.note': '§7Quality is fixed at F. Additives, catalysts and toppings are not used.', 'industrial.recipe.set': 'Use this recipe', 'industrial.recipe.back': 'Back', 'industrial.recipe.time': '%s per run (unlock Lv%s × 5s)', 'industrial.recipe.search_clear': 'Clear search', 'industrial.recipe.filter': 'Filter by category', 'industrial.recipe.all_stations': 'All stations', 'industrial.menu.owner': 'Owner: %s', 'industrial.menu.share': 'Sharing', 'industrial.share.current': 'Current setting:', 'industrial.share.mode.public': 'Everyone with permission', 'industrial.share.mode.owner': 'Only me', 'industrial.share.mode.list': 'Selected players', 'industrial.share.desc.public': 'Anyone who can open containers here can use this machine.', 'industrial.share.desc.owner': 'Only the owner can use this machine.', 'industrial.share.desc.list': 'Only the owner and the players listed below can use this machine.', 'industrial.share.members': 'Selected players: %s', 'industrial.share.add': 'Add player', 'industrial.share.remove': 'Remove player', 'industrial.share.pick': 'Player to add (online now)', 'industrial.share.no_candidates': '§eNo one can be added (only players on this server).', 'industrial.message.share_set': '§aSharing set to "%s".', 'industrial.message.share_added': '§aAdded %s.', 'industrial.message.share_removed': '§eRemoved %s.',
        'industrial.stock.title_line': 'Materials inside the machine (%s):', 'industrial.menu.stock_total': 'Material stock: %s', 'industrial.stock.empty': '(none)', 'industrial.stock.note': '§7Withdrawn items lose quality text and count as F / material Lv1.', 'industrial.stock.withdraw': 'Withdraw all materials', 'industrial.stock.withdraw_fuel': 'Withdraw all fuel', 'industrial.stock.withdraw_one': 'Withdraw:', 'industrial.stock.fuel_line': 'Fuel (%s runs left):', 'industrial.stock.burning': 'Burning now: %s runs (cannot be withdrawn)', 'industrial.message.withdrawn_fuel': '§aWithdrew %s fuel items.',
        'industrial.log.empty': 'No records yet', 'industrial.log.to_stock': 'stock', 'industrial.log.to_fuel': 'fuel',
        'industrial.dismantle.body': 'Remove the machine and drop the block at your feet. Withdraw materials, fuel and products first (the fuel item currently burning is not returned).',
        'industrial.dismantle.yes': 'Remove',
        'industrial.message.placed': '§aMachine placed. Sneak + right-click to choose a recipe.', 'industrial.message.limit': '§cYou can place up to %s machines on this server.', 'industrial.message.not_owner': '§cThis machine belongs to %s.', 'industrial.message.rebuilt': '§eThe machine core was missing and has been rebuilt (stock inside is lost).', 'industrial.message.dismantled': '§aMachine removed.', 'industrial.message.collected': '§aCollected %s items.', 'industrial.message.withdrawn': '§aWithdrew %s materials.', 'industrial.message.level': '§cThis recipe needs job Lv %s.', 'industrial.message.recipe_set': '§aRecipe set to "%s".', 'industrial.message.output_only': '§eYou cannot put items in the output. They were returned to you.', 'industrial.message.inventory_full': '§eYour inventory is full. The rest stays in the machine.', 'industrial.message.not_empty': '§cMaterials, fuel or products are still inside. Withdraw them before removing the machine.', 'industrial.message.no_hopper': '§cHoppers cannot be placed directly under a machine.',
        'industrial.ui.input': 'Input', 'industrial.ui.output': 'Output', 'industrial.ui.fuel': 'Fuel',
        'item.mc:industrial_fuel': 'Industrial Fuel',
        'item.mc:industrial_gauge_progress': 'Progress', 'item.mc:industrial_gauge_flame': 'Fuel', 'item.mc:industrial_gauge_blank': '§8―',
    },
};
TEXT.ko = { ...TEXT.en,
    'industrial.status.running': '가동 중', 'industrial.status.no_recipe': '레시피 미설정 (웅크리고 우클릭으로 설정)', 'industrial.status.no_material': '재료가 부족합니다', 'industrial.status.no_fuel': '연료가 없습니다', 'industrial.status.output_full': '보관함이 가득 찼습니다 (수령하세요)',
    'industrial.lore.recipe': '레시피: %s', 'industrial.lore.next': '다음 완성까지: %s', 'industrial.lore.pending': '수령 대기: %s개', 'industrial.lore.quality_fixed': '자동 생산 품질은 F로 고정입니다', 'industrial.lore.fuel': '연료: %s회분 남음', 'industrial.lore.cycles_left': '현재 재고로: %s회 (%s)', 'industrial.lore.fuel_hint': '숯2 / 마나석3 / 석탄4 / 공업 연료64회', 'industrial.lore.automated': '자동 생산품',
    'industrial.menu.recipe': '레시피: %s', 'industrial.menu.recipe_none': '미설정', 'industrial.menu.fuel': '연료: %s회분 남음', 'industrial.menu.made': '총 생산 횟수: %s', 'industrial.menu.help': '§7우클릭으로 기계 화면을 엽니다. 왼쪽 투입구에 재료, 가운데 아래에 연료를 넣으면 기계가 흡수해 재고로 기록합니다. 완성품은 오른쪽 배출구에서 받습니다. 1회에 레시피 해금 레벨×5초, 품질 F 고정, 돈과 경험치는 없습니다.',
    'industrial.menu.select_recipe': '레시피 선택', 'industrial.menu.collect': '한꺼번에 수령', 'industrial.menu.stock': '재고', 'industrial.menu.log': '투입 기록', 'industrial.menu.dismantle': '철거',
    'industrial.recipe.body': '직업 Lv %s까지의 레시피: %s개 (%s / %s 페이지)', 'industrial.recipe.search': '검색', 'industrial.recipe.search_label': '아이템 이름·ID', 'industrial.recipe.prev': '이전 페이지', 'industrial.recipe.next': '다음 페이지', 'industrial.recipe.ingredients': '1회에 쓰는 재료:', 'industrial.recipe.results': '1회 생산품:', 'industrial.recipe.note': '§7품질은 F 고정입니다. 첨가제·촉매·토핑은 쓰지 않습니다.', 'industrial.recipe.set': '이 레시피로', 'industrial.recipe.back': '돌아가기', 'industrial.recipe.time': '1회 %s (해금 Lv%s×5초)', 'industrial.recipe.search_clear': '검색 해제', 'industrial.recipe.filter': '장르로 필터', 'industrial.recipe.all_stations': '모든 설비', 'industrial.menu.owner': '소유자: %s', 'industrial.menu.share': '공유 설정', 'industrial.share.current': '현재 설정:', 'industrial.share.mode.public': '권한 있는 모두', 'industrial.share.mode.owner': '나만', 'industrial.share.mode.list': '지정한 사람만', 'industrial.share.desc.public': '이곳에서 상자 등을 열 권한이 있는 사람은 누구나 사용할 수 있습니다.', 'industrial.share.desc.owner': '소유자만 사용할 수 있습니다.', 'industrial.share.desc.list': '소유자와 아래 목록의 사람만 사용할 수 있습니다.', 'industrial.share.members': '지정한 사람: %s', 'industrial.share.add': '사람 추가', 'industrial.share.remove': '사람 제외', 'industrial.share.pick': '추가할 사람 (접속 중)', 'industrial.share.no_candidates': '§e추가할 수 있는 사람이 없습니다 (같은 서버에 있는 사람만).', 'industrial.message.share_set': '§a공유 설정을 "%s"(으)로 했습니다.', 'industrial.message.share_added': '§a%s 님을 추가했습니다.', 'industrial.message.share_removed': '§e%s 님을 제외했습니다.',
    'industrial.stock.title_line': '기계 안의 재료 (%s개):', 'industrial.menu.stock_total': '재료 재고: %s개', 'industrial.stock.empty': '(없음)', 'industrial.stock.note': '§7꺼내면 품질 설명이 사라지고 F·재료 Lv1로 취급됩니다.', 'industrial.stock.withdraw': '재료 모두 꺼내기', 'industrial.stock.withdraw_fuel': '연료 모두 꺼내기', 'industrial.stock.withdraw_one': '꺼내기:', 'industrial.stock.fuel_line': '연료 (%s회분 남음):', 'industrial.stock.burning': '타는 중: %s회 (꺼낼 수 없음)', 'industrial.message.withdrawn_fuel': '§a연료 %s개를 꺼냈습니다.',
    'industrial.log.empty': '아직 기록이 없습니다', 'industrial.log.to_stock': '재고', 'industrial.log.to_fuel': '연료',
    'industrial.dismantle.body': '기계를 철거하고 블록·재료·완성품·연료를 발밑에 떨어뜨립니다.', 'industrial.dismantle.yes': '철거',
    'industrial.message.placed': '§a기계를 설치했습니다. 웅크리고 우클릭으로 레시피를 고르세요.', 'industrial.message.limit': '§c기계는 이 서버에서 1인당 %s대까지입니다.', 'industrial.message.not_owner': '§c이 기계는 %s 님의 것입니다.', 'industrial.message.rebuilt': '§e기계 내부를 찾지 못해 다시 만들었습니다 (재고는 돌아오지 않습니다).', 'industrial.message.dismantled': '§a기계를 철거했습니다.', 'industrial.message.collected': '§a%s개를 수령했습니다.', 'industrial.message.withdrawn': '§a재료 %s개를 꺼냈습니다.', 'industrial.message.level': '§c이 레시피는 직업 Lv %s가 필요합니다.', 'industrial.message.recipe_set': '§a레시피를 "%s"(으)로 했습니다.', 'industrial.message.output_only': '§e배출구에는 아이템을 넣을 수 없습니다. 돌려드렸습니다.', 'industrial.message.inventory_full': '§e인벤토리가 가득 찼습니다. 나머지는 기계 안에 있습니다.', 'industrial.message.not_empty': '§c재료·연료·완성품이 남아 있습니다. 먼저 꺼낸 뒤 철거하세요.', 'industrial.message.no_hopper': '§c기계 바로 아래에는 호퍼를 둘 수 없습니다.',
    'industrial.ui.input': '투입구', 'industrial.ui.output': '배출구', 'industrial.ui.fuel': '연료', 'item.mc:industrial_fuel': '공업 연료', 'item.mc:industrial_gauge_progress': '진행', 'item.mc:industrial_gauge_flame': '연료',
};
TEXT.zhCN = { ...TEXT.en,
    'industrial.status.running': '运行中', 'industrial.status.no_recipe': '未设置配方（潜行+右键设置）', 'industrial.status.no_material': '材料不足', 'industrial.status.no_fuel': '没有燃料', 'industrial.status.output_full': '产物存放已满（请领取）',
    'industrial.lore.recipe': '配方：%s', 'industrial.lore.next': '下次完成：%s', 'industrial.lore.pending': '待领取：%s 个', 'industrial.lore.quality_fixed': '自动生产的品质固定为 F', 'industrial.lore.fuel': '燃料：剩余 %s 次', 'industrial.lore.cycles_left': '按当前库存：%s 次（%s）', 'industrial.lore.fuel_hint': '木炭2 / 魔力石3 / 煤炭4 / 工业燃料64 次', 'industrial.lore.automated': '自动生产品',
    'industrial.menu.recipe': '配方：%s', 'industrial.menu.recipe_none': '未设置', 'industrial.menu.fuel': '燃料：剩余 %s 次', 'industrial.menu.made': '累计生产次数：%s', 'industrial.menu.help': '§7右键打开机器界面。在左侧投入口放入材料、中间下方放入燃料，机器会吸收并记录为库存。成品从右侧取出口领取。每次耗时为配方解锁等级×5秒，品质固定F，没有金钱和经验。',
    'industrial.menu.select_recipe': '选择配方', 'industrial.menu.collect': '全部领取', 'industrial.menu.stock': '库存', 'industrial.menu.log': '投入记录', 'industrial.menu.dismantle': '拆除',
    'industrial.recipe.body': '职业 Lv %s 以下的配方：%s 个（第 %s / %s 页）', 'industrial.recipe.search': '搜索', 'industrial.recipe.search_label': '物品名称或ID', 'industrial.recipe.prev': '上一页', 'industrial.recipe.next': '下一页', 'industrial.recipe.ingredients': '每次使用的材料：', 'industrial.recipe.results': '每次产出：', 'industrial.recipe.note': '§7品质固定为F。不使用添加剂、催化剂和配料。', 'industrial.recipe.set': '使用此配方', 'industrial.recipe.back': '返回', 'industrial.recipe.time': '每次 %s（解锁Lv%s×5秒）', 'industrial.recipe.search_clear': '清除搜索', 'industrial.recipe.filter': '按类别筛选', 'industrial.recipe.all_stations': '所有设备', 'industrial.menu.owner': '所有者：%s', 'industrial.menu.share': '共享设置', 'industrial.share.current': '当前设置：', 'industrial.share.mode.public': '所有有权限的人', 'industrial.share.mode.owner': '仅自己', 'industrial.share.mode.list': '仅指定的人', 'industrial.share.desc.public': '在此处有打开箱子等权限的人都可以使用。', 'industrial.share.desc.owner': '只有所有者可以使用。', 'industrial.share.desc.list': '只有所有者和下方列表中的人可以使用。', 'industrial.share.members': '指定的人：%s', 'industrial.share.add': '添加玩家', 'industrial.share.remove': '移除玩家', 'industrial.share.pick': '要添加的玩家（在线）', 'industrial.share.no_candidates': '§e没有可添加的玩家（仅限同一服务器）。', 'industrial.message.share_set': '§a共享设置已改为“%s”。', 'industrial.message.share_added': '§a已添加 %s。', 'industrial.message.share_removed': '§e已移除 %s。',
    'industrial.stock.title_line': '机器内的材料（%s 个）：', 'industrial.menu.stock_total': '材料库存：%s 个', 'industrial.stock.empty': '（无）', 'industrial.stock.note': '§7取出后品质说明会消失，按F・材料Lv1处理。', 'industrial.stock.withdraw': '取出全部材料', 'industrial.stock.withdraw_fuel': '取出全部燃料', 'industrial.stock.withdraw_one': '取出：', 'industrial.stock.fuel_line': '燃料（剩余 %s 次）：', 'industrial.stock.burning': '正在燃烧：%s 次（无法取出）', 'industrial.message.withdrawn_fuel': '§a已取出燃料 %s 个。',
    'industrial.log.empty': '暂无记录', 'industrial.log.to_stock': '库存', 'industrial.log.to_fuel': '燃料',
    'industrial.dismantle.body': '拆除机器，并将方块、材料、成品和燃料掉落在脚下。', 'industrial.dismantle.yes': '拆除',
    'industrial.message.placed': '§a已放置机器。潜行+右键选择配方。', 'industrial.message.limit': '§c本服务器每人最多 %s 台机器。', 'industrial.message.not_owner': '§c这台机器属于 %s。', 'industrial.message.rebuilt': '§e未找到机器内部，已重建（内部库存不会返还）。', 'industrial.message.dismantled': '§a已拆除机器。', 'industrial.message.collected': '§a已领取 %s 个。', 'industrial.message.withdrawn': '§a已取出材料 %s 个。', 'industrial.message.level': '§c此配方需要职业 Lv %s。', 'industrial.message.recipe_set': '§a配方已设为“%s”。', 'industrial.message.output_only': '§e取出口不能放入物品，已退回。', 'industrial.message.inventory_full': '§e背包已满，剩余物品仍在机器内。', 'industrial.message.not_empty': '§c机器内还有材料、燃料或成品，请先取出再拆除。', 'industrial.message.no_hopper': '§c机器正下方不能放置漏斗。',
    'industrial.ui.input': '投入口', 'industrial.ui.output': '取出口', 'industrial.ui.fuel': '燃料', 'item.mc:industrial_fuel': '工业燃料', 'item.mc:industrial_gauge_progress': '进度', 'item.mc:industrial_gauge_flame': '燃料',
};
TEXT.zhTW = { ...TEXT.zhCN,
    'industrial.status.running': '運轉中', 'industrial.status.no_recipe': '未設定配方（潛行+右鍵設定）', 'industrial.status.no_material': '材料不足', 'industrial.status.no_fuel': '沒有燃料', 'industrial.status.output_full': '產物存放已滿（請領取）',
    'industrial.lore.recipe': '配方：%s', 'industrial.lore.next': '下次完成：%s', 'industrial.lore.pending': '待領取：%s 個', 'industrial.lore.quality_fixed': '自動生產的品質固定為 F', 'industrial.lore.fuel': '燃料：剩餘 %s 次', 'industrial.lore.cycles_left': '依目前庫存：%s 次（%s）', 'industrial.lore.fuel_hint': '木炭2 / 魔力石3 / 煤炭4 / 工業燃料64 次', 'industrial.lore.automated': '自動生產品',
    'industrial.menu.recipe': '配方：%s', 'industrial.menu.recipe_none': '未設定', 'industrial.menu.fuel': '燃料：剩餘 %s 次', 'industrial.menu.made': '累計生產次數：%s', 'industrial.menu.help': '§7右鍵開啟機器介面。在左側投入口放入材料、中間下方放入燃料，機器會吸收並記錄為庫存。成品從右側取出口領取。每次耗時為配方解鎖等級×5秒，品質固定F，沒有金錢和經驗。',
    'industrial.menu.select_recipe': '選擇配方', 'industrial.menu.collect': '全部領取', 'industrial.menu.stock': '庫存', 'industrial.menu.log': '投入紀錄', 'industrial.menu.dismantle': '拆除',
    'industrial.recipe.body': '職業 Lv %s 以下的配方：%s 個（第 %s / %s 頁）', 'industrial.recipe.search': '搜尋', 'industrial.recipe.search_label': '物品名稱或ID', 'industrial.recipe.prev': '上一頁', 'industrial.recipe.next': '下一頁', 'industrial.recipe.ingredients': '每次使用的材料：', 'industrial.recipe.results': '每次產出：', 'industrial.recipe.note': '§7品質固定為F。不使用添加劑、催化劑和配料。', 'industrial.recipe.set': '使用此配方', 'industrial.recipe.back': '返回', 'industrial.recipe.time': '每次 %s（解鎖Lv%s×5秒）', 'industrial.recipe.search_clear': '清除搜尋', 'industrial.recipe.filter': '依類別篩選', 'industrial.recipe.all_stations': '所有設備', 'industrial.menu.owner': '擁有者：%s', 'industrial.menu.share': '共享設定', 'industrial.share.current': '目前設定：', 'industrial.share.mode.public': '所有有權限的人', 'industrial.share.mode.owner': '僅自己', 'industrial.share.mode.list': '僅指定的人', 'industrial.share.desc.public': '在此處有開啟箱子等權限的人都可以使用。', 'industrial.share.desc.owner': '只有擁有者可以使用。', 'industrial.share.desc.list': '只有擁有者和下方列表中的人可以使用。', 'industrial.share.members': '指定的人：%s', 'industrial.share.add': '新增玩家', 'industrial.share.remove': '移除玩家', 'industrial.share.pick': '要新增的玩家（線上）', 'industrial.share.no_candidates': '§e沒有可新增的玩家（僅限同一伺服器）。', 'industrial.message.share_set': '§a共享設定已改為「%s」。', 'industrial.message.share_added': '§a已新增 %s。', 'industrial.message.share_removed': '§e已移除 %s。',
    'industrial.stock.title_line': '機器內的材料（%s 個）：', 'industrial.menu.stock_total': '材料庫存：%s 個', 'industrial.stock.empty': '（無）', 'industrial.stock.note': '§7取出後品質說明會消失，按F・材料Lv1處理。', 'industrial.stock.withdraw': '取出全部材料', 'industrial.stock.withdraw_fuel': '取出全部燃料', 'industrial.stock.withdraw_one': '取出：', 'industrial.stock.fuel_line': '燃料（剩餘 %s 次）：', 'industrial.stock.burning': '正在燃燒：%s 次（無法取出）', 'industrial.message.withdrawn_fuel': '§a已取出燃料 %s 個。',
    'industrial.log.empty': '尚無紀錄', 'industrial.log.to_stock': '庫存', 'industrial.log.to_fuel': '燃料',
    'industrial.dismantle.body': '拆除機器，並將方塊、材料、成品和燃料掉落在腳下。', 'industrial.dismantle.yes': '拆除',
    'industrial.message.placed': '§a已放置機器。潛行+右鍵選擇配方。', 'industrial.message.limit': '§c本伺服器每人最多 %s 台機器。', 'industrial.message.not_owner': '§c這台機器屬於 %s。', 'industrial.message.rebuilt': '§e找不到機器內部，已重建（內部庫存不會返還）。', 'industrial.message.dismantled': '§a已拆除機器。', 'industrial.message.collected': '§a已領取 %s 個。', 'industrial.message.withdrawn': '§a已取出材料 %s 個。', 'industrial.message.level': '§c此配方需要職業 Lv %s。', 'industrial.message.recipe_set': '§a配方已設為「%s」。', 'industrial.message.inventory_full': '§e背包已滿，剩餘物品仍在機器內。', 'industrial.message.not_empty': '§c機器內還有材料、燃料或成品，請先取出再拆除。', 'industrial.message.no_hopper': '§c機器正下方不能放置漏斗。', 'industrial.message.output_only': '§e取出口不能放入物品，已退回。',
    'industrial.ui.input': '投入口', 'industrial.ui.output': '取出口', 'industrial.ui.fuel': '燃料', 'item.mc:industrial_fuel': '工業燃料', 'item.mc:industrial_gauge_progress': '進度', 'item.mc:industrial_gauge_flame': '燃料',
};
const KO_STATIONS = { cuttingboard: '도마', ironboard: '철판', fryingpan: '프라이팬', stew: '냄비', deepstew: '깊은 냄비', frystew: '튀김 냄비', mixer: '믹서', ovenrange: '오븐', ricecooker: '밥솥', steamer: '찜기', fermentationmachine: '발효기', shavedicemachine: '빙수기' };
const CN_STATIONS = { cuttingboard: '砧板', ironboard: '铁板', fryingpan: '平底锅', stew: '锅', deepstew: '深锅', frystew: '油炸锅', mixer: '搅拌机', ovenrange: '烤箱', ricecooker: '电饭煲', steamer: '蒸笼', fermentationmachine: '发酵机', shavedicemachine: '刨冰机' };
const TW_STATIONS = { ...CN_STATIONS, ironboard: '鐵板', fryingpan: '平底鍋', stew: '鍋', deepstew: '深鍋', frystew: '油炸鍋', mixer: '攪拌機', ovenrange: '烤箱', ricecooker: '電鍋', steamer: '蒸籠', fermentationmachine: '發酵機', shavedicemachine: '刨冰機' };
for (const [table, names] of [[TEXT.ko, KO_STATIONS], [TEXT.zhCN, CN_STATIONS], [TEXT.zhTW, TW_STATIONS]]) {
    for (const [station, name] of Object.entries(names)) table[`industrial.station.${station}`] = name;
}

// 画面の切り替えに使う印（色コードだけなので見えない）。名前の先頭に付ける。
const UI_MARK = { industrial_forge: '§0§1§r', industrial_reactor: '§0§2§r', industrial_kitchen: '§0§3§r' };

const LANGS = [['ja_JP', 'ja', 'ja'], ['en_US', 'en', 'en'], ['en_GB', 'en', 'en'], ['ko_KR', 'ko', 'ko'], ['zh_CN', 'zhCN', 'zhCN'], ['zh_TW', 'zhTW', 'zhTW']];
for (const [file, table, nameKey] of LANGS) {
    const path = join(rp, `texts/${file}.lang`);
    if (!existsSync(path)) continue;
    const entries = { ...TEXT[table] };
    for (const machine of MACHINES) {
        entries[`tile.mc:${machine.id}.name`] = machine[nameKey];
        entries[`item.mc:${machine.id}`] = machine[nameKey];
        entries[`entity.mc:${machine.id}_core.name`] = UI_MARK[machine.id] + machine[nameKey];
    }
    // アイテム名のキーはこのパックでは item.mc:<id>（.name なし）。念のため .name 付きも書く
    const lines = Object.entries(entries).map(([key, value]) => {
        if (key.startsWith('item.mc:industrial_') && !key.endsWith('.name')) {
            if (key === 'item.mc:industrial_gauge_progress') return Array.from({ length: 9 }, (_, i) => `item.mc:industrial_gauge_progress_${i}=${value}\nitem.mc:industrial_gauge_progress_${i}.name=${value}`).join('\n');
            if (key === 'item.mc:industrial_gauge_flame') return Array.from({ length: 5 }, (_, i) => `item.mc:industrial_gauge_flame_${i}=${value}\nitem.mc:industrial_gauge_flame_${i}.name=${value}`).join('\n');
            return `${key}=${value}\n${key}.name=${value}`;
        }
        return `${key}=${value}`;
    });
    const source = readFileSync(path, 'utf8').split(/\r?\n/)
        .filter((line) => !/^(industrial\.|tile\.mc:industrial_|item\.mc:industrial_|entity\.mc:industrial_|## Industrial)/.test(line))
        .join('\n').trimEnd();
    write(path, `${source}\n\n## Industrial machines\n${lines.join('\n')}\n`);
}

console.log(`Generated ${MACHINES.length} industrial machines, gauges, UI backgrounds and 6 language tables into ${rp}.`);
