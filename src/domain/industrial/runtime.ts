/**
 * 自動生産機（自動鍛造機・自動反応槽・自動調理機）。
 *
 * - 本体はブロック自体のコンテナ（minecraft:block_entity、27 枠）。タイトルのキーで専用の JSON UI に切り替える。
 * - 機械の状態はワールドの動的プロパティに、場所ごとに保存する（ブロックの動的プロパティは API に無い）。
 * - 右クリック: 機械の画面（JSON UI で機械ごとに専用の見た目）。
 * - しゃがみ＋右クリック: フォーム（レシピ選択・まとめて受け取る・在庫・投入の記録・撤去）。
 * - 投入口に入れた素材・燃料は、機械が吸い込んで在庫として記録する。
 * - 生産は毎 tick 動かさない。開いたとき・見ている間（2 分）に、経過時間からまとめて計算する。
 * - 品質は F 固定。お金と職業経験値は入らない。
 */
import {
    BlockPermutation,
    type Entity,
    ItemLockMode,
    ItemStack,
    Player,
    system,
    world,
    type Block,
    type Container,
    type Dimension,
    type RawMessage,
} from "@minecraft/server";
import { ActionFormData, ModalFormData } from "@minecraft/server-ui";
import {
    FILLER_ITEM_ID,
    INDUSTRIAL_CONTAINER_SIZE,
    industrialCycleMs,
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
import { recipeMatchesSearch, cleanRecipeSearchQuery, isRecipeSearchActive } from "@/domain/recipes/recipe-list.js";
import { ChestFormData } from "@/shared/ui/chest-form.js";
import { getChestIconPath } from "@/shared/minecraft/item-presentation.js";
import { gateGoodUsageRawtext, recipeListName } from "@/domain/recipes/recipe-display.js";
import { preciousHowToRawtext } from "@/content/minerals/precious-howto.js";
import { CheckPermissionFromLocation, langChangeItemName } from "@/shared/utils/minecraft.js";
import { FurnaceRecipes } from "@/content/smelting/furnace-recipe.js";
import { ChemistryRecipes } from "@/content/chemical/chemical-recipe.js";
import { artisanFilterLabel, filterArtisanRecipeIds, type ArtisanRecipeFilter } from "@/domain/recipes/artisan-filter.js";
import { resolveArtisanFilterPreference } from "@/shared/ui/artisan-filter-preferences.js";
import { openArtisanRecipeFilter } from "@/shared/ui/artisan-recipe-filter.js";
import { itemIdToPath } from "@/config/textures.js";
import { finishForgedEquipmentItem } from "../../../../karoearth/src/solo-leveling/equipment/service.js";

const STATE_PREFIX = "industrial:m:";
const REGISTRY_KEY = "industrial:registry";
const WATCH_MS = 2 * 60 * 1000;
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
   機械（場所）と状態の読み書き
========================================================= */
type Machine = {
    dimension: Dimension;
    x: number;
    y: number;
    z: number;
    key: string;
    kind: IndustrialKind;
};

function machineAt(block: Block): Machine | undefined {
    const kind = industrialKindFromBlock(block.typeId);
    if (!kind) return undefined;
    return { dimension: block.dimension, x: block.x, y: block.y, z: block.z, key: locationKey(block.dimension.id, block.x, block.y, block.z), kind };
}

function machineBlock(m: Machine): Block | undefined {
    try {
        return m.dimension.getBlock({ x: m.x, y: m.y, z: m.z });
    } catch {
        return undefined;
    }
}

/** 読み込まれていて、まだ同じ機械のブロックがあるか。 */
function machineIntact(m: Machine): boolean | undefined {
    const block = machineBlock(m);
    if (!block || !block.isValid) return undefined; // 読み込まれていない
    return block.typeId === INDUSTRIAL_MACHINES[m.kind].block;
}

const savedJson = new Map<string, string>();

function loadState(m: Machine): IndustrialState | undefined {
    return parseIndustrialState(world.getDynamicProperty(STATE_PREFIX + m.key), m.kind);
}

function saveState(m: Machine, state: IndustrialState) {
    const json = JSON.stringify(state);
    if (savedJson.get(m.key) === json) return;
    world.setDynamicProperty(STATE_PREFIX + m.key, json);
    savedJson.set(m.key, json);
}

function deleteState(m: Machine) {
    world.setDynamicProperty(STATE_PREFIX + m.key, undefined);
    savedJson.delete(m.key);
}

function containerOf(m: Machine): Container | undefined {
    try {
        return (machineBlock(m)?.getComponent("minecraft:inventory") as any)?.container as Container | undefined;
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
    const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    if (hours > 0) return `${hours}h${String(minutes).padStart(2, "0")}m`;
    if (minutes > 0) return `${minutes}m${String(seconds).padStart(2, "0")}s`;
    return `${seconds}s`;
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

function updateGauges(m: Machine, container: Container, state: IndustrialState, recipe: IndustrialCatalogEntry | undefined) {
    const status = industrialStatus(state, recipe);
    const running = status === "running";
    const cycleMs = industrialCycleMs(recipe?.requiredLevel);
    const pFrame = progressFrame(state.progress, running, cycleMs);
    const fuelLeft = totalFuel(state);
    const fFrame = flameFrame(fuelLeft);
    const remaining = running ? Math.max(0, cycleMs - state.progress) : 0;
    const cycles = cyclesUntilEmpty(state, recipe);
    const signature = [pFrame, fFrame, status, state.recipe ?? "", Math.ceil(remaining / 1000), fuelLeft, cycles, outputTotal(state)].join("|");
    const cacheKey = m.key;
    const intact = container.getItem(SLOT_PROGRESS)?.typeId === progressItemId(pFrame)
        && container.getItem(SLOT_FLAME)?.typeId === flameItemId(fFrame)
        && SLOT_FILLERS.every((slot) => container.getItem(slot)?.typeId === FILLER_ITEM_ID);
    if (intact && gaugeSignature.get(cacheKey) === signature) return;
    gaugeSignature.set(cacheKey, signature);

    // 目盛りの枠に人の品が入っていたら（並びを変える前の版の品など）、消さずに外へ出す。
    for (const slot of [SLOT_PROGRESS, SLOT_FLAME, ...SLOT_FILLERS]) {
        const item = container.getItem(slot);
        if (item && !isIndustrialGauge(item.typeId)) {
            container.setItem(slot, undefined);
            dropAt(m, item);
        }
    }
    for (const key of Object.keys(state.placed)) if (!SLOT_OUTPUTS.includes(Number(key))) delete state.placed[key];

    container.setItem(SLOT_PROGRESS, gaugeStack(progressItemId(pFrame), [
        { rawtext: [{ text: "§r§f" }, { translate: "industrial.lore.recipe", with: { rawtext: [recipeResultMessage(recipe)] } }] },
        { rawtext: [{ text: running ? "§r§a" : "§r§c" }, { translate: `industrial.status.${status}` }] },
        { rawtext: [{ text: "§r§7" }, { translate: "industrial.lore.next", with: [running ? formatDuration(remaining) : "-"] }] },
        { rawtext: [{ text: "§r§7" }, { translate: "industrial.lore.pending", with: [String(outputTotal(state))] }] },
        { rawtext: [{ text: "§r§8" }, { translate: "industrial.lore.quality_fixed" }] },
    ]));
    container.setItem(SLOT_FLAME, gaugeStack(flameItemId(fFrame), [
        { rawtext: [{ text: "§r§6" }, { translate: "industrial.lore.fuel", with: [String(fuelLeft)] }] },
        { rawtext: [{ text: "§r§7" }, { translate: "industrial.lore.cycles_left", with: [String(cycles), formatDuration(cycles * industrialCycleMs(recipe?.requiredLevel))] }] },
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
function guardOutputs(m: Machine, container: Container, state: IndustrialState, who: string) {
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
                dropAt(m, item!);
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

/** 1 回分の更新。機械のブロックが無くなっていれば状態を消す。 */
function refreshMachine(m: Machine, who = ""): IndustrialState | undefined {
    const intact = machineIntact(m);
    if (intact === undefined) return undefined;
    if (!intact) {
        forgetMachine(m);
        return undefined;
    }
    const state = loadState(m);
    const container = containerOf(m);
    if (!state || !container) return undefined;
    const now = Date.now();
    const recipe = industrialRecipe(m.kind, state.recipe);
    absorbInputs(container, state, recipe, who, now);
    guardOutputs(m, container, state, who);
    advanceIndustrial(state, recipe, now);
    fillOutputs(m.kind, container, state);
    updateGauges(m, container, state, recipe);
    saveState(m, state);
    return state;
}

/* =========================================================
   見ている間だけ 1 秒ごとに更新する
========================================================= */
const watched = new Map<string, { m: Machine; until: number; who: string }>();

function watch(m: Machine, who: string) {
    watched.set(m.key, { m, until: Date.now() + WATCH_MS, who });
}

system.runInterval(() => {
    if (watched.size === 0) return;
    const now = Date.now();
    for (const [key, entry] of watched) {
        if (now > entry.until) {
            watched.delete(key);
            gaugeSignature.delete(key);
            continue;
        }
        try {
            if (!refreshMachine(entry.m, entry.who)) watched.delete(key);
        } catch (error) {
            watched.delete(key);
            console.warn(`[industrial] refresh failed: ${error}`);
        }
    }
}, 20);

/* =========================================================
   撤去
========================================================= */
function dropAt(m: Machine, stack: ItemStack) {
    try {
        m.dimension.spawnItem(stack, { x: m.x + 0.5, y: m.y + 1, z: m.z + 0.5 });
    } catch {
        // 読み込まれていない場所では落とせない。
    }
}

/** ブロックが無くなった機械の記録を消す。 */
function forgetMachine(m: Machine) {
    deleteState(m);
    unregisterMachine(m.key);
    watched.delete(m.key);
    gaugeSignature.delete(m.key);
}

function machineIsEmpty(m: Machine, state: IndustrialState): boolean {
    const container = containerOf(m);
    const slotsBusy = [...SLOT_INPUTS, SLOT_FUEL, ...SLOT_OUTPUTS].some((slot) => !!container?.getItem(slot));
    return !slotsBusy && Object.keys(state.stock).length === 0 && Object.keys(state.fuelItems).length === 0 && outputTotal(state) === 0;
}

/** 空の機械を撤去する。目盛りは消し、ブロックだけを落とす。 */
function dismantleMachine(m: Machine, player: Player | undefined) {
    const container = containerOf(m);
    if (container) {
        for (let slot = 0; slot < Math.min(container.size, INDUSTRIAL_CONTAINER_SIZE); slot++) {
            const item = container.getItem(slot);
            if (item && !isIndustrialGauge(item.typeId)) dropAt(m, item);
            container.setItem(slot, undefined);
        }
    }
    try {
        const block = machineBlock(m);
        if (block?.typeId === INDUSTRIAL_MACHINES[m.kind].block) block.setPermutation(BlockPermutation.resolve("minecraft:air"));
    } catch { /* ignore */ }
    dropAt(m, new ItemStack(INDUSTRIAL_MACHINES[m.kind].block, 1));
    forgetMachine(m);
    player?.sendMessage({ translate: "industrial.message.dismantled" });
}

/* =========================================================
   設置
========================================================= */
function setupMachine(block: Block, player: Player) {
    const m = machineAt(block);
    if (!m) return;
    const state = newIndustrialState(m.kind, player.id, player.name, Date.now());
    saveState(m, state);
    registerMachine(m.key, player.id);
    const container = containerOf(m);
    if (container) {
        container.clearAll();
        updateGauges(m, container, state, undefined);
    }
}

// ホッパーで下から抜かれると、目盛りや取り出し口の中身が外へ出てしまう。機械の真下にホッパーを置かせない。
world.beforeEvents.playerPlaceBlock.subscribe((event) => {
    if (event.cancel) return;
    const placing = event.permutationToPlace.type.id;
    let blocked = false;
    try {
        if (placing === "minecraft:hopper") blocked = !!industrialKindFromBlock(event.block.above()?.typeId ?? "");
        else if (industrialKindFromBlock(placing)) blocked = event.block.below()?.typeId === "minecraft:hopper";
    } catch { /* ignore */ }
    if (!blocked) return;
    event.cancel = true;
    const player = event.player;
    system.run(() => player.sendMessage({ translate: "industrial.message.no_hopper" }));
});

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
    if (!industrialKindFromBlock(event.block.typeId)) return;
    try {
        setupMachine(event.block, event.player);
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

/** 機械を使えるか（画面・レシピ・受け取り・在庫）。撤去と共有設定は持ち主だけ。 */
function canUse(player: Player, state: IndustrialState | undefined, m: Machine): boolean {
    if (!state) return false;
    if (isOwner(player, state)) return true;
    if (state.access === "owner") return false;
    if (state.access === "list") return player.id in state.shared;
    // 初期値: その場所でコンテナを開ける権限がある人なら誰でも
    try {
        return !CheckPermissionFromLocation(player, m.x, m.z, m.dimension.id, "openContainer");
    } catch {
        return false;
    }
}

// フォームを開いている間と閉じた直後は、続けて届く右クリックで機械の画面を開かない。
const interactHold = new Map<string, number>();
const INTERACT_HOLD_MS = 1500;
function holdInteract(player: Player) {
    interactHold.set(player.id, Date.now() + INTERACT_HOLD_MS);
}
const formOpen = new Set<string>();
world.afterEvents.playerLeave.subscribe(({ playerId }) => {
    formOpen.delete(playerId);
    interactHold.delete(playerId);
});

function openMenuFor(player: Player, m: Machine) {
    if (formOpen.has(player.id)) return;
    formOpen.add(player.id);
    openMachineMenu(player, m).finally(() => {
        formOpen.delete(player.id);
        holdInteract(player);
    });
}

// 素手でしゃがむと右クリックの合図が来ないことがあるので、しゃがんで叩いてもメニューを開く。
world.afterEvents.entityHitBlock.subscribe((event) => {
    const player = event.damagingEntity;
    if (!(player instanceof Player) || !player.isSneaking) return;
    const m = machineAt(event.hitBlock);
    if (!m) return;
    const state = loadState(m);
    if (!state) return;
    if (!canUse(player, state, m)) {
        player.sendMessage({ translate: "industrial.message.not_owner", with: [state.ownerName || "?"] });
        return;
    }
    openMenuFor(player, m);
});

world.beforeEvents.playerInteractWithBlock.subscribe((event) => {
    if (event.cancel) return;
    const m = machineAt(event.block);
    if (!m) return;
    const player = event.player;
    if (formOpen.has(player.id) || (interactHold.get(player.id) ?? 0) > Date.now()) {
        event.cancel = true;
        return;
    }
    const state = parseIndustrialState(world.getDynamicProperty(STATE_PREFIX + m.key), m.kind);
    if (!state) {
        // 記録が無い機械（前の版で置いたもの等）は、持ち主として作り直す。
        event.cancel = true;
        if (!event.isFirstEvent) return;
        system.run(() => {
            const block = machineBlock(m);
            if (!block || block.typeId !== INDUSTRIAL_MACHINES[m.kind].block) return;
            const owner = readRegistry()[m.key];
            if (owner && owner !== player.id && !player.hasTag("adminmode")) {
                player.sendMessage({ translate: "industrial.message.not_owner", with: ["?"] });
                return;
            }
            setupMachine(block, player);
            player.sendMessage({ translate: "industrial.message.placed" });
        });
        return;
    }
    if (!canUse(player, state, m)) {
        event.cancel = true;
        if (event.isFirstEvent) system.run(() => player.sendMessage({ translate: "industrial.message.not_owner", with: [state.ownerName || "?"] }));
        return;
    }
    if (player.isSneaking) {
        event.cancel = true;
        if (event.isFirstEvent) system.run(() => openMenuFor(player, m));
        return;
    }
    if (!event.isFirstEvent) return;
    const who = player.name;
    system.run(() => {
        refreshMachine(m, who);
        watch(m, who);
    });
});

// 壊すのは持ち主だけ・空のときだけ。中の目盛りが落ちないよう、壊す処理はこちらで行う。
world.beforeEvents.playerBreakBlock.subscribe((event) => {
    if (event.cancel) return;
    const m = machineAt(event.block);
    if (!m) return;
    const player = event.player;
    const state = parseIndustrialState(world.getDynamicProperty(STATE_PREFIX + m.key), m.kind);
    if (!state) return; // 記録が無いものは普通に壊れる
    event.cancel = true;
    if (player.isSneaking) return; // しゃがんで叩くのはメニューを開く操作。壊さない
    system.run(() => {
        const fresh = refreshMachine(m, player.name);
        if (!fresh) return;
        if (!isOwner(player, fresh)) {
            player.sendMessage({ translate: "industrial.message.not_owner", with: [fresh.ownerName || "?"] });
            return;
        }
        if (!machineIsEmpty(m, fresh)) {
            player.sendMessage({ translate: "industrial.message.not_empty" });
            return;
        }
        dismantleMachine(m, player);
    });
});

/* =========================================================
   旧版（見えないエンティティに中身を持たせていた版）からの移し替え
========================================================= */
const LEGACY_STATE_KEY = "industrial:state";

function migrateLegacyCore(entity: Entity) {
    const kind = industrialKindFromEntity(entity.typeId);
    if (!kind || !entity.isValid) return;
    const at = { x: Math.floor(entity.location.x), y: Math.floor(entity.location.y), z: Math.floor(entity.location.z) };
    const block = entity.dimension.getBlock(at);
    if (!block) return; // 読み込まれていない
    const legacyContainer = (entity.getComponent("minecraft:inventory") as any)?.container as Container | undefined;
    const m = machineAt(block);
    const items: [number, ItemStack][] = [];
    if (legacyContainer) {
        for (let slot = 0; slot < legacyContainer.size; slot++) {
            const item = legacyContainer.getItem(slot);
            if (item && !isIndustrialGauge(item.typeId)) items.push([slot, item]);
        }
        legacyContainer.clearAll();
    }
    const drop = (stack: ItemStack) => entity.dimension.spawnItem(stack, { x: at.x + 0.5, y: at.y + 1, z: at.z + 0.5 });
    if (m && m.kind === kind) {
        if (!world.getDynamicProperty(STATE_PREFIX + m.key)) {
            const legacy = parseIndustrialState(entity.getDynamicProperty(LEGACY_STATE_KEY), kind);
            if (legacy) {
                saveState(m, legacy);
                registerMachine(m.key, legacy.owner);
            }
        }
        const container = containerOf(m);
        for (const [slot, item] of items) {
            if (container && !container.getItem(slot)) container.setItem(slot, item);
            else drop(item);
        }
        const state = loadState(m);
        if (container && state) updateGauges(m, container, state, industrialRecipe(kind, state.recipe));
    } else {
        // ブロックが無くなっていた: 中身と記録の在庫をその場に落とす。
        for (const [, item] of items) drop(item);
        const legacy = parseIndustrialState(entity.getDynamicProperty(LEGACY_STATE_KEY), kind);
        if (legacy) {
            for (const [id, n] of [...Object.entries(legacy.stock), ...Object.entries(legacy.fuelItems)]) {
                let left = n;
                while (left > 0) {
                    const stack = new ItemStack(id, Math.min(left, maxAmountOf(id)));
                    left -= stack.amount;
                    drop(stack);
                }
            }
        }
        unregisterMachine(locationKey(entity.dimension.id, at.x, at.y, at.z));
    }
    entity.remove();
}

world.afterEvents.entityLoad.subscribe((event) => {
    const entity = event.entity;
    if (!industrialKindFromEntity(entity.typeId)) return;
    system.run(() => {
        try { migrateLegacyCore(entity); } catch (error) { console.warn(`[industrial] migrate failed: ${error}`); }
    });
});

world.beforeEvents.playerInteractWithEntity.subscribe((event) => {
    if (!industrialKindFromEntity(event.target.typeId)) return;
    event.cancel = true;
    const target = event.target;
    system.run(() => {
        try { migrateLegacyCore(target); } catch (error) { console.warn(`[industrial] migrate failed: ${error}`); }
    });
});

system.runTimeout(() => {
    for (const dimensionId of ["overworld", "nether", "the_end"]) {
        try {
            for (const id of new Set(Object.values(INDUSTRIAL_MACHINES).map((machine) => machine.entity))) {
                for (const entity of world.getDimension(dimensionId).getEntities({ type: id })) {
                    try { migrateLegacyCore(entity); } catch (error) { console.warn(`[industrial] migrate failed: ${error}`); }
                }
            }
        } catch { /* ignore */ }
    }
}, 100);

/* =========================================================
   フォーム
========================================================= */
function stillUsable(player: Player, m: Machine): boolean {
    if (!player.isValid) return false;
    if (player.dimension.id !== m.dimension.id) return false;
    const a = player.location;
    return (a.x - m.x - 0.5) ** 2 + (a.y - m.y - 0.5) ** 2 + (a.z - m.z - 0.5) ** 2 <= 100;
}

async function openMachineMenu(player: Player, m: Machine): Promise<void> {
    if (!stillUsable(player, m)) return;
    const state = refreshMachine(m, player.name);
    if (!state || !canUse(player, state, m)) return;
    const recipe = industrialRecipe(m.kind, state.recipe);
    const status = industrialStatus(state, recipe);
    const cycles = cyclesUntilEmpty(state, recipe);
    const body: RawMessage[] = [
        { translate: "industrial.menu.recipe", with: { rawtext: [recipeResultMessage(recipe)] } }, { text: "\n" },
        { text: status === "running" ? "§a" : "§c" }, { translate: `industrial.status.${status}` }, { text: "§r\n" },
        { translate: "industrial.menu.fuel", with: [String(totalFuel(state))] }, { text: "\n" },
        { translate: "industrial.menu.stock_total", with: [String(stockTotal(state))] }, { text: "\n" },
        { translate: "industrial.lore.cycles_left", with: [String(cycles), formatDuration(cycles * industrialCycleMs(recipe?.requiredLevel))] }, { text: "\n" },
        { translate: "industrial.lore.pending", with: [String(outputTotal(state))] }, { text: "\n" },
        { translate: "industrial.menu.made", with: [String(state.made)] }, { text: "\n\n" },
        { translate: "industrial.menu.help" },
    ];
    const owner = isOwner(player, state);
    const form = new ActionFormData()
        .title({ translate: `tile.${INDUSTRIAL_MACHINES[m.kind].block}.name` })
        .body({ rawtext: owner ? body : [...body, { text: "\n§7" }, { translate: "industrial.menu.owner", with: [state.ownerName || "?"] }] });
    const actions: Array<() => Promise<void> | void> = [];
    form.button({ translate: "industrial.menu.select_recipe" }, "textures/ui/icon_recipe_item");
    actions.push(() => openRecipeList(player, m, 0, ""));
    form.button({ translate: "industrial.menu.collect" }, "textures/ui/download_backup");
    actions.push(() => collectAll(player, m));
    form.button({ translate: "industrial.menu.stock" }, "textures/ui/inventory_icon");
    actions.push(() => openStock(player, m));
    form.button({ translate: "industrial.menu.log" }, "textures/ui/book_edit_default");
    actions.push(() => openLog(player, m));
    if (owner) {
        form.button({ translate: "industrial.menu.share" }, "textures/ui/FriendsIcon");
        actions.push(() => openShareSettings(player, m));
        form.button({ translate: "industrial.menu.dismantle" }, "textures/ui/trash");
        actions.push(() => confirmDismantle(player, m));
    }
    const response = await form.show(player).finally(() => holdInteract(player));
    if (response.canceled || response.selection === undefined || !stillUsable(player, m)) return;
    await actions[response.selection]?.();
}

/* ---------- 共有設定（持ち主だけ） ---------- */
async function openShareSettings(player: Player, m: Machine): Promise<void> {
    const state = refreshMachine(m, player.name);
    if (!state || !isOwner(player, state)) return;
    const names = Object.values(state.shared);
    const body: RawMessage[] = [
        { translate: "industrial.share.current" }, { text: " §e" }, { translate: `industrial.share.mode.${state.access}` }, { text: "§r\n§7" },
        { translate: `industrial.share.desc.${state.access}` }, { text: "\n\n§r" },
        { translate: "industrial.share.members", with: [names.length ? names.join(", ") : "-"] },
    ];
    const modes: Array<IndustrialState["access"]> = ["public", "owner", "list"];
    const form = new ActionFormData().title({ translate: "industrial.menu.share" }).body({ rawtext: body });
    for (const mode of modes) form.button({ rawtext: [{ text: mode === state.access ? "§2> " : "" }, { translate: `industrial.share.mode.${mode}` }] });
    form.button({ translate: "industrial.share.add" }, "textures/ui/color_plus");
    form.button({ translate: "industrial.share.remove" }, "textures/ui/minus");
    form.button({ translate: "industrial.recipe.back" });
    const response = await form.show(player).finally(() => holdInteract(player));
    if (response.canceled || response.selection === undefined || !stillUsable(player, m)) return;
    const selection = response.selection;
    if (selection < modes.length) {
        const fresh = refreshMachine(m, player.name);
        if (!fresh || !isOwner(player, fresh)) return;
        fresh.access = modes[selection];
        saveState(m, fresh);
        player.sendMessage({ rawtext: [{ translate: "industrial.message.share_set", with: { rawtext: [{ translate: `industrial.share.mode.${fresh.access}` }] } }] });
        return openShareSettings(player, m);
    }
    if (selection === modes.length) return addSharedPlayer(player, m);
    if (selection === modes.length + 1) return removeSharedPlayer(player, m);
    return openMachineMenu(player, m);
}

async function addSharedPlayer(player: Player, m: Machine): Promise<void> {
    const state = refreshMachine(m, player.name);
    if (!state || !isOwner(player, state)) return;
    const candidates = world.getAllPlayers().filter((other) => other.id !== state.owner && !(other.id in state.shared));
    if (candidates.length === 0) {
        player.sendMessage({ translate: "industrial.share.no_candidates" });
        return openShareSettings(player, m);
    }
    const response = await new ModalFormData()
        .title({ translate: "industrial.share.add" })
        .dropdown({ translate: "industrial.share.pick" }, candidates.map((other) => other.name))
        .show(player).finally(() => holdInteract(player));
    if (response.canceled || !stillUsable(player, m)) return;
    const picked = candidates[Number(response.formValues?.[0] ?? -1)];
    const fresh = refreshMachine(m, player.name);
    if (!picked || !fresh || !isOwner(player, fresh)) return;
    fresh.shared[picked.id] = picked.name;
    if (fresh.access !== "list") fresh.access = "list";
    saveState(m, fresh);
    player.sendMessage({ translate: "industrial.message.share_added", with: [picked.name] });
    return openShareSettings(player, m);
}

async function removeSharedPlayer(player: Player, m: Machine): Promise<void> {
    const state = refreshMachine(m, player.name);
    if (!state || !isOwner(player, state)) return;
    const entries = Object.entries(state.shared);
    if (entries.length === 0) return openShareSettings(player, m);
    const form = new ActionFormData().title({ translate: "industrial.share.remove" });
    for (const [, name] of entries) form.button(name);
    form.button({ translate: "industrial.recipe.back" });
    const response = await form.show(player).finally(() => holdInteract(player));
    if (response.canceled || response.selection === undefined || !stillUsable(player, m)) return;
    const entry = entries[response.selection];
    const fresh = refreshMachine(m, player.name);
    if (entry && fresh && isOwner(player, fresh)) {
        delete fresh.shared[entry[0]];
        saveState(m, fresh);
        player.sendMessage({ translate: "industrial.message.share_removed", with: [entry[1]] });
    }
    return openShareSettings(player, m);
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

function collectAll(player: Player, m: Machine) {
    const state = refreshMachine(m, player.name);
    const container = containerOf(m);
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
            return createProduct(m.kind, id, n, plain);
        });
        total += result.given;
        full = result.full;
    }
    saveState(m, state);
    refreshMachine(m, player.name);
    player.sendMessage({ translate: "industrial.message.collected", with: [String(total)] });
    if (full) player.sendMessage({ translate: "industrial.message.inventory_full" });
}

/* ---------- レシピ選択（鍛冶・化学・料理と同じチェスト型の画面） ---------- */
const CHEST_RECIPES_PER_PAGE = 21;
const CHEST_RECIPE_SLOTS = [
    10, 11, 12, 13, 14, 15, 16,
    19, 20, 21, 22, 23, 24, 25,
    28, 29, 30, 31, 32, 33, 34,
];
const CHEST_FRAME_SLOTS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 17, 18, 26, 27, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44];
/** 料理の機械で選んでいる設備（"" はすべて）。 */
const kitchenStation = new Map<string, string>();
const COOKING_STATIONS = [
    "cuttingboard", "ironboard", "fryingpan", "stew", "deepstew", "frystew",
    "mixer", "ovenrange", "ricecooker", "steamer", "fermentationmachine", "shavedicemachine",
];

function recipeSourceTable(kind: IndustrialKind): Record<string, any> | undefined {
    if (kind === "forge") return FurnaceRecipes as Record<string, any>;
    if (kind === "reactor") return ChemistryRecipes as Record<string, any>;
    return undefined;
}

function filterLabel(player: Player, m: Machine, filter: ArtisanRecipeFilter): RawMessage {
    if (m.kind === "kitchen") {
        const station = kitchenStation.get(player.id) ?? "";
        return station ? { translate: `industrial.station.${station}` } : { translate: "industrial.recipe.all_stations" };
    }
    return { text: artisanFilterLabel(filter, m.kind === "forge") };
}

async function openRecipeList(player: Player, m: Machine, page: number, query: string, filter?: ArtisanRecipeFilter): Promise<void> {
    const level = jobLevel(player, m.kind);
    const admin = player.hasTag("adminmode");
    const cleanQuery = cleanRecipeSearchQuery(query);
    const searchActive = isRecipeSearchActive(cleanQuery);
    const smithing = m.kind === "forge";
    const table = recipeSourceTable(m.kind);
    const selectedFilter = table ? resolveArtisanFilterPreference(player, smithing, filter) : {};
    const catalog = industrialCatalog(m.kind);
    let keys = [...catalog.values()]
        .sort((a, b) => a.requiredLevel - b.requiredLevel || a.key.localeCompare(b.key))
        .map((recipe) => recipe.key);
    if (table) keys = filterArtisanRecipeIds(keys, table, selectedFilter, smithing);
    else {
        const station = kitchenStation.get(player.id) ?? "";
        if (station) keys = keys.filter((key) => catalog.get(key)?.station === station);
    }
    // 検索中は解放済みだけ、そうでなければ未解放も鍵つきで並べる（手作業の画面と同じ）
    const recipes = keys.map((key) => catalog.get(key)!).filter((recipe) => {
        if (searchActive) return (recipe.requiredLevel <= level || admin) && recipeMatchesSearch(recipe.key, recipe as any, cleanQuery);
        return true;
    });
    const pages = Math.max(1, Math.ceil(recipes.length / CHEST_RECIPES_PER_PAGE));
    const current = Math.max(0, Math.min(pages - 1, page));
    const slice = recipes.slice(current * CHEST_RECIPES_PER_PAGE, (current + 1) * CHEST_RECIPES_PER_PAGE);

    const form = new ChestFormData("large");
    form.enableLoreLineBreaks();
    form.setTitle({ rawtext: [{ translate: `tile.${INDUSTRIAL_MACHINES[m.kind].block}.name` }] });
    for (const slot of CHEST_FRAME_SLOTS) {
        form.setButton(slot, { iconPath: (itemIdToPath as Record<string, string>)["minecraft:black_stained_glass_pane"], name: " ", editedName: true });
    }
    // 1 件の見た目は鍛冶・化学・料理の一覧と同じ（名前・絵・材料の書き方）。違うのは条件の代わりに時間と品質F固定を出すところだけ
    const keyPrefix = m.kind === "forge" ? "smelting" : m.kind === "reactor" ? "chemistry" : "cooking";
    const materialKey = m.kind === "forge" ? "smelting.material" : m.kind === "reactor" ? "chemistry.reagents" : "cooking.material";
    slice.forEach((recipe, index) => {
        const unlocked = recipe.requiredLevel <= level || admin;
        const main = resolveIndustrialResults(recipe.result)[0];
        if (!unlocked) {
            form.setButton(CHEST_RECIPE_SLOTS[index], {
                iconPath: (itemIdToPath as Record<string, string>)["minecraft:barrier"],
                name: `${keyPrefix}.locked`,
                lore: [{ rawtext: [{ translate: `${keyPrefix}.unlock_level` }, { text: ` ${recipe.requiredLevel}` }] }],
                editedName: true,
            });
            return;
        }
        const display = { name: recipe.name ?? main?.id, result: recipe.result as any };
        const materials: RawMessage[] = [];
        for (const [id, n] of Object.entries(recipeIngredients(recipe))) {
            materials.push({ text: "\n§7- " }, { translate: langChangeItemName(id) }, { text: ` x${n}` }, ...preciousHowToRawtext(id));
        }
        const lines: RawMessage[] = [];
        if (recipe.station) lines.push({ text: "§b" }, { translate: `industrial.station.${recipe.station}` }, { text: "\n" });
        lines.push({ text: "§9" }, { translate: materialKey }, { text: ":" }, ...materials, ...gateGoodUsageRawtext(recipe.result as any));
        form.setButton(CHEST_RECIPE_SLOTS[index], {
            iconPath: recipeIcon(recipe, main?.id),
            name: recipeListName(display),
            lore: [
                { rawtext: lines },
                { rawtext: [{ text: "§e" }, { translate: "industrial.recipe.time", with: [formatDuration(industrialCycleMs(recipe.requiredLevel)), String(recipe.requiredLevel)] }] },
                { rawtext: [{ text: "§8" }, { translate: "industrial.lore.quality_fixed" }] },
            ],
            editedName: true,
        });
    });
    if (current > 0) form.setButton(45, { iconPath: (itemIdToPath as Record<string, string>)["minecraft:arrow"], name: "smelting.page.prev", editedName: true });
    if (current < pages - 1) form.setButton(53, { iconPath: (itemIdToPath as Record<string, string>)["minecraft:arrow"], name: "smelting.page.next", editedName: true });
    form.setButton(47, {
        iconPath: (itemIdToPath as Record<string, string>)["minecraft:compass"],
        name: searchActive ? [{ text: "§e" }, { translate: "industrial.recipe.search" }, { text: `: ${cleanQuery}` }] : [{ text: "§e" }, { translate: "industrial.recipe.search" }],
        lore: [{ rawtext: [{ text: "§7" }, { translate: "industrial.recipe.search_label" }] }],
        editedName: true,
    });
    if (searchActive) form.setButton(51, { iconPath: (itemIdToPath as Record<string, string>)["minecraft:barrier"], name: [{ text: "§c" }, { translate: "industrial.recipe.search_clear" }], editedName: true });
    form.setButton(48, {
        iconPath: (itemIdToPath as Record<string, string>)["minecraft:hopper"],
        name: [{ text: "§b" }, { translate: "industrial.recipe.filter" }],
        lore: [{ rawtext: [{ text: "§7" }, filterLabel(player, m, selectedFilter)] }],
        editedName: true,
    });
    form.setButton(49, {
        iconPath: (itemIdToPath as Record<string, string>)["minecraft:paper"],
        name: `§ePage ${current + 1}/${pages}`,
        lore: [{ rawtext: [{ text: "§b" }, filterLabel(player, m, selectedFilter), { text: `\n§7${recipes.length}` }] }],
        editedName: true,
    });
    form.setButton(50, { iconPath: (itemIdToPath as Record<string, string>)["minecraft:oak_door"], name: [{ translate: "industrial.recipe.back" }], editedName: true });

    const response = await form.show(player).finally(() => holdInteract(player));
    if (!response || response.canceled || response.selection === undefined || !stillUsable(player, m)) return;
    const selection = response.selection;
    if (selection === 45 && current > 0) return openRecipeList(player, m, current - 1, cleanQuery, selectedFilter);
    if (selection === 53 && current < pages - 1) return openRecipeList(player, m, current + 1, cleanQuery, selectedFilter);
    if (selection === 47) return openRecipeSearch(player, m, cleanQuery, selectedFilter);
    if (selection === 51 && searchActive) return openRecipeList(player, m, 0, "", selectedFilter);
    if (selection === 50) return openMachineMenu(player, m);
    if (selection === 48) {
        if (table) {
            openArtisanRecipeFilter(player, selectedFilter, smithing, (next) => { void openRecipeList(player, m, 0, cleanQuery, next); });
            return;
        }
        return openStationFilter(player, m, cleanQuery);
    }
    const index = CHEST_RECIPE_SLOTS.indexOf(selection);
    const recipe = index >= 0 ? slice[index] : undefined;
    if (!recipe) return;
    if (recipe.requiredLevel > level && !admin) return openRecipeList(player, m, current, cleanQuery, selectedFilter);
    return confirmRecipe(player, m, recipe);
}

/** レシピのアイコン。完成品の絵 → 手作業の画面と同じ品（name）の絵 → 品の ID の順に探す。 */
function recipeIcon(recipe: IndustrialCatalogEntry, resultId: string | undefined): string | number | undefined {
    const paths = itemIdToPath as Record<string, string>;
    if (recipe.name && paths[recipe.name]) return paths[recipe.name];
    if (resultId && paths[resultId]) return paths[resultId];
    return resultId ? getChestIconPath(resultId) : undefined;
}

async function openStationFilter(player: Player, m: Machine, query: string): Promise<void> {
    const form = new ActionFormData().title({ translate: "industrial.recipe.filter" });
    form.button({ translate: "industrial.recipe.all_stations" });
    for (const station of COOKING_STATIONS) form.button({ translate: `industrial.station.${station}` });
    const response = await form.show(player).finally(() => holdInteract(player));
    if (response.canceled || response.selection === undefined || !stillUsable(player, m)) return;
    kitchenStation.set(player.id, response.selection === 0 ? "" : COOKING_STATIONS[response.selection - 1]);
    return openRecipeList(player, m, 0, query);
}

async function openRecipeSearch(player: Player, m: Machine, current = "", filter?: ArtisanRecipeFilter): Promise<void> {
    const response = await new ModalFormData()
        .title({ translate: "industrial.recipe.search" })
        .textField({ translate: "industrial.recipe.search_label" }, "", { defaultValue: current })
        .show(player).finally(() => holdInteract(player));
    if (response.canceled || !stillUsable(player, m)) return;
    const query = String(response.formValues?.[0] ?? "");
    return openRecipeList(player, m, 0, query, filter);
}

async function confirmRecipe(player: Player, m: Machine, recipe: IndustrialCatalogEntry): Promise<void> {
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
        .show(player).finally(() => holdInteract(player));
    if (response.canceled || !stillUsable(player, m)) return;
    if (response.selection === 1) return openRecipeList(player, m, 0, "");
    if (response.selection !== 0) return;
    const state = refreshMachine(m, player.name);
    if (!state || !canUse(player, state, m)) return;
    if (recipe.requiredLevel > jobLevel(player, m.kind) && !player.hasTag("adminmode")) {
        player.sendMessage({ translate: "industrial.message.level", with: [String(recipe.requiredLevel)] });
        return;
    }
    if (state.recipe !== recipe.key) {
        state.recipe = recipe.key;
        state.progress = 0;
        state.last = Date.now();
    }
    saveState(m, state);
    refreshMachine(m, player.name);
    player.sendMessage({ rawtext: [{ translate: "industrial.message.recipe_set", with: { rawtext: [recipeResultMessage(recipe)] } }] });
}

type Withdrawal = { kind: "stock" | "fuel"; id?: string };

function withdrawFrom(player: Player, m: Machine, request: Withdrawal): { given: number; full: boolean } {
    const state = refreshMachine(m, player.name);
    if (!state || !canUse(player, state, m)) return { given: 0, full: false };
    const ledger = request.kind === "stock" ? state.stock : state.fuelItems;
    const result = giveFromLedger(player, ledger, request.id, (id, n) => {
        try { return new ItemStack(id, n); } catch { return undefined; }
    });
    if (request.kind === "stock") state.progress = 0;
    saveState(m, state);
    refreshMachine(m, player.name);
    return result;
}

async function openStock(player: Player, m: Machine): Promise<void> {
    const state = refreshMachine(m, player.name);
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

    const response = await form.show(player).finally(() => holdInteract(player));
    if (response.canceled || response.selection === undefined || !stillUsable(player, m)) return;
    const action = actions[response.selection];
    if (!action) return;
    if (action === "back") return openMachineMenu(player, m);
    const result = withdrawFrom(player, m, action);
    player.sendMessage({ translate: action.kind === "fuel" ? "industrial.message.withdrawn_fuel" : "industrial.message.withdrawn", with: [String(result.given)] });
    if (result.full) player.sendMessage({ translate: "industrial.message.inventory_full" });
    return openStock(player, m);
}

async function openLog(player: Player, m: Machine): Promise<void> {
    const state = refreshMachine(m, player.name);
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
        .show(player).finally(() => holdInteract(player));
    if (!response.canceled && response.selection === 0 && stillUsable(player, m)) return openMachineMenu(player, m);
}

async function confirmDismantle(player: Player, m: Machine): Promise<void> {
    const response = await new ActionFormData()
        .title({ translate: "industrial.menu.dismantle" })
        .body({ translate: "industrial.dismantle.body" })
        .button({ translate: "industrial.dismantle.yes" })
        .button({ translate: "industrial.recipe.back" })
        .show(player).finally(() => holdInteract(player));
    if (response.canceled || response.selection !== 0 || !stillUsable(player, m)) return;
    const state = refreshMachine(m, player.name);
    if (!state || !isOwner(player, state)) return;
    if (!machineIsEmpty(m, state)) {
        player.sendMessage({ translate: "industrial.message.not_empty" });
        return;
    }
    dismantleMachine(m, player);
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
