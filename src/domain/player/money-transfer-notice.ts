import { Player, system } from "@minecraft/server";
import { FormCancelationReason } from "@minecraft/server-ui";
import { CommerceActionForm as ActionFormData } from "@/shared/ui/purpose-forms.js";
import config from "@/config/server.js";
import { sendMoneyBetweenPlayers } from "@/domain/player/money-transfer.js";
import { tradeMoneyText } from "../../../localization/trade-money-text.js";

// 2026-11-21 運営の依頼（#1433・#1434）: アイテムの代金を先払いして持ち逃げされる件が続いたため、
// 一定額以上の送金では、送る前に「アイテムとの交換なら /trade のお金で売る出品を使う」よう確認する。
// 送金そのものは止めない（確認して「送金する」を選べば今までどおり送れる）。
export const TRADE_NOTICE_THRESHOLD = 10000;
const BUSY_RETRY_TICKS = 10;
const BUSY_RETRY_LIMIT = 30;

export function needsTradeNotice(amount: number): boolean {
    return Number.isSafeInteger(amount) && amount >= TRADE_NOTICE_THRESHOLD;
}

/** Same as sendMoneyBetweenPlayers, but asks first when the amount is large. */
export function sendMoneyWithTradeNotice(sender: Player, receiver: Player | undefined, amount: number,
    maximum = Number.MAX_SAFE_INTEGER): boolean {
    // Small amounts, invalid input and self-sends go straight to the existing checks and messages.
    if (!needsTradeNotice(amount) || amount > maximum || !sender?.isValid || !receiver?.isValid || sender.id === receiver.id) {
        return sendMoneyBetweenPlayers(sender, receiver, amount, maximum);
    }
    showTradeNotice(sender, receiver, amount, maximum, 0);
    return false;
}

function showTradeNotice(sender: Player, receiver: Player, amount: number, maximum: number, attempt: number): void {
    if (!sender.isValid) return;
    let receiverName: string;
    try { receiverName = receiver.name; } catch { receiverName = "?"; }
    const form = new ActionFormData()
        .title(tradeMoneyText(sender, "send.notice.title"))
        .body(tradeMoneyText(sender, "send.notice.body", [receiverName, `${config.MoneyName} ${amount}`]))
        .button(tradeMoneyText(sender, "send.notice.cancel"))
        .button(tradeMoneyText(sender, "send.notice.send"));
    form.show(sender).then((result: any) => {
        if (!sender.isValid) return;
        if (result.canceled) {
            // A chat command keeps the chat screen open for a moment; try again until it closes.
            if (result.cancelationReason === FormCancelationReason.UserBusy && attempt < BUSY_RETRY_LIMIT) {
                system.runTimeout(() => showTradeNotice(sender, receiver, amount, maximum, attempt + 1), BUSY_RETRY_TICKS);
                return;
            }
            sender.sendMessage(tradeMoneyText(sender, "send.notice.canceled"));
            return;
        }
        if (result.selection !== 1) {
            sender.sendMessage(tradeMoneyText(sender, "send.notice.canceled"));
            return;
        }
        // The receiver may have left while the form was open; the existing checks report it.
        sendMoneyBetweenPlayers(sender, receiver, amount, maximum);
    }).catch?.((error: unknown) => console.warn("[MoneyTransfer] trade notice form failed", error));
}
