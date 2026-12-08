import { SocialActionForm as ActionFormData, SocialModalForm as ModalFormData } from "@/shared/ui/purpose-forms.js";
import { Player, system } from "@minecraft/server";
import { FormCancelationReason } from "@minecraft/server-ui";
import { callPlayerMainMenuForm } from "@/features/forms/form-registry.js";
import national_tier_level from "@/config/national-tier-level.js";
import { PlayerManager } from "@/domain/player/player-manager.js";
import { playerChatMuteMenuForm } from "@/features/forms/default/menu/setting/chat_mute.js";
import { CLASSIC_FORM_UI_PROPERTY, usesClassicFormUI } from "@/shared/ui/form-class.js";

/**
 * 
 * @param {Player} player 
 */
export function playerSettingDefaultForm(player: any) {
    const form = new ActionFormData();
    form.title({ translate: 'form.mainmenu.button.setting' });
    form.body({ translate: "settings.menu.body" });
    form.button({ translate: "settings.button.basic" });
    form.button({ translate: "settings.button.chat_mute" });
    form.button({ translate: "settings.button.back_to_main_menu" });

    form.show(player).then((rs) => {
        if (rs.canceled) {
            if (rs.cancelationReason === FormCancelationReason.UserBusy) {
                system.runTimeout(() => {
                    playerSettingDefaultForm(player);
                }, 10);
            }
            return;
        }

        switch (rs.selection) {
            case 0:
                playerBasicSettingDefaultForm(player);
                break;
            case 1:
                playerChatMuteMenuForm(player);
                break;
            default:
                callPlayerMainMenuForm(player);
                break;
        }
    });
};

function playerBasicSettingDefaultForm(player: any) {
    const form = new ModalFormData();
    const uiTypes = [undefined, 'kingdoms', 'towny'];
    const index = uiTypes.indexOf(player.getDynamicProperty('uiType'));
    form.title({ translate: 'form.mainmenu.button.setting' });
    form.dropdown({ translate: 'settings.ui_type' }, ['default', 'kingdoms', 'towny'], { defaultValueIndex: index });
    form.toggle("従来のフォームUIを使う", {
        defaultValue: usesClassicFormUI(player),
        tooltip: "改変前のバニラフォーム・ChestFormの見た目と操作へ戻します",
    });

    let settings = [
        {
            translate: 'special.fishing',
            dypKey: 'isSpecialFishing',
            lv: national_tier_level.releaseSpeciallFishing
        },
        {
            translate: 'streamer.settings',
            dypKey: 'isStreamerSettings',
            lv: 0
        },
        {
            translate: 'mute.killlog',
            dypKey: 'isMuteKillLog',
            lv: 0
        },
        {
            translate: 'mute.generalchat',
            dypKey: 'isMuteGeneralChat',
            lv: 0
        },
        {
            translate: 'mute.countrychat',
            dypKey: 'isMuteCountryChat',
            lv: 0
        },
        {
            translate: 'mute.alliancechat',
            dypKey: 'isMuteAllianceChat',
            lv: 0
        },
        {
            translate: 'mute.federationchat',
            dypKey: 'isMuteFederationChat',
            lv: 0
        },
        {
            translate: 'mute.friendlychat',
            dypKey: 'isMuteFriendlyChat',
            lv: 0
        },
        {
            translate: 'mute.localchat',
            dypKey: 'isMuteLocalChat',
            lv: 0
        },
        {
            translate: 'settings.crop_quality_off',
            dypKey: 'isCropQualityOff',
            lv: 0
        },
    ];

    if (national_tier_level.enabled) {
        const playerManager = new PlayerManager(player.id);
        const countryData = playerManager.country;
        let lv = 0;
        if (countryData) lv = countryData.lv ?? 0;
        settings = settings.filter(s => lv >= s.lv);
    };

    for (const setting of settings) {
        const isEnabled = player.getDynamicProperty(setting.dypKey) ?? false;
        form.toggle({ translate: setting.translate }, {
            defaultValue: isEnabled ? (isEnabled == 'true' ? true : false) : false
        });
    };

    form.submitButton({ translate: 'mc.button.update' });
    form.show(player).then((rs) => {
        if (rs.canceled) {
            playerSettingDefaultForm(player);
            return;
        };
        // @ts-ignore TS(2532): Object is possibly 'undefined'.
        player.setDynamicProperty('uiType', uiTypes[rs.formValues[0]]);
        player.setDynamicProperty(CLASSIC_FORM_UI_PROPERTY, rs.formValues[1] === true);
        for (let i = 0; i < settings.length; i++) {
            // @ts-ignore TS(2532): Object is possibly 'undefined'.
            player.setDynamicProperty(settings[i].dypKey, `${rs.formValues[i + 2]}`);
        };
        player.sendMessage({ translate: 'updated' });
    });
}
