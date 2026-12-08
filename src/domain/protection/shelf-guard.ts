import { world, type Block, type Player } from "@minecraft/server";
import { GetAndParsePropertyData, GetChunkPropertyId } from "@/shared/utils/minecraft.js";
import { shelfGuardText } from "../../../localization/shelf-guard-text.js";

// 棚の入れ替えを使った窃盗の対策（KaroEarth 版 5ac6a2881 から）。
// 「プレゼントをあげる」と呼び出し、レバーで動かした棚をしゃがんで触らせて持ち物を丸ごと入れ替える手口があった。
// 置いた人を記録し、ほかの人（同じ国の人を除く）の棚では入れ替えを取り消す。
// アイテムはスクリプトで一切動かさない。操作そのものを取り消すだけなので、増えたり消えたりしない。

const OWNER_KEY_PREFIX = "makecountry:shelf_owner:";
const NOTICE_INTERVAL_MS = 3000;
const lastNotice = new Map<string, number>();

function isShelf(typeId: string | undefined): boolean {
    return !!typeId && typeId.startsWith("minecraft:") && typeId.endsWith("_shelf");
}

function ownerKey(block: Block): string {
    return `${OWNER_KEY_PREFIX}${block.dimension.id.replace("minecraft:", "")}:${block.x},${block.y},${block.z}`;
}

function playerCountryId(playerId: string): number | undefined {
    const country = GetAndParsePropertyData(`player_${playerId}`)?.country;
    return country === undefined || country === null || country === "" ? undefined : Number(country);
}

function notify(player: Player, key: string) {
    const now = Date.now();
    if (now - (lastNotice.get(player.id) ?? 0) < NOTICE_INTERVAL_MS) return;
    lastNotice.set(player.id, now);
    player.sendMessage(shelfGuardText(player, key));
}

world.afterEvents.playerPlaceBlock.subscribe(({ player, block }) => {
    if (!isShelf(block.typeId)) return;
    world.setDynamicProperty(ownerKey(block), player.id);
});

world.afterEvents.playerBreakBlock.subscribe(({ block, brokenBlockPermutation }) => {
    if (!isShelf(brokenBlockPermutation.type.id)) return;
    world.setDynamicProperty(ownerKey(block), undefined);
});

world.afterEvents.playerLeave.subscribe(({ playerId }) => {
    lastNotice.delete(playerId);
});

world.beforeEvents.playerInteractWithBlock.subscribe(ev => {
    if (ev.cancel) return;
    const { player, block } = ev;
    if (!isShelf(block.typeId)) return;
    if (player.hasTag("adminmode")) return;

    try {
        const owner = world.getDynamicProperty(ownerKey(block));
        if (owner === player.id) return;

        if (typeof owner === "string") {
            const mine = playerCountryId(player.id);
            if (mine !== undefined && mine === playerCountryId(owner)) return;
            ev.cancel = true;
            notify(player, "shelf.guard.others");
            return;
        }

        // 記録の無い棚（この対策より前に置かれたもの・ピストンで動かしたもの）は、
        // 国の領土の中なら今までどおり国の権限に任せ、荒野では使わせない
        const chunk = GetAndParsePropertyData(GetChunkPropertyId(block.x, block.z, block.dimension.id));
        if (chunk?.countryId) return;
        ev.cancel = true;
        notify(player, "shelf.guard.unknown");
    } catch (error) {
        // 判断できないときは入れ替えさせない（取り消すだけなのでアイテムは動かない）
        ev.cancel = true;
        console.warn(`[shelf-guard] ${error}`);
    }
});
