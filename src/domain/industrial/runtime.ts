/**
 * 自動生産機（自動鍛造機・自動反応槽・自動調理機）。
 *
 * - 本体はブロック。中身は同じ場所に置く見えないエンティティのインベントリ（27 枠）。
 * - 右クリック: 機械の画面（JSON UI で機械ごとに専用の見た目）。
 * - しゃがみ＋右クリック: フォーム（レシピ選択・まとめて受け取る・在庫・投入の記録・撤去）。
 * - 投入口に入れた素材・燃料は、機械が吸い込んで在庫として記録する。
 * - 生産は毎 tick 動かさない。開いたとき・見ている間（2 分）に、経過時間からまとめて計算する。
 * - 品質は F 固定。お金と職業経験値は入らない。
 */
import {
    BlockPermutation,
    Entity,
    ItemLockMode,
    ItemStack,
    Player,
    system,
    world,
    type Block,
    type Container,
    type RawMessage,
} from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";
import {
    FILLER_ITEM_ID,
    INDUSTRIAL_CONTAINER_SIZE,
    INDUSTRIAL_CYCLE_MS,
    INDUSTRIAL_MACHINES,
    INDUSTRIAL_MACHINES_PER_PLAYER,
    SLOT_FILLERS,
    SLOT_FLAME,
    SLOT_FUEL,
    SLOT_INPUTS,
    SLOT_OUTPUTS,
    SLOT_PROGRESS,
    flameFrame,
    flameItemId,
    industrialKindFromBlock,
    industrialKindFromEntity,
    isIndustrialGauge,
    progressFrame,
    progressItemId,
    type IndustrialKind,
} from "@/content/industrial/config.js";
import { industrialCatalog, industrialRecipe, type IndustrialCatalogEntry } from "@/content/industrial/recipes.js";
import {
    absorbTarget,
    absorbableAmount,
    stockTotal,
    totalFuel,
    judgeOutputSlot,
    advanceIndustrial,
    applyAbsorb,
    cyclesUntilEmpty,
    industrialStatus,
    newIndustrialState,
    outputTotal,
    parseIndustrialState,
    parseOutputKey,
    recipeIngredients,
    resolveIndustrialResults,
    takeOutputs,
    type IndustrialState,
} from "./simulation.js";
import { JobLevel } from "@/domain/jobs/job-level.js";
import { createResultStacks } from "@/domain/recipes/recipe-result.js";
import { recipeMatchesSearch, cleanRecipeSearchQuery } from "@/domain/recipes/recipe-list.js";
import { itemIdToPath } from "@/config/textures.js";
import { finishForgedEquipmentItem } from "../../../../karoearth/src/solo-leveling/equipment/service.js";

const STATE_KEY = "industrial:state";
const REGISTRY_KEY = "industrial:registry";
const WATCH_MS = 2 * 60 * 1000;
const RECIPES_PER_PAGE = 30;
const SEPARATOR = "§r§a==============";

/* =========================================================
   台数の記録（鯖ごと）
========================================================= */
type Registry = Record<string, string>; // "dim|x|y|z" -> ownerId

function readRegistry(): Registry {
    try {
        const raw = world.getDynamicProperty(REGISTRY_KEY);
        if (typeof raw !== "string") return {};
        const data = JSON.parse(raw);
        return data && typeof data === "object" ? data as Registry : {};
    } catch {
        return {};
    }
}

function writeRegistry(registry: Registry) {
    world.setDynamicProperty(REGISTRY_KEY, JSON.stringify(registry));
}

function locationKey(dimensionId: string, x: number, y: number, z: number) {
    return `${dimensionId}|${Math.floor(x)}|${Math.floor(y)}|${Math.floor(z)}`;
}

function countOwned(ownerId: string): number {
    let count = 0;
    for (const owner of Object.values(readRegistry())) if (owner === ownerId) count++;
    return count;
}

function registerMachine(key: string, ownerId: string) {
    const registry = readRegistry();
    registry[key] = ownerId;
    writeRegistry(registry);
}

function unregisterMachine(key: string) {
    const registry = readRegistry();
    if (!(key in registry)) return;
    delete registry[key];
    writeRegistry(registry);
}

/* =========================================================
   状態の読み書き
========================================================= */
function loadState(entity: Entity, kind: IndustrialKind): IndustrialState | undefined {
    return parseIndustrialState(entity.getDynamicProperty(STATE_KEY), kind);
}

function saveState(entity: Entity, state: IndustrialState) {
    entity.setDynamicProperty(STATE_KEY, JSON.stringify(state));
}

function containerOf(entity: Entity): Container | undefined {
    try {
        return (entity.getComponent("minecraft:inventory") as any)?.container as Container | undefined;
    } catch {
        return undefined;
    }
}

function machineBlockLocation(entity: Entity) {
    const l = entity.location;
    return { x: Math.floor(l.x), y: Math.floor(l.y + 0.05), z: Math.floor(l.z) };
}

function machineBlock(entity: Entity): Block | undefined {
    try {
        return entity.dimension.getBlock(machineBlockLocation(entity));
    } catch {
        return undefined;
    }
}

/* =========================================================
   表示用
========================================================= */
const maxAmountCache = new Map<string, number>();
function maxAmountOf(id: string): number {
    let value = maxAmountCache.get(id);
    if (value === undefined) {
        try {
            value = new ItemStack(id).maxAmount;
        } catch {
            value = 64;
        }
        maxAmountCache.set(id, value);
    }
    return value;
}

function itemNameMessage(id: string): RawMessage {
    try {
        return { translate: new ItemStack(id).localizationKey };
    } catch {
        return { text: id };
    }
}

function recipeResultMessage(recipe: IndustrialCatalogEntry | undefined): RawMessage {
    if (!recipe) return { translate: "industrial.menu.recipe_none" };
    const main = resolveIndustrialResults(recipe.result)[0];
    if (!main) return { text: recipe.key };
    const parts: RawMessage[] = [itemNameMessage(main.id), { text: ` ×${main.count}` }];
    if (recipe.station) parts.push({ text: " §7(" }, { translate: `industrial.station.${recipe.station}` }, { text: "§7)" });
    return { rawtext: parts };
}

function formatDuration(ms: number): string {
    const totalMinutes = Math.max(0, Math.ceil(ms / 60000));
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return hours > 0 ? `${hours}h${String(minutes).padStart(2, "0")}m` : `${minutes}m`;
}

function jobLevel(player: Player, kind: IndustrialKind): number {
    try {
        return new JobLevel(player, INDUSTRIAL_MACHINES[kind].job).getLevel();
    } catch {
        return 1;
    }
}

/* =========================================================
   完成品の作成（品質 F 固定）
========================================================= */
function createProduct(kind: IndustrialKind, id: string, amount: number, plain: boolean): ItemStack | undefined {
    let stack: ItemStack | undefined;
    try {
        stack = createResultStacks(id, amount)[0];
    } catch {
        return undefined;
    }
    if (!stack || plain) return stack;
    const qualityKey = kind === "forge" ? "smelting.lore.quality" : kind === "reactor" ? "chemistry.lore.purity" : "cooking.lore.quality";
    try {
        stack.setLore([
            { rawtext: [{ text: SEPARATOR }] },
            { rawtext: [{ text: "§r§e" }, { translate: qualityKey, with: ["F"] }] },
            { rawtext: [{ text: "§r§7" }, { translate: "industrial.lore.automated" }] },
            { rawtext: [{ text: SEPARATOR }] },
        ]);
        if (kind === "forge") finishForgedEquipmentItem(stack, "F");
    } catch {
        // 説明文を付けられない品はそのまま渡す（品質なし＝F 相当）。
    }
    return stack;
}

/* =========================================================
   画面の目盛り
========================================================= */
const gaugeSignature = new Map<string, string>();

function gaugeStack(id: string, lore: RawMessage[]): ItemStack {
    const stack = new ItemStack(id);
    stack.lockMode = ItemLockMode.slot;
    if (lore.length) stack.setLore(lore);
    return stack;
}

function updateGauges(entity: Entity, container: Container, state: IndustrialState, recipe: IndustrialCatalogEntry | undefined) {
    const status = industrialStatus(state, recipe);
    const running = status === "running";
    const pFrame = progressFrame(state.progress, running);
    const fuelLeft = totalFuel(state);
    const fFrame = flameFrame(fuelLeft);
    const remaining = running ? INDUSTRIAL_CYCLE_MS - state.progress : 0;
    const cycles = cyclesUntilEmpty(state, recipe);
    const signature = [pFrame, fFrame, status, state.recipe ?? "", Math.ceil(remaining / 60000), fuelLeft, cycles, outputTotal(state)].join("|");
    const cacheKey = entity.id;
    const intact = container.getItem(SLOT_PROGRESS)?.typeId === progressItemId(pFrame)
        && container.getItem(SLOT_FLAME)?.typeId === flameItemId(fFrame)
        && SLOT_FILLERS.every((slot) => container.getItem(slot)?.typeId === FILLER_ITEM_ID);
    if (intact && gaugeSignature.get(cacheKey) === signature) return;
    gaugeSignature.set(cacheKey, signature);

    container.setItem(SLOT_PROGRESS, gaugeStack(progressItemId(pFrame), [
        { rawtext: [{ text: "§r§f" }, { translate: "industrial.lore.recipe", with: { rawtext: [recipeResultMessage(recipe)] } }] },
        { rawtext: [{ text: running ? "§r§a" : "§r§c" }, { translate: `industrial.status.${status}` }] },
        { rawtext: [{ text: "§r§7" }, { translate: "industrial.lore.next", with: [running ? formatDuration(remaining) : "-"] }] },
        { rawtext: [{ text: "§r§7" }, { translate: "industrial.lore.pending", with: [String(outputTotal(state))] }] },
        { rawtext: [{ text: "§r§8" }, { translate: "industrial.lore.quality_fixed" }] },
    ]));
    container.setItem(SLOT_FLAME, gaugeStack(flameItemId(fFrame), [
        { rawtext: [{ text: "§r§6" }, { translate: "industrial.lore.fuel", with: [String(fuelLeft)] }] },
        { rawtext: [{ text: "§r§7" }, { translate: "industrial.lore.cycles_left", with: [String(cycles), formatDuration(cycles * INDUSTRIAL_CYCLE_MS)] }] },
        { rawtext: [{ text: "§r§8" }, { translate: "industrial.lore.fuel_hint" }] },
    ]));
    for (const slot of SLOT_FILLERS) {
        if (container.getItem(slot)?.typeId !== FILLER_ITEM_ID) container.setItem(slot, gaugeStack(FILLER_ITEM_ID, []));
    }
}

/* =========================================================
   吸い込み・生産・取り出し口
========================================================= */
function canAbsorbStack(item: ItemStack): boolean {
    try {
        const durability = item.getComponent("minecraft:durability") as any;
        if (durability && durability.damage > 0) return false;
        const enchantable = item.getComponent("minecraft:enchantable") as any;
        if (enchantable && enchantable.getEnchantments().length > 0) return false;
        if (item.getDynamicPropertyIds().length > 0) return false;
        if (item.nameTag) return false;
    } catch {
        return false;
    }
    return true;
}

function absorbInputs(container: Container, state: IndustrialState, recipe: IndustrialCatalogEntry | undefined, who: string, now: number): boolean {
    let changed = false;
    for (const slot of [...SLOT_INPUTS, SLOT_FUEL]) {
        const item = container.getItem(slot);
        if (!item) continue;
        if (isIndustrialGauge(item.typeId)) {
            container.setItem(slot, undefined);
            continue;
        }
        if (!canAbsorbStack(item)) continue;
        const target = absorbTarget(item.typeId, slot === SLOT_FUEL, recipe);
        if (!target) continue;
        const amount = absorbableAmount(state, item.typeId, item.amount, target);
        if (amount <= 0) continue;
        applyAbsorb(state, item.typeId, amount, target, who, now);
        if (amount >= item.amount) {
            container.setItem(slot, undefined);
        } else {
            item.amount -= amount;
            container.setItem(slot, item);
        }
        changed = true;
    }
    return changed;
}

function onlinePlayerByName(name: string): Player | undefined {
    if (!name) return undefined;
    return world.getPlayers({ name })[0];
}

/** 取り出し口に人が入れた品は、入れた人へ戻す（いなければ足元へ落とす）。 */
function guardOutputs(entity: Entity, container: Container, state: IndustrialState, who: string) {
    for (const slot of SLOT_OUTPUTS) {
        const key = String(slot);
        const item = container.getItem(slot);
        const verdict = judgeOutputSlot(state.placed[key], item);
        if (verdict === "empty") {
            delete state.placed[key];
        } else if (verdict === "ok") {
            state.placed[key] = [item!.typeId, item!.amount];
        } else {
            container.setItem(slot, undefined);
            delete state.placed[key];
            const player = onlinePlayerByName(who);
            if (player) {
                giveOrDrop(player, item!);
                player.sendMessage({ translate: "industrial.message.output_only" });
            } else {
                dropAt(entity, item!);
            }
        }
    }
}

function fillOutputs(kind: IndustrialKind, container: Container, state: IndustrialState): boolean {
    const free = SLOT_OUTPUTS.filter((slot) => !container.getItem(slot));
    if (free.length === 0 || outputTotal(state) === 0) return false;
    const taken = takeOutputs(state, maxAmountOf, free.length);
    taken.forEach((entry, index) => {
        const stack = createProduct(kind, entry.id, entry.amount, entry.plain);
        if (!stack) return;
        container.setItem(free[index], stack);
        state.placed[String(free[index])] = [stack.typeId, stack.amount];
    });
    return taken.length > 0;
}

/** 1 回分の更新。機械が壊れていれば中身を落として消す。 */
function refreshMachine(entity: Entity, who = ""): IndustrialState | undefined {
    if (!entity.isValid) return undefined;
    const kind = industrialKindFromEntity(entity.typeId);
    if (!kind) return undefined;
    const block = machineBlock(entity);
    if (block && block.typeId !== INDUSTRIAL_MACHINES[kind].block) {
        dismantleMachine(entity, kind, undefined, false);
        return undefined;
    }
    const state = loadState(entity, kind);
    const container = containerOf(entity);
    if (!state || !container) return undefined;
    const now = Date.now();
    const recipe = industrialRecipe(kind, state.recipe);
    absorbInputs(container, state, recipe, who, now);
    guardOutputs(entity, container, state, who);
    advanceIndustrial(state, recipe, now);
    fillOutputs(kind, container, state);
    updateGauges(entity, container, state, recipe);
    saveState(entity, state);
    return state;
}

/* =========================================================
   見ている間だけ 1 秒ごとに更新する
========================================================= */
const watched = new Map<string, { entity: Entity; until: number; who: string }>();

function watch(entity: Entity, who: string) {
    watched.set(entity.id, { entity, until: Date.now() + WATCH_MS, who });
}

system.runInterval(() => {
    if (watched.size === 0) return;
    const now = Date.now();
    for (const [id, entry] of watched) {
        if (now > entry.until || !entry.entity.isValid) {
            watched.delete(id);
            gaugeSignature.delete(id);
            continue;
        }
        try {
            refreshMachine(entry.entity, entry.who);
        } catch (error) {
            watched.delete(id);
            console.warn(`[industrial] refresh failed: ${error}`);
        }
    }
}, 20);

/* =========================================================
   撤去
========================================================= */
function dropAt(entity: Entity, stack: ItemStack) {
    try {
        entity.dimension.spawnItem(stack, { x: entity.location.x, y: entity.location.y + 0.5, z: entity.location.z });
    } catch {
        // 読み込まれていない場所では落とせない。
    }
}

function dropCounts(entity: Entity, counts: Record<string, number>, make: (id: string, amount: number) => ItemStack | undefined) {
    for (const [id, total] of Object.entries(counts)) {
        let left = total;
        const max = maxAmountOf(id);
        while (left > 0) {
            const amount = Math.min(max, left);
            left -= amount;
            const stack = make(id, amount);
            if (stack) dropAt(entity, stack);
        }
    }
}

function dismantleMachine(entity: Entity, kind: IndustrialKind, player: Player | undefined, giveBlock: boolean) {
    const state = loadState(entity, kind);
    const container = containerOf(entity);
    const location = machineBlockLocation(entity);
    const key = locationKey(entity.dimension.id, location.x, location.y, location.z);
    if (container) {
        for (let slot = 0; slot < Math.min(container.size, INDUSTRIAL_CONTAINER_SIZE); slot++) {
            const item = container.getItem(slot);
            if (item && !isIndustrialGauge(item.typeId)) dropAt(entity, item);
            container.setItem(slot, undefined);
        }
    }
    if (state) {
        dropCounts(entity, state.stock, (id, amount) => { try { return new ItemStack(id, amount); } catch { return undefined; } });
        for (const [key, amount] of Object.entries(state.out)) {
            const { id, plain } = parseOutputKey(key);
            dropCounts(entity, { [id]: amount }, (itemId, n) => createProduct(kind, itemId, n, plain));
        }
        // 燃やしていない燃料はそのまま返す（燃えている 1 個分は戻らない）。
        dropCounts(entity, state.fuelItems, (id, amount) => { try { return new ItemStack(id, amount); } catch { return undefined; } });
    }
    if (giveBlock) {
        try {
            const block = entity.dimension.getBlock(location);
            if (block?.typeId === INDUSTRIAL_MACHINES[kind].block) block.setPermutation(BlockPermutation.resolve("minecraft:air"));
        } catch { /* ignore */ }
        dropAt(entity, new ItemStack(INDUSTRIAL_MACHINES[kind].block, 1));
    }
    unregisterMachine(key);
    watched.delete(entity.id);
    gaugeSignature.delete(entity.id);
    entity.remove();
    player?.sendMessage({ translate: "industrial.message.dismantled" });
}

/* =========================================================
   設置
========================================================= */
function spawnCore(block: Block, kind: IndustrialKind, player: Player): Entity | undefined {
    const location = { x: block.x + 0.5, y: block.y, z: block.z + 0.5 };
    const entity = block.dimension.spawnEntity(INDUSTRIAL_MACHINES[kind].entity as any, location);
    saveState(entity, newIndustrialState(kind, player.id, player.name, Date.now()));
    const container = containerOf(entity);
    const state = loadState(entity, kind);
    if (container && state) updateGauges(entity, container, state, undefined);
    registerMachine(locationKey(block.dimension.id, block.x, block.y, block.z), player.id);
    return entity;
}

function findCore(block: Block, kind: IndustrialKind): Entity | undefined {
    try {
        return block.dimension.getEntities({
            type: INDUSTRIAL_MACHINES[kind].entity,
            location: { x: block.x + 0.5, y: block.y, z: block.z + 0.5 },
            maxDistance: 0.75,
        })[0];
    } catch {
        return undefined;
    }
}

world.beforeEvents.playerPlaceBlock.subscribe((event) => {
    const kind = industrialKindFromBlock(event.permutationToPlace.type.id);
    if (!kind || event.cancel) return;
    const player = event.player;
    if (player.hasTag("adminmode")) return;
    if (countOwned(player.id) >= INDUSTRIAL_MACHINES_PER_PLAYER) {
        event.cancel = true;
        system.run(() => player.sendMessage({ translate: "industrial.message.limit", with: [String(INDUSTRIAL_MACHINES_PER_PLAYER)] }));
    }
});

world.afterEvents.playerPlaceBlock.subscribe((event) => {
    const kind = industrialKindFromBlock(event.block.typeId);
    if (!kind) return;
    try {
        if (!findCore(event.block, kind)) spawnCore(event.block, kind, event.player);
        event.player.sendMessage({ translate: "industrial.message.placed" });
    } catch (error) {
        console.warn(`[industrial] place failed: ${error}`);
    }
});

/* =========================================================
   操作
========================================================= */
function isOwner(player: Player, state: IndustrialState | undefined): boolean {
    return !!state && (state.owner === player.id || player.hasTag("adminmode"));
}

world.beforeEvents.playerInteractWithEntity.subscribe((event) => {
    const kind = industrialKindFromEntity(event.target.typeId);
    if (!kind) return;
    const { player, target } = event;
    const state = parseIndustrialState(target.getDynamicProperty(STATE_KEY), kind);
    if (!isOwner(player, state)) {
        event.cancel = true;
        system.run(() => player.sendMessage({ translate: "industrial.message.not_owner", with: [state?.ownerName ?? "?"] }));
        return;
    }
    if (player.isSneaking) {
        event.cancel = true;
        system.run(() => { void openMachineMenu(player, target, kind); });
        return;
    }
    const who = player.name;
    system.run(() => {
        if (!target.isValid) return;
        refreshMachine(target, who);
        watch(target, who);
    });
});

// 中身のエンティティが無くなっていたとき（コマンドで消えた等）に、持ち主が触ると作り直す。
world.beforeEvents.playerInteractWithBlock.subscribe((event) => {
    const kind = industrialKindFromBlock(event.block.typeId);
    if (!kind || event.cancel) return;
    const { player, block } = event;
    event.cancel = true;
    if (!event.isFirstEvent) return;
    system.run(() => {
        if (findCore(block, kind)) return;
        const owner = readRegistry()[locationKey(block.dimension.id, block.x, block.y, block.z)];
        if (owner && owner !== player.id && !player.hasTag("adminmode")) {
            player.sendMessage({ translate: "industrial.message.not_owner", with: ["?"] });
            return;
        }
        spawnCore(block, kind, player);
        player.sendMessage({ translate: "industrial.message.rebuilt" });
    });
});

// 爆発などでブロックだけ壊れたときは、次に読み込まれたとき中身を落とす。
world.afterEvents.entityLoad.subscribe((event) => {
    const entity = event.entity;
    if (!entity.isValid || !industrialKindFromEntity(entity.typeId)) return;
    system.run(() => {
        try {
            const kind = industrialKindFromEntity(entity.typeId)!;
            const block = machineBlock(entity);
            if (block && block.typeId !== INDUSTRIAL_MACHINES[kind].block) dismantleMachine(entity, kind, undefined, false);
        } catch { /* ignore */ }
    });
});

world.afterEvents.playerBreakBlock.subscribe((event) => {
    const kind = industrialKindFromBlock(event.brokenBlockPermutation.type.id);
    if (!kind) return;
    const core = findCore(event.block, kind);
    if (core) dismantleMachine(core, kind, undefined, false);
    else unregisterMachine(locationKey(event.block.dimension.id, event.block.x, event.block.y, event.block.z));
});

/* =========================================================
   フォーム
========================================================= */
function stillUsable(player: Player, entity: Entity): boolean {
    if (!player.isValid || !entity.isValid) return false;
    if (player.dimension.id !== entity.dimension.id) return false;
    const a = player.location, b = entity.location;
    return (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2 <= 100;
}

async function openMachineMenu(player: Player, entity: Entity, kind: IndustrialKind): Promise<void> {
    if (!stillUsable(player, entity)) return;
    const state = refreshMachine(entity, player.name);
    if (!state || !isOwner(player, state)) return;
    const recipe = industrialRecipe(kind, state.recipe);
    const status = industrialStatus(state, recipe);
    const cycles = cyclesUntilEmpty(state, recipe);
    const body: RawMessage[] = [
        { translate: "industrial.menu.recipe", with: { rawtext: [recipeResultMessage(recipe)] } }, { text: "\n" },
        { text: status === "running" ? "§a" : "§c" }, { translate: `industrial.status.${status}` }, { text: "§r\n" },
        { translate: "industrial.menu.fuel", with: [String(totalFuel(state))] }, { text: "\n" },
        { translate: "industrial.menu.stock_total", with: [String(stockTotal(state))] }, { text: "\n" },
        { translate: "industrial.lore.cycles_left", with: [String(cycles), formatDuration(cycles * INDUSTRIAL_CYCLE_MS)] }, { text: "\n" },
        { translate: "industrial.lore.pending", with: [String(outputTotal(state))] }, { text: "\n" },
        { translate: "industrial.menu.made", with: [String(state.made)] }, { text: "\n\n" },
        { translate: "industrial.menu.help" },
    ];
    const form = new ActionFormData()
        .title({ translate: `tile.${INDUSTRIAL_MACHINES[kind].block}.name` })
        .body({ rawtext: body })
        .button({ translate: "industrial.menu.select_recipe" }, "textures/ui/icon_recipe_item")
        .button({ translate: "industrial.menu.collect" }, "textures/ui/download_backup")
        .button({ translate: "industrial.menu.stock" }, "textures/ui/inventory_icon")
        .button({ translate: "industrial.menu.log" }, "textures/ui/book_edit_default")
        .button({ translate: "industrial.menu.dismantle" }, "textures/ui/trash");
    const response = await form.show(player);
    if (response.canceled || response.selection === undefined || !stillUsable(player, entity)) return;
    switch (response.selection) {
        case 0: return openRecipeList(player, entity, kind, 0, "");
        case 1: return collectAll(player, entity, kind);
        case 2: return openStock(player, entity, kind);
        case 3: return openLog(player, entity, kind);
        case 4: return confirmDismantle(player, entity, kind);
    }
}

function giveOrDrop(player: Player, stack: ItemStack) {
    const inventory = (player.getComponent("minecraft:inventory") as any)?.container as Container | undefined;
    const leftover = inventory ? inventory.addItem(stack) : stack;
    if (leftover) player.dimension.spawnItem(leftover, player.location);
}

function playerContainer(player: Player): Container | undefined {
    return (player.getComponent("minecraft:inventory") as any)?.container as Container | undefined;
}

/** 手持ちに入る分だけ渡す。渡せた個数を返す（足元には落とさない）。 */
function giveUpTo(player: Player, stack: ItemStack): number {
    const inventory = playerContainer(player);
    if (!inventory) return 0;
    const want = stack.amount;
    const leftover = inventory.addItem(stack);
    return want - (leftover?.amount ?? 0);
}

/** 台帳（ID -> 個数）から、手持ちに入る分だけ渡して減らす。 */
function giveFromLedger(player: Player, ledger: Record<string, number>, onlyId: string | undefined, make: (key: string, amount: number) => ItemStack | undefined): { given: number; full: boolean } {
    let given = 0;
    for (const key of Object.keys(ledger)) {
        if (onlyId && onlyId !== key) continue;
        while ((ledger[key] ?? 0) > 0) {
            const id = parseOutputKey(key).id;
            const n = Math.min(maxAmountOf(id), ledger[key]);
            const stack = make(key, n);
            if (!stack) { delete ledger[key]; break; }
            const done = giveUpTo(player, stack);
            ledger[key] -= done;
            given += done;
            if (ledger[key] <= 0) delete ledger[key];
            if (done < n) return { given, full: true };
        }
    }
    return { given, full: false };
}

function collectAll(player: Player, entity: Entity, kind: IndustrialKind) {
    const state = refreshMachine(entity, player.name);
    const container = containerOf(entity);
    if (!state || !container) return;
    let total = 0, full = false;
    for (const slot of SLOT_OUTPUTS) {
        const item = container.getItem(slot);
        if (!item) continue;
        const want = item.amount;
        const done = giveUpTo(player, item.clone());
        total += done;
        if (done >= want) {
            container.setItem(slot, undefined);
            delete state.placed[String(slot)];
        } else {
            item.amount = want - done;
            container.setItem(slot, item);
            state.placed[String(slot)] = [item.typeId, item.amount];
            full = true;
            break;
        }
    }
    if (!full) {
        const result = giveFromLedger(player, state.out, undefined, (key, n) => {
            const { id, plain } = parseOutputKey(key);
            return createProduct(kind, id, n, plain);
        });
        total += result.given;
        full = result.full;
    }
    saveState(entity, state);
    refreshMachine(entity, player.name);
    player.sendMessage({ translate: "industrial.message.collected", with: [String(total)] });
    if (full) player.sendMessage({ translate: "industrial.message.inventory_full" });
}

async function openRecipeList(player: Player, entity: Entity, kind: IndustrialKind, page: number, query: string): Promise<void> {
    const level = jobLevel(player, kind);
    const cleanQuery = cleanRecipeSearchQuery(query);
    const all = [...industrialCatalog(kind).values()]
        .filter((recipe) => recipe.requiredLevel <= level || player.hasTag("adminmode"))
        .filter((recipe) => !cleanQuery || recipeMatchesSearch(recipe.key, recipe as any, cleanQuery))
        .sort((a, b) => a.requiredLevel - b.requiredLevel || a.key.localeCompare(b.key));
    const pages = Math.max(1, Math.ceil(all.length / RECIPES_PER_PAGE));
    const current = Math.max(0, Math.min(pages - 1, page));
    const slice = all.slice(current * RECIPES_PER_PAGE, (current + 1) * RECIPES_PER_PAGE);

    const form = new ActionFormData()
        .title({ translate: "industrial.menu.select_recipe" })
        .body({ rawtext: [{ translate: "industrial.recipe.body", with: [String(level), String(all.length), String(current + 1), String(pages)] }] });
    const actions: Array<() => Promise<void> | void> = [];
    form.button({ translate: "industrial.recipe.search" }, "textures/ui/magnifyingGlass");
    actions.push(() => openRecipeSearch(player, entity, kind));
    if (current > 0) {
        form.button({ translate: "industrial.recipe.prev" }, "textures/ui/arrow_left");
        actions.push(() => openRecipeList(player, entity, kind, current - 1, query));
    }
    if (current < pages - 1) {
        form.button({ translate: "industrial.recipe.next" }, "textures/ui/arrow_right");
        actions.push(() => openRecipeList(player, entity, kind, current + 1, query));
    }
    for (const recipe of slice) {
        const main = resolveIndustrialResults(recipe.result)[0];
        const icon = main ? (itemIdToPath as Record<string, string>)[main.id] : undefined;
        form.button({ rawtext: [{ text: `§8Lv${recipe.requiredLevel} §r` }, recipeResultMessage(recipe)] }, icon);
        actions.push(() => confirmRecipe(player, entity, kind, recipe));
    }
    const response = await form.show(player);
    if (response.canceled || response.selection === undefined || !stillUsable(player, entity)) return;
    await actions[response.selection]?.();
}

async function openRecipeSearch(player: Player, entity: Entity, kind: IndustrialKind): Promise<void> {
    const response = await new ModalFormData()
        .title({ translate: "industrial.recipe.search" })
        .textField({ translate: "industrial.recipe.search_label" }, "")
        .show(player);
    if (response.canceled || !stillUsable(player, entity)) return;
    const query = String(response.formValues?.[0] ?? "");
    return openRecipeList(player, entity, kind, 0, query);
}

async function confirmRecipe(player: Player, entity: Entity, kind: IndustrialKind, recipe: IndustrialCatalogEntry): Promise<void> {
    const lines: RawMessage[] = [{ translate: "industrial.recipe.ingredients" }, { text: "\n" }];
    for (const [id, n] of Object.entries(recipeIngredients(recipe))) {
        lines.push({ text: "§7- §r" }, itemNameMessage(id), { text: ` ×${n}\n` });
    }
    lines.push({ text: "\n" }, { translate: "industrial.recipe.results" }, { text: "\n" });
    for (const result of resolveIndustrialResults(recipe.result)) {
        lines.push({ text: "§7- §r" }, itemNameMessage(result.id), { text: ` ×${result.count}\n` });
    }
    lines.push({ text: "\n" }, { translate: "industrial.recipe.note" });
    const response = await new ActionFormData()
        .title({ rawtext: [recipeResultMessage(recipe)] })
        .body({ rawtext: lines })
        .button({ translate: "industrial.recipe.set" })
        .button({ translate: "industrial.recipe.back" })
        .show(player);
    if (response.canceled || !stillUsable(player, entity)) return;
    if (response.selection === 1) return openRecipeList(player, entity, kind, 0, "");
    if (response.selection !== 0) return;
    const state = refreshMachine(entity, player.name);
    if (!state || !isOwner(player, state)) return;
    if (recipe.requiredLevel > jobLevel(player, kind) && !player.hasTag("adminmode")) {
        player.sendMessage({ translate: "industrial.message.level", with: [String(recipe.requiredLevel)] });
        return;
    }
    if (state.recipe !== recipe.key) {
        state.recipe = recipe.key;
        state.progress = 0;
        state.last = Date.now();
    }
    saveState(entity, state);
    refreshMachine(entity, player.name);
    player.sendMessage({ rawtext: [{ translate: "industrial.message.recipe_set", with: { rawtext: [recipeResultMessage(recipe)] } }] });
}

type Withdrawal = { kind: "stock" | "fuel"; id?: string };

function withdrawFrom(player: Player, entity: Entity, request: Withdrawal): { given: number; full: boolean } {
    const state = refreshMachine(entity, player.name);
    if (!state || !isOwner(player, state)) return { given: 0, full: false };
    const ledger = request.kind === "stock" ? state.stock : state.fuelItems;
    const result = giveFromLedger(player, ledger, request.id, (id, n) => {
        try { return new ItemStack(id, n); } catch { return undefined; }
    });
    if (request.kind === "stock") state.progress = 0;
    saveState(entity, state);
    refreshMachine(entity, player.name);
    return result;
}

async function openStock(player: Player, entity: Entity, kind: IndustrialKind): Promise<void> {
    const state = refreshMachine(entity, player.name);
    if (!state) return;
    const lines: RawMessage[] = [{ translate: "industrial.stock.title_line", with: [String(stockTotal(state))] }, { text: "\n" }];
    const stock = Object.entries(state.stock).sort();
    const fuel = Object.entries(state.fuelItems).sort();
    if (stock.length === 0) lines.push({ text: "§7" }, { translate: "industrial.stock.empty" }, { text: "\n" });
    for (const [id, n] of stock) lines.push({ text: "§7- §r" }, itemNameMessage(id), { text: ` ×${n}\n` });
    lines.push({ text: "\n" }, { translate: "industrial.stock.fuel_line", with: [String(totalFuel(state))] }, { text: "\n" });
    if (fuel.length === 0) lines.push({ text: "§7" }, { translate: "industrial.stock.empty" }, { text: "\n" });
    for (const [id, n] of fuel) lines.push({ text: "§7- §r" }, itemNameMessage(id), { text: ` ×${n}\n` });
    if (state.fuel > 0) lines.push({ text: "§8" }, { translate: "industrial.stock.burning", with: [String(state.fuel)] }, { text: "\n" });
    lines.push({ text: "\n" }, { translate: "industrial.stock.note" });

    const form = new ActionFormData().title({ translate: "industrial.menu.stock" }).body({ rawtext: lines });
    const actions: Array<Withdrawal | "back"> = [];
    if (stock.length > 0) {
        form.button({ translate: "industrial.stock.withdraw" }, "textures/ui/download_backup");
        actions.push({ kind: "stock" });
    }
    if (fuel.length > 0) {
        form.button({ translate: "industrial.stock.withdraw_fuel" }, "textures/ui/download_backup");
        actions.push({ kind: "fuel" });
    }
    for (const [id, n] of stock) {
        form.button({ rawtext: [{ translate: "industrial.stock.withdraw_one" }, { text: " §r" }, itemNameMessage(id), { text: ` ×${n}` }] }, (itemIdToPath as Record<string, string>)[id]);
        actions.push({ kind: "stock", id });
    }
    for (const [id, n] of fuel) {
        form.button({ rawtext: [{ translate: "industrial.stock.withdraw_one" }, { text: " §6" }, itemNameMessage(id), { text: ` ×${n}` }] }, (itemIdToPath as Record<string, string>)[id]);
        actions.push({ kind: "fuel", id });
    }
    form.button({ translate: "industrial.recipe.back" });
    actions.push("back");

    const response = await form.show(player);
    if (response.canceled || response.selection === undefined || !stillUsable(player, entity)) return;
    const action = actions[response.selection];
    if (!action) return;
    if (action === "back") return openMachineMenu(player, entity, kind);
    const result = withdrawFrom(player, entity, action);
    player.sendMessage({ translate: action.kind === "fuel" ? "industrial.message.withdrawn_fuel" : "industrial.message.withdrawn", with: [String(result.given)] });
    if (result.full) player.sendMessage({ translate: "industrial.message.inventory_full" });
    return openStock(player, entity, kind);
}

async function openLog(player: Player, entity: Entity, kind: IndustrialKind): Promise<void> {
    const state = refreshMachine(entity, player.name);
    if (!state) return;
    const lines: RawMessage[] = [];
    if (state.log.length === 0) lines.push({ translate: "industrial.log.empty" });
    for (const entry of [...state.log].reverse()) {
        const date = new Date(entry.t + 9 * 60 * 60 * 1000); // 日本時間
        const stamp = `${date.getUTCMonth() + 1}/${date.getUTCDate()} ${String(date.getUTCHours()).padStart(2, "0")}:${String(date.getUTCMinutes()).padStart(2, "0")}`;
        lines.push(
            { text: `§7${stamp} §f${entry.who || "?"} §r` },
            itemNameMessage(entry.item),
            { text: ` ×${entry.n} §8→ ` },
            { translate: entry.to === "fuel" ? "industrial.log.to_fuel" : "industrial.log.to_stock" },
            { text: "\n" },
        );
    }
    const response = await new ActionFormData()
        .title({ translate: "industrial.menu.log" })
        .body({ rawtext: lines })
        .button({ translate: "industrial.recipe.back" })
        .show(player);
    if (!response.canceled && response.selection === 0 && stillUsable(player, entity)) return openMachineMenu(player, entity, kind);
}

async function confirmDismantle(player: Player, entity: Entity, kind: IndustrialKind): Promise<void> {
    const response = await new ActionFormData()
        .title({ translate: "industrial.menu.dismantle" })
        .body({ translate: "industrial.dismantle.body" })
        .button({ translate: "industrial.dismantle.yes" })
        .button({ translate: "industrial.recipe.back" })
        .show(player);
    if (response.canceled || response.selection !== 0 || !stillUsable(player, entity)) return;
    const state = refreshMachine(entity, player.name);
    if (!state || !isOwner(player, state)) return;
    const container = containerOf(entity);
    const slotsBusy = [...SLOT_INPUTS, SLOT_FUEL, ...SLOT_OUTPUTS].some((slot) => !!container?.getItem(slot));
    if (slotsBusy || Object.keys(state.stock).length > 0 || Object.keys(state.fuelItems).length > 0 || outputTotal(state) > 0) {
        player.sendMessage({ translate: "industrial.message.not_empty" });
        return;
    }
    dismantleMachine(entity, kind, player, true);
}

/* =========================================================
   手持ちに紛れ込んだ目盛りを消す（念のため）
========================================================= */
world.afterEvents.playerInventoryItemChange.subscribe((event) => {
    if (!event.itemStack || !isIndustrialGauge(event.itemStack.typeId)) return;
    try {
        const inventory = (event.player.getComponent("minecraft:inventory") as any)?.container as Container | undefined;
        if (!inventory) return;
        // 枠番号の数え方が手持ち・ホットバーで違うので、全体を見て消す。
        for (let slot = 0; slot < inventory.size; slot++) {
            if (isIndustrialGauge(inventory.getItem(slot)?.typeId)) inventory.setItem(slot, undefined);
        }
    } catch { /* ignore */ }
});
