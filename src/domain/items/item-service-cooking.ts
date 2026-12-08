// 料理パックのアイテム処理: 食べたときの効果・カカオからのコーヒー豆・品質付きのクワでの作物ボーナス・コップ。
import { BlockPermutation, GameMode, ItemStack, world } from "@minecraft/server";
import { applyConsumableEffects, applyCookingQualityEffects } from "@/config/consumable-effects.js";
import { applyFoodFinishingEffects } from '@/domain/cooking/food-finishing.js';
import { getToolQuality } from "@/domain/items/tool-quality.js";
import { registerContainerUse } from "@/domain/items/container-use.js";
import { applyCropQualityToDrops, cropQualityLore, isCropQualityOff, rollPlayerCropQuality } from '@/domain/items/crop-quality.js';
world.afterEvents.itemCompleteUse.subscribe((ev) => {
    applyConsumableEffects(ev.source, ev.itemStack.typeId);
    applyCookingQualityEffects(ev.source, ev.itemStack);
    applyFoodFinishingEffects(ev.source, ev.itemStack);
});

const RANKED_HOE_IDS = new Set([
    'mc:vanadium_hoe',
    'mc:aluminum_hoe',
    'mc:titanium_hoe',
    'mc:tungsten_hoe',
    'mc:mithril_hoe',
    'mc:orichalcum_hoe',
]);

const MATURE_CROP_DROPS: Record<string, string> = {
    'mc:broccoli_crop': 'mc:broccoli',
    'mc:cauliflower_crop': 'mc:cauliflower',
    'mc:komatsuna_crop': 'mc:komatsuna',
    'mc:bok_choy_crop': 'mc:bok_choy',
    'mc:mizuna_crop': 'mc:mizuna',
    'mc:shungiku_crop': 'mc:shungiku',
    'mc:nira_crop': 'mc:nira',
    'mc:green_onion_crop': 'mc:green_onion',
    'mc:mitsuba_crop': 'mc:mitsuba',
    'mc:parsley_crop': 'mc:parsley',
    'mc:cilantro_crop': 'mc:cilantro',
    'mc:celery_crop': 'mc:celery',
    'mc:okra_crop': 'mc:okra',
    'mc:snow_peas_crop': 'mc:snow_peas',
    'mc:green_beans_crop': 'mc:green_beans',
    'mc:paprika_crop': 'mc:paprika',
    'mc:bitter_melon_crop': 'mc:bitter_melon',
    'mc:turnip_crop': 'mc:turnip',
    'mc:sweet_potato_crop': 'mc:sweet_potato',
    'mc:taro_crop': 'mc:taro',
    'mc:nagaimo_crop': 'mc:nagaimo',
    'mc:konjac_potato_crop': 'mc:konjac_potato',
    'mc:bean_sprout_seed_crop': 'mc:bean_sprout_seed',
    'mc:myoga_crop': 'mc:myoga',
    'mc:wasabi_crop': 'mc:wasabi',
    'mc:buckwheat_crop': 'mc:buckwheat',
    'mc:glutinous_rice_crop': 'mc:glutinous_rice',
    'mc:mustard_seed_crop': 'mc:mustard_seed',
    'mc:sansho_crop': 'mc:sansho',
    'mc:cumin_crop': 'mc:cumin',
    'mc:turmeric_crop': 'mc:turmeric',
    'mc:cinnamon_crop': 'mc:cinnamon',
    'mc:vanilla_crop': 'mc:vanilla',
    'mc:star_anise_crop': 'mc:star_anise',
    'mc:lemongrass_crop': 'mc:lemongrass',
    'mc:lemon_crop': 'mc:lemon',
    'mc:lime_crop': 'mc:lime',
    'mc:yuzu_crop': 'mc:yuzu',
    'mc:ume_crop': 'mc:ume',
    'mc:peach_crop': 'mc:peach',
    'mc:grape_crop': 'mc:grape',
    'mc:banana_crop': 'mc:banana',
    'mc:coconut_crop': 'mc:coconut',
    'mc:avocado_crop': 'mc:avocado',
    'mc:mango_crop': 'mc:mango',
    'mc:kiwi_crop': 'mc:kiwi',
    'mc:cherry_crop': 'mc:cherry',
    'mc:blueberry_crop': 'mc:blueberry',
    'mc:persimmon_crop': 'mc:persimmon',
    'mc:pear_crop': 'mc:pear',
    'mc:chestnut_crop': 'mc:chestnut',
    'mc:walnut_crop': 'mc:walnut',
    'mc:almond_crop': 'mc:almond',
    'mc:raspberry_crop': 'mc:raspberry',
    'mc:hops_crop': 'mc:hops',
    'mc:wormwood_crop': 'mc:wormwood',
    'mc:mint_crop': 'mc:mint',
    'mc:sage_crop': 'mc:sage',
    'mc:green_peas_crop': 'mc:green_peas',
    'mc:ginseng_crop': 'mc:ginseng',
    'mc:jujube_crop': 'mc:jujube',
    'mc:papaya_crop': 'mc:papaya',
    'mc:tamarind_crop': 'mc:tamarind',
    'mc:lentils_crop': 'mc:lentils',
    'mc:chickpeas_crop': 'mc:chickpeas',
    'mc:cardamom_crop': 'mc:cardamom',
    'mc:ube_crop': 'mc:ube',
    'minecraft:wheat': 'minecraft:wheat',
    'minecraft:carrots': 'minecraft:carrot',
    'minecraft:potatoes': 'minecraft:potato',
    'minecraft:beetroot': 'minecraft:beetroot',
    'mc:adzuki_beans_crop': 'mc:adzuki_beans',
    'mc:asparagus_crop': 'mc:asparagus',
    'mc:basil_crop': 'mc:basil',
    'mc:bell_pepper_crop': 'mc:bell_pepper',
    'mc:burdock_crop': 'mc:burdock',
    'mc:cabbage_crop': 'mc:cabbage',
    'mc:chili_pepper_crop': 'mc:chili_pepper',
    'mc:corn_crop': 'mc:sweet_corn',
    'mc:cucumber_crop': 'mc:cucumber',
    'mc:daikon_crop': 'mc:daikon',
    'mc:eggplant_crop': 'mc:eggplant',
    'mc:garlic_crop': 'mc:garlic',
    'mc:ginger_crop': 'mc:ginger',
    'mc:leek_crop': 'mc:leek',
    'mc:lettuce_crop': 'mc:lettuce',
    'mc:lotus_root_crop': 'mc:lotus_root',
    'mc:napa_cabbage_crop': 'mc:napa_cabbage',
    'mc:olive_crop': 'mc:ovlive',
    'mc:onion_crop': 'mc:onion',
    'mc:orange_crop': 'mc:mikan',
    'mc:peanut_crop': 'mc:peanut',
    'mc:pineapple_crop': 'mc:pineapple',
    'mc:rice_crop': 'mc:rice_plant',
    'mc:sesame_crop': 'mc:sesame',
    'mc:shiso_crop': 'mc:shiso',
    'mc:soybeans_crop': 'mc:soybeans',
    'mc:spinach_crop': 'mc:spinach',
    'mc:strawberry_crop': 'mc:straw_berry',
    'mc:tomato_crop': 'mc:tomato',
    'mc:zucchini_crop': 'mc:zucchini',
};

function isMatureCrop(permutation: BlockPermutation) {
    const blockId = permutation.type.id;
    if (blockId.startsWith('mc:')) {
        // @ts-ignore Custom block states are not included in the Script API type map.
        return permutation.getState('mc:growth_stage') === 3;
    }

    return permutation.getState('growth') === 7;
}

world.afterEvents.playerBreakBlock.subscribe((ev) => {
    const { brokenBlockPermutation, player, block } = ev;
    if (player.getGameMode() == GameMode.Creative) return;
    if (brokenBlockPermutation.type.id === `minecraft:cocoa` && brokenBlockPermutation.getState(`age`) === 2) {
        const randomNum = getWeight(1, 10000);
        if (randomNum < 50) {
            const coffee_beans = new ItemStack(`mc:coffee_beans`);
            player.dimension.spawnItem(coffee_beans, player.location);
        };
    };
    // Use the pre-break tool even if durability removed it or another handler
    // changed the selected slot before this after-event handler ran.
    const mainItem = ev.itemStackBeforeBreak;
    const cropDropId = MATURE_CROP_DROPS[brokenBlockPermutation.type.id];
    if (cropDropId && isMatureCrop(brokenBlockPermutation)) {
        // Harvested crops get a random quality (farmer level weighs most, hoe quality a little).
        const isRankedHoe = !!mainItem && RANKED_HOE_IDS.has(mainItem.typeId);
        const hoeQuality = isRankedHoe ? getToolQuality(mainItem) : 0;
        // Players can turn grading off in menu > settings; the hoe bonus still drops.
        const rank = isCropQualityOff(player) ? undefined : rollPlayerCropQuality(player, hoeQuality);
        if (rank) applyCropQualityToDrops(player.dimension, block.location, cropDropId, rank);
        if (isRankedHoe && hoeQuality > 0) {
            const bonusCrop = new ItemStack(cropDropId, hoeQuality);
            if (rank) bonusCrop.setLore(cropQualityLore(rank));
            player.dimension.spawnItem(bonusCrop, block.location);
        }
    }
});

registerContainerUse(['mc:cup', 'mc:can']);

function getWeight(min: any, max: any) {
    if (!Number.isInteger(min) || !Number.isInteger(max)) {
        throw new TypeError("getWeight: min/max must be integers");
    }
    if (min > max) {
        throw new RangeError("getWeight: min must be <= max");
    }

    return Math.floor(Math.random() * (max - min + 1)) + min;
}
