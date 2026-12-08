import { MineralSmeltingRecipes } from './mineral-recipes.js';
import { withPreciousForgeAdditives } from '../minerals/precious-sinks.js';

const BaseFurnaceRecipes = {
    ...MineralSmeltingRecipes,
    /* ===============================
       工業（自動生産機）Lv30
    ============================== */
    ...Object.fromEntries(([
        ["industrial_forge", { "minecraft:blast_furnace": 1, "minecraft:piston": 2 }],
        ["industrial_reactor", { "minecraft:brewing_stand": 2, "mc:beaker": 4, "minecraft:glass": 8 }],
        ["industrial_kitchen", { "minecraft:smoker": 1, "minecraft:campfire": 2 }],
    ] as const).map(([id, parts]) => [id, {
        name: `mc:${id}`,
        result: `mc:${id}`,
        requiredLevel: 30,
        baseActions: 40,
        needTemperature: [1300, 1600],
        ingredients: {
            "minecraft:iron_block": 3,
            "minecraft:hopper": 2,
            "mc:circuit_board": 2,
            "mc:copper_wire": 8,
            ...parts,
        },
        additives: {
            "minecraft:redstone": 2,
        },
        maxAdditives: 2,
        baseMoney: 60,
        baseXp: 40,
    }])),
    "glass": {
        name: "minecraft:glass",
        result: "minecraft:glass",
        requiredLevel: 1,
        baseActions: 30,
        needTemperature: [1200, 1500],
        ingredients: {
            "minecraft:sand": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:coal": 1,
        },
        maxAdditives: 1,
        baseMoney: 5,
        baseXp: 3
    },

    "beaker": {
        name: "mc:beaker",
        result: "mc:beaker",
        requiredLevel: 1,
        baseActions: 35,
        needTemperature: [1500, 1800],
        ingredients: {
            "minecraft:glass": 2
        },
        additives: {
            "minecraft:quartz": 1 // 耐熱性向上（ホウケイ酸ガラス表現）
        },
        maxAdditives: 1,
        baseMoney: 5,
        baseXp: 3
    },

    "cup": {
        name: "mc:cup",
        result: "mc:cup",
        requiredLevel: 1,
        baseActions: 35,
        needTemperature: [1300, 1600],
        ingredients: {
            "minecraft:glass": 3
        },
        additives: {
            "minecraft:quartz": 1 // 耐熱性向上（ホウケイ酸ガラス表現）
        },
        maxAdditives: 1,
        baseMoney: 5,
        baseXp: 3
    },

    // 缶ジュース用の空き缶（2026-11-24 要望）。アルミ1つから2つ。
    "can": {
        name: "mc:can",
        result: { id: "mc:can", count: 2 },
        requiredLevel: 10,
        baseActions: 20,
        needTemperature: [4500, 5000],
        ingredients: {
            "mc:aluminum": 1
        },
        additives: {},
        maxAdditives: 0,
        baseMoney: 8,
        baseXp: 5
    },

    "oil_bottle": {
        name: "mc:oil_bottle",
        result: {
            id: "mc:oil_bottle",
            count: 4
        },
        requiredLevel: 2,
        baseActions: 30,
        needTemperature: [1200, 1500],
        ingredients: {
            "minecraft:glass": 2,
            "minecraft:coal": 1
        },
        additives: {
            "minecraft:quartz": 1,
        },
        maxAdditives: 1,
        baseMoney: 10,
        baseXp: 6
    },

    "plastic_oil_bottle": {
        name: "mc:oil_bottle",
        result: {
            id: "mc:oil_bottle",
            count: 16
        },
        requiredLevel: 20,
        baseActions: 24,
        needTemperature: [160, 220],
        ingredients: {
            "mc:polyethylene_pellet": 1,
            "minecraft:coal": 1
        },
        additives: {
            "minecraft:quartz": 1,
            "minecraft:blaze_powder": 1,
        },
        maxAdditives: 2,
        baseMoney: 55,
        baseXp: 18
    },

    "flask": {
        name: "mc:flask",
        result: "mc:flask",
        requiredLevel: 2,
        baseActions: 33,
        needTemperature: [1400, 1700],
        ingredients: {
            "minecraft:glass": 4,
            "minecraft:coal": 1
        },
        additives: {
            "minecraft:quartz": 2,
            "minecraft:blaze_powder": 1, // 高温維持・成形難度表現
        },
        maxAdditives: 2,
        baseMoney: 10,
        baseXp: 6
    },

    "iron_alloy": {
        name: "mc:iron_alloy",
        result: {
            id: "mc:iron_alloy",
            count: 4
        },
        requiredLevel: 3,
        baseActions: 18,
        needTemperature: [1200, 1400],
        ingredients: {
            "minecraft:iron_ingot": 3,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:coal": 3
        },
        maxAdditives: 1,
        baseMoney: 15,
        baseXp: 9
    },

    "titanium_ingot": {
        name: "mc:titanium_ingot",
        result: {
            id: "mc:titanium_ingot",
            count: 2
        },
        requiredLevel: 4,
        baseActions: 20,
        needTemperature: [1600, 1800],
        ingredients: {
            "mc:titanium": 4,
            "mc:iron_alloy": 1,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 3
        },
        maxAdditives: 2,
        baseMoney: 20,
        baseXp: 12
    },

    "tungsten_ingot": {
        name: "mc:tungsten_ingot",
        result: {
            id: "mc:tungsten_ingot",
            count: 2
        },
        requiredLevel: 5,
        baseActions: 22,
        needTemperature: [1800, 2000],
        ingredients: {
            "mc:tungsten": 4,
            "mc:iron_alloy": 1,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 4
        },
        maxAdditives: 3,
        baseMoney: 25,
        baseXp: 15
    },

    /* ===== 基本的な鉱石精錬 ===== */

    "vanadium_alloy": {
        name: "mc:vanadium_alloy",
        result: {
            id: "mc:vanadium_alloy",
            count: 2
        },
        requiredLevel: 10,
        baseActions: 22,
        needTemperature: [1400, 1600],
        ingredients: {
            "mc:iron_alloy": 1,
            "mc:vanadium_powder": 1,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:coal": 4
        },
        maxAdditives: 2,
        baseMoney: 50,
        baseXp: 30
    },

    "vanadium_pickaxe": {
        name: "mc:vanadium_pickaxe",
        result: "mc:vanadium_pickaxe",
        requiredLevel: 12,
        baseActions: 20,
        needTemperature: [1400, 1700],
        ingredients: {
            "mc:vanadium_alloy": 3,
            "minecraft:stick": 2, // 柄の仮固定表現
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:redstone": 2
        },
        maxAdditives: 2,
        baseMoney: 60,
        baseXp: 36
    },

    "backpack": {
        name: "mc:backpack",
        result: "mc:backpack",
        requiredLevel: 15,
        baseActions: 20,
        needTemperature: [1400, 1700],
        ingredients: {
            "mc:vanadium_alloy": 2,
            "mc:titanium_ingot": 2,
            "mc:tungsten_ingot": 2,
            "minecraft:leather": 8,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:redstone": 2
        },
        maxAdditives: 2,
        baseMoney: 75,
        baseXp: 45
    },


    "titanium_alloy": {
        name: "mc:titanium_alloy",
        result: {
            id: "mc:titanium_alloy",
            count: 2
        },
        requiredLevel: 18,
        baseActions: 20,
        needTemperature: [1600, 1800],
        ingredients: {
            "mc:titanium_ingot": 1,
            "mc:iron_alloy": 1,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 3
        },
        maxAdditives: 2,
        baseMoney: 90,
        baseXp: 54
    },

    "titanium_pickaxe": {
        name: "mc:titanium_pickaxe",
        result: "mc:titanium_pickaxe",
        requiredLevel: 21,
        baseActions: 22,
        needTemperature: [1700, 1900],
        ingredients: {
            "mc:titanium_alloy": 3,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 3
        },
        maxAdditives: 3,
        baseMoney: 105,
        baseXp: 63
    },
    "tungsten_alloy": {
        name: "mc:tungsten_alloy",
        result: {
            id: "mc:tungsten_alloy",
            count: 2
        },
        requiredLevel: 25,
        baseActions: 24,
        needTemperature: [1800, 2000],
        ingredients: {
            "mc:tungsten_ingot": 1,
            "mc:iron_alloy": 1,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 4
        },
        maxAdditives: 3,
        baseMoney: 125,
        baseXp: 75
    },
    "titanium_hammer": {
        name: "mc:titanium_hammer",
        result: "mc:titanium_hammer",
        requiredLevel: 30,
        baseActions: 22,
        needTemperature: [3500, 4200],
        ingredients: {
            "mc:titanium_alloy": 4,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 3
        },
        maxAdditives: 3,
        baseMoney: 150,
        baseXp: 90
    },
    "tungsten_pickaxe": {
        name: "mc:tungsten_pickaxe",
        result: "mc:tungsten_pickaxe",
        requiredLevel: 35,
        baseActions: 26,
        needTemperature: [1900, 2100],
        ingredients: {
            "mc:tungsten_alloy": 3,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 185,
        baseXp: 105
    },
    "aluminum_pickaxe": {
        name: "mc:aluminum_pickaxe",
        result: "mc:aluminum_pickaxe",
        requiredLevel: 40,
        baseActions: 26,
        needTemperature: [4500, 5000],
        ingredients: {
            "mc:aluminum": 6,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 200,
        baseXp: 120
    },
    "mithril_ingot": {
        name: "mc:mithril_ingot",
        result: {
            id: "mc:mithril_ingot",
            count: 2
        },
        requiredLevel: 45,
        baseActions: 24,
        needTemperature: [4000, 4600],
        ingredients: {
            "mc:mithril": 3,
            "mc:vanadium_alloy": 2,
            "mc:tungsten_alloy": 2,
            "mc:titanium_alloy": 2,
            "mc:iron_alloy": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 4
        },
        maxAdditives: 3,
        baseMoney: 225,
        baseXp: 135
    },
    "mithril_pickaxe": {
        name: "mc:mithril_pickaxe",
        result: "mc:mithril_pickaxe",
        requiredLevel: 50,
        baseActions: 26,
        needTemperature: [7000, 8500],
        ingredients: {
            "mc:mithril_ingot": 3,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 250,
        baseXp: 150
    },
    "orichalcum_ingot": {
        name: "mc:orichalcum_ingot",
        result: {
            id: "mc:orichalcum_ingot",
            count: 2
        },
        requiredLevel: 55,
        baseActions: 24,
        needTemperature: [15000, 20000],
        ingredients: {
            "mc:orichalcum": 4,
            "mc:vanadium_alloy": 2,
            "mc:tungsten_alloy": 2,
            "mc:titanium_alloy": 2,
            "mc:iron_alloy": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 4
        },
        maxAdditives: 3,
        baseMoney: 275,
        baseXp: 165
    },
    "orichalcum_pickaxe": {
        name: "mc:orichalcum_pickaxe",
        result: "mc:orichalcum_pickaxe",
        requiredLevel: 60,
        baseActions: 26,
        needTemperature: [39000, 40000],
        ingredients: {
            "mc:orichalcum_ingot": 4,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 300,
        baseXp: 180
    },
    "tungsten_hammer": {
        name: "mc:tungsten_hammer",
        result: "mc:tungsten_hammer",
        requiredLevel: 65,
        baseActions: 26,
        needTemperature: [5000, 5500],
        ingredients: {
            "mc:tungsten_alloy": 4,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 325,
        baseXp: 195
    },


    /* ===== 特殊鉱石ツール ===== */

    "vanadium_axe": {
        name: "mc:vanadium_axe",
        result: "mc:vanadium_axe",
        requiredLevel: 12,
        baseActions: 20,
        needTemperature: [1400, 1700],
        ingredients: {
            "mc:vanadium_alloy": 3,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:redstone": 2
        },
        maxAdditives: 2,
        baseMoney: 60,
        baseXp: 36
    },

    "vanadium_shovel": {
        name: "mc:vanadium_shovel",
        result: "mc:vanadium_shovel",
        requiredLevel: 12,
        baseActions: 16,
        needTemperature: [1400, 1700],
        ingredients: {
            "mc:vanadium_alloy": 1,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:redstone": 2
        },
        maxAdditives: 2,
        baseMoney: 20,
        baseXp: 12
    },

    "vanadium_hoe": {
        name: "mc:vanadium_hoe",
        result: "mc:vanadium_hoe",
        requiredLevel: 12,
        baseActions: 18,
        needTemperature: [1400, 1700],
        ingredients: {
            "mc:vanadium_alloy": 2,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:redstone": 2
        },
        maxAdditives: 2,
        baseMoney: 40,
        baseXp: 24
    },

    "vanadium_sword": {
        name: "mc:vanadium_sword",
        result: "mc:vanadium_sword",
        requiredLevel: 12,
        baseActions: 18,
        needTemperature: [1400, 1700],
        ingredients: {
            "mc:vanadium_alloy": 2,
            "minecraft:stick": 1,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:redstone": 2
        },
        maxAdditives: 2,
        baseMoney: 40,
        baseXp: 24
    },

    "titanium_axe": {
        name: "mc:titanium_axe",
        result: "mc:titanium_axe",
        requiredLevel: 21,
        baseActions: 22,
        needTemperature: [1700, 1900],
        ingredients: {
            "mc:titanium_alloy": 3,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 3
        },
        maxAdditives: 3,
        baseMoney: 105,
        baseXp: 63
    },

    "titanium_shovel": {
        name: "mc:titanium_shovel",
        result: "mc:titanium_shovel",
        requiredLevel: 21,
        baseActions: 18,
        needTemperature: [1700, 1900],
        ingredients: {
            "mc:titanium_alloy": 1,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 3
        },
        maxAdditives: 3,
        baseMoney: 35,
        baseXp: 21
    },

    "titanium_hoe": {
        name: "mc:titanium_hoe",
        result: "mc:titanium_hoe",
        requiredLevel: 21,
        baseActions: 20,
        needTemperature: [1700, 1900],
        ingredients: {
            "mc:titanium_alloy": 2,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 3
        },
        maxAdditives: 3,
        baseMoney: 70,
        baseXp: 42
    },

    "titanium_sword": {
        name: "mc:titanium_sword",
        result: "mc:titanium_sword",
        requiredLevel: 21,
        baseActions: 20,
        needTemperature: [1700, 1900],
        ingredients: {
            "mc:titanium_alloy": 2,
            "minecraft:stick": 1,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 3
        },
        maxAdditives: 3,
        baseMoney: 70,
        baseXp: 42
    },

    "tungsten_axe": {
        name: "mc:tungsten_axe",
        result: "mc:tungsten_axe",
        requiredLevel: 35,
        baseActions: 26,
        needTemperature: [1900, 2100],
        ingredients: {
            "mc:tungsten_alloy": 3,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 185,
        baseXp: 105
    },

    "tungsten_shovel": {
        name: "mc:tungsten_shovel",
        result: "mc:tungsten_shovel",
        requiredLevel: 35,
        baseActions: 22,
        needTemperature: [1900, 2100],
        ingredients: {
            "mc:tungsten_alloy": 1,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 62,
        baseXp: 35
    },

    "tungsten_hoe": {
        name: "mc:tungsten_hoe",
        result: "mc:tungsten_hoe",
        requiredLevel: 35,
        baseActions: 24,
        needTemperature: [1900, 2100],
        ingredients: {
            "mc:tungsten_alloy": 2,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 123,
        baseXp: 70
    },

    "tungsten_sword": {
        name: "mc:tungsten_sword",
        result: "mc:tungsten_sword",
        requiredLevel: 35,
        baseActions: 24,
        needTemperature: [1900, 2100],
        ingredients: {
            "mc:tungsten_alloy": 2,
            "minecraft:stick": 1,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 123,
        baseXp: 70
    },

    "aluminum_axe": {
        name: "mc:aluminum_axe",
        result: "mc:aluminum_axe",
        requiredLevel: 40,
        baseActions: 26,
        needTemperature: [4500, 5000],
        ingredients: {
            "mc:aluminum": 6,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 200,
        baseXp: 120
    },

    "aluminum_shovel": {
        name: "mc:aluminum_shovel",
        result: "mc:aluminum_shovel",
        requiredLevel: 40,
        baseActions: 22,
        needTemperature: [4500, 5000],
        ingredients: {
            "mc:aluminum": 2,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 67,
        baseXp: 40
    },

    "aluminum_hoe": {
        name: "mc:aluminum_hoe",
        result: "mc:aluminum_hoe",
        requiredLevel: 40,
        baseActions: 24,
        needTemperature: [4500, 5000],
        ingredients: {
            "mc:aluminum": 4,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 133,
        baseXp: 80
    },

    "aluminum_sword": {
        name: "mc:aluminum_sword",
        result: "mc:aluminum_sword",
        requiredLevel: 40,
        baseActions: 24,
        needTemperature: [4500, 5000],
        ingredients: {
            "mc:aluminum": 4,
            "minecraft:stick": 1,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 133,
        baseXp: 80
    },

    "katana": {
        name: "mc:katana",
        result: "mc:katana",
        requiredLevel: 40,
        baseActions: 24,
        needTemperature: [4500, 5000],
        ingredients: {
            "mc:aluminum": 4,
            "minecraft:stick": 1,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 133,
        baseXp: 80
    },

    "mithril_axe": {
        name: "mc:mithril_axe",
        result: "mc:mithril_axe",
        requiredLevel: 50,
        baseActions: 26,
        needTemperature: [7000, 8500],
        ingredients: {
            "mc:mithril_ingot": 3,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 250,
        baseXp: 150
    },

    "mithril_shovel": {
        name: "mc:mithril_shovel",
        result: "mc:mithril_shovel",
        requiredLevel: 50,
        baseActions: 22,
        needTemperature: [7000, 8500],
        ingredients: {
            "mc:mithril_ingot": 1,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 83,
        baseXp: 50
    },

    "mithril_hoe": {
        name: "mc:mithril_hoe",
        result: "mc:mithril_hoe",
        requiredLevel: 50,
        baseActions: 24,
        needTemperature: [7000, 8500],
        ingredients: {
            "mc:mithril_ingot": 2,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 167,
        baseXp: 100
    },

    "mithril_sword": {
        name: "mc:mithril_sword",
        result: "mc:mithril_sword",
        requiredLevel: 50,
        baseActions: 24,
        needTemperature: [7000, 8500],
        ingredients: {
            "mc:mithril_ingot": 2,
            "minecraft:stick": 1,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 167,
        baseXp: 100
    },

    "orichalcum_axe": {
        name: "mc:orichalcum_axe",
        result: "mc:orichalcum_axe",
        requiredLevel: 60,
        baseActions: 26,
        needTemperature: [39000, 40000],
        ingredients: {
            "mc:orichalcum_ingot": 4,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 300,
        baseXp: 180
    },

    "orichalcum_shovel": {
        name: "mc:orichalcum_shovel",
        result: "mc:orichalcum_shovel",
        requiredLevel: 60,
        baseActions: 22,
        needTemperature: [39000, 40000],
        ingredients: {
            "mc:orichalcum_ingot": 2,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 150,
        baseXp: 90
    },

    "orichalcum_hoe": {
        name: "mc:orichalcum_hoe",
        result: "mc:orichalcum_hoe",
        requiredLevel: 60,
        baseActions: 24,
        needTemperature: [39000, 40000],
        ingredients: {
            "mc:orichalcum_ingot": 3,
            "minecraft:stick": 2,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 225,
        baseXp: 135
    },

    "orichalcum_sword": {
        name: "mc:orichalcum_sword",
        result: "mc:orichalcum_sword",
        requiredLevel: 60,
        baseActions: 24,
        needTemperature: [39000, 40000],
        ingredients: {
            "mc:orichalcum_ingot": 3,
            "minecraft:stick": 1,
            "minecraft:coal": 1,
        },
        additives: {
            "minecraft:blaze_powder": 5
        },
        maxAdditives: 3,
        baseMoney: 225,
        baseXp: 135
    },

};

export const FurnaceRecipes = withPreciousForgeAdditives(BaseFurnaceRecipes);
