import { MineralCookingRecipes } from './mineral-recipes.js';

export const StewRecipes = {
    ...MineralCookingRecipes,
    // お茶を淹れる: 茶葉ごとに合うお湯の温度が違う（緑茶はぬるめ、紅茶・黒茶は熱湯）
    "green_tea": {
        name: "mc:green_tea",
        result: "mc:green_tea",
        requiredLevel: 1,
        baseActions: 6,
        needHeat: [70, 85],
        baseMoney: 15,
        baseXp: 20,
        ingredients: { "mc:green_tea_leaves": 1, "mc:water_cup": 1 },
        seasonings: {},
        maxSeasonings: 0
    },
    "canned_green_tea": {
        name: "mc:canned_green_tea",
        result: "mc:canned_green_tea",
        requiredLevel: 1,
        baseActions: 6,
        needHeat: [70, 85],
        baseMoney: 15,
        baseXp: 20,
        ingredients: { "mc:green_tea_leaves": 1, "mc:water_can": 1 },
        seasonings: {},
        maxSeasonings: 0
    },
    "black_tea": {
        name: "mc:black_tea",
        result: "mc:black_tea",
        requiredLevel: 4,
        baseActions: 6,
        needHeat: [90, 105],
        baseMoney: 20,
        baseXp: 15,
        ingredients: { "mc:black_tea_leaves": 1, "mc:water_cup": 1 },
        seasonings: {},
        maxSeasonings: 0
    },
    "canned_black_tea": {
        name: "mc:canned_black_tea",
        result: "mc:canned_black_tea",
        requiredLevel: 4,
        baseActions: 6,
        needHeat: [90, 105],
        baseMoney: 20,
        baseXp: 15,
        ingredients: { "mc:black_tea_leaves": 1, "mc:water_can": 1 },
        seasonings: {},
        maxSeasonings: 0
    },
    "dark_tea": {
        name: "mc:dark_tea",
        result: "mc:dark_tea",
        requiredLevel: 10,
        baseActions: 6,
        needHeat: [95, 110],
        baseMoney: 25,
        baseXp: 20,
        ingredients: { "mc:dark_tea_leaves": 1, "mc:water_cup": 1 },
        seasonings: {},
        maxSeasonings: 0
    },
    "tomato_catsup": {
        name: "mc:tomato_catsup",
        result: "mc:tomato_catsup",
        requiredLevel: 3,
        baseActions: 8,
        needHeat: [80, 100],
        baseMoney: 20,
        baseXp: 15,
        ingredients: {
            "mc:tomato_sauce": 1,
            "mc:vinegar": 1,
            "mc:onion_mizin": 1,
            "mc:salt": 1,
            "minecraft:sugar": 1,
        },
        seasonings: {},
        maxSeasonings: 0
    },
    "canned_cola": {
        name: "mc:canned_cola",
        result: "mc:canned_cola",
        requiredLevel: 2,
        baseActions: 8,
        needHeat: [70, 90],
        baseMoney: 15,
        baseXp: 15,
        ingredients: {
            "mc:water_can": 1,
            "mc:pepper": 1,
            "minecraft:sugar": 1,
        },
        seasonings: {},
        maxSeasonings: 0
    },
    "anko": {
        name: "mc:anko",
        result: "mc:anko",
        requiredLevel: 1,
        baseActions: 10,
        needHeat: [60, 80],
        baseMoney: 20,
        baseXp: 15,
        ingredients: {
            "mc:adzuki_beans": 3,
            "minecraft:sugar": 2,
            "mc:salt": 1
        },
        seasonings: {},
        maxSeasonings: 0
    },
    /* ===============================
       チョコレート系
    ================================ */

    /* ===============================
       ラーメン系
    ================================ */
    // Food catalog start
    "sausage": {
        "name": "mc:sausage",
        "result": {
            "id": "mc:sausage",
            "count": 3
        },
        "requiredLevel": 79,
        "needHeat": [
            70,
            80
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:pork_minced": 1,
            "mc:salt": 1,
            "mc:pepper": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 204.6,
        "baseXp": 136.4
    },
    "chashu": {
        "name": "mc:chashu",
        "result": {
            "id": "mc:chashu",
            "count": 3
        },
        "requiredLevel": 149,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "mc:sake": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 372.6,
        "baseXp": 248.4
    },
    "mozzarella": {
        "name": "mc:mozzarella",
        "result": {
            "id": "mc:mozzarella",
            "count": 2
        },
        "requiredLevel": 82,
        "needHeat": [
            60,
            75
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:milk": 2,
            "mc:vinegar": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "condensed_milk": {
        "name": "mc:condensed_milk",
        "result": "mc:condensed_milk",
        "requiredLevel": 56,
        "needHeat": [
            60,
            80
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:milk": 2,
            "minecraft:sugar": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 149.4,
        "baseXp": 99.6
    },
    "tofu": {
        "name": "mc:tofu",
        "result": {
            "id": "mc:tofu",
            "count": 2
        },
        "requiredLevel": 64,
        "needHeat": [
            70,
            85
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:soy_milk": 1,
            "mc:salt": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "konnyaku": {
        "name": "mc:konnyaku",
        "result": [
            {
                "id": "mc:konnyaku",
                "count": 2
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 11,
        "needHeat": [
            80,
            100
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:konjac_potato": 1,
            "mc:water_cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 41.4,
        "baseXp": 27.6
    },
    "kanten": {
        "name": "mc:kanten",
        "result": [
            {
                "id": "mc:kanten",
                "count": 2
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 77,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 8,
        "ingredients": {
            "minecraft:kelp": 2,
            "mc:water_cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 199.8,
        "baseXp": 133.2
    },
    "shirasu": {
        "name": "mc:shirasu",
        "result": {
            "id": "mc:shirasu",
            "count": 2
        },
        "requiredLevel": 82,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:sardine": 1,
            "mc:salt": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "hanpen": {
        "name": "mc:hanpen",
        "result": {
            "id": "mc:hanpen",
            "count": 2
        },
        "requiredLevel": 117,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:fish_paste": 1,
            "mc:nagaimo": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 295.8,
        "baseXp": 197.2
    },
    "boiled_octopus": {
        "name": "mc:boiled_octopus",
        "result": {
            "id": "mc:boiled_octopus",
            "count": 2
        },
        "requiredLevel": 49,
        "needHeat": [
            95,
            100
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:octopus": 1,
            "mc:salt": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 132.6,
        "baseXp": 88.4
    },
    "clam_meat": {
        "name": "mc:clam_meat",
        "result": "mc:clam_meat",
        "requiredLevel": 53,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:clam": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 142.2,
        "baseXp": 94.8
    },
    "crab_meat": {
        "name": "mc:crab_meat",
        "result": {
            "id": "mc:crab_meat",
            "count": 2
        },
        "requiredLevel": 53,
        "needHeat": [
            95,
            100
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:crab": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 142.2,
        "baseXp": 94.8
    },
    "bamboo_shoot": {
        "name": "mc:bamboo_shoot",
        "result": "mc:bamboo_shoot",
        "requiredLevel": 86,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 8,
        "ingredients": {
            "minecraft:bamboo": 4,
            "mc:rice_bran": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 221.4,
        "baseXp": 147.6
    },
    "candied_chestnut": {
        "name": "mc:candied_chestnut",
        "result": {
            "id": "mc:candied_chestnut",
            "count": 2
        },
        "requiredLevel": 82,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:chestnut": 2,
            "minecraft:sugar": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "brown_sugar": {
        "name": "mc:brown_sugar",
        "result": "mc:brown_sugar",
        "requiredLevel": 53,
        "needHeat": [
            110,
            130
        ],
        "baseActions": 7,
        "ingredients": {
            "minecraft:sugar_cane": 3
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 142.2,
        "baseXp": 94.8
    },
    "gelatin": {
        "name": "mc:gelatin",
        "result": [
            {
                "id": "mc:gelatin",
                "count": 2
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 69,
        "needHeat": [
            70,
            90
        ],
        "baseActions": 8,
        "ingredients": {
            "minecraft:bone": 2,
            "mc:water_cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 180.6,
        "baseXp": 120.4
    },
    "tonkatsu_sauce": {
        "name": "mc:tonkatsu_sauce",
        "result": {
            "id": "mc:tonkatsu_sauce",
            "count": 2
        },
        "requiredLevel": 116,
        "needHeat": [
            80,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:worcestershire_sauce": 1,
            "mc:tomato_catsup": 1,
            "minecraft:apple": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 293.4,
        "baseXp": 195.6
    },
    "okonomi_sauce": {
        "name": "mc:okonomi_sauce",
        "result": {
            "id": "mc:okonomi_sauce",
            "count": 2
        },
        "requiredLevel": 130,
        "needHeat": [
            80,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:worcestershire_sauce": 1,
            "minecraft:sugar": 1,
            "mc:kombu": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 327.0,
        "baseXp": 218.0
    },
    "awase_dashi": {
        "name": "mc:awase_dashi",
        "result": [
            {
                "id": "mc:awase_dashi",
                "count": 2
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 77,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:kombu": 1,
            "mc:katsuobushi": 1,
            "mc:water_cup": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 199.8,
        "baseXp": 133.2
    },
    "mentsuyu": {
        "name": "mc:mentsuyu",
        "result": {
            "id": "mc:mentsuyu",
            "count": 3
        },
        "requiredLevel": 117,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 295.8,
        "baseXp": 197.2
    },
    "sweet_vinegar": {
        "name": "mc:sweet_vinegar",
        "result": {
            "id": "mc:sweet_vinegar",
            "count": 2
        },
        "requiredLevel": 56,
        "needHeat": [
            60,
            80
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 149.4,
        "baseXp": 99.6
    },
    "yakiniku_sauce": {
        "name": "mc:yakiniku_sauce",
        "result": {
            "id": "mc:yakiniku_sauce",
            "count": 3
        },
        "requiredLevel": 123,
        "needHeat": [
            70,
            90
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:syoyu": 1,
            "minecraft:apple": 1,
            "mc:garlic": 1,
            "mc:roasted_sesame": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 310.2,
        "baseXp": 206.8
    },
    "sweet_miso": {
        "name": "mc:sweet_miso",
        "result": {
            "id": "mc:sweet_miso",
            "count": 2
        },
        "requiredLevel": 69,
        "needHeat": [
            60,
            80
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:miso": 1,
            "minecraft:sugar": 1,
            "mc:mirin": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 180.6,
        "baseXp": 120.4
    },
    "mochi_dough": {
        "name": "mc:mochi_dough",
        "result": [
            {
                "id": "mc:mochi_dough",
                "count": 6
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 54,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:shiratamako": 2,
            "mc:water_cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "white_bean_paste": {
        "name": "mc:white_bean_paste",
        "result": {
            "id": "mc:white_bean_paste",
            "count": 2
        },
        "requiredLevel": 82,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:soybeans": 2,
            "minecraft:sugar": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "koshian": {
        "name": "mc:koshian",
        "result": [
            {
                "id": "mc:koshian",
                "count": 2
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 54,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:adzuki_beans": 2,
            "minecraft:sugar": 1,
            "mc:water_cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "chocolate_ganache": {
        "name": "mc:chocolate_ganache",
        "result": {
            "id": "mc:chocolate_ganache",
            "count": 2
        },
        "requiredLevel": 72,
        "needHeat": [
            55,
            70
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:milk_chocolate": 1,
            "mc:fresh_cream": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 187.8,
        "baseXp": 125.2
    },
    "fruit_jam": {
        "name": "mc:fruit_jam",
        "result": {
            "id": "mc:fruit_jam",
            "count": 2
        },
        "requiredLevel": 76,
        "needHeat": [
            90,
            105
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:straw_berry": 3,
            "minecraft:sugar": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 197.4,
        "baseXp": 131.6
    },
    "blueberry_jam": {
        "name": "mc:blueberry_jam",
        "result": {
            "id": "mc:blueberry_jam",
            "count": 2
        },
        "requiredLevel": 82,
        "needHeat": [
            90,
            105
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:blueberry": 3,
            "minecraft:sugar": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "apple_compote": {
        "name": "mc:apple_compote",
        "result": {
            "id": "mc:apple_compote",
            "count": 2
        },
        "requiredLevel": 130,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 9,
        "ingredients": {
            "minecraft:apple": 2,
            "minecraft:sugar": 1,
            "mc:lemon_juice": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 327.0,
        "baseXp": 218.0
    },
    "marmalade": {
        "name": "mc:marmalade",
        "result": {
            "id": "mc:marmalade",
            "count": 2
        },
        "requiredLevel": 82,
        "needHeat": [
            90,
            105
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:mikan": 3,
            "minecraft:sugar": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "spinach_chopped": {
        "name": "mc:spinach_chopped",
        "result": {
            "id": "mc:spinach_chopped",
            "count": 2
        },
        "requiredLevel": 53,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:spinach": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 142.2,
        "baseXp": 94.8
    },
    "dashi": {
        "name": "mc:dashi",
        "result": [
            {
                "id": "mc:dashi",
                "count": 2
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 99,
        "needHeat": [
            55,
            70
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:kombu": 1,
            "mc:water_cup": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 252.6,
        "baseXp": 168.4
    },
    "miso_soup_base": {
        "name": "mc:miso_soup_base",
        "result": {
            "id": "mc:miso_soup_base",
            "count": 2
        },
        "requiredLevel": 98,
        "needHeat": [
            70,
            85
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:awase_dashi": 1,
            "mc:miso": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 250.2,
        "baseXp": 166.8
    },
    "teriyaki_sauce": {
        "name": "mc:teriyaki_sauce",
        "result": {
            "id": "mc:teriyaki_sauce",
            "count": 3
        },
        "requiredLevel": 116,
        "needHeat": [
            70,
            90
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "mc:sake": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 293.4,
        "baseXp": 195.6
    },
    "custard_cream": {
        "name": "mc:custard_cream",
        "result": {
            "id": "mc:custard_cream",
            "count": 3
        },
        "requiredLevel": 67,
        "needHeat": [
            75,
            90
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:egg": 2,
            "mc:milk": 1,
            "minecraft:sugar": 1,
            "mc:flour": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 175.8,
        "baseXp": 117.2
    },
    "bbq_sauce": {
        "name": "mc:bbq_sauce",
        "result": {
            "id": "mc:bbq_sauce",
            "count": 3
        },
        "requiredLevel": 130,
        "needHeat": [
            70,
            90
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tomato_catsup": 1,
            "mc:brown_sugar": 1,
            "mc:worcestershire_sauce": 1,
            "mc:rice_vinegar": 1
        },
        "seasonings": {
            "mc:garlic_mizin": 1,
            "mc:chili_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 327.0,
        "baseXp": 218.0
    },
    "hollandaise_sauce": {
        "name": "mc:hollandaise_sauce",
        "result": {
            "id": "mc:hollandaise_sauce",
            "count": 2
        },
        "requiredLevel": 130,
        "needHeat": [
            60,
            75
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:lemon_juice": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 327.0,
        "baseXp": 218.0
    },
    "ricotta": {
        "name": "mc:ricotta",
        "result": {
            "id": "mc:ricotta",
            "count": 2
        },
        "requiredLevel": 99,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 8,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:lemon_juice": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 252.6,
        "baseXp": 168.4
    },
    "kecap_manis": {
        "name": "mc:kecap_manis",
        "result": {
            "id": "mc:kecap_manis",
            "count": 3
        },
        "requiredLevel": 130,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:syoyu": 1,
            "mc:brown_sugar": 1,
            "mc:star_anise": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 327.0,
        "baseXp": 218.0
    },
    "ube_jam": {
        "name": "mc:ube_jam",
        "result": {
            "id": "mc:ube_jam",
            "count": 3
        },
        "requiredLevel": 130,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:ube": 2,
            "mc:condensed_milk": 1,
            "mc:butter": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 327.0,
        "baseXp": 218.0
    },
    "paneer": {
        "name": "mc:paneer",
        "result": {
            "id": "mc:paneer",
            "count": 2
        },
        "requiredLevel": 99,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 8,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:lemon_juice": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 252.6,
        "baseXp": 168.4
    },
    "maple_syrup": {
        "name": "mc:maple_syrup",
        "result": {
            "id": "mc:maple_syrup",
            "count": 2
        },
        "requiredLevel": 130,
        "needHeat": [
            100,
            115
        ],
        "baseActions": 9,
        "ingredients": {
            "minecraft:sugar": 2,
            "mc:brown_sugar": 1,
            "mc:water_cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 327.0,
        "baseXp": 218.0
    },
    "tapioca_pearls": {
        "name": "mc:tapioca_pearls",
        "result": {
            "id": "mc:tapioca_pearls",
            "count": 3
        },
        "requiredLevel": 106,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:potato_starch": 2,
            "mc:brown_sugar": 1,
            "mc:water_cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 269.4,
        "baseXp": 179.6
    },
    "nikujaga": {
        "name": "mc:nikujaga",
        "result": {
            "id": "mc:nikujaga",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "minecraft:potato": 2,
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "mc:snow_peas": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "gyudon": {
        "name": "mc:gyudon",
        "result": "mc:gyudon",
        "requiredLevel": 127,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:onion_slice": 1,
            "mc:cooked_rice": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:pickled_ginger": 1,
            "minecraft:egg": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "oyakodon": {
        "name": "mc:oyakodon",
        "result": "mc:oyakodon",
        "requiredLevel": 222,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:egg_beaten": 1,
            "mc:onion_slice": 1,
            "mc:cooked_rice": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 547.8,
        "baseXp": 365.2
    },
    "katsudon": {
        "name": "mc:katsudon",
        "result": "mc:katsudon",
        "requiredLevel": 231,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tonkatsu": 1,
            "mc:egg_beaten": 1,
            "mc:onion_slice": 1,
            "mc:cooked_rice": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "tanindon": {
        "name": "mc:tanindon",
        "result": "mc:tanindon",
        "requiredLevel": 222,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:egg_beaten": 1,
            "mc:onion_slice": 1,
            "mc:cooked_rice": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 547.8,
        "baseXp": 365.2
    },
    "sukiyaki": {
        "name": "mc:sukiyaki",
        "result": {
            "id": "mc:sukiyaki",
            "count": 2
        },
        "requiredLevel": 197,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:beef_thin_slices": 2,
            "mc:napa_cabbage_chopped": 1,
            "mc:tofu": 1,
            "mc:shirataki": 1,
            "mc:leek": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shiitake": 1,
            "mc:shungiku": 1,
            "minecraft:egg": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 487.8,
        "baseXp": 325.2
    },
    "shabu_shabu": {
        "name": "mc:shabu_shabu",
        "result": {
            "id": "mc:shabu_shabu",
            "count": 2
        },
        "requiredLevel": 249,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:pork_thin_slices": 2,
            "mc:napa_cabbage_chopped": 1,
            "mc:tofu": 1,
            "mc:mizuna": 1,
            "mc:dashi": 1,
            "mc:ponzu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:goma_dare": 1,
            "mc:enoki": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 612.6,
        "baseXp": 408.4
    },
    "chikuzenni": {
        "name": "mc:chikuzenni",
        "result": {
            "id": "mc:chikuzenni",
            "count": 3
        },
        "requiredLevel": 272,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:burdock": 1,
            "mc:lotus_root": 1,
            "minecraft:carrot": 1,
            "mc:konnyaku": 1,
            "mc:shiitake": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:snow_peas": 1,
            "mc:mirin": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 667.8,
        "baseXp": 445.2
    },
    "tori_daikon": {
        "name": "mc:tori_daikon",
        "result": {
            "id": "mc:tori_daikon",
            "count": 2
        },
        "requiredLevel": 194,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:daikon": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 480.6,
        "baseXp": 320.4
    },
    "buri_daikon": {
        "name": "mc:buri_daikon",
        "result": {
            "id": "mc:buri_daikon",
            "count": 2
        },
        "requiredLevel": 213,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:buri": 1,
            "mc:daikon": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 526.2,
        "baseXp": 350.8
    },
    "wafu_cabbage_roll": {
        "name": "mc:wafu_cabbage_roll",
        "result": {
            "id": "mc:wafu_cabbage_roll",
            "count": 2
        },
        "requiredLevel": 197,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cabbage": 1,
            "mc:mixed_minced": 1,
            "mc:onion_mizin": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 487.8,
        "baseXp": 325.2
    },
    "niku_dofu": {
        "name": "mc:niku_dofu",
        "result": {
            "id": "mc:niku_dofu",
            "count": 2
        },
        "requiredLevel": 224,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:tofu": 1,
            "mc:leek": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shichimi": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 552.6,
        "baseXp": 368.4
    },
    "saba_misoni": {
        "name": "mc:saba_misoni",
        "result": {
            "id": "mc:saba_misoni",
            "count": 2
        },
        "requiredLevel": 156,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:mackerel": 1,
            "mc:miso": 1,
            "mc:cooking_sake": 1,
            "minecraft:sugar": 1,
            "mc:ginger": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "karei_nitsuke": {
        "name": "mc:karei_nitsuke",
        "result": {
            "id": "mc:karei_nitsuke",
            "count": 2
        },
        "requiredLevel": 197,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flounder": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "mc:ginger": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:burdock": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 487.8,
        "baseXp": 325.2
    },
    "mebaru_nitsuke": {
        "name": "mc:mebaru_nitsuke",
        "result": "mc:mebaru_nitsuke",
        "requiredLevel": 183,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:rockfish": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "iwashi_ume_ni": {
        "name": "mc:iwashi_ume_ni",
        "result": {
            "id": "mc:iwashi_ume_ni",
            "count": 2
        },
        "requiredLevel": 174,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sardine": 2,
            "mc:umeboshi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "tara_chirinabe": {
        "name": "mc:tara_chirinabe",
        "result": {
            "id": "mc:tara_chirinabe",
            "count": 2
        },
        "requiredLevel": 219,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cod_fillet": 1,
            "mc:tofu": 1,
            "mc:napa_cabbage_chopped": 1,
            "mc:dashi": 1,
            "mc:ponzu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shungiku": 1,
            "mc:shiitake": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 540.6,
        "baseXp": 360.4
    },
    "yudofu": {
        "name": "mc:yudofu",
        "result": {
            "id": "mc:yudofu",
            "count": 2
        },
        "requiredLevel": 136,
        "needHeat": [
            70,
            85
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tofu": 2,
            "mc:dashi": 1,
            "mc:ponzu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 341.4,
        "baseXp": 227.6
    },
    "komatsuna_ohitashi": {
        "name": "mc:komatsuna_ohitashi",
        "result": {
            "id": "mc:komatsuna_ohitashi",
            "count": 2
        },
        "requiredLevel": 118,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:komatsuna": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:katsuobushi": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "hijiki_ni": {
        "name": "mc:hijiki_ni",
        "result": {
            "id": "mc:hijiki_ni",
            "count": 3
        },
        "requiredLevel": 160,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:hijiki": 1,
            "mc:aburaage": 1,
            "minecraft:carrot": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 399.0,
        "baseXp": 266.0
    },
    "kiriboshi_daikon": {
        "name": "mc:kiriboshi_daikon",
        "result": {
            "id": "mc:kiriboshi_daikon",
            "count": 3
        },
        "requiredLevel": 160,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:daikon": 1,
            "mc:aburaage": 1,
            "minecraft:carrot": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 399.0,
        "baseXp": 266.0
    },
    "kabocha_nimono": {
        "name": "mc:kabocha_nimono",
        "result": {
            "id": "mc:kabocha_nimono",
            "count": 2
        },
        "requiredLevel": 150,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pumpkin_dice": 2,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "satoimo_nikkorogashi": {
        "name": "mc:satoimo_nikkorogashi",
        "result": {
            "id": "mc:satoimo_nikkorogashi",
            "count": 2
        },
        "requiredLevel": 150,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:taro_peeled": 2,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "furofuki_daikon": {
        "name": "mc:furofuki_daikon",
        "result": {
            "id": "mc:furofuki_daikon",
            "count": 2
        },
        "requiredLevel": 127,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:daikon": 1,
            "mc:kombu": 1,
            "mc:sweet_miso": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:yuzu_peel": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "edamame_shioyude": {
        "name": "mc:edamame_shioyude",
        "result": {
            "id": "mc:edamame_shioyude",
            "count": 2
        },
        "requiredLevel": 63,
        "needHeat": [
            95,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:green_soybeans": 2,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 166.2,
        "baseXp": 110.8
    },
    "konnyaku_ni": {
        "name": "mc:konnyaku_ni",
        "result": {
            "id": "mc:konnyaku_ni",
            "count": 2
        },
        "requiredLevel": 118,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:konnyaku": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "miso_shiru_tofu": {
        "name": "mc:miso_shiru_tofu",
        "result": {
            "id": "mc:miso_shiru_tofu",
            "count": 2
        },
        "requiredLevel": 118,
        "needHeat": [
            70,
            85
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:miso_soup_base": 1,
            "mc:tofu": 1,
            "mc:wakame": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "miso_shiru_nameko": {
        "name": "mc:miso_shiru_nameko",
        "result": {
            "id": "mc:miso_shiru_nameko",
            "count": 2
        },
        "requiredLevel": 105,
        "needHeat": [
            70,
            85
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:miso_soup_base": 1,
            "mc:shimeji": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:tofu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 267.0,
        "baseXp": 178.0
    },
    "miso_shiru_daikon": {
        "name": "mc:miso_shiru_daikon",
        "result": {
            "id": "mc:miso_shiru_daikon",
            "count": 2
        },
        "requiredLevel": 118,
        "needHeat": [
            70,
            85
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:miso_soup_base": 1,
            "mc:daikon": 1,
            "mc:aburaage": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "miso_shiru_asari": {
        "name": "mc:miso_shiru_asari",
        "result": {
            "id": "mc:miso_shiru_asari",
            "count": 2
        },
        "requiredLevel": 99,
        "needHeat": [
            70,
            85
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:miso_soup_base": 1,
            "mc:clam": 2,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 252.6,
        "baseXp": 168.4
    },
    "miso_shiru_jagaimo": {
        "name": "mc:miso_shiru_jagaimo",
        "result": {
            "id": "mc:miso_shiru_jagaimo",
            "count": 2
        },
        "requiredLevel": 113,
        "needHeat": [
            70,
            85
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:miso_soup_base": 1,
            "mc:potato_dice": 1,
            "mc:onion_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "miso_shiru_nasu": {
        "name": "mc:miso_shiru_nasu",
        "result": {
            "id": "mc:miso_shiru_nasu",
            "count": 2
        },
        "requiredLevel": 99,
        "needHeat": [
            70,
            85
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:miso_soup_base": 1,
            "mc:eggplant_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:myoga": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 252.6,
        "baseXp": 168.4
    },
    "tonjiru": {
        "name": "mc:tonjiru",
        "result": {
            "id": "mc:tonjiru",
            "count": 3
        },
        "requiredLevel": 232,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:daikon": 1,
            "minecraft:carrot": 1,
            "mc:burdock_shaved": 1,
            "mc:konnyaku": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:shichimi": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 571.8,
        "baseXp": 381.2
    },
    "kenchinjiru": {
        "name": "mc:kenchinjiru",
        "result": {
            "id": "mc:kenchinjiru",
            "count": 3
        },
        "requiredLevel": 186,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:tofu": 1,
            "mc:daikon": 1,
            "minecraft:carrot": 1,
            "mc:taro_peeled": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:sesame_oil": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "osuimono": {
        "name": "mc:osuimono",
        "result": {
            "id": "mc:osuimono",
            "count": 2
        },
        "requiredLevel": 99,
        "needHeat": [
            70,
            85
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:clam": 2,
            "mc:dashi": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 252.6,
        "baseXp": 168.4
    },
    "kakitamajiru": {
        "name": "mc:kakitamajiru",
        "result": {
            "id": "mc:kakitamajiru",
            "count": 2
        },
        "requiredLevel": 138,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:egg_beaten": 1,
            "mc:awase_dashi": 1,
            "mc:potato_starch": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "kasujiru": {
        "name": "mc:kasujiru",
        "result": {
            "id": "mc:kasujiru",
            "count": 2
        },
        "requiredLevel": 166,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:salmon_fillet": 1,
            "mc:daikon": 1,
            "minecraft:carrot": 1,
            "mc:sake": 1,
            "mc:miso": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "zosui": {
        "name": "mc:zosui",
        "result": {
            "id": "mc:zosui",
            "count": 2
        },
        "requiredLevel": 165,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "okayu": {
        "name": "mc:okayu",
        "result": [
            {
                "id": "mc:okayu",
                "count": 2
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 105,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:water_cup": 2,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:umeboshi": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 267.0,
        "baseXp": 178.0
    },
    "nanakusa_gayu": {
        "name": "mc:nanakusa_gayu",
        "result": [
            {
                "id": "mc:nanakusa_gayu",
                "count": 2
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 157,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:water_cup": 2,
            "mc:daikon": 1,
            "mc:turnip": 1,
            "mc:mizuna": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 391.8,
        "baseXp": 261.2
    },
    "yosenabe": {
        "name": "mc:yosenabe",
        "result": {
            "id": "mc:yosenabe",
            "count": 3
        },
        "requiredLevel": 270,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:white_fish_fillet": 1,
            "mc:shrimp": 1,
            "mc:napa_cabbage_chopped": 1,
            "mc:tofu": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shiitake": 1,
            "mc:shungiku": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 663.0,
        "baseXp": 442.0
    },
    "kimchi_nabe": {
        "name": "mc:kimchi_nabe",
        "result": {
            "id": "mc:kimchi_nabe",
            "count": 3
        },
        "requiredLevel": 216,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:kimchi": 1,
            "mc:tofu": 1,
            "mc:nira": 1,
            "mc:chicken_stock": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:egg": 1,
            "mc:shimeji": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 533.4,
        "baseXp": 355.6
    },
    "chanko_nabe": {
        "name": "mc:chanko_nabe",
        "result": {
            "id": "mc:chanko_nabe",
            "count": 3
        },
        "requiredLevel": 259,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:chicken_minced": 1,
            "mc:pork_thin_slices": 1,
            "mc:napa_cabbage_chopped": 1,
            "mc:aburaage": 1,
            "mc:chicken_stock": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:leek": 1,
            "mc:enoki": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 636.6,
        "baseXp": 424.4
    },
    "motsunabe": {
        "name": "mc:motsunabe",
        "result": {
            "id": "mc:motsunabe",
            "count": 3
        },
        "requiredLevel": 219,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:liver": 1,
            "mc:cabbage_chopped": 1,
            "mc:nira": 1,
            "mc:garlic": 1,
            "mc:chicken_stock": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 540.6,
        "baseXp": 360.4
    },
    "doteni": {
        "name": "mc:doteni",
        "result": {
            "id": "mc:doteni",
            "count": 2
        },
        "requiredLevel": 165,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:sweet_miso": 1,
            "mc:konnyaku": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "jibuni": {
        "name": "mc:jibuni",
        "result": {
            "id": "mc:jibuni",
            "count": 2
        },
        "requiredLevel": 203,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:chicken": 1,
            "mc:potato_starch": 1,
            "mc:shiitake": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:grated_wasabi": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 502.2,
        "baseXp": 334.8
    },
    "hoto": {
        "name": "mc:hoto",
        "result": {
            "id": "mc:hoto",
            "count": 2
        },
        "requiredLevel": 246,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:pumpkin_dice": 1,
            "mc:miso": 1,
            "minecraft:carrot": 1,
            "mc:napa_cabbage_chopped": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 605.4,
        "baseXp": 403.6
    },
    "imoni": {
        "name": "mc:imoni",
        "result": {
            "id": "mc:imoni",
            "count": 3
        },
        "requiredLevel": 183,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:taro": 1,
            "mc:beef_thin_slices": 1,
            "mc:konnyaku": 1,
            "mc:leek": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "sanpei_jiru": {
        "name": "mc:sanpei_jiru",
        "result": {
            "id": "mc:sanpei_jiru",
            "count": 3
        },
        "requiredLevel": 156,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:salmon_fillet": 1,
            "mc:daikon": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "nopperi": {
        "name": "mc:nopperi",
        "result": {
            "id": "mc:nopperi",
            "count": 3
        },
        "requiredLevel": 189,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:taro": 1,
            "minecraft:carrot": 1,
            "mc:shiitake": 1,
            "mc:konnyaku": 1,
            "mc:potato_starch": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "dangojiru": {
        "name": "mc:dangojiru",
        "result": {
            "id": "mc:dangojiru",
            "count": 3
        },
        "requiredLevel": 165,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:miso": 1,
            "minecraft:carrot": 1,
            "mc:taro": 1,
            "mc:pork_thin_slices": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "rafute": {
        "name": "mc:rafute",
        "result": {
            "id": "mc:rafute",
            "count": 2
        },
        "requiredLevel": 177,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:awamori": 1,
            "mc:syoyu": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "ikameshi": {
        "name": "mc:ikameshi",
        "result": {
            "id": "mc:ikameshi",
            "count": 2
        },
        "requiredLevel": 177,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:squid_rings": 1,
            "mc:cooked_glutinous_rice": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "osechi_kuromame": {
        "name": "mc:osechi_kuromame",
        "result": {
            "id": "mc:osechi_kuromame",
            "count": 3
        },
        "requiredLevel": 64,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:soybeans": 2,
            "minecraft:sugar": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "kurikinton": {
        "name": "mc:kurikinton",
        "result": {
            "id": "mc:kurikinton",
            "count": 3
        },
        "requiredLevel": 91,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:mashed_sweet_potato": 1,
            "mc:candied_chestnut": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "ozoni_kanto": {
        "name": "mc:ozoni_kanto",
        "result": {
            "id": "mc:ozoni_kanto",
            "count": 2
        },
        "requiredLevel": 200,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:mochi_dough": 1,
            "mc:chicken_thigh": 1,
            "mc:komatsuna": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:kamaboko": 1,
            "mc:mitsuba": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "ozoni_kansai": {
        "name": "mc:ozoni_kansai",
        "result": {
            "id": "mc:ozoni_kansai",
            "count": 2
        },
        "requiredLevel": 188,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:mochi_dough": 1,
            "mc:sweet_miso": 1,
            "mc:taro": 1,
            "mc:daikon": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 466.2,
        "baseXp": 310.8
    },
    "cabbage_roll": {
        "name": "mc:cabbage_roll",
        "result": {
            "id": "mc:cabbage_roll",
            "count": 2
        },
        "requiredLevel": 177,
        "needHeat": [
            80,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cabbage": 1,
            "mc:mixed_minced": 1,
            "mc:onion_mizin": 1,
            "mc:consomme": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:tomato_sauce": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "cream_stew": {
        "name": "mc:cream_stew",
        "result": {
            "id": "mc:cream_stew",
            "count": 3
        },
        "requiredLevel": 200,
        "needHeat": [
            80,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:stew_roux": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:broccoli_florets": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "spinach_soup": {
        "name": "mc:spinach_soup",
        "result": {
            "id": "mc:spinach_soup",
            "count": 2
        },
        "requiredLevel": 124,
        "needHeat": [
            70,
            90
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spinach_chopped": 1,
            "mc:onion_slice": 1,
            "mc:consomme": 1,
            "mc:fresh_cream": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:butter": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 312.6,
        "baseXp": 208.4
    },
    "leek_soup": {
        "name": "mc:leek_soup",
        "result": {
            "id": "mc:leek_soup",
            "count": 2
        },
        "requiredLevel": 111,
        "needHeat": [
            80,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:leek_chopped": 1,
            "mc:chicken_stock": 1,
            "mc:chicken_breast": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1,
            "mc:pepper": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 281.4,
        "baseXp": 187.6
    },
    "curry": {
        "name": "mc:curry",
        "result": {
            "id": "mc:curry",
            "count": 2
        },
        "requiredLevel": 252,
        "needHeat": [
            80,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:beef_thin_slices": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 619.8,
        "baseXp": 413.2
    },
    "katsu_curry": {
        "name": "mc:katsu_curry",
        "result": "mc:katsu_curry",
        "requiredLevel": 230,
        "needHeat": [
            80,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:tonkatsu": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 567.0,
        "baseXp": 378.0
    },
    "karaage_curry": {
        "name": "mc:karaage_curry",
        "result": "mc:karaage_curry",
        "requiredLevel": 220,
        "needHeat": [
            80,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:karaage": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 543.0,
        "baseXp": 362.0
    },
    "vegetable_curry": {
        "name": "mc:vegetable_curry",
        "result": {
            "id": "mc:vegetable_curry",
            "count": 2
        },
        "requiredLevel": 240,
        "needHeat": [
            80,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:pumpkin_dice": 1,
            "mc:eggplant_slice": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:okra": 1,
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 591.0,
        "baseXp": 394.0
    },
    "hayashi_rice": {
        "name": "mc:hayashi_rice",
        "result": {
            "id": "mc:hayashi_rice",
            "count": 2
        },
        "requiredLevel": 216,
        "needHeat": [
            80,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:beef_thin_slices": 1,
            "mc:onion_slice": 1,
            "mc:demi_glace_sauce": 1,
            "mc:mushroom_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:red_wine": 1,
            "mc:fresh_cream": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 533.4,
        "baseXp": 355.6
    },
    "cheese_gyudon": {
        "name": "mc:cheese_gyudon",
        "result": "mc:cheese_gyudon",
        "requiredLevel": 170,
        "needHeat": [
            80,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:gyudon": 1,
            "mc:cheese": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "daikon_stew": {
        "name": "mc:daikon_stew",
        "result": {
            "id": "mc:daikon_stew",
            "count": 2
        },
        "requiredLevel": 191,
        "needHeat": [
            80,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:daikon": 1,
            "mc:chicken_wing": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 473.4,
        "baseXp": 315.6
    },
    "napa_hot_pot": {
        "name": "mc:napa_hot_pot",
        "result": {
            "id": "mc:napa_hot_pot",
            "count": 3
        },
        "requiredLevel": 169,
        "needHeat": [
            80,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:pork_thin_slices": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:ponzu": 1,
            "mc:grated_ginger": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 420.6,
        "baseXp": 280.4
    },
    "chili_hot_pot": {
        "name": "mc:chili_hot_pot",
        "result": {
            "id": "mc:chili_hot_pot",
            "count": 3
        },
        "requiredLevel": 225,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:kimchi": 1,
            "mc:pork_thin_slices": 1,
            "mc:tofu": 1,
            "mc:gochujang": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:nira": 1,
            "minecraft:egg": 1,
            "mc:shimeji": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 555.0,
        "baseXp": 370.0
    },
    "panna_cotta": {
        "name": "mc:panna_cotta",
        "result": {
            "id": "mc:panna_cotta",
            "count": 3
        },
        "requiredLevel": 130,
        "needHeat": [
            60,
            80
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:fresh_cream": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:gelatin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:vanilla": 1,
            "mc:blueberry_jam": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 327.0,
        "baseXp": 218.0
    },
    "toffee_apple": {
        "name": "mc:toffee_apple",
        "result": "mc:toffee_apple",
        "requiredLevel": 89,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 9,
        "ingredients": {
            "minecraft:apple": 1,
            "minecraft:sugar": 2,
            "minecraft:stick": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "matcha_latte": {
        "name": "mc:matcha_latte",
        "result": "mc:matcha_latte",
        "requiredLevel": 76,
        "needHeat": [
            55,
            75
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:matcha": 1,
            "minecraft:milk_bucket": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "minecraft:sugar": 1,
            "mc:whipped_cream": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 197.4,
        "baseXp": 131.6
    },
    "cola": {
        "name": "mc:cola",
        "result": {
            "id": "mc:cola",
            "count": 2
        },
        "requiredLevel": 71,
        "needHeat": [
            60,
            80
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:sugar": 2,
            "mc:lemon_juice": 1,
            "mc:cinnamon_powder": 1,
            "mc:vanilla": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "mc:star_anise": 1,
            "mc:lime": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 185.4,
        "baseXp": 123.6
    },
    "coffee": {
        "name": "mc:coffee",
        "result": {
            "id": "mc:coffee",
            "count": 2
        },
        "requiredLevel": 76,
        "needHeat": [
            76,
            96
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "minecraft:water_bucket": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "minecraft:sugar": 1,
            "minecraft:milk_bucket": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 197.4,
        "baseXp": 131.6
    },
    "chili_con_carne": {
        "name": "mc:chili_con_carne",
        "result": {
            "id": "mc:chili_con_carne",
            "count": 3
        },
        "requiredLevel": 160,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:beef_minced_meat": 1,
            "mc:adzuki_beans": 2,
            "mc:tomato_sauce": 1,
            "mc:chili_powder": 1,
            "mc:onion_mizin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cumin": 1,
            "mc:cheese": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 399.0,
        "baseXp": 266.0
    },
    "clam_chowder": {
        "name": "mc:clam_chowder",
        "result": {
            "id": "mc:clam_chowder",
            "count": 3
        },
        "requiredLevel": 182,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:clam_meat": 1,
            "minecraft:potato": 1,
            "mc:onion_slice": 1,
            "mc:bacon": 1,
            "minecraft:milk_bucket": 1,
            "mc:flour": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 451.8,
        "baseXp": 301.2
    },
    "mashed_potatoes_gravy": {
        "name": "mc:mashed_potatoes_gravy",
        "result": {
            "id": "mc:mashed_potatoes_gravy",
            "count": 2
        },
        "requiredLevel": 125,
        "needHeat": [
            70,
            90
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:mashed_potato": 1,
            "mc:gravy": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:pepper": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "jambalaya": {
        "name": "mc:jambalaya",
        "result": {
            "id": "mc:jambalaya",
            "count": 3
        },
        "requiredLevel": 247,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:sausage": 1,
            "mc:chicken_thigh": 1,
            "mc:peeled_shrimp": 1,
            "mc:bell_pepper_slice": 1,
            "mc:tomato_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:chili_powder": 1,
            "mc:celery": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 607.8,
        "baseXp": 405.2
    },
    "gumbo": {
        "name": "mc:gumbo",
        "result": {
            "id": "mc:gumbo",
            "count": 3
        },
        "requiredLevel": 258,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:okra": 1,
            "mc:sausage": 1,
            "mc:chicken_thigh": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:chicken_stock": 1,
            "mc:cooked_rice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:celery": 1,
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 634.2,
        "baseXp": 422.8
    },
    "shrimp_and_grits": {
        "name": "mc:shrimp_and_grits",
        "result": {
            "id": "mc:shrimp_and_grits",
            "count": 2
        },
        "requiredLevel": 195,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:peeled_shrimp": 1,
            "mc:cornmeal": 1,
            "mc:butter": 1,
            "mc:cheese": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:bacon": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 483.0,
        "baseXp": 322.0
    },
    "tai_nitsuke": {
        "name": "mc:tai_nitsuke",
        "result": "mc:tai_nitsuke",
        "requiredLevel": 200,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:tai": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1,
            "mc:burdock": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "tai_acqua_pazza": {
        "name": "mc:tai_acqua_pazza",
        "result": "mc:tai_acqua_pazza",
        "requiredLevel": 201,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:tai": 1,
            "mc:clam_meat": 1,
            "mc:tomato_cut": 1,
            "mc:white_wine": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:ovlive": 1,
            "mc:garlic": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "tai_ushiojiru": {
        "name": "mc:tai_ushiojiru",
        "result": {
            "id": "mc:tai_ushiojiru",
            "count": 2
        },
        "requiredLevel": 111,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tai": 1,
            "mc:kombu": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1,
            "mc:yuzu_peel": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 281.4,
        "baseXp": 187.6
    },
    "tai_nabe": {
        "name": "mc:tai_nabe",
        "result": {
            "id": "mc:tai_nabe",
            "count": 3
        },
        "requiredLevel": 207,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:tai": 1,
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:kombu": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shiitake": 1,
            "mc:ponzu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 511.8,
        "baseXp": 341.2
    },
    "buri_nabe": {
        "name": "mc:buri_nabe",
        "result": {
            "id": "mc:buri_nabe",
            "count": 3
        },
        "requiredLevel": 207,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:buri": 1,
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:kombu": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shiitake": 1,
            "mc:ponzu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 511.8,
        "baseXp": 341.2
    },
    "buri_nitsuke": {
        "name": "mc:buri_nitsuke",
        "result": "mc:buri_nitsuke",
        "requiredLevel": 200,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:buri": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1,
            "mc:burdock": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "buri_misoni": {
        "name": "mc:buri_misoni",
        "result": "mc:buri_misoni",
        "requiredLevel": 194,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:buri": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "mc:grated_ginger": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:leek": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 480.6,
        "baseXp": 320.4
    },
    "mackerel_tsumire": {
        "name": "mc:mackerel_tsumire",
        "result": {
            "id": "mc:mackerel_tsumire",
            "count": 2
        },
        "requiredLevel": 175,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:mackerel": 1,
            "mc:potato_starch": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "mackerel_tomato_ni": {
        "name": "mc:mackerel_tomato_ni",
        "result": "mc:mackerel_tomato_ni",
        "requiredLevel": 180,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:mackerel": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 447.0,
        "baseXp": 298.0
    },
    "mackerel_nitsuke": {
        "name": "mc:mackerel_nitsuke",
        "result": "mc:mackerel_nitsuke",
        "requiredLevel": 200,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:mackerel": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1,
            "mc:burdock": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "mackerel_fish_curry": {
        "name": "mc:mackerel_fish_curry",
        "result": {
            "id": "mc:mackerel_fish_curry",
            "count": 2
        },
        "requiredLevel": 205,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:mackerel": 1,
            "mc:coconut_milk": 1,
            "mc:garam_masala": 1,
            "mc:tomato_cut": 1,
            "mc:onion_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cilantro": 1,
            "mc:turmeric_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "horse_mackerel_tsumire": {
        "name": "mc:horse_mackerel_tsumire",
        "result": {
            "id": "mc:horse_mackerel_tsumire",
            "count": 2
        },
        "requiredLevel": 175,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:horse_mackerel": 1,
            "mc:potato_starch": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "saury_nitsuke": {
        "name": "mc:saury_nitsuke",
        "result": "mc:saury_nitsuke",
        "requiredLevel": 200,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:saury": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1,
            "mc:burdock": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "saury_tsumire": {
        "name": "mc:saury_tsumire",
        "result": {
            "id": "mc:saury_tsumire",
            "count": 2
        },
        "requiredLevel": 175,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:saury": 1,
            "mc:potato_starch": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "saury_misoni": {
        "name": "mc:saury_misoni",
        "result": "mc:saury_misoni",
        "requiredLevel": 194,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:saury": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "mc:grated_ginger": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:leek": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 480.6,
        "baseXp": 320.4
    },
    "sardine_tsumire": {
        "name": "mc:sardine_tsumire",
        "result": {
            "id": "mc:sardine_tsumire",
            "count": 2
        },
        "requiredLevel": 175,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sardine": 1,
            "mc:potato_starch": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sardine_tomato_ni": {
        "name": "mc:sardine_tomato_ni",
        "result": "mc:sardine_tomato_ni",
        "requiredLevel": 180,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sardine": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 447.0,
        "baseXp": 298.0
    },
    "sardine_misoni": {
        "name": "mc:sardine_misoni",
        "result": "mc:sardine_misoni",
        "requiredLevel": 194,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sardine": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "mc:grated_ginger": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:leek": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 480.6,
        "baseXp": 320.4
    },
    "atka_mackerel_nitsuke": {
        "name": "mc:atka_mackerel_nitsuke",
        "result": "mc:atka_mackerel_nitsuke",
        "requiredLevel": 200,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:atka_mackerel": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1,
            "mc:burdock": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "hairtail_nitsuke": {
        "name": "mc:hairtail_nitsuke",
        "result": "mc:hairtail_nitsuke",
        "requiredLevel": 200,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:hairtail": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1,
            "mc:burdock": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "flounder_nitsuke": {
        "name": "mc:flounder_nitsuke",
        "result": "mc:flounder_nitsuke",
        "requiredLevel": 200,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flounder": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1,
            "mc:burdock": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "flounder_nabe": {
        "name": "mc:flounder_nabe",
        "result": {
            "id": "mc:flounder_nabe",
            "count": 3
        },
        "requiredLevel": 207,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flounder": 1,
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:kombu": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shiitake": 1,
            "mc:ponzu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 511.8,
        "baseXp": 341.2
    },
    "sea_bass_acqua_pazza": {
        "name": "mc:sea_bass_acqua_pazza",
        "result": "mc:sea_bass_acqua_pazza",
        "requiredLevel": 201,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:sea_bass": 1,
            "mc:clam_meat": 1,
            "mc:tomato_cut": 1,
            "mc:white_wine": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:ovlive": 1,
            "mc:garlic": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "sea_bass_nitsuke": {
        "name": "mc:sea_bass_nitsuke",
        "result": "mc:sea_bass_nitsuke",
        "requiredLevel": 200,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:sea_bass": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1,
            "mc:burdock": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "sea_bass_nabe": {
        "name": "mc:sea_bass_nabe",
        "result": {
            "id": "mc:sea_bass_nabe",
            "count": 3
        },
        "requiredLevel": 207,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:sea_bass": 1,
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:kombu": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shiitake": 1,
            "mc:ponzu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 511.8,
        "baseXp": 341.2
    },
    "sea_bass_fish_curry": {
        "name": "mc:sea_bass_fish_curry",
        "result": {
            "id": "mc:sea_bass_fish_curry",
            "count": 2
        },
        "requiredLevel": 205,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:sea_bass": 1,
            "mc:coconut_milk": 1,
            "mc:garam_masala": 1,
            "mc:tomato_cut": 1,
            "mc:onion_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cilantro": 1,
            "mc:turmeric_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "rockfish_acqua_pazza": {
        "name": "mc:rockfish_acqua_pazza",
        "result": "mc:rockfish_acqua_pazza",
        "requiredLevel": 201,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:rockfish": 1,
            "mc:clam_meat": 1,
            "mc:tomato_cut": 1,
            "mc:white_wine": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:ovlive": 1,
            "mc:garlic": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "rockfish_ushiojiru": {
        "name": "mc:rockfish_ushiojiru",
        "result": {
            "id": "mc:rockfish_ushiojiru",
            "count": 2
        },
        "requiredLevel": 111,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:rockfish": 1,
            "mc:kombu": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1,
            "mc:yuzu_peel": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 281.4,
        "baseXp": 187.6
    },
    "scorpionfish_nitsuke": {
        "name": "mc:scorpionfish_nitsuke",
        "result": "mc:scorpionfish_nitsuke",
        "requiredLevel": 200,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:scorpionfish": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1,
            "mc:burdock": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "scorpionfish_acqua_pazza": {
        "name": "mc:scorpionfish_acqua_pazza",
        "result": "mc:scorpionfish_acqua_pazza",
        "requiredLevel": 201,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:scorpionfish": 1,
            "mc:clam_meat": 1,
            "mc:tomato_cut": 1,
            "mc:white_wine": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:ovlive": 1,
            "mc:garlic": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "scorpionfish_ushiojiru": {
        "name": "mc:scorpionfish_ushiojiru",
        "result": {
            "id": "mc:scorpionfish_ushiojiru",
            "count": 2
        },
        "requiredLevel": 111,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:scorpionfish": 1,
            "mc:kombu": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1,
            "mc:yuzu_peel": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 281.4,
        "baseXp": 187.6
    },
    "cherry_salmon_ishikari": {
        "name": "mc:cherry_salmon_ishikari",
        "result": {
            "id": "mc:cherry_salmon_ishikari",
            "count": 3
        },
        "requiredLevel": 210,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cherry_salmon": 1,
            "mc:miso": 1,
            "mc:cabbage_chopped": 1,
            "minecraft:potato": 1,
            "mc:tofu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:butter": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 519.0,
        "baseXp": 346.0
    },
    "cherry_salmon_nitsuke": {
        "name": "mc:cherry_salmon_nitsuke",
        "result": "mc:cherry_salmon_nitsuke",
        "requiredLevel": 200,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cherry_salmon": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1,
            "mc:burdock": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "pollock_nabe": {
        "name": "mc:pollock_nabe",
        "result": {
            "id": "mc:pollock_nabe",
            "count": 3
        },
        "requiredLevel": 207,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pollock": 1,
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:kombu": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shiitake": 1,
            "mc:ponzu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 511.8,
        "baseXp": 341.2
    },
    "pollock_tsumire": {
        "name": "mc:pollock_tsumire",
        "result": {
            "id": "mc:pollock_tsumire",
            "count": 2
        },
        "requiredLevel": 175,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pollock": 1,
            "mc:potato_starch": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "pollock_ishikari": {
        "name": "mc:pollock_ishikari",
        "result": {
            "id": "mc:pollock_ishikari",
            "count": 3
        },
        "requiredLevel": 210,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pollock": 1,
            "mc:miso": 1,
            "mc:cabbage_chopped": 1,
            "minecraft:potato": 1,
            "mc:tofu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:butter": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 519.0,
        "baseXp": 346.0
    },
    "pollock_chowder": {
        "name": "mc:pollock_chowder",
        "result": {
            "id": "mc:pollock_chowder",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pollock": 1,
            "minecraft:potato": 1,
            "mc:onion_slice": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:bacon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "herring_nitsuke": {
        "name": "mc:herring_nitsuke",
        "result": "mc:herring_nitsuke",
        "requiredLevel": 200,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:herring": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1,
            "mc:burdock": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "anchovy_tsumire": {
        "name": "mc:anchovy_tsumire",
        "result": {
            "id": "mc:anchovy_tsumire",
            "count": 2
        },
        "requiredLevel": 175,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:anchovy": 1,
            "mc:potato_starch": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "filefish_nitsuke": {
        "name": "mc:filefish_nitsuke",
        "result": "mc:filefish_nitsuke",
        "requiredLevel": 200,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:filefish": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1,
            "mc:burdock": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "filefish_nabe": {
        "name": "mc:filefish_nabe",
        "result": {
            "id": "mc:filefish_nabe",
            "count": 3
        },
        "requiredLevel": 207,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:filefish": 1,
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:kombu": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shiitake": 1,
            "mc:ponzu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 511.8,
        "baseXp": 341.2
    },
    "anglerfish_nabe": {
        "name": "mc:anglerfish_nabe",
        "result": {
            "id": "mc:anglerfish_nabe",
            "count": 3
        },
        "requiredLevel": 207,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:anglerfish": 1,
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:kombu": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shiitake": 1,
            "mc:ponzu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 511.8,
        "baseXp": 341.2
    },
    "anglerfish_ushiojiru": {
        "name": "mc:anglerfish_ushiojiru",
        "result": {
            "id": "mc:anglerfish_ushiojiru",
            "count": 2
        },
        "requiredLevel": 111,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:anglerfish": 1,
            "mc:kombu": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1,
            "mc:yuzu_peel": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 281.4,
        "baseXp": 187.6
    },
    "blowfish_nabe": {
        "name": "mc:blowfish_nabe",
        "result": {
            "id": "mc:blowfish_nabe",
            "count": 3
        },
        "requiredLevel": 207,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:blowfish": 1,
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:kombu": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shiitake": 1,
            "mc:ponzu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 511.8,
        "baseXp": 341.2
    },
    "blowfish_zosui": {
        "name": "mc:blowfish_zosui",
        "result": {
            "id": "mc:blowfish_zosui",
            "count": 2
        },
        "requiredLevel": 170,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:blowfish": 1,
            "mc:awase_dashi": 1,
            "mc:egg_beaten": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:mitsuba": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "octopus_ajillo": {
        "name": "mc:octopus_ajillo",
        "result": "mc:octopus_ajillo",
        "requiredLevel": 137,
        "needHeat": [
            100,
            130
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:octopus": 1,
            "mc:ovlive_oil": 1,
            "mc:garlic": 1,
            "mc:chili_pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:francepan": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 343.8,
        "baseXp": 229.2
    },
    "octopus_tomato_ni": {
        "name": "mc:octopus_tomato_ni",
        "result": "mc:octopus_tomato_ni",
        "requiredLevel": 180,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:octopus": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 447.0,
        "baseXp": 298.0
    },
    "shrimp_ajillo": {
        "name": "mc:shrimp_ajillo",
        "result": "mc:shrimp_ajillo",
        "requiredLevel": 137,
        "needHeat": [
            100,
            130
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:shrimp": 1,
            "mc:ovlive_oil": 1,
            "mc:garlic": 1,
            "mc:chili_pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:francepan": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 343.8,
        "baseXp": 229.2
    },
    "shrimp_fish_curry": {
        "name": "mc:shrimp_fish_curry",
        "result": {
            "id": "mc:shrimp_fish_curry",
            "count": 2
        },
        "requiredLevel": 205,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:shrimp": 1,
            "mc:coconut_milk": 1,
            "mc:garam_masala": 1,
            "mc:tomato_cut": 1,
            "mc:onion_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cilantro": 1,
            "mc:turmeric_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "shrimp_bisque": {
        "name": "mc:shrimp_bisque",
        "result": {
            "id": "mc:shrimp_bisque",
            "count": 2
        },
        "requiredLevel": 156,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:shrimp": 1,
            "mc:tomato_sauce": 1,
            "mc:fresh_cream": 1,
            "mc:onion_mizin": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "shrimp_chowder": {
        "name": "mc:shrimp_chowder",
        "result": {
            "id": "mc:shrimp_chowder",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:shrimp": 1,
            "minecraft:potato": 1,
            "mc:onion_slice": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:bacon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "crab_nabe": {
        "name": "mc:crab_nabe",
        "result": {
            "id": "mc:crab_nabe",
            "count": 3
        },
        "requiredLevel": 207,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:crab": 1,
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:kombu": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shiitake": 1,
            "mc:ponzu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 511.8,
        "baseXp": 341.2
    },
    "crab_zosui": {
        "name": "mc:crab_zosui",
        "result": {
            "id": "mc:crab_zosui",
            "count": 2
        },
        "requiredLevel": 170,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:crab": 1,
            "mc:awase_dashi": 1,
            "mc:egg_beaten": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:mitsuba": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "crab_fish_curry": {
        "name": "mc:crab_fish_curry",
        "result": {
            "id": "mc:crab_fish_curry",
            "count": 2
        },
        "requiredLevel": 205,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:crab": 1,
            "mc:coconut_milk": 1,
            "mc:garam_masala": 1,
            "mc:tomato_cut": 1,
            "mc:onion_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cilantro": 1,
            "mc:turmeric_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "crab_bisque": {
        "name": "mc:crab_bisque",
        "result": {
            "id": "mc:crab_bisque",
            "count": 2
        },
        "requiredLevel": 156,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:crab": 1,
            "mc:tomato_sauce": 1,
            "mc:fresh_cream": 1,
            "mc:onion_mizin": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "lobster_bisque": {
        "name": "mc:lobster_bisque",
        "result": {
            "id": "mc:lobster_bisque",
            "count": 2
        },
        "requiredLevel": 156,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:lobster": 1,
            "mc:tomato_sauce": 1,
            "mc:fresh_cream": 1,
            "mc:onion_mizin": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "clam_tomato_ni": {
        "name": "mc:clam_tomato_ni",
        "result": "mc:clam_tomato_ni",
        "requiredLevel": 180,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:clam": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 447.0,
        "baseXp": 298.0
    },
    "oyster_nabe": {
        "name": "mc:oyster_nabe",
        "result": {
            "id": "mc:oyster_nabe",
            "count": 3
        },
        "requiredLevel": 207,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:oyster": 1,
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:kombu": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shiitake": 1,
            "mc:ponzu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 511.8,
        "baseXp": 341.2
    },
    "oyster_ajillo": {
        "name": "mc:oyster_ajillo",
        "result": "mc:oyster_ajillo",
        "requiredLevel": 137,
        "needHeat": [
            100,
            130
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:oyster": 1,
            "mc:ovlive_oil": 1,
            "mc:garlic": 1,
            "mc:chili_pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:francepan": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 343.8,
        "baseXp": 229.2
    },
    "oyster_chowder": {
        "name": "mc:oyster_chowder",
        "result": {
            "id": "mc:oyster_chowder",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:oyster": 1,
            "minecraft:potato": 1,
            "mc:onion_slice": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:bacon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "scallop_chowder": {
        "name": "mc:scallop_chowder",
        "result": {
            "id": "mc:scallop_chowder",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:scallop": 1,
            "minecraft:potato": 1,
            "mc:onion_slice": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:bacon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "mantis_shrimp_bisque": {
        "name": "mc:mantis_shrimp_bisque",
        "result": {
            "id": "mc:mantis_shrimp_bisque",
            "count": 2
        },
        "requiredLevel": 156,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:mantis_shrimp": 1,
            "mc:tomato_sauce": 1,
            "mc:fresh_cream": 1,
            "mc:onion_mizin": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "swordfish_tomato_ni": {
        "name": "mc:swordfish_tomato_ni",
        "result": "mc:swordfish_tomato_ni",
        "requiredLevel": 180,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:swordfish": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 447.0,
        "baseXp": 298.0
    },
    "snapper_acqua_pazza": {
        "name": "mc:snapper_acqua_pazza",
        "result": "mc:snapper_acqua_pazza",
        "requiredLevel": 201,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:snapper": 1,
            "mc:clam_meat": 1,
            "mc:tomato_cut": 1,
            "mc:white_wine": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:ovlive": 1,
            "mc:garlic": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "snapper_fish_curry": {
        "name": "mc:snapper_fish_curry",
        "result": {
            "id": "mc:snapper_fish_curry",
            "count": 2
        },
        "requiredLevel": 205,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:snapper": 1,
            "mc:coconut_milk": 1,
            "mc:garam_masala": 1,
            "mc:tomato_cut": 1,
            "mc:onion_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cilantro": 1,
            "mc:turmeric_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "snapper_nitsuke": {
        "name": "mc:snapper_nitsuke",
        "result": "mc:snapper_nitsuke",
        "requiredLevel": 200,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:snapper": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1,
            "mc:burdock": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "grouper_nabe": {
        "name": "mc:grouper_nabe",
        "result": {
            "id": "mc:grouper_nabe",
            "count": 3
        },
        "requiredLevel": 207,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:grouper": 1,
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:kombu": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shiitake": 1,
            "mc:ponzu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 511.8,
        "baseXp": 341.2
    },
    "grouper_fish_curry": {
        "name": "mc:grouper_fish_curry",
        "result": {
            "id": "mc:grouper_fish_curry",
            "count": 2
        },
        "requiredLevel": 205,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:grouper": 1,
            "mc:coconut_milk": 1,
            "mc:garam_masala": 1,
            "mc:tomato_cut": 1,
            "mc:onion_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cilantro": 1,
            "mc:turmeric_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "grouper_nitsuke": {
        "name": "mc:grouper_nitsuke",
        "result": "mc:grouper_nitsuke",
        "requiredLevel": 200,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:grouper": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1,
            "mc:burdock": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "carp_nitsuke": {
        "name": "mc:carp_nitsuke",
        "result": "mc:carp_nitsuke",
        "requiredLevel": 200,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:carp": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1,
            "mc:burdock": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "carp_misoni": {
        "name": "mc:carp_misoni",
        "result": "mc:carp_misoni",
        "requiredLevel": 194,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:carp": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "mc:cooking_sake": 1,
            "mc:grated_ginger": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:leek": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 480.6,
        "baseXp": 320.4
    },
    "catfish_fish_curry": {
        "name": "mc:catfish_fish_curry",
        "result": {
            "id": "mc:catfish_fish_curry",
            "count": 2
        },
        "requiredLevel": 205,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:catfish": 1,
            "mc:coconut_milk": 1,
            "mc:garam_masala": 1,
            "mc:tomato_cut": 1,
            "mc:onion_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cilantro": 1,
            "mc:turmeric_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "tilapia_tomato_ni": {
        "name": "mc:tilapia_tomato_ni",
        "result": "mc:tilapia_tomato_ni",
        "requiredLevel": 180,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tilapia": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 447.0,
        "baseXp": 298.0
    },
    "tilapia_fish_curry": {
        "name": "mc:tilapia_fish_curry",
        "result": {
            "id": "mc:tilapia_fish_curry",
            "count": 2
        },
        "requiredLevel": 205,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:tilapia": 1,
            "mc:coconut_milk": 1,
            "mc:garam_masala": 1,
            "mc:tomato_cut": 1,
            "mc:onion_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cilantro": 1,
            "mc:turmeric_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "crayfish_bisque": {
        "name": "mc:crayfish_bisque",
        "result": {
            "id": "mc:crayfish_bisque",
            "count": 2
        },
        "requiredLevel": 156,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:crayfish": 1,
            "mc:tomato_sauce": 1,
            "mc:fresh_cream": 1,
            "mc:onion_mizin": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "mussel_ajillo": {
        "name": "mc:mussel_ajillo",
        "result": "mc:mussel_ajillo",
        "requiredLevel": 137,
        "needHeat": [
            100,
            130
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:mussel": 1,
            "mc:ovlive_oil": 1,
            "mc:garlic": 1,
            "mc:chili_pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:francepan": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 343.8,
        "baseXp": 229.2
    },
    "mussel_chowder": {
        "name": "mc:mussel_chowder",
        "result": {
            "id": "mc:mussel_chowder",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:mussel": 1,
            "minecraft:potato": 1,
            "mc:onion_slice": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:bacon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "mussel_tomato_ni": {
        "name": "mc:mussel_tomato_ni",
        "result": "mc:mussel_tomato_ni",
        "requiredLevel": 180,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:mussel": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 447.0,
        "baseXp": 298.0
    },
    "mussel_fish_curry": {
        "name": "mc:mussel_fish_curry",
        "result": {
            "id": "mc:mussel_fish_curry",
            "count": 2
        },
        "requiredLevel": 205,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:mussel": 1,
            "mc:coconut_milk": 1,
            "mc:garam_masala": 1,
            "mc:tomato_cut": 1,
            "mc:onion_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cilantro": 1,
            "mc:turmeric_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "haddock_chowder": {
        "name": "mc:haddock_chowder",
        "result": {
            "id": "mc:haddock_chowder",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:haddock": 1,
            "minecraft:potato": 1,
            "mc:onion_slice": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:bacon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "haddock_tomato_ni": {
        "name": "mc:haddock_tomato_ni",
        "result": "mc:haddock_tomato_ni",
        "requiredLevel": 180,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:haddock": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 447.0,
        "baseXp": 298.0
    },
    "veg_cabbage_misosoup": {
        "name": "mc:veg_cabbage_misosoup",
        "result": {
            "id": "mc:veg_cabbage_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cabbage": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_cabbage_nibitashi": {
        "name": "mc:veg_cabbage_nibitashi",
        "result": {
            "id": "mc:veg_cabbage_nibitashi",
            "count": 2
        },
        "requiredLevel": 123,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cabbage": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:aburaage": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 310.2,
        "baseXp": 206.8
    },
    "veg_cabbage_soup_chinese": {
        "name": "mc:veg_cabbage_soup_chinese",
        "result": {
            "id": "mc:veg_cabbage_soup_chinese",
            "count": 2
        },
        "requiredLevel": 118,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cabbage": 1,
            "mc:chicken_stock": 1,
            "mc:egg_beaten": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "veg_cabbage_consomme_soup": {
        "name": "mc:veg_cabbage_consomme_soup",
        "result": {
            "id": "mc:veg_cabbage_consomme_soup",
            "count": 2
        },
        "requiredLevel": 113,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cabbage": 1,
            "mc:consomme": 1,
            "mc:onion_slice": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "veg_napa_nibitashi": {
        "name": "mc:veg_napa_nibitashi",
        "result": {
            "id": "mc:veg_napa_nibitashi",
            "count": 2
        },
        "requiredLevel": 123,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:aburaage": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 310.2,
        "baseXp": 206.8
    },
    "veg_napa_misosoup": {
        "name": "mc:veg_napa_misosoup",
        "result": {
            "id": "mc:veg_napa_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_napa_soup_chinese": {
        "name": "mc:veg_napa_soup_chinese",
        "result": {
            "id": "mc:veg_napa_soup_chinese",
            "count": 2
        },
        "requiredLevel": 118,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:chicken_stock": 1,
            "mc:egg_beaten": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "veg_napa_ankake": {
        "name": "mc:veg_napa_ankake",
        "result": {
            "id": "mc:veg_napa_ankake",
            "count": 2
        },
        "requiredLevel": 175,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:chicken_minced": 1,
            "mc:awase_dashi": 1,
            "mc:potato_starch": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "veg_napa_tamagotoji": {
        "name": "mc:veg_napa_tamagotoji",
        "result": {
            "id": "mc:veg_napa_tamagotoji",
            "count": 2
        },
        "requiredLevel": 166,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:egg_beaten": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "veg_napa_tonjiru": {
        "name": "mc:veg_napa_tonjiru",
        "result": {
            "id": "mc:veg_napa_tonjiru",
            "count": 2
        },
        "requiredLevel": 181,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:pork_thin_slices": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "mc:konnyaku": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:shichimi": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 449.4,
        "baseXp": 299.6
    },
    "veg_onion_misosoup": {
        "name": "mc:veg_onion_misosoup",
        "result": {
            "id": "mc:veg_onion_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:onion": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_onion_potage": {
        "name": "mc:veg_onion_potage",
        "result": {
            "id": "mc:veg_onion_potage",
            "count": 2
        },
        "requiredLevel": 150,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:onion": 2,
            "mc:onion_mizin": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:fresh_cream": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "veg_onion_tamagotoji": {
        "name": "mc:veg_onion_tamagotoji",
        "result": {
            "id": "mc:veg_onion_tamagotoji",
            "count": 2
        },
        "requiredLevel": 166,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:onion": 1,
            "mc:egg_beaten": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "veg_onion_consomme_soup": {
        "name": "mc:veg_onion_consomme_soup",
        "result": {
            "id": "mc:veg_onion_consomme_soup",
            "count": 2
        },
        "requiredLevel": 113,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:onion": 1,
            "mc:consomme": 1,
            "mc:onion_slice": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "veg_tomato_soup_chinese": {
        "name": "mc:veg_tomato_soup_chinese",
        "result": {
            "id": "mc:veg_tomato_soup_chinese",
            "count": 2
        },
        "requiredLevel": 118,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tomato": 1,
            "mc:chicken_stock": 1,
            "mc:egg_beaten": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "veg_tomato_ratatouille": {
        "name": "mc:veg_tomato_ratatouille",
        "result": {
            "id": "mc:veg_tomato_ratatouille",
            "count": 2
        },
        "requiredLevel": 159,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:tomato": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:ovlive_oil": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1,
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 396.6,
        "baseXp": 264.4
    },
    "veg_tomato_ajillo": {
        "name": "mc:veg_tomato_ajillo",
        "result": {
            "id": "mc:veg_tomato_ajillo",
            "count": 2
        },
        "requiredLevel": 138,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:tomato": 1,
            "mc:ovlive_oil": 2,
            "mc:garlic": 1,
            "mc:chili_pepper": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:francepan": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_tomato_curry": {
        "name": "mc:veg_tomato_curry",
        "result": "mc:veg_tomato_curry",
        "requiredLevel": 201,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tomato": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:cooked_rice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "veg_tomato_consomme_soup": {
        "name": "mc:veg_tomato_consomme_soup",
        "result": {
            "id": "mc:veg_tomato_consomme_soup",
            "count": 2
        },
        "requiredLevel": 113,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tomato": 1,
            "mc:consomme": 1,
            "mc:onion_slice": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "veg_potato_misosoup": {
        "name": "mc:veg_potato_misosoup",
        "result": {
            "id": "mc:veg_potato_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_potato_potage": {
        "name": "mc:veg_potato_potage",
        "result": {
            "id": "mc:veg_potato_potage",
            "count": 2
        },
        "requiredLevel": 150,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "minecraft:potato": 2,
            "mc:onion_mizin": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:fresh_cream": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "veg_potato_nimono": {
        "name": "mc:veg_potato_nimono",
        "result": {
            "id": "mc:veg_potato_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:sugar": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "veg_potato_ajillo": {
        "name": "mc:veg_potato_ajillo",
        "result": {
            "id": "mc:veg_potato_ajillo",
            "count": 2
        },
        "requiredLevel": 138,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:ovlive_oil": 2,
            "mc:garlic": 1,
            "mc:chili_pepper": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:francepan": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_potato_curry": {
        "name": "mc:veg_potato_curry",
        "result": "mc:veg_potato_curry",
        "requiredLevel": 201,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:cooked_rice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "veg_potato_consomme_soup": {
        "name": "mc:veg_potato_consomme_soup",
        "result": {
            "id": "mc:veg_potato_consomme_soup",
            "count": 2
        },
        "requiredLevel": 113,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:consomme": 1,
            "mc:onion_slice": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "veg_potato_tonjiru": {
        "name": "mc:veg_potato_tonjiru",
        "result": {
            "id": "mc:veg_potato_tonjiru",
            "count": 2
        },
        "requiredLevel": 181,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:pork_thin_slices": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "mc:konnyaku": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:shichimi": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 449.4,
        "baseXp": 299.6
    },
    "veg_carrot_nimono": {
        "name": "mc:veg_carrot_nimono",
        "result": {
            "id": "mc:veg_carrot_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:carrot": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:sugar": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "veg_carrot_potage": {
        "name": "mc:veg_carrot_potage",
        "result": {
            "id": "mc:veg_carrot_potage",
            "count": 2
        },
        "requiredLevel": 150,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "minecraft:carrot": 2,
            "mc:onion_mizin": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:fresh_cream": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "veg_carrot_misosoup": {
        "name": "mc:veg_carrot_misosoup",
        "result": {
            "id": "mc:veg_carrot_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:carrot": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_carrot_consomme_soup": {
        "name": "mc:veg_carrot_consomme_soup",
        "result": {
            "id": "mc:veg_carrot_consomme_soup",
            "count": 2
        },
        "requiredLevel": 113,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:carrot": 1,
            "mc:consomme": 1,
            "mc:onion_slice": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "veg_carrot_tonjiru": {
        "name": "mc:veg_carrot_tonjiru",
        "result": {
            "id": "mc:veg_carrot_tonjiru",
            "count": 2
        },
        "requiredLevel": 181,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "minecraft:carrot": 1,
            "mc:pork_thin_slices": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "mc:konnyaku": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:shichimi": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 449.4,
        "baseXp": 299.6
    },
    "veg_daikon_misosoup": {
        "name": "mc:veg_daikon_misosoup",
        "result": {
            "id": "mc:veg_daikon_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:daikon": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_daikon_ankake": {
        "name": "mc:veg_daikon_ankake",
        "result": {
            "id": "mc:veg_daikon_ankake",
            "count": 2
        },
        "requiredLevel": 175,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:daikon": 1,
            "mc:chicken_minced": 1,
            "mc:awase_dashi": 1,
            "mc:potato_starch": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "veg_daikon_tsukudani": {
        "name": "mc:veg_daikon_tsukudani",
        "result": {
            "id": "mc:veg_daikon_tsukudani",
            "count": 3
        },
        "requiredLevel": 120,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:daikon": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "veg_daikon_tonjiru": {
        "name": "mc:veg_daikon_tonjiru",
        "result": {
            "id": "mc:veg_daikon_tonjiru",
            "count": 2
        },
        "requiredLevel": 181,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:daikon": 1,
            "mc:pork_thin_slices": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "mc:konnyaku": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:shichimi": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 449.4,
        "baseXp": 299.6
    },
    "veg_eggplant_nimono": {
        "name": "mc:veg_eggplant_nimono",
        "result": {
            "id": "mc:veg_eggplant_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:eggplant": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:sugar": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "veg_eggplant_ratatouille": {
        "name": "mc:veg_eggplant_ratatouille",
        "result": {
            "id": "mc:veg_eggplant_ratatouille",
            "count": 2
        },
        "requiredLevel": 159,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:eggplant": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:ovlive_oil": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1,
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 396.6,
        "baseXp": 264.4
    },
    "veg_spinach_misosoup": {
        "name": "mc:veg_spinach_misosoup",
        "result": {
            "id": "mc:veg_spinach_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spinach": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_spinach_soup_chinese": {
        "name": "mc:veg_spinach_soup_chinese",
        "result": {
            "id": "mc:veg_spinach_soup_chinese",
            "count": 2
        },
        "requiredLevel": 118,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spinach": 1,
            "mc:chicken_stock": 1,
            "mc:egg_beaten": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "veg_spinach_tamagotoji": {
        "name": "mc:veg_spinach_tamagotoji",
        "result": {
            "id": "mc:veg_spinach_tamagotoji",
            "count": 2
        },
        "requiredLevel": 166,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spinach": 1,
            "mc:egg_beaten": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "veg_pumpkin_potage": {
        "name": "mc:veg_pumpkin_potage",
        "result": {
            "id": "mc:veg_pumpkin_potage",
            "count": 2
        },
        "requiredLevel": 150,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "minecraft:pumpkin": 2,
            "mc:onion_mizin": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:fresh_cream": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "veg_pumpkin_misosoup": {
        "name": "mc:veg_pumpkin_misosoup",
        "result": {
            "id": "mc:veg_pumpkin_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:pumpkin": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_pumpkin_ankake": {
        "name": "mc:veg_pumpkin_ankake",
        "result": {
            "id": "mc:veg_pumpkin_ankake",
            "count": 2
        },
        "requiredLevel": 175,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:pumpkin": 1,
            "mc:chicken_minced": 1,
            "mc:awase_dashi": 1,
            "mc:potato_starch": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "veg_pumpkin_curry": {
        "name": "mc:veg_pumpkin_curry",
        "result": "mc:veg_pumpkin_curry",
        "requiredLevel": 201,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:pumpkin": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:cooked_rice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "veg_corn_potage": {
        "name": "mc:veg_corn_potage",
        "result": {
            "id": "mc:veg_corn_potage",
            "count": 2
        },
        "requiredLevel": 150,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:sweet_corn": 2,
            "mc:onion_mizin": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:fresh_cream": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "veg_corn_consomme_soup": {
        "name": "mc:veg_corn_consomme_soup",
        "result": {
            "id": "mc:veg_corn_consomme_soup",
            "count": 2
        },
        "requiredLevel": 113,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:consomme": 1,
            "mc:onion_slice": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "veg_bell_pepper_tsukudani": {
        "name": "mc:veg_bell_pepper_tsukudani",
        "result": {
            "id": "mc:veg_bell_pepper_tsukudani",
            "count": 3
        },
        "requiredLevel": 120,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bell_pepper": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "veg_bell_pepper_nibitashi": {
        "name": "mc:veg_bell_pepper_nibitashi",
        "result": {
            "id": "mc:veg_bell_pepper_nibitashi",
            "count": 2
        },
        "requiredLevel": 123,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bell_pepper": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:aburaage": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 310.2,
        "baseXp": 206.8
    },
    "veg_lettuce_soup_chinese": {
        "name": "mc:veg_lettuce_soup_chinese",
        "result": {
            "id": "mc:veg_lettuce_soup_chinese",
            "count": 2
        },
        "requiredLevel": 118,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lettuce": 1,
            "mc:chicken_stock": 1,
            "mc:egg_beaten": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "veg_leek_misosoup": {
        "name": "mc:veg_leek_misosoup",
        "result": {
            "id": "mc:veg_leek_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:leek": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_leek_nimono": {
        "name": "mc:veg_leek_nimono",
        "result": {
            "id": "mc:veg_leek_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:leek": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:sugar": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "veg_leek_tamagotoji": {
        "name": "mc:veg_leek_tamagotoji",
        "result": {
            "id": "mc:veg_leek_tamagotoji",
            "count": 2
        },
        "requiredLevel": 166,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:leek": 1,
            "mc:egg_beaten": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "veg_burdock_nimono": {
        "name": "mc:veg_burdock_nimono",
        "result": {
            "id": "mc:veg_burdock_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:burdock": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:sugar": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "veg_burdock_misosoup": {
        "name": "mc:veg_burdock_misosoup",
        "result": {
            "id": "mc:veg_burdock_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:burdock": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_burdock_tsukudani": {
        "name": "mc:veg_burdock_tsukudani",
        "result": {
            "id": "mc:veg_burdock_tsukudani",
            "count": 3
        },
        "requiredLevel": 120,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:burdock": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "veg_burdock_tonjiru": {
        "name": "mc:veg_burdock_tonjiru",
        "result": {
            "id": "mc:veg_burdock_tonjiru",
            "count": 2
        },
        "requiredLevel": 181,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:burdock": 1,
            "mc:pork_thin_slices": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "mc:konnyaku": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:shichimi": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 449.4,
        "baseXp": 299.6
    },
    "veg_lotus_nimono": {
        "name": "mc:veg_lotus_nimono",
        "result": {
            "id": "mc:veg_lotus_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lotus_root": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:sugar": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "veg_asparagus_ajillo": {
        "name": "mc:veg_asparagus_ajillo",
        "result": {
            "id": "mc:veg_asparagus_ajillo",
            "count": 2
        },
        "requiredLevel": 138,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:asparagus": 1,
            "mc:ovlive_oil": 2,
            "mc:garlic": 1,
            "mc:chili_pepper": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:francepan": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_zucchini_ratatouille": {
        "name": "mc:veg_zucchini_ratatouille",
        "result": {
            "id": "mc:veg_zucchini_ratatouille",
            "count": 2
        },
        "requiredLevel": 159,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:zucchini": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:ovlive_oil": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1,
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 396.6,
        "baseXp": 264.4
    },
    "veg_zucchini_ajillo": {
        "name": "mc:veg_zucchini_ajillo",
        "result": {
            "id": "mc:veg_zucchini_ajillo",
            "count": 2
        },
        "requiredLevel": 138,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:zucchini": 1,
            "mc:ovlive_oil": 2,
            "mc:garlic": 1,
            "mc:chili_pepper": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:francepan": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_zucchini_curry": {
        "name": "mc:veg_zucchini_curry",
        "result": "mc:veg_zucchini_curry",
        "requiredLevel": 201,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:zucchini": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:cooked_rice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "veg_zucchini_consomme_soup": {
        "name": "mc:veg_zucchini_consomme_soup",
        "result": {
            "id": "mc:veg_zucchini_consomme_soup",
            "count": 2
        },
        "requiredLevel": 113,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:zucchini": 1,
            "mc:consomme": 1,
            "mc:onion_slice": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "veg_broccoli_potage": {
        "name": "mc:veg_broccoli_potage",
        "result": {
            "id": "mc:veg_broccoli_potage",
            "count": 2
        },
        "requiredLevel": 150,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:broccoli": 2,
            "mc:onion_mizin": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:fresh_cream": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "veg_broccoli_ajillo": {
        "name": "mc:veg_broccoli_ajillo",
        "result": {
            "id": "mc:veg_broccoli_ajillo",
            "count": 2
        },
        "requiredLevel": 138,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:broccoli": 1,
            "mc:ovlive_oil": 2,
            "mc:garlic": 1,
            "mc:chili_pepper": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:francepan": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_cauliflower_potage": {
        "name": "mc:veg_cauliflower_potage",
        "result": {
            "id": "mc:veg_cauliflower_potage",
            "count": 2
        },
        "requiredLevel": 150,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cauliflower": 2,
            "mc:onion_mizin": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:fresh_cream": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "veg_cauliflower_ajillo": {
        "name": "mc:veg_cauliflower_ajillo",
        "result": {
            "id": "mc:veg_cauliflower_ajillo",
            "count": 2
        },
        "requiredLevel": 138,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cauliflower": 1,
            "mc:ovlive_oil": 2,
            "mc:garlic": 1,
            "mc:chili_pepper": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:francepan": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_cauliflower_curry": {
        "name": "mc:veg_cauliflower_curry",
        "result": "mc:veg_cauliflower_curry",
        "requiredLevel": 201,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cauliflower": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:cooked_rice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "veg_komatsuna_nibitashi": {
        "name": "mc:veg_komatsuna_nibitashi",
        "result": {
            "id": "mc:veg_komatsuna_nibitashi",
            "count": 2
        },
        "requiredLevel": 123,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:komatsuna": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:aburaage": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 310.2,
        "baseXp": 206.8
    },
    "veg_komatsuna_misosoup": {
        "name": "mc:veg_komatsuna_misosoup",
        "result": {
            "id": "mc:veg_komatsuna_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:komatsuna": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_komatsuna_tamagotoji": {
        "name": "mc:veg_komatsuna_tamagotoji",
        "result": {
            "id": "mc:veg_komatsuna_tamagotoji",
            "count": 2
        },
        "requiredLevel": 166,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:komatsuna": 1,
            "mc:egg_beaten": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "veg_bok_choy_soup_chinese": {
        "name": "mc:veg_bok_choy_soup_chinese",
        "result": {
            "id": "mc:veg_bok_choy_soup_chinese",
            "count": 2
        },
        "requiredLevel": 118,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bok_choy": 1,
            "mc:chicken_stock": 1,
            "mc:egg_beaten": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "veg_bok_choy_nibitashi": {
        "name": "mc:veg_bok_choy_nibitashi",
        "result": {
            "id": "mc:veg_bok_choy_nibitashi",
            "count": 2
        },
        "requiredLevel": 123,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bok_choy": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:aburaage": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 310.2,
        "baseXp": 206.8
    },
    "veg_bok_choy_ankake": {
        "name": "mc:veg_bok_choy_ankake",
        "result": {
            "id": "mc:veg_bok_choy_ankake",
            "count": 2
        },
        "requiredLevel": 175,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:bok_choy": 1,
            "mc:chicken_minced": 1,
            "mc:awase_dashi": 1,
            "mc:potato_starch": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "veg_bok_choy_misosoup": {
        "name": "mc:veg_bok_choy_misosoup",
        "result": {
            "id": "mc:veg_bok_choy_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bok_choy": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_mizuna_nibitashi": {
        "name": "mc:veg_mizuna_nibitashi",
        "result": {
            "id": "mc:veg_mizuna_nibitashi",
            "count": 2
        },
        "requiredLevel": 123,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mizuna": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:aburaage": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 310.2,
        "baseXp": 206.8
    },
    "veg_mizuna_misosoup": {
        "name": "mc:veg_mizuna_misosoup",
        "result": {
            "id": "mc:veg_mizuna_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mizuna": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_nira_misosoup": {
        "name": "mc:veg_nira_misosoup",
        "result": {
            "id": "mc:veg_nira_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:nira": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_nira_soup_chinese": {
        "name": "mc:veg_nira_soup_chinese",
        "result": {
            "id": "mc:veg_nira_soup_chinese",
            "count": 2
        },
        "requiredLevel": 118,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:nira": 1,
            "mc:chicken_stock": 1,
            "mc:egg_beaten": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "veg_nira_tamagotoji": {
        "name": "mc:veg_nira_tamagotoji",
        "result": {
            "id": "mc:veg_nira_tamagotoji",
            "count": 2
        },
        "requiredLevel": 166,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:nira": 1,
            "mc:egg_beaten": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "veg_okra_misosoup": {
        "name": "mc:veg_okra_misosoup",
        "result": {
            "id": "mc:veg_okra_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:okra": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_okra_nibitashi": {
        "name": "mc:veg_okra_nibitashi",
        "result": {
            "id": "mc:veg_okra_nibitashi",
            "count": 2
        },
        "requiredLevel": 123,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:okra": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:aburaage": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 310.2,
        "baseXp": 206.8
    },
    "veg_okra_curry": {
        "name": "mc:veg_okra_curry",
        "result": "mc:veg_okra_curry",
        "requiredLevel": 201,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:okra": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:cooked_rice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "veg_snow_peas_misosoup": {
        "name": "mc:veg_snow_peas_misosoup",
        "result": {
            "id": "mc:veg_snow_peas_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:snow_peas": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_green_beans_nimono": {
        "name": "mc:veg_green_beans_nimono",
        "result": {
            "id": "mc:veg_green_beans_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:green_beans": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:sugar": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "veg_paprika_ratatouille": {
        "name": "mc:veg_paprika_ratatouille",
        "result": {
            "id": "mc:veg_paprika_ratatouille",
            "count": 2
        },
        "requiredLevel": 159,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:paprika": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:ovlive_oil": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1,
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 396.6,
        "baseXp": 264.4
    },
    "veg_paprika_curry": {
        "name": "mc:veg_paprika_curry",
        "result": "mc:veg_paprika_curry",
        "requiredLevel": 201,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:paprika": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:cooked_rice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "veg_bitter_melon_tsukudani": {
        "name": "mc:veg_bitter_melon_tsukudani",
        "result": {
            "id": "mc:veg_bitter_melon_tsukudani",
            "count": 3
        },
        "requiredLevel": 120,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bitter_melon": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "veg_turnip_misosoup": {
        "name": "mc:veg_turnip_misosoup",
        "result": {
            "id": "mc:veg_turnip_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:turnip": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_turnip_nimono": {
        "name": "mc:veg_turnip_nimono",
        "result": {
            "id": "mc:veg_turnip_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:turnip": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:sugar": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "veg_turnip_potage": {
        "name": "mc:veg_turnip_potage",
        "result": {
            "id": "mc:veg_turnip_potage",
            "count": 2
        },
        "requiredLevel": 150,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:turnip": 2,
            "mc:onion_mizin": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:fresh_cream": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "veg_turnip_ankake": {
        "name": "mc:veg_turnip_ankake",
        "result": {
            "id": "mc:veg_turnip_ankake",
            "count": 2
        },
        "requiredLevel": 175,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:turnip": 1,
            "mc:chicken_minced": 1,
            "mc:awase_dashi": 1,
            "mc:potato_starch": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "veg_sweet_potato_nimono": {
        "name": "mc:veg_sweet_potato_nimono",
        "result": {
            "id": "mc:veg_sweet_potato_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sweet_potato": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:sugar": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "veg_sweet_potato_misosoup": {
        "name": "mc:veg_sweet_potato_misosoup",
        "result": {
            "id": "mc:veg_sweet_potato_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sweet_potato": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_sweet_potato_potage": {
        "name": "mc:veg_sweet_potato_potage",
        "result": {
            "id": "mc:veg_sweet_potato_potage",
            "count": 2
        },
        "requiredLevel": 150,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:sweet_potato": 2,
            "mc:onion_mizin": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:fresh_cream": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "veg_taro_nimono": {
        "name": "mc:veg_taro_nimono",
        "result": {
            "id": "mc:veg_taro_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:taro": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:sugar": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "veg_taro_misosoup": {
        "name": "mc:veg_taro_misosoup",
        "result": {
            "id": "mc:veg_taro_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:taro": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_taro_ankake": {
        "name": "mc:veg_taro_ankake",
        "result": {
            "id": "mc:veg_taro_ankake",
            "count": 2
        },
        "requiredLevel": 175,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:taro": 1,
            "mc:chicken_minced": 1,
            "mc:awase_dashi": 1,
            "mc:potato_starch": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:grated_ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "veg_taro_tonjiru": {
        "name": "mc:veg_taro_tonjiru",
        "result": {
            "id": "mc:veg_taro_tonjiru",
            "count": 2
        },
        "requiredLevel": 181,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:taro": 1,
            "mc:pork_thin_slices": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "mc:konnyaku": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:shichimi": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 449.4,
        "baseXp": 299.6
    },
    "veg_nagaimo_misosoup": {
        "name": "mc:veg_nagaimo_misosoup",
        "result": {
            "id": "mc:veg_nagaimo_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:nagaimo": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_celery_soup_chinese": {
        "name": "mc:veg_celery_soup_chinese",
        "result": {
            "id": "mc:veg_celery_soup_chinese",
            "count": 2
        },
        "requiredLevel": 118,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:celery": 1,
            "mc:chicken_stock": 1,
            "mc:egg_beaten": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "veg_celery_consomme_soup": {
        "name": "mc:veg_celery_consomme_soup",
        "result": {
            "id": "mc:veg_celery_consomme_soup",
            "count": 2
        },
        "requiredLevel": 113,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:celery": 1,
            "mc:consomme": 1,
            "mc:onion_slice": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "veg_bean_sprouts_misosoup": {
        "name": "mc:veg_bean_sprouts_misosoup",
        "result": {
            "id": "mc:veg_bean_sprouts_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bean_sprouts": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_bean_sprouts_soup_chinese": {
        "name": "mc:veg_bean_sprouts_soup_chinese",
        "result": {
            "id": "mc:veg_bean_sprouts_soup_chinese",
            "count": 2
        },
        "requiredLevel": 118,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bean_sprouts": 1,
            "mc:chicken_stock": 1,
            "mc:egg_beaten": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "veg_shiitake_nimono": {
        "name": "mc:veg_shiitake_nimono",
        "result": {
            "id": "mc:veg_shiitake_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shiitake": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:sugar": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "veg_shiitake_tsukudani": {
        "name": "mc:veg_shiitake_tsukudani",
        "result": {
            "id": "mc:veg_shiitake_tsukudani",
            "count": 3
        },
        "requiredLevel": 120,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shiitake": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "veg_shiitake_misosoup": {
        "name": "mc:veg_shiitake_misosoup",
        "result": {
            "id": "mc:veg_shiitake_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shiitake": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_shiitake_ajillo": {
        "name": "mc:veg_shiitake_ajillo",
        "result": {
            "id": "mc:veg_shiitake_ajillo",
            "count": 2
        },
        "requiredLevel": 150,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:shiitake": 1,
            "mc:ovlive_oil": 2,
            "mc:garlic": 1,
            "mc:chili_pepper": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:francepan": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "veg_shimeji_misosoup": {
        "name": "mc:veg_shimeji_misosoup",
        "result": {
            "id": "mc:veg_shimeji_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shimeji": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_shimeji_nibitashi": {
        "name": "mc:veg_shimeji_nibitashi",
        "result": {
            "id": "mc:veg_shimeji_nibitashi",
            "count": 2
        },
        "requiredLevel": 123,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shimeji": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:aburaage": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 310.2,
        "baseXp": 206.8
    },
    "veg_shimeji_tsukudani": {
        "name": "mc:veg_shimeji_tsukudani",
        "result": {
            "id": "mc:veg_shimeji_tsukudani",
            "count": 3
        },
        "requiredLevel": 120,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shimeji": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "veg_shimeji_soup_chinese": {
        "name": "mc:veg_shimeji_soup_chinese",
        "result": {
            "id": "mc:veg_shimeji_soup_chinese",
            "count": 2
        },
        "requiredLevel": 118,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shimeji": 1,
            "mc:chicken_stock": 1,
            "mc:egg_beaten": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "veg_shimeji_tamagotoji": {
        "name": "mc:veg_shimeji_tamagotoji",
        "result": {
            "id": "mc:veg_shimeji_tamagotoji",
            "count": 2
        },
        "requiredLevel": 166,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:shimeji": 1,
            "mc:egg_beaten": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "veg_shimeji_ajillo": {
        "name": "mc:veg_shimeji_ajillo",
        "result": {
            "id": "mc:veg_shimeji_ajillo",
            "count": 2
        },
        "requiredLevel": 150,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:shimeji": 1,
            "mc:ovlive_oil": 2,
            "mc:garlic": 1,
            "mc:chili_pepper": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:francepan": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "veg_enoki_misosoup": {
        "name": "mc:veg_enoki_misosoup",
        "result": {
            "id": "mc:veg_enoki_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:enoki": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_enoki_tsukudani": {
        "name": "mc:veg_enoki_tsukudani",
        "result": {
            "id": "mc:veg_enoki_tsukudani",
            "count": 3
        },
        "requiredLevel": 120,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:enoki": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "veg_enoki_soup_chinese": {
        "name": "mc:veg_enoki_soup_chinese",
        "result": {
            "id": "mc:veg_enoki_soup_chinese",
            "count": 2
        },
        "requiredLevel": 118,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:enoki": 1,
            "mc:chicken_stock": 1,
            "mc:egg_beaten": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "veg_enoki_tamagotoji": {
        "name": "mc:veg_enoki_tamagotoji",
        "result": {
            "id": "mc:veg_enoki_tamagotoji",
            "count": 2
        },
        "requiredLevel": 166,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:enoki": 1,
            "mc:egg_beaten": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "veg_mushroom_potage": {
        "name": "mc:veg_mushroom_potage",
        "result": {
            "id": "mc:veg_mushroom_potage",
            "count": 2
        },
        "requiredLevel": 150,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "minecraft:brown_mushroom": 2,
            "mc:onion_mizin": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:fresh_cream": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "veg_mushroom_ajillo": {
        "name": "mc:veg_mushroom_ajillo",
        "result": {
            "id": "mc:veg_mushroom_ajillo",
            "count": 2
        },
        "requiredLevel": 138,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "minecraft:brown_mushroom": 1,
            "mc:ovlive_oil": 2,
            "mc:garlic": 1,
            "mc:chili_pepper": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:francepan": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_mushroom_curry": {
        "name": "mc:veg_mushroom_curry",
        "result": "mc:veg_mushroom_curry",
        "requiredLevel": 201,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:brown_mushroom": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:cooked_rice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "veg_mushroom_consomme_soup": {
        "name": "mc:veg_mushroom_consomme_soup",
        "result": {
            "id": "mc:veg_mushroom_consomme_soup",
            "count": 2
        },
        "requiredLevel": 113,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:brown_mushroom": 1,
            "mc:consomme": 1,
            "mc:onion_slice": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "veg_garlic_ajillo": {
        "name": "mc:veg_garlic_ajillo",
        "result": {
            "id": "mc:veg_garlic_ajillo",
            "count": 2
        },
        "requiredLevel": 119,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:garlic": 2,
            "mc:ovlive_oil": 2,
            "mc:chili_pepper": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:francepan": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "veg_beet_potage": {
        "name": "mc:veg_beet_potage",
        "result": {
            "id": "mc:veg_beet_potage",
            "count": 2
        },
        "requiredLevel": 150,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "minecraft:beetroot": 2,
            "mc:onion_mizin": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:fresh_cream": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "veg_edamame_potage": {
        "name": "mc:veg_edamame_potage",
        "result": {
            "id": "mc:veg_edamame_potage",
            "count": 2
        },
        "requiredLevel": 150,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:green_soybeans": 2,
            "mc:onion_mizin": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:fresh_cream": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "veg_edamame_soup_chinese": {
        "name": "mc:veg_edamame_soup_chinese",
        "result": {
            "id": "mc:veg_edamame_soup_chinese",
            "count": 2
        },
        "requiredLevel": 118,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:green_soybeans": 1,
            "mc:chicken_stock": 1,
            "mc:egg_beaten": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "veg_bamboo_nimono": {
        "name": "mc:veg_bamboo_nimono",
        "result": {
            "id": "mc:veg_bamboo_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bamboo_shoot": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:sugar": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "veg_bamboo_misosoup": {
        "name": "mc:veg_bamboo_misosoup",
        "result": {
            "id": "mc:veg_bamboo_misosoup",
            "count": 2
        },
        "requiredLevel": 115,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bamboo_shoot": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:aburaage": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "veg_bamboo_tamagotoji": {
        "name": "mc:veg_bamboo_tamagotoji",
        "result": {
            "id": "mc:veg_bamboo_tamagotoji",
            "count": 2
        },
        "requiredLevel": 166,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:bamboo_shoot": 1,
            "mc:egg_beaten": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "fruit_strawberry_candied": {
        "name": "mc:fruit_strawberry_candied",
        "result": {
            "id": "mc:fruit_strawberry_candied",
            "count": 2
        },
        "requiredLevel": 73,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:straw_berry": 2,
            "minecraft:sugar": 1,
            "minecraft:stick": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "fruit_strawberry_syrup": {
        "name": "mc:fruit_strawberry_syrup",
        "result": {
            "id": "mc:fruit_strawberry_syrup",
            "count": 2
        },
        "requiredLevel": 52,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:straw_berry": 2,
            "minecraft:sugar": 2,
            "minecraft:glass_bottle": 1
        },
        "seasonings": {
            "mc:lemon_juice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 139.8,
        "baseXp": 93.2
    },
    "fruit_mikan_syrup": {
        "name": "mc:fruit_mikan_syrup",
        "result": {
            "id": "mc:fruit_mikan_syrup",
            "count": 2
        },
        "requiredLevel": 52,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:mikan": 2,
            "minecraft:sugar": 2,
            "minecraft:glass_bottle": 1
        },
        "seasonings": {
            "mc:lemon_juice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 139.8,
        "baseXp": 93.2
    },
    "fruit_mikan_candied": {
        "name": "mc:fruit_mikan_candied",
        "result": {
            "id": "mc:fruit_mikan_candied",
            "count": 2
        },
        "requiredLevel": 73,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:mikan": 2,
            "minecraft:sugar": 1,
            "minecraft:stick": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "fruit_pineapple_candied": {
        "name": "mc:fruit_pineapple_candied",
        "result": {
            "id": "mc:fruit_pineapple_candied",
            "count": 2
        },
        "requiredLevel": 73,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:pineapple": 2,
            "minecraft:sugar": 1,
            "minecraft:stick": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "fruit_pineapple_compote": {
        "name": "mc:fruit_pineapple_compote",
        "result": {
            "id": "mc:fruit_pineapple_compote",
            "count": 2
        },
        "requiredLevel": 94,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pineapple": 2,
            "minecraft:sugar": 1,
            "mc:lemon_juice": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "mc:white_wine": 1,
            "mc:cinnamon_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 240.6,
        "baseXp": 160.4
    },
    "fruit_apple_tea_drink": {
        "name": "mc:fruit_apple_tea_drink",
        "result": "mc:fruit_apple_tea_drink",
        "requiredLevel": 52,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "minecraft:apple": 1,
            "mc:black_tea_leaves": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "minecraft:sugar": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 139.8,
        "baseXp": 93.2
    },
    "fruit_melon_candied": {
        "name": "mc:fruit_melon_candied",
        "result": {
            "id": "mc:fruit_melon_candied",
            "count": 2
        },
        "requiredLevel": 73,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 9,
        "ingredients": {
            "minecraft:melon_slice": 2,
            "minecraft:sugar": 1,
            "minecraft:stick": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "fruit_lemon_tea_drink": {
        "name": "mc:fruit_lemon_tea_drink",
        "result": "mc:fruit_lemon_tea_drink",
        "requiredLevel": 52,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:lemon": 1,
            "mc:black_tea_leaves": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "minecraft:sugar": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 139.8,
        "baseXp": 93.2
    },
    "fruit_lemon_syrup": {
        "name": "mc:fruit_lemon_syrup",
        "result": {
            "id": "mc:fruit_lemon_syrup",
            "count": 2
        },
        "requiredLevel": 52,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:lemon": 2,
            "minecraft:sugar": 2,
            "minecraft:glass_bottle": 1
        },
        "seasonings": {
            "mc:lemon_juice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 139.8,
        "baseXp": 93.2
    },
    "fruit_lemon_candied": {
        "name": "mc:fruit_lemon_candied",
        "result": {
            "id": "mc:fruit_lemon_candied",
            "count": 2
        },
        "requiredLevel": 73,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:lemon": 2,
            "minecraft:sugar": 1,
            "minecraft:stick": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "fruit_lemon_umeboshi_like": {
        "name": "mc:fruit_lemon_umeboshi_like",
        "result": {
            "id": "mc:fruit_lemon_umeboshi_like",
            "count": 2
        },
        "requiredLevel": 55,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:lemon": 2,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 147.0,
        "baseXp": 98.0
    },
    "fruit_lime_syrup": {
        "name": "mc:fruit_lime_syrup",
        "result": {
            "id": "mc:fruit_lime_syrup",
            "count": 2
        },
        "requiredLevel": 52,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:lime": 2,
            "minecraft:sugar": 2,
            "minecraft:glass_bottle": 1
        },
        "seasonings": {
            "mc:lemon_juice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 139.8,
        "baseXp": 93.2
    },
    "fruit_yuzu_tea_jam": {
        "name": "mc:fruit_yuzu_tea_jam",
        "result": {
            "id": "mc:fruit_yuzu_tea_jam",
            "count": 2
        },
        "requiredLevel": 47,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:yuzu": 1,
            "minecraft:honey_bottle": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 127.8,
        "baseXp": 85.2
    },
    "fruit_yuzu_syrup": {
        "name": "mc:fruit_yuzu_syrup",
        "result": {
            "id": "mc:fruit_yuzu_syrup",
            "count": 2
        },
        "requiredLevel": 52,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:yuzu": 2,
            "minecraft:sugar": 2,
            "minecraft:glass_bottle": 1
        },
        "seasonings": {
            "mc:lemon_juice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 139.8,
        "baseXp": 93.2
    },
    "fruit_yuzu_umeboshi_like": {
        "name": "mc:fruit_yuzu_umeboshi_like",
        "result": {
            "id": "mc:fruit_yuzu_umeboshi_like",
            "count": 2
        },
        "requiredLevel": 55,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:yuzu": 2,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 147.0,
        "baseXp": 98.0
    },
    "fruit_yuzu_candied": {
        "name": "mc:fruit_yuzu_candied",
        "result": {
            "id": "mc:fruit_yuzu_candied",
            "count": 2
        },
        "requiredLevel": 73,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:yuzu": 2,
            "minecraft:sugar": 1,
            "minecraft:stick": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "fruit_ume_syrup": {
        "name": "mc:fruit_ume_syrup",
        "result": {
            "id": "mc:fruit_ume_syrup",
            "count": 2
        },
        "requiredLevel": 52,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:ume": 2,
            "minecraft:sugar": 2,
            "minecraft:glass_bottle": 1
        },
        "seasonings": {
            "mc:lemon_juice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 139.8,
        "baseXp": 93.2
    },
    "fruit_ume_umeboshi_like": {
        "name": "mc:fruit_ume_umeboshi_like",
        "result": {
            "id": "mc:fruit_ume_umeboshi_like",
            "count": 2
        },
        "requiredLevel": 55,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:ume": 2,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 147.0,
        "baseXp": 98.0
    },
    "fruit_ume_candied": {
        "name": "mc:fruit_ume_candied",
        "result": {
            "id": "mc:fruit_ume_candied",
            "count": 2
        },
        "requiredLevel": 73,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:ume": 2,
            "minecraft:sugar": 1,
            "minecraft:stick": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "fruit_ume_tea_jam": {
        "name": "mc:fruit_ume_tea_jam",
        "result": {
            "id": "mc:fruit_ume_tea_jam",
            "count": 2
        },
        "requiredLevel": 47,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:ume": 1,
            "minecraft:honey_bottle": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 127.8,
        "baseXp": 85.2
    },
    "fruit_peach_compote": {
        "name": "mc:fruit_peach_compote",
        "result": {
            "id": "mc:fruit_peach_compote",
            "count": 2
        },
        "requiredLevel": 94,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:peach": 2,
            "minecraft:sugar": 1,
            "mc:lemon_juice": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "mc:white_wine": 1,
            "mc:cinnamon_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 240.6,
        "baseXp": 160.4
    },
    "fruit_peach_tea_drink": {
        "name": "mc:fruit_peach_tea_drink",
        "result": "mc:fruit_peach_tea_drink",
        "requiredLevel": 52,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:peach": 1,
            "mc:black_tea_leaves": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "minecraft:sugar": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 139.8,
        "baseXp": 93.2
    },
    "fruit_peach_candied": {
        "name": "mc:fruit_peach_candied",
        "result": {
            "id": "mc:fruit_peach_candied",
            "count": 2
        },
        "requiredLevel": 73,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:peach": 2,
            "minecraft:sugar": 1,
            "minecraft:stick": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "fruit_peach_syrup": {
        "name": "mc:fruit_peach_syrup",
        "result": {
            "id": "mc:fruit_peach_syrup",
            "count": 2
        },
        "requiredLevel": 52,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:peach": 2,
            "minecraft:sugar": 2,
            "minecraft:glass_bottle": 1
        },
        "seasonings": {
            "mc:lemon_juice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 139.8,
        "baseXp": 93.2
    },
    "fruit_grape_candied": {
        "name": "mc:fruit_grape_candied",
        "result": {
            "id": "mc:fruit_grape_candied",
            "count": 2
        },
        "requiredLevel": 73,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:grape": 2,
            "minecraft:sugar": 1,
            "minecraft:stick": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "fruit_grape_syrup": {
        "name": "mc:fruit_grape_syrup",
        "result": {
            "id": "mc:fruit_grape_syrup",
            "count": 2
        },
        "requiredLevel": 52,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:grape": 2,
            "minecraft:sugar": 2,
            "minecraft:glass_bottle": 1
        },
        "seasonings": {
            "mc:lemon_juice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 139.8,
        "baseXp": 93.2
    },
    "fruit_banana_candied": {
        "name": "mc:fruit_banana_candied",
        "result": {
            "id": "mc:fruit_banana_candied",
            "count": 2
        },
        "requiredLevel": 73,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:banana": 2,
            "minecraft:sugar": 1,
            "minecraft:stick": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "fruit_cherry_compote": {
        "name": "mc:fruit_cherry_compote",
        "result": {
            "id": "mc:fruit_cherry_compote",
            "count": 2
        },
        "requiredLevel": 94,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cherry": 2,
            "minecraft:sugar": 1,
            "mc:lemon_juice": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "mc:white_wine": 1,
            "mc:cinnamon_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 240.6,
        "baseXp": 160.4
    },
    "fruit_cherry_candied": {
        "name": "mc:fruit_cherry_candied",
        "result": {
            "id": "mc:fruit_cherry_candied",
            "count": 2
        },
        "requiredLevel": 73,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cherry": 2,
            "minecraft:sugar": 1,
            "minecraft:stick": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "fruit_cherry_syrup": {
        "name": "mc:fruit_cherry_syrup",
        "result": {
            "id": "mc:fruit_cherry_syrup",
            "count": 2
        },
        "requiredLevel": 52,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cherry": 2,
            "minecraft:sugar": 2,
            "minecraft:glass_bottle": 1
        },
        "seasonings": {
            "mc:lemon_juice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 139.8,
        "baseXp": 93.2
    },
    "fruit_blueberry_syrup": {
        "name": "mc:fruit_blueberry_syrup",
        "result": {
            "id": "mc:fruit_blueberry_syrup",
            "count": 2
        },
        "requiredLevel": 52,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:blueberry": 2,
            "minecraft:sugar": 2,
            "minecraft:glass_bottle": 1
        },
        "seasonings": {
            "mc:lemon_juice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 139.8,
        "baseXp": 93.2
    },
    "fruit_pear_compote": {
        "name": "mc:fruit_pear_compote",
        "result": {
            "id": "mc:fruit_pear_compote",
            "count": 2
        },
        "requiredLevel": 94,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pear": 2,
            "minecraft:sugar": 1,
            "mc:lemon_juice": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "mc:white_wine": 1,
            "mc:cinnamon_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 240.6,
        "baseXp": 160.4
    },
    "fruit_pear_candied": {
        "name": "mc:fruit_pear_candied",
        "result": {
            "id": "mc:fruit_pear_candied",
            "count": 2
        },
        "requiredLevel": 73,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:pear": 2,
            "minecraft:sugar": 1,
            "minecraft:stick": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "fruit_chestnut_candied": {
        "name": "mc:fruit_chestnut_candied",
        "result": {
            "id": "mc:fruit_chestnut_candied",
            "count": 2
        },
        "requiredLevel": 73,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:chestnut": 2,
            "minecraft:sugar": 1,
            "minecraft:stick": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "fruit_chestnut_yokan": {
        "name": "mc:fruit_chestnut_yokan",
        "result": {
            "id": "mc:fruit_chestnut_yokan",
            "count": 4
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chestnut": 1,
            "mc:kanten": 1,
            "mc:white_bean_paste": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "fruit_raspberry_syrup": {
        "name": "mc:fruit_raspberry_syrup",
        "result": {
            "id": "mc:fruit_raspberry_syrup",
            "count": 2
        },
        "requiredLevel": 52,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:raspberry": 2,
            "minecraft:sugar": 2,
            "minecraft:glass_bottle": 1
        },
        "seasonings": {
            "mc:lemon_juice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 139.8,
        "baseXp": 93.2
    },
    "fruit_sweet_berry_syrup": {
        "name": "mc:fruit_sweet_berry_syrup",
        "result": {
            "id": "mc:fruit_sweet_berry_syrup",
            "count": 2
        },
        "requiredLevel": 52,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "minecraft:sweet_berries": 2,
            "minecraft:sugar": 2,
            "minecraft:glass_bottle": 1
        },
        "seasonings": {
            "mc:lemon_juice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 139.8,
        "baseXp": 93.2
    },
    "fruit_glow_berry_candied": {
        "name": "mc:fruit_glow_berry_candied",
        "result": {
            "id": "mc:fruit_glow_berry_candied",
            "count": 2
        },
        "requiredLevel": 73,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 9,
        "ingredients": {
            "minecraft:glow_berries": 2,
            "minecraft:sugar": 1,
            "minecraft:stick": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "fruit_watermelon_candied": {
        "name": "mc:fruit_watermelon_candied",
        "result": {
            "id": "mc:fruit_watermelon_candied",
            "count": 2
        },
        "requiredLevel": 73,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 9,
        "ingredients": {
            "minecraft:melon_slice": 2,
            "minecraft:sugar": 1,
            "minecraft:stick": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "meat_beef_thin_nikujaga": {
        "name": "mc:meat_beef_thin_nikujaga",
        "result": {
            "id": "mc:meat_beef_thin_nikujaga",
            "count": 2
        },
        "requiredLevel": 240,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "minecraft:potato": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:shirataki": 1,
            "mc:snow_peas": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 591.0,
        "baseXp": 394.0
    },
    "meat_beef_thin_curry": {
        "name": "mc:meat_beef_thin_curry",
        "result": {
            "id": "mc:meat_beef_thin_curry",
            "count": 2
        },
        "requiredLevel": 231,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:beef_thin_slices": 1,
            "mc:onion_slice": 1,
            "minecraft:potato": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "meat_beef_thin_nimono": {
        "name": "mc:meat_beef_thin_nimono",
        "result": {
            "id": "mc:meat_beef_thin_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_beans": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "meat_beef_thin_sukiyaki": {
        "name": "mc:meat_beef_thin_sukiyaki",
        "result": {
            "id": "mc:meat_beef_thin_sukiyaki",
            "count": 3
        },
        "requiredLevel": 280,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "mc:tofu": 1,
            "mc:leek": 1,
            "mc:shungiku": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:egg": 1,
            "mc:shirataki": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 687.0,
        "baseXp": 458.0
    },
    "meat_beef_thin_oyako": {
        "name": "mc:meat_beef_thin_oyako",
        "result": "mc:meat_beef_thin_oyako",
        "requiredLevel": 183,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:egg_beaten": 1,
            "mc:onion_slice": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "meat_beef_thin_gyudon_style": {
        "name": "mc:meat_beef_thin_gyudon_style",
        "result": {
            "id": "mc:meat_beef_thin_gyudon_style",
            "count": 2
        },
        "requiredLevel": 179,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:grated_ginger": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 444.6,
        "baseXp": 296.4
    },
    "meat_beef_rib_demi_stew": {
        "name": "mc:meat_beef_rib_demi_stew",
        "result": {
            "id": "mc:meat_beef_rib_demi_stew",
            "count": 2
        },
        "requiredLevel": 205,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_short_rib": 1,
            "mc:demi_glace_sauce": 1,
            "mc:onion_slice": 1,
            "mc:red_wine": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mushroom_slice": 1,
            "mc:fresh_cream": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "meat_beef_rib_soup": {
        "name": "mc:meat_beef_rib_soup",
        "result": {
            "id": "mc:meat_beef_rib_soup",
            "count": 2
        },
        "requiredLevel": 133,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_short_rib": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "meat_beef_rib_curry": {
        "name": "mc:meat_beef_rib_curry",
        "result": {
            "id": "mc:meat_beef_rib_curry",
            "count": 2
        },
        "requiredLevel": 231,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:beef_short_rib": 1,
            "mc:onion_slice": 1,
            "minecraft:potato": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "meat_beef_rib_pot_au_feu": {
        "name": "mc:meat_beef_rib_pot_au_feu",
        "result": {
            "id": "mc:meat_beef_rib_pot_au_feu",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_short_rib": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:cabbage_chopped": 1,
            "mc:consomme": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mustard": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "meat_beef_tongue_stew": {
        "name": "mc:meat_beef_tongue_stew",
        "result": {
            "id": "mc:meat_beef_tongue_stew",
            "count": 2
        },
        "requiredLevel": 198,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_tongue": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:stew_roux": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:broccoli_florets": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "meat_beef_tongue_demi_stew": {
        "name": "mc:meat_beef_tongue_demi_stew",
        "result": {
            "id": "mc:meat_beef_tongue_demi_stew",
            "count": 2
        },
        "requiredLevel": 205,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_tongue": 1,
            "mc:demi_glace_sauce": 1,
            "mc:onion_slice": 1,
            "mc:red_wine": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mushroom_slice": 1,
            "mc:fresh_cream": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "meat_beef_tongue_soup": {
        "name": "mc:meat_beef_tongue_soup",
        "result": {
            "id": "mc:meat_beef_tongue_soup",
            "count": 2
        },
        "requiredLevel": 133,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_tongue": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "meat_beef_tongue_curry": {
        "name": "mc:meat_beef_tongue_curry",
        "result": {
            "id": "mc:meat_beef_tongue_curry",
            "count": 2
        },
        "requiredLevel": 231,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:beef_tongue": 1,
            "mc:onion_slice": 1,
            "minecraft:potato": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "meat_beef_loin_sukiyaki": {
        "name": "mc:meat_beef_loin_sukiyaki",
        "result": {
            "id": "mc:meat_beef_loin_sukiyaki",
            "count": 3
        },
        "requiredLevel": 280,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:beef_loin": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "mc:tofu": 1,
            "mc:leek": 1,
            "mc:shungiku": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:egg": 1,
            "mc:shirataki": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 687.0,
        "baseXp": 458.0
    },
    "meat_beef_leg_stew": {
        "name": "mc:meat_beef_leg_stew",
        "result": {
            "id": "mc:meat_beef_leg_stew",
            "count": 2
        },
        "requiredLevel": 198,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_leg": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:stew_roux": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:broccoli_florets": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "meat_beef_leg_demi_stew": {
        "name": "mc:meat_beef_leg_demi_stew",
        "result": {
            "id": "mc:meat_beef_leg_demi_stew",
            "count": 2
        },
        "requiredLevel": 205,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:demi_glace_sauce": 1,
            "mc:onion_slice": 1,
            "mc:red_wine": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mushroom_slice": 1,
            "mc:fresh_cream": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "meat_beef_leg_curry": {
        "name": "mc:meat_beef_leg_curry",
        "result": {
            "id": "mc:meat_beef_leg_curry",
            "count": 2
        },
        "requiredLevel": 231,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:beef_leg": 1,
            "mc:onion_slice": 1,
            "minecraft:potato": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "meat_beef_leg_pot_au_feu": {
        "name": "mc:meat_beef_leg_pot_au_feu",
        "result": {
            "id": "mc:meat_beef_leg_pot_au_feu",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_leg": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:cabbage_chopped": 1,
            "mc:consomme": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mustard": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "meat_beef_leg_soup": {
        "name": "mc:meat_beef_leg_soup",
        "result": {
            "id": "mc:meat_beef_leg_soup",
            "count": 2
        },
        "requiredLevel": 133,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "meat_beef_leg_nimono": {
        "name": "mc:meat_beef_leg_nimono",
        "result": {
            "id": "mc:meat_beef_leg_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_beans": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "meat_beef_leg_tomato_stew": {
        "name": "mc:meat_beef_leg_tomato_stew",
        "result": {
            "id": "mc:meat_beef_leg_tomato_stew",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "meat_pork_thin_nabe": {
        "name": "mc:meat_pork_thin_nabe",
        "result": {
            "id": "mc:meat_pork_thin_nabe",
            "count": 3
        },
        "requiredLevel": 228,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_thin_slices": 1,
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:leek": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shiitake": 1,
            "mc:ponzu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 562.2,
        "baseXp": 374.8
    },
    "meat_pork_thin_curry": {
        "name": "mc:meat_pork_thin_curry",
        "result": {
            "id": "mc:meat_pork_thin_curry",
            "count": 2
        },
        "requiredLevel": 231,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:pork_thin_slices": 1,
            "mc:onion_slice": 1,
            "minecraft:potato": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "meat_pork_thin_nikujaga": {
        "name": "mc:meat_pork_thin_nikujaga",
        "result": {
            "id": "mc:meat_pork_thin_nikujaga",
            "count": 2
        },
        "requiredLevel": 240,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:pork_thin_slices": 1,
            "minecraft:potato": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:shirataki": 1,
            "mc:snow_peas": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 591.0,
        "baseXp": 394.0
    },
    "meat_pork_thin_soup": {
        "name": "mc:meat_pork_thin_soup",
        "result": {
            "id": "mc:meat_pork_thin_soup",
            "count": 2
        },
        "requiredLevel": 133,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_thin_slices": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "meat_pork_thin_sukiyaki": {
        "name": "mc:meat_pork_thin_sukiyaki",
        "result": {
            "id": "mc:meat_pork_thin_sukiyaki",
            "count": 3
        },
        "requiredLevel": 280,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:pork_thin_slices": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "mc:tofu": 1,
            "mc:leek": 1,
            "mc:shungiku": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:egg": 1,
            "mc:shirataki": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 687.0,
        "baseXp": 458.0
    },
    "meat_pork_thin_oyako": {
        "name": "mc:meat_pork_thin_oyako",
        "result": "mc:meat_pork_thin_oyako",
        "requiredLevel": 183,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_thin_slices": 1,
            "mc:egg_beaten": 1,
            "mc:onion_slice": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "meat_pork_thin_gyudon_style": {
        "name": "mc:meat_pork_thin_gyudon_style",
        "result": {
            "id": "mc:meat_pork_thin_gyudon_style",
            "count": 2
        },
        "requiredLevel": 179,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_thin_slices": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:grated_ginger": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 444.6,
        "baseXp": 296.4
    },
    "meat_pork_loin_curry": {
        "name": "mc:meat_pork_loin_curry",
        "result": {
            "id": "mc:meat_pork_loin_curry",
            "count": 2
        },
        "requiredLevel": 231,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:pork_loin": 1,
            "mc:onion_slice": 1,
            "minecraft:potato": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "meat_pork_loin_katsudon": {
        "name": "mc:meat_pork_loin_katsudon",
        "result": "mc:meat_pork_loin_katsudon",
        "requiredLevel": 272,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:pork_loin": 1,
            "mc:egg_beaten": 1,
            "mc:onion_slice": 1,
            "mc:mentsuyu": 1,
            "mc:breadcrumbs": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 667.8,
        "baseXp": 445.2
    },
    "meat_pork_loin_cream_stew": {
        "name": "mc:meat_pork_loin_cream_stew",
        "result": {
            "id": "mc:meat_pork_loin_cream_stew",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:fresh_cream": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "meat_pork_rib_kakuni": {
        "name": "mc:meat_pork_rib_kakuni",
        "result": {
            "id": "mc:meat_pork_rib_kakuni",
            "count": 2
        },
        "requiredLevel": 195,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:syoyu": 1,
            "mc:cooking_sake": 1,
            "minecraft:sugar": 1,
            "mc:grated_ginger": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:boiled_egg": 1,
            "mc:karashi": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 483.0,
        "baseXp": 322.0
    },
    "meat_pork_rib_soup": {
        "name": "mc:meat_pork_rib_soup",
        "result": {
            "id": "mc:meat_pork_rib_soup",
            "count": 2
        },
        "requiredLevel": 133,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "meat_pork_rib_pot_au_feu": {
        "name": "mc:meat_pork_rib_pot_au_feu",
        "result": {
            "id": "mc:meat_pork_rib_pot_au_feu",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:cabbage_chopped": 1,
            "mc:consomme": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mustard": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "meat_pork_rib_curry": {
        "name": "mc:meat_pork_rib_curry",
        "result": {
            "id": "mc:meat_pork_rib_curry",
            "count": 2
        },
        "requiredLevel": 231,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:pork_boned_rib": 1,
            "mc:onion_slice": 1,
            "minecraft:potato": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "meat_pork_rib_nimono": {
        "name": "mc:meat_pork_rib_nimono",
        "result": {
            "id": "mc:meat_pork_rib_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_beans": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "meat_pork_rib_tomato_stew": {
        "name": "mc:meat_pork_rib_tomato_stew",
        "result": {
            "id": "mc:meat_pork_rib_tomato_stew",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "meat_pork_rib_soup_curry": {
        "name": "mc:meat_pork_rib_soup_curry",
        "result": "mc:meat_pork_rib_soup_curry",
        "requiredLevel": 220,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:curry_powder": 1,
            "mc:chicken_stock": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cooked_rice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 543.0,
        "baseXp": 362.0
    },
    "meat_pork_rib_stew": {
        "name": "mc:meat_pork_rib_stew",
        "result": {
            "id": "mc:meat_pork_rib_stew",
            "count": 2
        },
        "requiredLevel": 198,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:stew_roux": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:broccoli_florets": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "meat_pork_shoulder_stew": {
        "name": "mc:meat_pork_shoulder_stew",
        "result": {
            "id": "mc:meat_pork_shoulder_stew",
            "count": 2
        },
        "requiredLevel": 198,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:stew_roux": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:broccoli_florets": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "meat_pork_shoulder_curry": {
        "name": "mc:meat_pork_shoulder_curry",
        "result": {
            "id": "mc:meat_pork_shoulder_curry",
            "count": 2
        },
        "requiredLevel": 231,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:pork_shoulder_loin": 1,
            "mc:onion_slice": 1,
            "minecraft:potato": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "meat_pork_shoulder_pot_au_feu": {
        "name": "mc:meat_pork_shoulder_pot_au_feu",
        "result": {
            "id": "mc:meat_pork_shoulder_pot_au_feu",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:cabbage_chopped": 1,
            "mc:consomme": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mustard": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "meat_pork_shoulder_katsudon": {
        "name": "mc:meat_pork_shoulder_katsudon",
        "result": "mc:meat_pork_shoulder_katsudon",
        "requiredLevel": 272,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:pork_shoulder_loin": 1,
            "mc:egg_beaten": 1,
            "mc:onion_slice": 1,
            "mc:mentsuyu": 1,
            "mc:breadcrumbs": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 667.8,
        "baseXp": 445.2
    },
    "meat_pork_shoulder_nikujaga": {
        "name": "mc:meat_pork_shoulder_nikujaga",
        "result": {
            "id": "mc:meat_pork_shoulder_nikujaga",
            "count": 2
        },
        "requiredLevel": 240,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "minecraft:potato": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:shirataki": 1,
            "mc:snow_peas": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 591.0,
        "baseXp": 394.0
    },
    "meat_chicken_thigh_nabe": {
        "name": "mc:meat_chicken_thigh_nabe",
        "result": {
            "id": "mc:meat_chicken_thigh_nabe",
            "count": 3
        },
        "requiredLevel": 228,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:leek": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shiitake": 1,
            "mc:ponzu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 562.2,
        "baseXp": 374.8
    },
    "meat_chicken_thigh_curry": {
        "name": "mc:meat_chicken_thigh_curry",
        "result": {
            "id": "mc:meat_chicken_thigh_curry",
            "count": 2
        },
        "requiredLevel": 231,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:chicken_thigh": 1,
            "mc:onion_slice": 1,
            "minecraft:potato": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "meat_chicken_thigh_stew": {
        "name": "mc:meat_chicken_thigh_stew",
        "result": {
            "id": "mc:meat_chicken_thigh_stew",
            "count": 2
        },
        "requiredLevel": 198,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:stew_roux": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:broccoli_florets": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "meat_chicken_thigh_nimono": {
        "name": "mc:meat_chicken_thigh_nimono",
        "result": {
            "id": "mc:meat_chicken_thigh_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_beans": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "meat_chicken_thigh_soup": {
        "name": "mc:meat_chicken_thigh_soup",
        "result": {
            "id": "mc:meat_chicken_thigh_soup",
            "count": 2
        },
        "requiredLevel": 133,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "meat_chicken_thigh_pot_au_feu": {
        "name": "mc:meat_chicken_thigh_pot_au_feu",
        "result": {
            "id": "mc:meat_chicken_thigh_pot_au_feu",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:cabbage_chopped": 1,
            "mc:consomme": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mustard": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "meat_chicken_thigh_sukiyaki": {
        "name": "mc:meat_chicken_thigh_sukiyaki",
        "result": {
            "id": "mc:meat_chicken_thigh_sukiyaki",
            "count": 3
        },
        "requiredLevel": 280,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "mc:tofu": 1,
            "mc:leek": 1,
            "mc:shungiku": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:egg": 1,
            "mc:shirataki": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 687.0,
        "baseXp": 458.0
    },
    "meat_chicken_thigh_oyako": {
        "name": "mc:meat_chicken_thigh_oyako",
        "result": "mc:meat_chicken_thigh_oyako",
        "requiredLevel": 183,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:egg_beaten": 1,
            "mc:onion_slice": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "meat_chicken_thigh_cream_stew": {
        "name": "mc:meat_chicken_thigh_cream_stew",
        "result": {
            "id": "mc:meat_chicken_thigh_cream_stew",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:fresh_cream": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "meat_chicken_thigh_tomato_stew": {
        "name": "mc:meat_chicken_thigh_tomato_stew",
        "result": {
            "id": "mc:meat_chicken_thigh_tomato_stew",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "meat_chicken_thigh_gyudon_style": {
        "name": "mc:meat_chicken_thigh_gyudon_style",
        "result": {
            "id": "mc:meat_chicken_thigh_gyudon_style",
            "count": 2
        },
        "requiredLevel": 179,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:grated_ginger": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 444.6,
        "baseXp": 296.4
    },
    "meat_chicken_thigh_soup_curry": {
        "name": "mc:meat_chicken_thigh_soup_curry",
        "result": "mc:meat_chicken_thigh_soup_curry",
        "requiredLevel": 220,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:curry_powder": 1,
            "mc:chicken_stock": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cooked_rice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 543.0,
        "baseXp": 362.0
    },
    "meat_chicken_thigh_nikujaga": {
        "name": "mc:meat_chicken_thigh_nikujaga",
        "result": {
            "id": "mc:meat_chicken_thigh_nikujaga",
            "count": 2
        },
        "requiredLevel": 240,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "minecraft:potato": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:shirataki": 1,
            "mc:snow_peas": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 591.0,
        "baseXp": 394.0
    },
    "meat_chicken_breast_soup": {
        "name": "mc:meat_chicken_breast_soup",
        "result": {
            "id": "mc:meat_chicken_breast_soup",
            "count": 2
        },
        "requiredLevel": 133,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "meat_chicken_breast_cream_stew": {
        "name": "mc:meat_chicken_breast_cream_stew",
        "result": {
            "id": "mc:meat_chicken_breast_cream_stew",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:fresh_cream": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "meat_chicken_breast_curry": {
        "name": "mc:meat_chicken_breast_curry",
        "result": {
            "id": "mc:meat_chicken_breast_curry",
            "count": 2
        },
        "requiredLevel": 231,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:chicken_breast": 1,
            "mc:onion_slice": 1,
            "minecraft:potato": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "meat_chicken_breast_stew": {
        "name": "mc:meat_chicken_breast_stew",
        "result": {
            "id": "mc:meat_chicken_breast_stew",
            "count": 2
        },
        "requiredLevel": 198,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_breast": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:stew_roux": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:broccoli_florets": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "meat_chicken_wing_nimono": {
        "name": "mc:meat_chicken_wing_nimono",
        "result": {
            "id": "mc:meat_chicken_wing_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_wing": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_beans": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "meat_chicken_wing_soup": {
        "name": "mc:meat_chicken_wing_soup",
        "result": {
            "id": "mc:meat_chicken_wing_soup",
            "count": 2
        },
        "requiredLevel": 133,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_wing": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "meat_chicken_wing_soup_curry": {
        "name": "mc:meat_chicken_wing_soup_curry",
        "result": "mc:meat_chicken_wing_soup_curry",
        "requiredLevel": 220,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_wing": 1,
            "mc:curry_powder": 1,
            "mc:chicken_stock": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cooked_rice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 543.0,
        "baseXp": 362.0
    },
    "meat_liver_nimono": {
        "name": "mc:meat_liver_nimono",
        "result": {
            "id": "mc:meat_liver_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:liver": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_beans": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "meat_lamb_curry": {
        "name": "mc:meat_lamb_curry",
        "result": {
            "id": "mc:meat_lamb_curry",
            "count": 2
        },
        "requiredLevel": 231,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:lamb": 1,
            "mc:onion_slice": 1,
            "minecraft:potato": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "meat_lamb_stew": {
        "name": "mc:meat_lamb_stew",
        "result": {
            "id": "mc:meat_lamb_stew",
            "count": 2
        },
        "requiredLevel": 198,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:lamb": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:stew_roux": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:broccoli_florets": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "meat_lamb_tomato_stew": {
        "name": "mc:meat_lamb_tomato_stew",
        "result": {
            "id": "mc:meat_lamb_tomato_stew",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:lamb": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "meat_lamb_soup_curry": {
        "name": "mc:meat_lamb_soup_curry",
        "result": "mc:meat_lamb_soup_curry",
        "requiredLevel": 220,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:lamb": 1,
            "mc:curry_powder": 1,
            "mc:chicken_stock": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cooked_rice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 543.0,
        "baseXp": 362.0
    },
    "meat_mutton_curry": {
        "name": "mc:meat_mutton_curry",
        "result": {
            "id": "mc:meat_mutton_curry",
            "count": 2
        },
        "requiredLevel": 231,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "minecraft:mutton": 1,
            "mc:onion_slice": 1,
            "minecraft:potato": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "meat_mutton_stew": {
        "name": "mc:meat_mutton_stew",
        "result": {
            "id": "mc:meat_mutton_stew",
            "count": 2
        },
        "requiredLevel": 198,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:mutton": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:stew_roux": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:broccoli_florets": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "meat_mutton_pot_au_feu": {
        "name": "mc:meat_mutton_pot_au_feu",
        "result": {
            "id": "mc:meat_mutton_pot_au_feu",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:mutton": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:cabbage_chopped": 1,
            "mc:consomme": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mustard": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "meat_mutton_soup": {
        "name": "mc:meat_mutton_soup",
        "result": {
            "id": "mc:meat_mutton_soup",
            "count": 2
        },
        "requiredLevel": 133,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:mutton": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "meat_rabbit_stew": {
        "name": "mc:meat_rabbit_stew",
        "result": {
            "id": "mc:meat_rabbit_stew",
            "count": 2
        },
        "requiredLevel": 198,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:rabbit": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:stew_roux": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:broccoli_florets": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "meat_rabbit_demi_stew": {
        "name": "mc:meat_rabbit_demi_stew",
        "result": {
            "id": "mc:meat_rabbit_demi_stew",
            "count": 2
        },
        "requiredLevel": 205,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:rabbit": 1,
            "mc:demi_glace_sauce": 1,
            "mc:onion_slice": 1,
            "mc:red_wine": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mushroom_slice": 1,
            "mc:fresh_cream": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "meat_rabbit_pot_au_feu": {
        "name": "mc:meat_rabbit_pot_au_feu",
        "result": {
            "id": "mc:meat_rabbit_pot_au_feu",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:rabbit": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:cabbage_chopped": 1,
            "mc:consomme": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mustard": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "meat_rabbit_cream_stew": {
        "name": "mc:meat_rabbit_cream_stew",
        "result": {
            "id": "mc:meat_rabbit_cream_stew",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:rabbit": 1,
            "mc:fresh_cream": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "meat_rabbit_tomato_stew": {
        "name": "mc:meat_rabbit_tomato_stew",
        "result": {
            "id": "mc:meat_rabbit_tomato_stew",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:rabbit": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "meat_mince_curry": {
        "name": "mc:meat_mince_curry",
        "result": {
            "id": "mc:meat_mince_curry",
            "count": 2
        },
        "requiredLevel": 231,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:mixed_minced": 1,
            "mc:onion_slice": 1,
            "minecraft:potato": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "meat_mince_tomato_stew": {
        "name": "mc:meat_mince_tomato_stew",
        "result": {
            "id": "mc:meat_mince_tomato_stew",
            "count": 2
        },
        "requiredLevel": 201,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:mixed_minced": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "meat_sausage_pot_au_feu": {
        "name": "mc:meat_sausage_pot_au_feu",
        "result": {
            "id": "mc:meat_sausage_pot_au_feu",
            "count": 2
        },
        "requiredLevel": 201,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sausage": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:cabbage_chopped": 1,
            "mc:consomme": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mustard": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "meat_sausage_soup": {
        "name": "mc:meat_sausage_soup",
        "result": {
            "id": "mc:meat_sausage_soup",
            "count": 2
        },
        "requiredLevel": 144,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sausage": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "meat_sausage_curry": {
        "name": "mc:meat_sausage_curry",
        "result": {
            "id": "mc:meat_sausage_curry",
            "count": 2
        },
        "requiredLevel": 231,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:sausage": 1,
            "mc:onion_slice": 1,
            "minecraft:potato": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "meat_sausage_cream_stew": {
        "name": "mc:meat_sausage_cream_stew",
        "result": {
            "id": "mc:meat_sausage_cream_stew",
            "count": 2
        },
        "requiredLevel": 201,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sausage": 1,
            "mc:fresh_cream": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "meat_sausage_tomato_stew": {
        "name": "mc:meat_sausage_tomato_stew",
        "result": {
            "id": "mc:meat_sausage_tomato_stew",
            "count": 2
        },
        "requiredLevel": 201,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sausage": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "meat_bacon_soup": {
        "name": "mc:meat_bacon_soup",
        "result": {
            "id": "mc:meat_bacon_soup",
            "count": 2
        },
        "requiredLevel": 133,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bacon": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "meat_bacon_pot_au_feu": {
        "name": "mc:meat_bacon_pot_au_feu",
        "result": {
            "id": "mc:meat_bacon_pot_au_feu",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:bacon": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:cabbage_chopped": 1,
            "mc:consomme": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mustard": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "meat_tofu_nimono": {
        "name": "mc:meat_tofu_nimono",
        "result": {
            "id": "mc:meat_tofu_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tofu": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_beans": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "meat_atsuage_nimono": {
        "name": "mc:meat_atsuage_nimono",
        "result": {
            "id": "mc:meat_atsuage_nimono",
            "count": 2
        },
        "requiredLevel": 146,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:atsuage": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_beans": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "curry_chicken_katsu": {
        "name": "mc:curry_chicken_katsu",
        "result": "mc:curry_chicken_katsu",
        "requiredLevel": 256,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:chicken_breast": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 629.4,
        "baseXp": 419.6
    },
    "curry_ebi_fry": {
        "name": "mc:curry_ebi_fry",
        "result": "mc:curry_ebi_fry",
        "requiredLevel": 256,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:peeled_shrimp": 2,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 629.4,
        "baseXp": 419.6
    },
    "curry_hamburg": {
        "name": "mc:curry_hamburg",
        "result": "mc:curry_hamburg",
        "requiredLevel": 214,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:hamburger_patty": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 528.6,
        "baseXp": 352.4
    },
    "curry_croquette": {
        "name": "mc:curry_croquette",
        "result": "mc:curry_croquette",
        "requiredLevel": 214,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:croquette": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 528.6,
        "baseXp": 352.4
    },
    "curry_cheese": {
        "name": "mc:curry_cheese",
        "result": "mc:curry_cheese",
        "requiredLevel": 214,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:cheese": 2,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 528.6,
        "baseXp": 352.4
    },
    "curry_spinach": {
        "name": "mc:curry_spinach",
        "result": "mc:curry_spinach",
        "requiredLevel": 214,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:spinach_chopped": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 528.6,
        "baseXp": 352.4
    },
    "curry_nasu": {
        "name": "mc:curry_nasu",
        "result": "mc:curry_nasu",
        "requiredLevel": 235,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:eggplant_slice": 2,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 579.0,
        "baseXp": 386.0
    },
    "curry_tamago": {
        "name": "mc:curry_tamago",
        "result": "mc:curry_tamago",
        "requiredLevel": 214,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "minecraft:egg": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 528.6,
        "baseXp": 352.4
    },
    "curry_gyusuji": {
        "name": "mc:curry_gyusuji",
        "result": "mc:curry_gyusuji",
        "requiredLevel": 235,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:beef_leg": 1,
            "mc:cooking_sake": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 579.0,
        "baseXp": 386.0
    },
    "curry_kinoko": {
        "name": "mc:curry_kinoko",
        "result": "mc:curry_kinoko",
        "requiredLevel": 256,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:shimeji": 1,
            "mc:mushroom_slice": 1,
            "mc:shiitake": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 629.4,
        "baseXp": 419.6
    },
    "curry_seafood_cheese": {
        "name": "mc:curry_seafood_cheese",
        "result": "mc:curry_seafood_cheese",
        "requiredLevel": 235,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:peeled_shrimp": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 579.0,
        "baseXp": 386.0
    },
    "sw_latte_hojicha": {
        "name": "mc:sw_latte_hojicha",
        "result": "mc:sw_latte_hojicha",
        "requiredLevel": 73,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:green_tea_leaves": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "sw_latte_caramel": {
        "name": "mc:sw_latte_caramel",
        "result": "mc:sw_latte_caramel",
        "requiredLevel": 93,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:caramel_sauce": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 238.2,
        "baseXp": 158.8
    },
    "sw_latte_cinnamon": {
        "name": "mc:sw_latte_cinnamon",
        "result": "mc:sw_latte_cinnamon",
        "requiredLevel": 83,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cinnamon_powder": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 214.2,
        "baseXp": 142.8
    },
    "sw_latte_black_sesame": {
        "name": "mc:sw_latte_black_sesame",
        "result": "mc:sw_latte_black_sesame",
        "requiredLevel": 93,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:sesame_seed_powder": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 238.2,
        "baseXp": 158.8
    },
    "sw_latte_chestnut": {
        "name": "mc:sw_latte_chestnut",
        "result": "mc:sw_latte_chestnut",
        "requiredLevel": 83,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:chestnut_paste": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 214.2,
        "baseXp": 142.8
    },
    "sw_latte_sweet_potato": {
        "name": "mc:sw_latte_sweet_potato",
        "result": "mc:sw_latte_sweet_potato",
        "requiredLevel": 83,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 214.2,
        "baseXp": 142.8
    },
    "sw_latte_pumpkin": {
        "name": "mc:sw_latte_pumpkin",
        "result": "mc:sw_latte_pumpkin",
        "requiredLevel": 83,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:pumpkin_dice": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 214.2,
        "baseXp": 142.8
    },
    "sw_latte_kinako": {
        "name": "mc:sw_latte_kinako",
        "result": "mc:sw_latte_kinako",
        "requiredLevel": 83,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 214.2,
        "baseXp": 142.8
    },
    "sw_latte_brown_sugar": {
        "name": "mc:sw_latte_brown_sugar",
        "result": "mc:sw_latte_brown_sugar",
        "requiredLevel": 83,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:brown_sugar": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 214.2,
        "baseXp": 142.8
    },
    "sw_latte_honey": {
        "name": "mc:sw_latte_honey",
        "result": "mc:sw_latte_honey",
        "requiredLevel": 73,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "sw_latte_white_choco": {
        "name": "mc:sw_latte_white_choco",
        "result": "mc:sw_latte_white_choco",
        "requiredLevel": 83,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cocoa_butter": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 214.2,
        "baseXp": 142.8
    },
    "sw_latte_coconut": {
        "name": "mc:sw_latte_coconut",
        "result": "mc:sw_latte_coconut",
        "requiredLevel": 73,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:coconut": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "sw_latte_vanilla": {
        "name": "mc:sw_latte_vanilla",
        "result": "mc:sw_latte_vanilla",
        "requiredLevel": 73,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:vanilla": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "sw_latte_earl_grey": {
        "name": "mc:sw_latte_earl_grey",
        "result": "mc:sw_latte_earl_grey",
        "requiredLevel": 73,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:black_tea_leaves": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "sw_latte_yuzu": {
        "name": "mc:sw_latte_yuzu",
        "result": "mc:sw_latte_yuzu",
        "requiredLevel": 83,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:yuzu_peel": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 214.2,
        "baseXp": 142.8
    },
    "sw_warabimochi_kinako": {
        "name": "mc:sw_warabimochi_kinako",
        "result": {
            "id": "mc:sw_warabimochi_kinako",
            "count": 2
        },
        "requiredLevel": 83,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:potato_starch": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 214.2,
        "baseXp": 142.8
    },
    "sw_warabimochi_matcha": {
        "name": "mc:sw_warabimochi_matcha",
        "result": {
            "id": "mc:sw_warabimochi_matcha",
            "count": 2
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:potato_starch": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_warabimochi_brown_sugar": {
        "name": "mc:sw_warabimochi_brown_sugar",
        "result": {
            "id": "mc:sw_warabimochi_brown_sugar",
            "count": 2
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:potato_starch": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_warabimochi_hojicha": {
        "name": "mc:sw_warabimochi_hojicha",
        "result": {
            "id": "mc:sw_warabimochi_hojicha",
            "count": 2
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:potato_starch": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_warabimochi_black_sesame": {
        "name": "mc:sw_warabimochi_black_sesame",
        "result": {
            "id": "mc:sw_warabimochi_black_sesame",
            "count": 2
        },
        "requiredLevel": 112,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:potato_starch": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 283.8,
        "baseXp": 189.2
    },
    "sw_warabimochi_coffee": {
        "name": "mc:sw_warabimochi_coffee",
        "result": {
            "id": "mc:sw_warabimochi_coffee",
            "count": 2
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:potato_starch": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_warabimochi_earl_grey": {
        "name": "mc:sw_warabimochi_earl_grey",
        "result": {
            "id": "mc:sw_warabimochi_earl_grey",
            "count": 2
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:potato_starch": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_warabimochi_chestnut": {
        "name": "mc:sw_warabimochi_chestnut",
        "result": {
            "id": "mc:sw_warabimochi_chestnut",
            "count": 2
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:potato_starch": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_warabimochi_sweet_potato": {
        "name": "mc:sw_warabimochi_sweet_potato",
        "result": {
            "id": "mc:sw_warabimochi_sweet_potato",
            "count": 2
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:potato_starch": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_yokan_anko": {
        "name": "mc:sw_yokan_anko",
        "result": {
            "id": "mc:sw_yokan_anko",
            "count": 4
        },
        "requiredLevel": 83,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:kanten": 1,
            "mc:koshian": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 214.2,
        "baseXp": 142.8
    },
    "sw_yokan_matcha": {
        "name": "mc:sw_yokan_matcha",
        "result": {
            "id": "mc:sw_yokan_matcha",
            "count": 4
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:kanten": 1,
            "mc:koshian": 1,
            "minecraft:sugar": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_yokan_sweet_potato": {
        "name": "mc:sw_yokan_sweet_potato",
        "result": {
            "id": "mc:sw_yokan_sweet_potato",
            "count": 4
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:kanten": 1,
            "mc:koshian": 1,
            "minecraft:sugar": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_yokan_black_sesame": {
        "name": "mc:sw_yokan_black_sesame",
        "result": {
            "id": "mc:sw_yokan_black_sesame",
            "count": 4
        },
        "requiredLevel": 112,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:kanten": 1,
            "mc:koshian": 1,
            "minecraft:sugar": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 283.8,
        "baseXp": 189.2
    },
    "sw_yokan_yuzu": {
        "name": "mc:sw_yokan_yuzu",
        "result": {
            "id": "mc:sw_yokan_yuzu",
            "count": 4
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:kanten": 1,
            "mc:koshian": 1,
            "minecraft:sugar": 1,
            "mc:yuzu_peel": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_yokan_brown_sugar": {
        "name": "mc:sw_yokan_brown_sugar",
        "result": {
            "id": "mc:sw_yokan_brown_sugar",
            "count": 4
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:kanten": 1,
            "mc:koshian": 1,
            "minecraft:sugar": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_yokan_coffee": {
        "name": "mc:sw_yokan_coffee",
        "result": {
            "id": "mc:sw_yokan_coffee",
            "count": 4
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:kanten": 1,
            "mc:koshian": 1,
            "minecraft:sugar": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_yokan_hojicha": {
        "name": "mc:sw_yokan_hojicha",
        "result": {
            "id": "mc:sw_yokan_hojicha",
            "count": 4
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:kanten": 1,
            "mc:koshian": 1,
            "minecraft:sugar": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_yokan_pumpkin": {
        "name": "mc:sw_yokan_pumpkin",
        "result": {
            "id": "mc:sw_yokan_pumpkin",
            "count": 4
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:kanten": 1,
            "mc:koshian": 1,
            "minecraft:sugar": 1,
            "mc:pumpkin_dice": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_yokan_salt": {
        "name": "mc:sw_yokan_salt",
        "result": {
            "id": "mc:sw_yokan_salt",
            "count": 4
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:kanten": 1,
            "mc:koshian": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_yokan_choco": {
        "name": "mc:sw_yokan_choco",
        "result": {
            "id": "mc:sw_yokan_choco",
            "count": 4
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:kanten": 1,
            "mc:koshian": 1,
            "minecraft:sugar": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "nabe_tomato": {
        "name": "mc:nabe_tomato",
        "result": {
            "id": "mc:nabe_tomato",
            "count": 3
        },
        "requiredLevel": 255,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:leek": 1,
            "mc:tomato_sauce": 1,
            "mc:chicken_thigh": 1,
            "mc:sausage": 1,
            "mc:cheese": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 627.0,
        "baseXp": 418.0
    },
    "nabe_soymilk": {
        "name": "mc:nabe_soymilk",
        "result": {
            "id": "mc:nabe_soymilk",
            "count": 3
        },
        "requiredLevel": 234,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:leek": 1,
            "mc:soy_milk": 1,
            "mc:pork_thin_slices": 1,
            "mc:miso": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 576.6,
        "baseXp": 384.4
    },
    "nabe_ishikari": {
        "name": "mc:nabe_ishikari",
        "result": {
            "id": "mc:nabe_ishikari",
            "count": 3
        },
        "requiredLevel": 255,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:leek": 1,
            "mc:salmon_fillet": 1,
            "mc:miso": 1,
            "minecraft:potato": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 627.0,
        "baseXp": 418.0
    },
    "nabe_kiritanpo": {
        "name": "mc:nabe_kiritanpo",
        "result": {
            "id": "mc:nabe_kiritanpo",
            "count": 3
        },
        "requiredLevel": 255,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:leek": 1,
            "mc:cooked_rice": 1,
            "mc:chicken_thigh": 1,
            "mc:burdock": 1,
            "mc:chicken_stock": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 627.0,
        "baseXp": 418.0
    },
    "nabe_curry_nabe": {
        "name": "mc:nabe_curry_nabe",
        "result": {
            "id": "mc:nabe_curry_nabe",
            "count": 3
        },
        "requiredLevel": 246,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:leek": 1,
            "mc:curry_roux": 1,
            "mc:pork_thin_slices": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 605.4,
        "baseXp": 403.6
    },
    "nabe_milfeuille": {
        "name": "mc:nabe_milfeuille",
        "result": {
            "id": "mc:nabe_milfeuille",
            "count": 3
        },
        "requiredLevel": 246,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:leek": 1,
            "mc:pork_thin_slices": 2,
            "mc:awase_dashi": 1,
            "mc:ponzu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 605.4,
        "baseXp": 403.6
    },
    "nabe_tsumire": {
        "name": "mc:nabe_tsumire",
        "result": {
            "id": "mc:nabe_tsumire",
            "count": 3
        },
        "requiredLevel": 267,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:leek": 1,
            "mc:blue_fish_fillet": 1,
            "mc:grated_ginger": 1,
            "mc:miso": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 655.8,
        "baseXp": 437.2
    },
    "nabe_hari_hari": {
        "name": "mc:nabe_hari_hari",
        "result": {
            "id": "mc:nabe_hari_hari",
            "count": 3
        },
        "requiredLevel": 267,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:leek": 1,
            "mc:mizuna": 2,
            "mc:pork_thin_slices": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 655.8,
        "baseXp": 437.2
    },
    "nabe_botan": {
        "name": "mc:nabe_botan",
        "result": {
            "id": "mc:nabe_botan",
            "count": 3
        },
        "requiredLevel": 255,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:leek": 1,
            "mc:pork_shoulder_loin": 1,
            "mc:miso": 1,
            "mc:burdock": 1,
            "mc:shiitake": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 627.0,
        "baseXp": 418.0
    },
    "nabe_kamo": {
        "name": "mc:nabe_kamo",
        "result": {
            "id": "mc:nabe_kamo",
            "count": 3
        },
        "requiredLevel": 246,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:leek": 3,
            "minecraft:chicken": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 605.4,
        "baseXp": 403.6
    },
    "nabe_tara_chiri": {
        "name": "mc:nabe_tara_chiri",
        "result": {
            "id": "mc:nabe_tara_chiri",
            "count": 3
        },
        "requiredLevel": 246,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:leek": 1,
            "mc:cod_fillet": 1,
            "mc:kombu": 1,
            "mc:ponzu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 605.4,
        "baseXp": 403.6
    },
    "wagashi_zenzai": {
        "name": "mc:wagashi_zenzai",
        "result": {
            "id": "mc:wagashi_zenzai",
            "count": 2
        },
        "requiredLevel": 102,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:adzuki_beans": 2,
            "minecraft:sugar": 1,
            "mc:mochi_dough": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 259.8,
        "baseXp": 173.2
    },
    "wagashi_oshiruko": {
        "name": "mc:wagashi_oshiruko",
        "result": {
            "id": "mc:wagashi_oshiruko",
            "count": 2
        },
        "requiredLevel": 102,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:koshian": 2,
            "mc:mochi_dough": 1,
            "mc:water_cup": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 259.8,
        "baseXp": 173.2
    },
    "soupx_manhattan": {
        "name": "mc:soupx_manhattan",
        "result": {
            "id": "mc:soupx_manhattan",
            "count": 2
        },
        "requiredLevel": 119,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:clam_meat": 1,
            "mc:tomato_sauce": 1,
            "minecraft:potato": 1,
            "mc:celery": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "soupx_mulligatawny": {
        "name": "mc:soupx_mulligatawny",
        "result": {
            "id": "mc:soupx_mulligatawny",
            "count": 2
        },
        "requiredLevel": 129,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:lentils": 1,
            "mc:curry_powder": 1,
            "mc:coconut_milk": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 324.6,
        "baseXp": 216.4
    },
    "soupx_lentil": {
        "name": "mc:soupx_lentil",
        "result": {
            "id": "mc:soupx_lentil",
            "count": 2
        },
        "requiredLevel": 119,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lentils": 2,
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:cumin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "soupx_chickpea": {
        "name": "mc:soupx_chickpea",
        "result": {
            "id": "mc:soupx_chickpea",
            "count": 2
        },
        "requiredLevel": 89,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chickpeas": 2,
            "mc:tomato": 1,
            "mc:cumin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "soupx_egg_drop": {
        "name": "mc:soupx_egg_drop",
        "result": {
            "id": "mc:soupx_egg_drop",
            "count": 2
        },
        "requiredLevel": 119,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:egg_beaten": 1,
            "mc:chicken_stock": 1,
            "mc:potato_starch": 1,
            "mc:green_onion": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "soupx_corn_egg": {
        "name": "mc:soupx_corn_egg",
        "result": {
            "id": "mc:soupx_corn_egg",
            "count": 2
        },
        "requiredLevel": 119,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:egg_beaten": 1,
            "mc:chicken_stock": 1,
            "mc:potato_starch": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "soupx_mushroom_cream": {
        "name": "mc:soupx_mushroom_cream",
        "result": {
            "id": "mc:soupx_mushroom_cream",
            "count": 2
        },
        "requiredLevel": 119,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mushroom_slice": 2,
            "mc:fresh_cream": 1,
            "mc:butter": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "soupx_cabbage_bacon": {
        "name": "mc:soupx_cabbage_bacon",
        "result": {
            "id": "mc:soupx_cabbage_bacon",
            "count": 2
        },
        "requiredLevel": 100,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:cabbage_chopped": 1,
            "mc:bacon": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 255.0,
        "baseXp": 170.0
    },
    "soupx_harira": {
        "name": "mc:soupx_harira",
        "result": {
            "id": "mc:soupx_harira",
            "count": 2
        },
        "requiredLevel": 138,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chickpeas": 1,
            "mc:lentils": 1,
            "mc:lamb": 1,
            "mc:tomato": 1,
            "mc:cilantro": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "soupx_avgolemono": {
        "name": "mc:soupx_avgolemono",
        "result": {
            "id": "mc:soupx_avgolemono",
            "count": 2
        },
        "requiredLevel": 119,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_stock": 1,
            "mc:egg_beaten": 1,
            "mc:lemon": 1,
            "mc:rice_polished": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "curryx_beef": {
        "name": "mc:curryx_beef",
        "result": "mc:curryx_beef",
        "requiredLevel": 256,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:beef_leg": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 629.4,
        "baseXp": 419.6
    },
    "curryx_vegetable": {
        "name": "mc:curryx_vegetable",
        "result": "mc:curryx_vegetable",
        "requiredLevel": 280,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:eggplant_slice": 1,
            "mc:zucchini_slice": 1,
            "mc:bell_pepper_slice": 1,
            "mc:okra": 1,
            "mc:pumpkin_dice": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 687.0,
        "baseXp": 458.0
    },
    "curryx_egg": {
        "name": "mc:curryx_egg",
        "result": "mc:curryx_egg",
        "requiredLevel": 214,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:boiled_egg": 2,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 528.6,
        "baseXp": 352.4
    },
    "curryx_dal": {
        "name": "mc:curryx_dal",
        "result": "mc:curryx_dal",
        "requiredLevel": 256,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:lentils": 2,
            "mc:turmeric_powder": 1,
            "mc:cumin": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 629.4,
        "baseXp": 419.6
    },
    "curryx_vindaloo": {
        "name": "mc:curryx_vindaloo",
        "result": "mc:curryx_vindaloo",
        "requiredLevel": 277,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:pork_shoulder_loin": 1,
            "mc:rice_vinegar": 1,
            "mc:chili_powder": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 679.8,
        "baseXp": 453.2
    },
    "curryx_panang": {
        "name": "mc:curryx_panang",
        "result": "mc:curryx_panang",
        "requiredLevel": 256,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:beef_thin_slices": 1,
            "mc:red_curry_paste": 1,
            "mc:coconut_milk": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 629.4,
        "baseXp": 419.6
    },
    "curryx_kanazawa": {
        "name": "mc:curryx_kanazawa",
        "result": "mc:curryx_kanazawa",
        "requiredLevel": 256,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:tonkatsu": 1,
            "mc:cabbage_shredded": 1,
            "mc:worcestershire_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 629.4,
        "baseXp": 419.6
    },
    "okayu_chicken_cn": {
        "name": "mc:okayu_chicken_cn",
        "result": "mc:okayu_chicken_cn",
        "requiredLevel": 127,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:chicken_thigh": 1,
            "mc:grated_ginger": 1,
            "mc:chicken_stock": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "okayu_fish_cn": {
        "name": "mc:okayu_fish_cn",
        "result": "mc:okayu_fish_cn",
        "requiredLevel": 127,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:white_fish_fillet": 1,
            "mc:grated_ginger": 1,
            "mc:chicken_stock": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "okayu_abalone": {
        "name": "mc:okayu_abalone",
        "result": "mc:okayu_abalone",
        "requiredLevel": 119,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:abalone": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "okayu_pumpkin_kr": {
        "name": "mc:okayu_pumpkin_kr",
        "result": "mc:okayu_pumpkin_kr",
        "requiredLevel": 108,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:pumpkin_dice": 2,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 274.2,
        "baseXp": 182.8
    },
    "okayu_red_bean": {
        "name": "mc:okayu_red_bean",
        "result": "mc:okayu_red_bean",
        "requiredLevel": 108,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:adzuki_beans": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 274.2,
        "baseXp": 182.8
    },
    "okayu_tamago": {
        "name": "mc:okayu_tamago",
        "result": "mc:okayu_tamago",
        "requiredLevel": 150,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:egg_beaten": 1,
            "mc:awase_dashi": 1,
            "mc:green_onion": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "okayu_ume": {
        "name": "mc:okayu_ume",
        "result": "mc:okayu_ume",
        "requiredLevel": 108,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:umeboshi": 1,
            "mc:shiso_leaf": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 274.2,
        "baseXp": 182.8
    },
    "okayu_jok": {
        "name": "mc:okayu_jok",
        "result": "mc:okayu_jok",
        "requiredLevel": 147,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:pork_minced": 1,
            "minecraft:egg": 1,
            "mc:fish_sauce": 1,
            "mc:grated_ginger": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "okayu_lugaw": {
        "name": "mc:okayu_lugaw",
        "result": "mc:okayu_lugaw",
        "requiredLevel": 147,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:chicken_thigh": 1,
            "mc:grated_ginger": 1,
            "mc:fish_sauce": 1,
            "mc:garlic": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "butter_chicken_curry": {
        "name": "mc:butter_chicken_curry",
        "result": {
            "id": "mc:butter_chicken_curry",
            "count": 2
        },
        "requiredLevel": 214,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:tomato_sauce": 1,
            "mc:butter": 1,
            "mc:fresh_cream": 1,
            "mc:garam_masala": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:naan": 1,
            "mc:yogurt": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 528.6,
        "baseXp": 352.4
    },
    "green_curry": {
        "name": "mc:green_curry",
        "result": {
            "id": "mc:green_curry",
            "count": 2
        },
        "requiredLevel": 216,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:coconut_milk": 1,
            "mc:green_curry_paste": 1,
            "mc:eggplant": 1,
            "mc:bamboo_shoot": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:basil": 1,
            "mc:fish_sauce": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 533.4,
        "baseXp": 355.6
    },
    "red_curry": {
        "name": "mc:red_curry",
        "result": {
            "id": "mc:red_curry",
            "count": 2
        },
        "requiredLevel": 216,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_thin_slices": 1,
            "mc:coconut_milk": 1,
            "mc:red_curry_paste": 1,
            "mc:bamboo_shoot": 1,
            "mc:bell_pepper_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:basil": 1,
            "mc:fish_sauce": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 533.4,
        "baseXp": 355.6
    },
    "massaman_curry": {
        "name": "mc:massaman_curry",
        "result": {
            "id": "mc:massaman_curry",
            "count": 2
        },
        "requiredLevel": 214,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:beef_leg": 1,
            "minecraft:potato": 1,
            "mc:coconut_milk": 1,
            "mc:red_curry_paste": 1,
            "mc:peanut": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cinnamon_powder": 1,
            "mc:fish_sauce": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 528.6,
        "baseXp": 352.4
    },
    "seafood_curry": {
        "name": "mc:seafood_curry",
        "result": {
            "id": "mc:seafood_curry",
            "count": 2
        },
        "requiredLevel": 252,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:peeled_shrimp": 1,
            "mc:squid_rings": 1,
            "mc:clam_meat": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 619.8,
        "baseXp": 413.2
    },
    "chicken_curry": {
        "name": "mc:chicken_curry",
        "result": {
            "id": "mc:chicken_curry",
            "count": 2
        },
        "requiredLevel": 252,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:chicken_thigh": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:fukujinzuke": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 619.8,
        "baseXp": 413.2
    },
    "pork_curry": {
        "name": "mc:pork_curry",
        "result": {
            "id": "mc:pork_curry",
            "count": 2
        },
        "requiredLevel": 252,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:pork_thin_slices": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pickled_ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 619.8,
        "baseXp": 413.2
    },
    "gyoza_soup_pork": {
        "name": "mc:gyoza_soup_pork",
        "result": {
            "id": "mc:gyoza_soup_pork",
            "count": 2
        },
        "requiredLevel": 205,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:chicken_stock": 1,
            "mc:green_onion": 1,
            "mc:pork_minced": 1,
            "mc:cabbage_chopped": 1,
            "mc:nira": 1,
            "mc:garlic": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "gyoza_soup_shrimp": {
        "name": "mc:gyoza_soup_shrimp",
        "result": {
            "id": "mc:gyoza_soup_shrimp",
            "count": 2
        },
        "requiredLevel": 176,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:chicken_stock": 1,
            "mc:green_onion": 2,
            "mc:peeled_shrimp": 1,
            "mc:bamboo_shoot": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 437.4,
        "baseXp": 291.6
    },
    "gyoza_soup_shiso": {
        "name": "mc:gyoza_soup_shiso",
        "result": {
            "id": "mc:gyoza_soup_shiso",
            "count": 2
        },
        "requiredLevel": 185,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:chicken_stock": 1,
            "mc:green_onion": 1,
            "mc:pork_minced": 1,
            "mc:shiso_leaf": 2,
            "mc:grated_ginger": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "gyoza_soup_cheese": {
        "name": "mc:gyoza_soup_cheese",
        "result": {
            "id": "mc:gyoza_soup_cheese",
            "count": 2
        },
        "requiredLevel": 185,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:chicken_stock": 1,
            "mc:green_onion": 1,
            "mc:pork_minced": 1,
            "mc:cheese": 1,
            "mc:cabbage_chopped": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "gyoza_soup_kimchi": {
        "name": "mc:gyoza_soup_kimchi",
        "result": {
            "id": "mc:gyoza_soup_kimchi",
            "count": 2
        },
        "requiredLevel": 196,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:chicken_stock": 1,
            "mc:green_onion": 1,
            "mc:pork_minced": 1,
            "mc:kimchi": 1,
            "mc:tofu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "gyoza_soup_chicken": {
        "name": "mc:gyoza_soup_chicken",
        "result": {
            "id": "mc:gyoza_soup_chicken",
            "count": 2
        },
        "requiredLevel": 196,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:chicken_stock": 1,
            "mc:green_onion": 1,
            "mc:chicken_minced": 1,
            "mc:cabbage_chopped": 1,
            "mc:grated_ginger": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "gyoza_soup_veg": {
        "name": "mc:gyoza_soup_veg",
        "result": {
            "id": "mc:gyoza_soup_veg",
            "count": 2
        },
        "requiredLevel": 217,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:chicken_stock": 1,
            "mc:green_onion": 1,
            "mc:cabbage_chopped": 1,
            "mc:nira": 1,
            "mc:shiitake": 1,
            "mc:harusame": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 535.8,
        "baseXp": 357.2
    },
    "gyoza_soup_beef": {
        "name": "mc:gyoza_soup_beef",
        "result": {
            "id": "mc:gyoza_soup_beef",
            "count": 2
        },
        "requiredLevel": 185,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:chicken_stock": 1,
            "mc:green_onion": 1,
            "mc:beef_minced_meat": 1,
            "mc:onion_mizin": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "lu_rou_fan": {
        "name": "mc:lu_rou_fan",
        "result": {
            "id": "mc:lu_rou_fan",
            "count": 2
        },
        "requiredLevel": 193,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:pork_boned_rib": 1,
            "mc:syoyu": 1,
            "mc:star_anise": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:boiled_egg": 1,
            "mc:takuan": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 478.2,
        "baseXp": 318.8
    },
    "congee_century_egg": {
        "name": "mc:congee_century_egg",
        "result": {
            "id": "mc:congee_century_egg",
            "count": 2
        },
        "requiredLevel": 139,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:century_egg": 1,
            "mc:pork_thin_slices": 1,
            "mc:chicken_stock": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:grated_ginger": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 348.6,
        "baseXp": 232.4
    },
    "hot_sour_soup": {
        "name": "mc:hot_sour_soup",
        "result": {
            "id": "mc:hot_sour_soup",
            "count": 2
        },
        "requiredLevel": 210,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:tofu": 1,
            "mc:shiitake": 1,
            "mc:bamboo_shoot": 1,
            "mc:egg_beaten": 1,
            "mc:rice_vinegar": 1,
            "mc:chili_oil": 1,
            "mc:potato_starch": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 519.0,
        "baseXp": 346.0
    },
    "corn_egg_soup": {
        "name": "mc:corn_egg_soup",
        "result": {
            "id": "mc:corn_egg_soup",
            "count": 2
        },
        "requiredLevel": 124,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:egg_beaten": 1,
            "mc:chicken_stock": 1,
            "mc:potato_starch": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 312.6,
        "baseXp": 208.4
    },
    "dongpo_pork": {
        "name": "mc:dongpo_pork",
        "result": {
            "id": "mc:dongpo_pork",
            "count": 2
        },
        "requiredLevel": 194,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:syoyu": 1,
            "mc:cooking_sake": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bok_choy": 1,
            "mc:star_anise": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 480.6,
        "baseXp": 320.4
    },
    "shuizhu_beef": {
        "name": "mc:shuizhu_beef",
        "result": {
            "id": "mc:shuizhu_beef",
            "count": 2
        },
        "requiredLevel": 243,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:bean_sprouts": 1,
            "mc:doubanjiang": 1,
            "mc:chili_oil": 1,
            "mc:sansho_powder": 1,
            "mc:potato_starch": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cilantro": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 598.2,
        "baseXp": 398.8
    },
    "hot_pot_mala": {
        "name": "mc:hot_pot_mala",
        "result": {
            "id": "mc:hot_pot_mala",
            "count": 3
        },
        "requiredLevel": 268,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:tofu": 1,
            "mc:napa_cabbage_chopped": 1,
            "mc:chili_oil": 1,
            "mc:sansho_powder": 1,
            "mc:doubanjiang": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:enoki": 1,
            "mc:harusame": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 658.2,
        "baseXp": 438.8
    },
    "tteokbokki": {
        "name": "mc:tteokbokki",
        "result": {
            "id": "mc:tteokbokki",
            "count": 2
        },
        "requiredLevel": 200,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:rice_cake": 2,
            "mc:gochujang": 1,
            "mc:satsuma_age": 1,
            "minecraft:sugar": 1,
            "mc:green_onion": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:boiled_egg": 1,
            "mc:cheese": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "rose_tteokbokki": {
        "name": "mc:rose_tteokbokki",
        "result": {
            "id": "mc:rose_tteokbokki",
            "count": 2
        },
        "requiredLevel": 171,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:rice_cake": 2,
            "mc:gochujang": 1,
            "mc:fresh_cream": 1,
            "mc:sausage": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cheese": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 425.4,
        "baseXp": 283.6
    },
    "kimchi_jjigae": {
        "name": "mc:kimchi_jjigae",
        "result": {
            "id": "mc:kimchi_jjigae",
            "count": 2
        },
        "requiredLevel": 185,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:kimchi": 1,
            "mc:pork_thin_slices": 1,
            "mc:tofu": 1,
            "mc:gochujang": 1,
            "mc:green_onion": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "sundubu_jjigae": {
        "name": "mc:sundubu_jjigae",
        "result": {
            "id": "mc:sundubu_jjigae",
            "count": 2
        },
        "requiredLevel": 192,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tofu": 2,
            "mc:clam_meat": 1,
            "mc:chili_powder": 1,
            "minecraft:egg": 1,
            "mc:green_onion": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:peeled_shrimp": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 475.8,
        "baseXp": 317.2
    },
    "doenjang_jjigae": {
        "name": "mc:doenjang_jjigae",
        "result": {
            "id": "mc:doenjang_jjigae",
            "count": 2
        },
        "requiredLevel": 188,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:miso": 1,
            "mc:tofu": 1,
            "mc:zucchini_slice": 1,
            "minecraft:potato": 1,
            "mc:onion_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:clam_meat": 1,
            "mc:chili_pepper": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 466.2,
        "baseXp": 310.8
    },
    "budae_jjigae": {
        "name": "mc:budae_jjigae",
        "result": {
            "id": "mc:budae_jjigae",
            "count": 3
        },
        "requiredLevel": 250,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:sausage": 1,
            "mc:ham": 1,
            "mc:kimchi": 1,
            "mc:noodle": 1,
            "mc:gochujang": 1,
            "mc:tofu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cheese": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 615.0,
        "baseXp": 410.0
    },
    "samgyetang": {
        "name": "mc:samgyetang",
        "result": {
            "id": "mc:samgyetang",
            "count": 2
        },
        "requiredLevel": 212,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "minecraft:chicken": 1,
            "mc:glutinous_rice": 1,
            "mc:garlic": 1,
            "mc:ginseng": 1,
            "mc:jujube": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:salt": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 523.8,
        "baseXp": 349.2
    },
    "yukgaejang": {
        "name": "mc:yukgaejang",
        "result": {
            "id": "mc:yukgaejang",
            "count": 2
        },
        "requiredLevel": 206,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:bean_sprouts": 1,
            "mc:green_onion": 1,
            "mc:chili_oil": 1,
            "minecraft:egg": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 509.4,
        "baseXp": 339.6
    },
    "miyeokguk": {
        "name": "mc:miyeokguk",
        "result": {
            "id": "mc:miyeokguk",
            "count": 2
        },
        "requiredLevel": 149,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:wakame": 1,
            "mc:beef_thin_slices": 1,
            "mc:sesame_oil": 1,
            "mc:syoyu": 1,
            "mc:garlic": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 372.6,
        "baseXp": 248.4
    },
    "galbijjim": {
        "name": "mc:galbijjim",
        "result": {
            "id": "mc:galbijjim",
            "count": 2
        },
        "requiredLevel": 238,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:beef_short_rib": 2,
            "mc:syoyu": 1,
            "mc:pear": 1,
            "minecraft:carrot": 1,
            "mc:daikon": 1,
            "mc:jujube": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:chestnut": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 586.2,
        "baseXp": 390.8
    },
    "jokbal": {
        "name": "mc:jokbal",
        "result": {
            "id": "mc:jokbal",
            "count": 2
        },
        "requiredLevel": 205,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_boned_rib": 2,
            "mc:syoyu": 1,
            "mc:star_anise": 1,
            "mc:grated_ginger": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lettuce_leaf": 1,
            "mc:garlic": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "tom_yum_goong": {
        "name": "mc:tom_yum_goong",
        "result": {
            "id": "mc:tom_yum_goong",
            "count": 2
        },
        "requiredLevel": 221,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:peeled_shrimp": 2,
            "mc:lemongrass": 1,
            "mc:lime": 1,
            "mc:fish_sauce": 1,
            "mc:chili_oil": 1,
            "mc:mushroom_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cilantro": 1,
            "mc:coconut_milk": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 545.4,
        "baseXp": 363.6
    },
    "tom_kha_gai": {
        "name": "mc:tom_kha_gai",
        "result": {
            "id": "mc:tom_kha_gai",
            "count": 2
        },
        "requiredLevel": 191,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:coconut_milk": 1,
            "mc:lemongrass": 1,
            "mc:lime": 1,
            "mc:fish_sauce": 1,
            "mc:mushroom_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cilantro": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 473.4,
        "baseXp": 315.6
    },
    "khao_soi": {
        "name": "mc:khao_soi",
        "result": "mc:khao_soi",
        "requiredLevel": 214,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:chicken_thigh": 1,
            "mc:coconut_milk": 1,
            "mc:red_curry_paste": 1,
            "mc:food_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:lime": 1,
            "mc:pickled_ginger": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 528.6,
        "baseXp": 352.4
    },
    "ca_kho_to": {
        "name": "mc:ca_kho_to",
        "result": {
            "id": "mc:ca_kho_to",
            "count": 2
        },
        "requiredLevel": 192,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:blue_fish_fillet": 1,
            "mc:caramel_sauce": 1,
            "mc:fish_sauce": 1,
            "mc:garlic": 1,
            "mc:pepper": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 475.8,
        "baseXp": 317.2
    },
    "rendang": {
        "name": "mc:rendang",
        "result": {
            "id": "mc:rendang",
            "count": 2
        },
        "requiredLevel": 208,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_leg": 2,
            "mc:coconut_milk": 1,
            "mc:red_curry_paste": 1,
            "mc:lemongrass": 1,
            "mc:turmeric_powder": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cooked_rice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 514.2,
        "baseXp": 342.8
    },
    "laksa": {
        "name": "mc:laksa",
        "result": "mc:laksa",
        "requiredLevel": 247,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:rice_noodle": 1,
            "mc:coconut_milk": 1,
            "mc:red_curry_paste": 1,
            "mc:peeled_shrimp": 1,
            "mc:tofu": 1,
            "mc:bean_sprouts": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:boiled_egg": 1,
            "mc:mint": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 607.8,
        "baseXp": 405.2
    },
    "bak_kut_teh": {
        "name": "mc:bak_kut_teh",
        "result": {
            "id": "mc:bak_kut_teh",
            "count": 2
        },
        "requiredLevel": 187,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_boned_rib": 2,
            "mc:garlic": 2,
            "mc:star_anise": 1,
            "mc:pepper": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:bread": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "adobo": {
        "name": "mc:adobo",
        "result": {
            "id": "mc:adobo",
            "count": 2
        },
        "requiredLevel": 222,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 2,
            "mc:rice_vinegar": 1,
            "mc:syoyu": 1,
            "mc:garlic": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cooked_rice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 547.8,
        "baseXp": 365.2
    },
    "sinigang": {
        "name": "mc:sinigang",
        "result": {
            "id": "mc:sinigang",
            "count": 2
        },
        "requiredLevel": 174,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:tamarind": 1,
            "mc:tomato_cut": 1,
            "mc:daikon": 1,
            "mc:green_beans": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:eggplant": 1,
            "mc:okra": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "chicken_tikka_masala": {
        "name": "mc:chicken_tikka_masala",
        "result": {
            "id": "mc:chicken_tikka_masala",
            "count": 2
        },
        "requiredLevel": 208,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:yogurt": 1,
            "mc:tomato_sauce": 1,
            "mc:fresh_cream": 1,
            "mc:garam_masala": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:naan": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 514.2,
        "baseXp": 342.8
    },
    "saag_paneer": {
        "name": "mc:saag_paneer",
        "result": {
            "id": "mc:saag_paneer",
            "count": 2
        },
        "requiredLevel": 192,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spinach_chopped": 2,
            "mc:paneer": 1,
            "mc:garam_masala": 1,
            "mc:onion_mizin": 1,
            "mc:fresh_cream": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:naan": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 475.8,
        "baseXp": 317.2
    },
    "dal_tadka": {
        "name": "mc:dal_tadka",
        "result": {
            "id": "mc:dal_tadka",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:lentils": 2,
            "mc:turmeric_powder": 1,
            "mc:cumin": 1,
            "mc:garlic": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cilantro": 1,
            "mc:chili_pepper": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "chana_masala": {
        "name": "mc:chana_masala",
        "result": {
            "id": "mc:chana_masala",
            "count": 2
        },
        "requiredLevel": 157,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chickpeas": 2,
            "mc:tomato_sauce": 1,
            "mc:onion_mizin": 1,
            "mc:garam_masala": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cilantro": 1,
            "mc:lemon": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 391.8,
        "baseXp": 261.2
    },
    "palak_dal": {
        "name": "mc:palak_dal",
        "result": {
            "id": "mc:palak_dal",
            "count": 2
        },
        "requiredLevel": 136,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lentils": 1,
            "mc:spinach_chopped": 1,
            "mc:turmeric_powder": 1,
            "mc:cumin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 341.4,
        "baseXp": 227.6
    },
    "masala_chai": {
        "name": "mc:masala_chai",
        "result": {
            "id": "mc:masala_chai",
            "count": 2
        },
        "requiredLevel": 120,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:black_tea_leaves": 1,
            "minecraft:milk_bucket": 1,
            "mc:cinnamon_powder": 1,
            "mc:grated_ginger": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "kheer": {
        "name": "mc:kheer",
        "result": {
            "id": "mc:kheer",
            "count": 2
        },
        "requiredLevel": 130,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:rice_polished": 1,
            "minecraft:milk_bucket": 2,
            "minecraft:sugar": 1,
            "mc:cardamom": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:sliced_almonds": 1,
            "mc:raisin": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 327.0,
        "baseXp": 218.0
    },
    "boeuf_bourguignon": {
        "name": "mc:boeuf_bourguignon",
        "result": {
            "id": "mc:boeuf_bourguignon",
            "count": 2
        },
        "requiredLevel": 238,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:beef_leg": 2,
            "mc:red_wine": 1,
            "mc:bacon": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "minecraft:carrot": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 586.2,
        "baseXp": 390.8
    },
    "coq_au_vin": {
        "name": "mc:coq_au_vin",
        "result": {
            "id": "mc:coq_au_vin",
            "count": 2
        },
        "requiredLevel": 202,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:chicken": 1,
            "mc:red_wine": 1,
            "mc:bacon": 1,
            "mc:mushroom_slice": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 499.8,
        "baseXp": 333.2
    },
    "bouillabaisse": {
        "name": "mc:bouillabaisse",
        "result": {
            "id": "mc:bouillabaisse",
            "count": 2
        },
        "requiredLevel": 229,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:white_fish_fillet": 1,
            "mc:peeled_shrimp": 1,
            "mc:mussel": 1,
            "mc:tomato_cut": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:francepan": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 564.6,
        "baseXp": 376.4
    },
    "ratatouille": {
        "name": "mc:ratatouille",
        "result": {
            "id": "mc:ratatouille",
            "count": 2
        },
        "requiredLevel": 182,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:eggplant_slice": 1,
            "mc:zucchini_slice": 1,
            "mc:bell_pepper_slice": 1,
            "mc:tomato_cut": 1,
            "mc:onion_slice": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:basil": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 451.8,
        "baseXp": 301.2
    },
    "pot_au_feu_classic": {
        "name": "mc:pot_au_feu_classic",
        "result": {
            "id": "mc:pot_au_feu_classic",
            "count": 3
        },
        "requiredLevel": 221,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:sausage": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:cabbage_chopped": 1,
            "mc:consomme": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mustard": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 545.4,
        "baseXp": 363.6
    },
    "vichyssoise": {
        "name": "mc:vichyssoise",
        "result": {
            "id": "mc:vichyssoise",
            "count": 2
        },
        "requiredLevel": 119,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:leek": 1,
            "mc:fresh_cream": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "risotto_milanese": {
        "name": "mc:risotto_milanese",
        "result": "mc:risotto_milanese",
        "requiredLevel": 183,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:consomme": 1,
            "mc:parmesan": 1,
            "mc:butter": 1,
            "mc:onion_mizin": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "risotto_funghi": {
        "name": "mc:risotto_funghi",
        "result": "mc:risotto_funghi",
        "requiredLevel": 203,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:shiitake": 1,
            "mc:mushroom_slice": 1,
            "mc:consomme": 1,
            "mc:parmesan": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 502.2,
        "baseXp": 334.8
    },
    "risotto_nero": {
        "name": "mc:risotto_nero",
        "result": "mc:risotto_nero",
        "requiredLevel": 183,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:squid_rings": 1,
            "minecraft:ink_sac": 1,
            "mc:consomme": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "osso_buco": {
        "name": "mc:osso_buco",
        "result": {
            "id": "mc:osso_buco",
            "count": 2
        },
        "requiredLevel": 223,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:beef_leg": 2,
            "mc:tomato_sauce": 1,
            "mc:white_wine": 1,
            "mc:onion_mizin": 1,
            "minecraft:carrot": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 550.2,
        "baseXp": 366.8
    },
    "minestrone": {
        "name": "mc:minestrone",
        "result": {
            "id": "mc:minestrone",
            "count": 3
        },
        "requiredLevel": 172,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:tomato_cut": 1,
            "minecraft:carrot": 1,
            "mc:onion_mizin": 1,
            "mc:cabbage_chopped": 1,
            "mc:celery": 1,
            "mc:macaroni": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:parmesan": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "gambas_ajillo": {
        "name": "mc:gambas_ajillo",
        "result": "mc:gambas_ajillo",
        "requiredLevel": 157,
        "needHeat": [
            100,
            130
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:peeled_shrimp": 2,
            "mc:garlic": 2,
            "mc:ovlive_oil": 1,
            "mc:chili_pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:francepan": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 391.8,
        "baseXp": 261.2
    },
    "sauerbraten": {
        "name": "mc:sauerbraten",
        "result": {
            "id": "mc:sauerbraten",
            "count": 3
        },
        "requiredLevel": 225,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_leg": 2,
            "mc:red_wine": 1,
            "mc:rice_vinegar": 1,
            "mc:onion_slice": 1,
            "mc:gravy": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 555.0,
        "baseXp": 370.0
    },
    "eisbein": {
        "name": "mc:eisbein",
        "result": {
            "id": "mc:eisbein",
            "count": 2
        },
        "requiredLevel": 170,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pork_boned_rib": 2,
            "mc:salt": 1,
            "mc:sauerkraut": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "goulash": {
        "name": "mc:goulash",
        "result": {
            "id": "mc:goulash",
            "count": 2
        },
        "requiredLevel": 192,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:paprika": 1,
            "mc:onion_slice": 1,
            "minecraft:potato": 1,
            "mc:tomato_cut": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 475.8,
        "baseXp": 317.2
    },
    "borscht": {
        "name": "mc:borscht",
        "result": {
            "id": "mc:borscht",
            "count": 3
        },
        "requiredLevel": 180,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:beetroot": 2,
            "mc:beef_leg": 1,
            "mc:cabbage_chopped": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:sour_cream": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 447.0,
        "baseXp": 298.0
    },
    "irish_stew": {
        "name": "mc:irish_stew",
        "result": {
            "id": "mc:irish_stew",
            "count": 2
        },
        "requiredLevel": 192,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:lamb": 1,
            "minecraft:potato": 2,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:consomme": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 475.8,
        "baseXp": 317.2
    },
    "tagine": {
        "name": "mc:tagine",
        "result": {
            "id": "mc:tagine",
            "count": 2
        },
        "requiredLevel": 229,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 2,
            "mc:lemon": 1,
            "mc:ovlive": 1,
            "mc:onion_slice": 1,
            "mc:cumin": 1,
            "mc:turmeric_powder": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cilantro": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 564.6,
        "baseXp": 376.4
    },
    "jollof_rice": {
        "name": "mc:jollof_rice",
        "result": {
            "id": "mc:jollof_rice",
            "count": 2
        },
        "requiredLevel": 219,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:tomato_sauce": 1,
            "mc:bell_pepper_slice": 1,
            "mc:onion_slice": 1,
            "mc:chili_pepper": 1,
            "mc:chicken_stock": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:chicken_thigh": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 540.6,
        "baseXp": 360.4
    },
    "pozole": {
        "name": "mc:pozole",
        "result": {
            "id": "mc:pozole",
            "count": 2
        },
        "requiredLevel": 175,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:pork_shoulder_loin": 1,
            "mc:chili_powder": 1,
            "mc:garlic": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cabbage_shredded": 1,
            "mc:lime": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "feijoada": {
        "name": "mc:feijoada",
        "result": {
            "id": "mc:feijoada",
            "count": 3
        },
        "requiredLevel": 226,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:adzuki_beans": 2,
            "mc:pork_boned_rib": 1,
            "mc:sausage": 1,
            "mc:bacon": 1,
            "mc:garlic": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cooked_rice": 1,
            "mc:mikan": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 557.4,
        "baseXp": 371.6
    },
    "dulce_de_leche": {
        "name": "mc:dulce_de_leche",
        "result": {
            "id": "mc:dulce_de_leche",
            "count": 2
        },
        "requiredLevel": 55,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 147.0,
        "baseXp": 98.0
    },
    "dimsum_spare_rib_bs": {
        "name": "mc:dimsum_spare_rib_bs",
        "result": {
            "id": "mc:dimsum_spare_rib_bs",
            "count": 2
        },
        "requiredLevel": 127,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:syoyu": 1,
            "mc:garlic": 1,
            "mc:potato_starch": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "cn2_doujiang": {
        "name": "mc:cn2_doujiang",
        "result": "mc:cn2_doujiang",
        "requiredLevel": 57,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:soy_milk": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 151.8,
        "baseXp": 101.2
    },
    "kr2_gamjatang": {
        "name": "mc:kr2_gamjatang",
        "result": "mc:kr2_gamjatang",
        "requiredLevel": 184,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "minecraft:potato": 1,
            "mc:gochujang": 1,
            "mc:roasted_sesame": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "kr2_galbitang": {
        "name": "mc:kr2_galbitang",
        "result": "mc:kr2_galbitang",
        "requiredLevel": 172,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_short_rib": 1,
            "mc:daikon": 1,
            "mc:green_onion": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "kr2_haejangguk": {
        "name": "mc:kr2_haejangguk",
        "result": "mc:kr2_haejangguk",
        "requiredLevel": 172,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bean_sprouts": 1,
            "mc:napa_cabbage_chopped": 1,
            "mc:miso": 1,
            "mc:beef_thin_slices": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "kr2_tteokguk": {
        "name": "mc:kr2_tteokguk",
        "result": "mc:kr2_tteokguk",
        "requiredLevel": 184,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:rice_cake": 1,
            "mc:beef_thin_slices": 1,
            "minecraft:egg": 1,
            "mc:nori": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "in2_rogan_josh": {
        "name": "mc:in2_rogan_josh",
        "result": "mc:in2_rogan_josh",
        "requiredLevel": 172,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lamb": 1,
            "mc:yogurt": 1,
            "mc:chili_powder": 1,
            "mc:cardamom": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "in2_korma": {
        "name": "mc:in2_korma",
        "result": "mc:in2_korma",
        "requiredLevel": 172,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:fresh_cream": 1,
            "mc:almond": 1,
            "mc:cardamom": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "me2_tagine": {
        "name": "mc:me2_tagine",
        "result": "mc:me2_tagine",
        "requiredLevel": 154,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:lemon": 1,
            "mc:cumin": 1,
            "mc:onion_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 384.6,
        "baseXp": 256.4
    },
    "latam2_mole": {
        "name": "mc:latam2_mole",
        "result": "mc:latam2_mole",
        "requiredLevel": 163,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:cocoa_paste": 1,
            "mc:chili_powder": 1,
            "mc:roasted_sesame": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 406.2,
        "baseXp": 270.8
    },
    "eu2_scotch_broth": {
        "name": "mc:eu2_scotch_broth",
        "result": "mc:eu2_scotch_broth",
        "requiredLevel": 163,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lamb": 1,
            "minecraft:wheat": 1,
            "minecraft:carrot": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 406.2,
        "baseXp": 270.8
    },
    "eu2_boeuf_bourguignon": {
        "name": "mc:eu2_boeuf_bourguignon",
        "result": "mc:eu2_boeuf_bourguignon",
        "requiredLevel": 183,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:red_wine": 1,
            "minecraft:carrot": 1,
            "mc:mushroom_slice": 1,
            "mc:onion": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "eu2_goulash_hu": {
        "name": "mc:eu2_goulash_hu",
        "result": "mc:eu2_goulash_hu",
        "requiredLevel": 174,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:paprika": 1,
            "mc:sour_cream": 1,
            "mc:onion_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "eu2_swedish_meatballs": {
        "name": "mc:eu2_swedish_meatballs",
        "result": "mc:eu2_swedish_meatballs",
        "requiredLevel": 174,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mixed_minced": 1,
            "mc:gravy": 1,
            "mc:mashed_potato": 1,
            "mc:blueberry_jam": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "eu2_moules_frites": {
        "name": "mc:eu2_moules_frites",
        "result": "mc:eu2_moules_frites",
        "requiredLevel": 163,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mussel": 2,
            "mc:white_wine": 1,
            "minecraft:potato": 1,
            "mc:food_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 406.2,
        "baseXp": 270.8
    },
    "eu2_fondue": {
        "name": "mc:eu2_fondue",
        "result": "mc:eu2_fondue",
        "requiredLevel": 163,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cheese": 2,
            "mc:white_wine": 1,
            "mc:francepan": 1,
            "minecraft:potato": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 406.2,
        "baseXp": 270.8
    },
    "w3_gameni": {
        "name": "mc:w3_gameni",
        "result": {
            "id": "mc:w3_gameni",
            "count": 2
        },
        "requiredLevel": 199,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:konnyaku": 1,
            "mc:taro_peeled": 1,
            "mc:bamboo_shoot": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 492.6,
        "baseXp": 328.4
    },
    "w3_ganmodoki": {
        "name": "mc:w3_ganmodoki",
        "result": {
            "id": "mc:w3_ganmodoki",
            "count": 2
        },
        "requiredLevel": 166,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tofu": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:carrot": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "w3_motsuni": {
        "name": "mc:w3_motsuni",
        "result": {
            "id": "mc:w3_motsuni",
            "count": 2
        },
        "requiredLevel": 177,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:liver": 1,
            "mc:konnyaku": 1,
            "mc:daikon_strip": 1,
            "mc:miso": 1,
            "mc:grated_ginger": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:shichimi": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "w3_oden": {
        "name": "mc:w3_oden",
        "result": {
            "id": "mc:w3_oden",
            "count": 2
        },
        "requiredLevel": 233,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:daikon_strip": 1,
            "mc:boiled_egg": 1,
            "mc:konnyaku": 1,
            "mc:chikuwa": 1,
            "mc:satsuma_age": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:karashi": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 574.2,
        "baseXp": 382.8
    },
    "w3_sabamiso_can": {
        "name": "mc:w3_sabamiso_can",
        "result": {
            "id": "mc:w3_sabamiso_can",
            "count": 2
        },
        "requiredLevel": 188,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:blue_fish_fillet": 1,
            "mc:daikon_strip": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "mc:grated_ginger": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 466.2,
        "baseXp": 310.8
    },
    "w3_ikanimono": {
        "name": "mc:w3_ikanimono",
        "result": {
            "id": "mc:w3_ikanimono",
            "count": 2
        },
        "requiredLevel": 159,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:squid_rings": 1,
            "mc:taro_peeled": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 396.6,
        "baseXp": 264.4
    },
    "w3_shuizhuyu": {
        "name": "mc:w3_shuizhuyu",
        "result": {
            "id": "mc:w3_shuizhuyu",
            "count": 2
        },
        "requiredLevel": 235,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:white_fish_fillet": 1,
            "mc:chili_pepper": 2,
            "mc:sansho_powder": 1,
            "mc:bean_sprouts": 1,
            "mc:chili_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 579.0,
        "baseXp": 386.0
    },
    "w3_xihongshi_tang": {
        "name": "mc:w3_xihongshi_tang",
        "result": {
            "id": "mc:w3_xihongshi_tang",
            "count": 2
        },
        "requiredLevel": 116,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tomato": 1,
            "mc:egg_beaten": 1,
            "mc:chicken_stock": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 293.4,
        "baseXp": 195.6
    },
    "w3_odeng_korea": {
        "name": "mc:w3_odeng_korea",
        "result": {
            "id": "mc:w3_odeng_korea",
            "count": 2
        },
        "requiredLevel": 129,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:fish_paste": 1,
            "mc:anchovy_fillet": 1,
            "mc:daikon_strip": 1,
            "minecraft:stick": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 324.6,
        "baseXp": 216.4
    },
    "w3_sujeonggwa": {
        "name": "mc:w3_sujeonggwa",
        "result": {
            "id": "mc:w3_sujeonggwa",
            "count": 2
        },
        "requiredLevel": 101,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cinnamon_powder": 1,
            "mc:grated_ginger": 1,
            "mc:persimmon": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "w3_che": {
        "name": "mc:w3_che",
        "result": "mc:w3_che",
        "requiredLevel": 126,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:adzuki_beans": 1,
            "mc:coconut_milk": 1,
            "mc:tapioca_pearls": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "minecraft:ice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 317.4,
        "baseXp": 211.6
    },
    "w3_soto_ayam": {
        "name": "mc:w3_soto_ayam",
        "result": {
            "id": "mc:w3_soto_ayam",
            "count": 2
        },
        "requiredLevel": 185,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:turmeric_powder": 1,
            "mc:lemongrass": 1,
            "mc:harusame": 1,
            "mc:boiled_egg": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "w3_palak_paneer": {
        "name": "mc:w3_palak_paneer",
        "result": "mc:w3_palak_paneer",
        "requiredLevel": 204,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spinach_chopped": 2,
            "mc:paneer": 1,
            "mc:garam_masala": 1,
            "mc:garlic": 1,
            "mc:fresh_cream": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 504.6,
        "baseXp": 336.4
    },
    "w3_dal_tadka": {
        "name": "mc:w3_dal_tadka",
        "result": {
            "id": "mc:w3_dal_tadka",
            "count": 2
        },
        "requiredLevel": 174,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:lentils": 2,
            "mc:turmeric_powder": 1,
            "mc:cumin": 1,
            "mc:garlic": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "w3_vindaloo": {
        "name": "mc:w3_vindaloo",
        "result": "mc:w3_vindaloo",
        "requiredLevel": 235,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "mc:chili_powder": 2,
            "mc:rice_vinegar": 1,
            "mc:garlic": 1,
            "mc:garam_masala": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 579.0,
        "baseXp": 386.0
    },
    "w3_saag_aloo": {
        "name": "mc:w3_saag_aloo",
        "result": {
            "id": "mc:w3_saag_aloo",
            "count": 2
        },
        "requiredLevel": 145,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spinach_chopped": 1,
            "minecraft:potato": 1,
            "mc:garlic": 1,
            "mc:cumin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 363.0,
        "baseXp": 242.0
    },
    "w3_sambar": {
        "name": "mc:w3_sambar",
        "result": {
            "id": "mc:w3_sambar",
            "count": 2
        },
        "requiredLevel": 167,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:lentils": 1,
            "mc:tamarind": 1,
            "mc:okra": 1,
            "mc:daikon_strip": 1,
            "mc:curry_powder": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 415.8,
        "baseXp": 277.2
    },
    "w3_bunny_chow": {
        "name": "mc:w3_bunny_chow",
        "result": "mc:w3_bunny_chow",
        "requiredLevel": 223,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:curry_roux": 1,
            "mc:lamb": 1,
            "minecraft:potato": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 550.2,
        "baseXp": 366.8
    },
    "w3_injera_wat": {
        "name": "mc:w3_injera_wat",
        "result": "mc:w3_injera_wat",
        "requiredLevel": 211,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:chicken_thigh": 1,
            "mc:chili_powder": 1,
            "mc:boiled_egg": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 521.4,
        "baseXp": 347.6
    },
    "w3_mafe": {
        "name": "mc:w3_mafe",
        "result": {
            "id": "mc:w3_mafe",
            "count": 2
        },
        "requiredLevel": 181,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:peanut_butter": 1,
            "mc:tomato_sauce": 1,
            "mc:sweet_potato_dice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 449.4,
        "baseXp": 299.6
    },
    "w3_koshari": {
        "name": "mc:w3_koshari",
        "result": "mc:w3_koshari",
        "requiredLevel": 232,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:lentils": 1,
            "mc:macaroni": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:food_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 571.8,
        "baseXp": 381.2
    },
    "w3_ful_medames": {
        "name": "mc:w3_ful_medames",
        "result": {
            "id": "mc:w3_ful_medames",
            "count": 2
        },
        "requiredLevel": 165,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:green_peas": 2,
            "mc:cumin": 1,
            "mc:garlic": 1,
            "mc:lemon_juice": 1,
            "mc:ovlive_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "w3_caldo_verde": {
        "name": "mc:w3_caldo_verde",
        "result": {
            "id": "mc:w3_caldo_verde",
            "count": 2
        },
        "requiredLevel": 138,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 2,
            "mc:komatsuna": 1,
            "mc:sausage": 1,
            "mc:ovlive_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "w3_minestra": {
        "name": "mc:w3_minestra",
        "result": {
            "id": "mc:w3_minestra",
            "count": 2
        },
        "requiredLevel": 174,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:macaroni": 1,
            "mc:chickpeas": 1,
            "mc:tomato_sauce": 1,
            "mc:consomme": 1,
            "mc:ovlive_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "w3_soupe_oignon": {
        "name": "mc:w3_soupe_oignon",
        "result": "mc:w3_soupe_oignon",
        "requiredLevel": 165,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:onion_slice": 2,
            "mc:consomme": 1,
            "mc:francepan": 1,
            "mc:cheese": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "w3_ratatouille_nicoise": {
        "name": "mc:w3_ratatouille_nicoise",
        "result": {
            "id": "mc:w3_ratatouille_nicoise",
            "count": 2
        },
        "requiredLevel": 176,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:eggplant": 1,
            "mc:zucchini_slice": 1,
            "mc:bell_pepper_slice": 1,
            "mc:tomato": 1,
            "mc:ovlive_oil": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 437.4,
        "baseXp": 291.6
    },
    "w3_blanquette": {
        "name": "mc:w3_blanquette",
        "result": {
            "id": "mc:w3_blanquette",
            "count": 2
        },
        "requiredLevel": 211,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:fresh_cream": 1,
            "mc:mushroom_slice": 1,
            "minecraft:carrot": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 521.4,
        "baseXp": 347.6
    },
    "w3_borscht_ukr": {
        "name": "mc:w3_borscht_ukr",
        "result": {
            "id": "mc:w3_borscht_ukr",
            "count": 2
        },
        "requiredLevel": 201,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:beetroot": 2,
            "mc:cabbage_chopped": 1,
            "minecraft:potato": 1,
            "mc:beef_leg": 1,
            "mc:sour_cream": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "w3_shchi": {
        "name": "mc:w3_shchi",
        "result": {
            "id": "mc:w3_shchi",
            "count": 2
        },
        "requiredLevel": 167,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cabbage_chopped": 2,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:beef_leg": 1,
            "mc:sour_cream": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 415.8,
        "baseXp": 277.2
    },
    "w3_waterzooi": {
        "name": "mc:w3_waterzooi",
        "result": {
            "id": "mc:w3_waterzooi",
            "count": 2
        },
        "requiredLevel": 192,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:leek": 1,
            "minecraft:carrot": 1,
            "mc:fresh_cream": 1,
            "mc:egg_beaten": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 475.8,
        "baseXp": 317.2
    },
    "w3_clam_chowder_bread": {
        "name": "mc:w3_clam_chowder_bread",
        "result": "mc:w3_clam_chowder_bread",
        "requiredLevel": 221,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:francepan": 1,
            "mc:clam_meat": 1,
            "minecraft:potato": 1,
            "mc:fresh_cream": 1,
            "mc:bacon": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 545.4,
        "baseXp": 363.6
    },
    "w3_tacos_carnitas": {
        "name": "mc:w3_tacos_carnitas",
        "result": {
            "id": "mc:w3_tacos_carnitas",
            "count": 2
        },
        "requiredLevel": 206,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:corn_tortilla": 1,
            "mc:pork_shoulder_loin": 1,
            "mc:lime": 1,
            "mc:onion_slice": 1,
            "mc:cilantro": 1,
            "mc:salsa": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 509.4,
        "baseXp": 339.6
    },
    "cafe_au_lait": {
        "name": "mc:cafe_au_lait",
        "result": "mc:cafe_au_lait",
        "requiredLevel": 62,
        "needHeat": [
            80,
            90
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "minecraft:milk_bucket": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "minecraft:sugar": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "hot_cocoa": {
        "name": "mc:hot_cocoa",
        "result": "mc:hot_cocoa",
        "requiredLevel": 88,
        "needHeat": [
            80,
            90
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:cocoa_powder": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "mc:whipped_cream": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "hot_milk": {
        "name": "mc:hot_milk",
        "result": "mc:hot_milk",
        "requiredLevel": 36,
        "needHeat": [
            70,
            80
        ],
        "baseActions": 8,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "minecraft:honey_bottle": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 101.4,
        "baseXp": 67.6
    },
    "milk_tea": {
        "name": "mc:milk_tea",
        "result": "mc:milk_tea",
        "requiredLevel": 73,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:black_tea_leaves": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "chai_latte": {
        "name": "mc:chai_latte",
        "result": "mc:chai_latte",
        "requiredLevel": 120,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:black_tea_leaves": 1,
            "minecraft:milk_bucket": 1,
            "mc:cinnamon_powder": 1,
            "mc:cardamom": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "hong_kong_milk_tea": {
        "name": "mc:hong_kong_milk_tea",
        "result": "mc:hong_kong_milk_tea",
        "requiredLevel": 65,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:black_tea_leaves": 2,
            "mc:condensed_milk": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 171.0,
        "baseXp": 114.0
    },
    "yuanyang": {
        "name": "mc:yuanyang",
        "result": "mc:yuanyang",
        "requiredLevel": 83,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:black_tea_leaves": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:condensed_milk": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 214.2,
        "baseXp": 142.8
    },
    "honey_lemon": {
        "name": "mc:honey_lemon",
        "result": "mc:honey_lemon",
        "requiredLevel": 64,
        "needHeat": [
            70,
            85
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:lemon": 1,
            "minecraft:honey_bottle": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "ginger_tea": {
        "name": "mc:ginger_tea",
        "result": "mc:ginger_tea",
        "requiredLevel": 75,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:grated_ginger": 1,
            "minecraft:honey_bottle": 1,
            "mc:potato_starch": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 195.0,
        "baseXp": 130.0
    },
    "mulled_wine": {
        "name": "mc:mulled_wine",
        "result": "mc:mulled_wine",
        "requiredLevel": 120,
        "needHeat": [
            70,
            85
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:red_wine": 1,
            "mc:cinnamon_powder": 1,
            "mc:star_anise": 1,
            "mc:mikan": 1,
            "minecraft:honey_bottle": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "hot_toddy": {
        "name": "mc:hot_toddy",
        "result": "mc:hot_toddy",
        "requiredLevel": 93,
        "needHeat": [
            70,
            80
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:whiskey": 1,
            "minecraft:honey_bottle": 1,
            "mc:lemon": 1,
            "mc:cinnamon_powder": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 238.2,
        "baseXp": 158.8
    },
    "irish_coffee": {
        "name": "mc:irish_coffee",
        "result": "mc:irish_coffee",
        "requiredLevel": 101,
        "needHeat": [
            70,
            85
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:whiskey": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:brown_sugar": 1,
            "mc:fresh_cream": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "egg_nog": {
        "name": "mc:egg_nog",
        "result": "mc:egg_nog",
        "requiredLevel": 107,
        "needHeat": [
            70,
            80
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:egg": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:whiskey": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "mc:cinnamon_powder": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 271.8,
        "baseXp": 181.2
    },
    "tamagozake": {
        "name": "mc:tamagozake",
        "result": "mc:tamagozake",
        "requiredLevel": 104,
        "needHeat": [
            70,
            80
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sake": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 264.6,
        "baseXp": 176.4
    },
    "ftea_pineapple": {
        "name": "mc:ftea_pineapple",
        "result": "mc:ftea_pineapple",
        "requiredLevel": 64,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:black_tea_leaves": 1,
            "minecraft:sugar": 1,
            "mc:pineapple": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "ftea_mango": {
        "name": "mc:ftea_mango",
        "result": "mc:ftea_mango",
        "requiredLevel": 64,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:black_tea_leaves": 1,
            "minecraft:sugar": 1,
            "mc:mango": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "ftea_strawberry": {
        "name": "mc:ftea_strawberry",
        "result": "mc:ftea_strawberry",
        "requiredLevel": 64,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:black_tea_leaves": 1,
            "minecraft:sugar": 1,
            "mc:straw_berry": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "ftea_mikan": {
        "name": "mc:ftea_mikan",
        "result": "mc:ftea_mikan",
        "requiredLevel": 64,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:black_tea_leaves": 1,
            "minecraft:sugar": 1,
            "mc:mikan": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "ftea_blueberry": {
        "name": "mc:ftea_blueberry",
        "result": "mc:ftea_blueberry",
        "requiredLevel": 64,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:black_tea_leaves": 1,
            "minecraft:sugar": 1,
            "mc:blueberry": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "ftea_raspberry": {
        "name": "mc:ftea_raspberry",
        "result": "mc:ftea_raspberry",
        "requiredLevel": 64,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:black_tea_leaves": 1,
            "minecraft:sugar": 1,
            "mc:raspberry": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "teax_sencha": {
        "name": "mc:teax_sencha",
        "result": "mc:teax_sencha",
        "requiredLevel": 47,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:green_tea_leaves": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 127.8,
        "baseXp": 85.2
    },
    "teax_gyokuro": {
        "name": "mc:teax_gyokuro",
        "result": "mc:teax_gyokuro",
        "requiredLevel": 47,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:green_tea_leaves": 2,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 127.8,
        "baseXp": 85.2
    },
    "teax_hojicha": {
        "name": "mc:teax_hojicha",
        "result": "mc:teax_hojicha",
        "requiredLevel": 64,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:green_tea_leaves": 1,
            "mc:water_cup": 1,
            "minecraft:charcoal": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "teax_genmaicha": {
        "name": "mc:teax_genmaicha",
        "result": "mc:teax_genmaicha",
        "requiredLevel": 75,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:green_tea_leaves": 1,
            "mc:rice_polished": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 195.0,
        "baseXp": 130.0
    },
    "teax_kukicha": {
        "name": "mc:teax_kukicha",
        "result": "mc:teax_kukicha",
        "requiredLevel": 64,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:green_tea_leaves": 1,
            "minecraft:stick": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "teax_konacha": {
        "name": "mc:teax_konacha",
        "result": "mc:teax_konacha",
        "requiredLevel": 47,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:green_tea_leaves": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 127.8,
        "baseXp": 85.2
    },
    "teax_matcha_usucha": {
        "name": "mc:teax_matcha_usucha",
        "result": "mc:teax_matcha_usucha",
        "requiredLevel": 57,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:matcha": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 151.8,
        "baseXp": 101.2
    },
    "teax_matcha_koicha": {
        "name": "mc:teax_matcha_koicha",
        "result": "mc:teax_matcha_koicha",
        "requiredLevel": 57,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:matcha": 2,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 151.8,
        "baseXp": 101.2
    },
    "teax_kombucha_jp": {
        "name": "mc:teax_kombucha_jp",
        "result": "mc:teax_kombucha_jp",
        "requiredLevel": 75,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:kombu": 1,
            "mc:salt": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 195.0,
        "baseXp": 130.0
    },
    "teax_sakura_yu": {
        "name": "mc:teax_sakura_yu",
        "result": "mc:teax_sakura_yu",
        "requiredLevel": 47,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:salt": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 127.8,
        "baseXp": 85.2
    },
    "teax_sobacha": {
        "name": "mc:teax_sobacha",
        "result": "mc:teax_sobacha",
        "requiredLevel": 47,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:buckwheat": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 127.8,
        "baseXp": 85.2
    },
    "teax_cornsilk": {
        "name": "mc:teax_cornsilk",
        "result": "mc:teax_cornsilk",
        "requiredLevel": 47,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 127.8,
        "baseXp": 85.2
    },
    "teax_yuja_cha": {
        "name": "mc:teax_yuja_cha",
        "result": "mc:teax_yuja_cha",
        "requiredLevel": 64,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:yuzu": 1,
            "minecraft:honey_bottle": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "teax_daechu_cha": {
        "name": "mc:teax_daechu_cha",
        "result": "mc:teax_daechu_cha",
        "requiredLevel": 64,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:jujube": 2,
            "minecraft:honey_bottle": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "teax_ginseng_tea": {
        "name": "mc:teax_ginseng_tea",
        "result": "mc:teax_ginseng_tea",
        "requiredLevel": 64,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:ginseng": 1,
            "minecraft:honey_bottle": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "teax_mint_tea": {
        "name": "mc:teax_mint_tea",
        "result": "mc:teax_mint_tea",
        "requiredLevel": 64,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:green_tea_leaves": 1,
            "mc:mint": 2,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "teax_sage_tea": {
        "name": "mc:teax_sage_tea",
        "result": "mc:teax_sage_tea",
        "requiredLevel": 64,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sage": 2,
            "mc:water_cup": 1,
            "minecraft:honey_bottle": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "teax_lemongrass_tea": {
        "name": "mc:teax_lemongrass_tea",
        "result": "mc:teax_lemongrass_tea",
        "requiredLevel": 47,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:lemongrass": 2,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 127.8,
        "baseXp": 85.2
    },
    "teax_pu_erh": {
        "name": "mc:teax_pu_erh",
        "result": "mc:teax_pu_erh",
        "requiredLevel": 47,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:dark_tea_leaves": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 127.8,
        "baseXp": 85.2
    },
    "teax_dark_milk": {
        "name": "mc:teax_dark_milk",
        "result": "mc:teax_dark_milk",
        "requiredLevel": 64,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:dark_tea_leaves": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "teax_butter_tea": {
        "name": "mc:teax_butter_tea",
        "result": "mc:teax_butter_tea",
        "requiredLevel": 82,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:dark_tea_leaves": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "minecraft:milk_bucket": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "teax_earl_like": {
        "name": "mc:teax_earl_like",
        "result": "mc:teax_earl_like",
        "requiredLevel": 47,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:black_tea_leaves": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 127.8,
        "baseXp": 85.2
    },
    "teax_iced_black": {
        "name": "mc:teax_iced_black",
        "result": "mc:teax_iced_black",
        "requiredLevel": 64,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:black_tea_leaves": 1,
            "mc:water_cup": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "teax_iced_green": {
        "name": "mc:teax_iced_green",
        "result": "mc:teax_iced_green",
        "requiredLevel": 64,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:green_tea_leaves": 1,
            "mc:water_cup": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "teax_sweet_tea": {
        "name": "mc:teax_sweet_tea",
        "result": "mc:teax_sweet_tea",
        "requiredLevel": 82,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:black_tea_leaves": 1,
            "minecraft:sugar": 2,
            "minecraft:ice": 1,
            "mc:lemon": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "teax_arnold": {
        "name": "mc:teax_arnold",
        "result": "mc:teax_arnold",
        "requiredLevel": 82,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:black_tea_leaves": 1,
            "mc:lemon": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "teax_milk_green": {
        "name": "mc:teax_milk_green",
        "result": "mc:teax_milk_green",
        "requiredLevel": 64,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:green_tea_leaves": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "teax_cheese_tea": {
        "name": "mc:teax_cheese_tea",
        "result": "mc:teax_cheese_tea",
        "requiredLevel": 122,
        "needHeat": [
            70,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:green_tea_leaves": 1,
            "mc:cream_cheese": 1,
            "mc:fresh_cream": 1,
            "mc:salt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 307.8,
        "baseXp": 205.2
    },
    "coffx_ristretto": {
        "name": "mc:coffx_ristretto",
        "result": "mc:coffx_ristretto",
        "requiredLevel": 57,
        "needHeat": [
            85,
            96
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 151.8,
        "baseXp": 101.2
    },
    "coffx_macchiato": {
        "name": "mc:coffx_macchiato",
        "result": "mc:coffx_macchiato",
        "requiredLevel": 57,
        "needHeat": [
            85,
            96
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "minecraft:milk_bucket": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 151.8,
        "baseXp": 101.2
    },
    "coffx_cortado": {
        "name": "mc:coffx_cortado",
        "result": "mc:coffx_cortado",
        "requiredLevel": 57,
        "needHeat": [
            85,
            96
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "minecraft:milk_bucket": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 151.8,
        "baseXp": 101.2
    },
    "coffx_flat_white": {
        "name": "mc:coffx_flat_white",
        "result": "mc:coffx_flat_white",
        "requiredLevel": 57,
        "needHeat": [
            85,
            96
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "minecraft:milk_bucket": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 151.8,
        "baseXp": 101.2
    },
    "coffx_iced_latte": {
        "name": "mc:coffx_iced_latte",
        "result": "mc:coffx_iced_latte",
        "requiredLevel": 75,
        "needHeat": [
            85,
            96
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 195.0,
        "baseXp": 130.0
    },
    "coffx_turkish": {
        "name": "mc:coffx_turkish",
        "result": "mc:coffx_turkish",
        "requiredLevel": 75,
        "needHeat": [
            85,
            96
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "mc:cardamom": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 195.0,
        "baseXp": 130.0
    },
    "coffx_cafe_de_olla": {
        "name": "mc:coffx_cafe_de_olla",
        "result": "mc:coffx_cafe_de_olla",
        "requiredLevel": 75,
        "needHeat": [
            85,
            96
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "mc:cinnamon_powder": 1,
            "mc:brown_sugar": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 195.0,
        "baseXp": 130.0
    },
    "coffx_einspanner": {
        "name": "mc:coffx_einspanner",
        "result": "mc:coffx_einspanner",
        "requiredLevel": 85,
        "needHeat": [
            85,
            96
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "mc:whipped_cream": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 219.0,
        "baseXp": 146.0
    },
    "coffx_coffee_jelly_drink": {
        "name": "mc:coffx_coffee_jelly_drink",
        "result": "mc:coffx_coffee_jelly_drink",
        "requiredLevel": 93,
        "needHeat": [
            85,
            96
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "mc:gelatin": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 238.2,
        "baseXp": 158.8
    },
    "coffx_dandelion": {
        "name": "mc:coffx_dandelion",
        "result": "mc:coffx_dandelion",
        "requiredLevel": 57,
        "needHeat": [
            85,
            96
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "minecraft:dandelion": 2,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 151.8,
        "baseXp": 101.2
    },
    "chazuke_ikura": {
        "name": "mc:chazuke_ikura",
        "result": "mc:chazuke_ikura",
        "requiredLevel": 127,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:green_tea_leaves": 1,
            "mc:nori": 1,
            "mc:salmon_roe": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "chazuke_shigure": {
        "name": "mc:chazuke_shigure",
        "result": "mc:chazuke_shigure",
        "requiredLevel": 166,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:green_tea_leaves": 1,
            "mc:nori": 1,
            "mc:clam_meat": 1,
            "mc:syoyu": 1,
            "mc:grated_ginger": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "chazuke_nozawana": {
        "name": "mc:chazuke_nozawana",
        "result": "mc:chazuke_nozawana",
        "requiredLevel": 127,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:green_tea_leaves": 1,
            "mc:nori": 1,
            "mc:nozawana_pickle": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "chazuke_shiso_konbu": {
        "name": "mc:chazuke_shiso_konbu",
        "result": "mc:chazuke_shiso_konbu",
        "requiredLevel": 166,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:green_tea_leaves": 1,
            "mc:nori": 1,
            "mc:kombu": 1,
            "mc:syoyu": 1,
            "mc:shiso_leaf": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "chazuke_takana": {
        "name": "mc:chazuke_takana",
        "result": "mc:chazuke_takana",
        "requiredLevel": 169,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:green_tea_leaves": 1,
            "mc:nori": 1,
            "mc:nozawana_pickle": 1,
            "mc:chili_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 420.6,
        "baseXp": 280.4
    },
    "chazuke_chirimen_sansho": {
        "name": "mc:chazuke_chirimen_sansho",
        "result": "mc:chazuke_chirimen_sansho",
        "requiredLevel": 166,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:green_tea_leaves": 1,
            "mc:nori": 1,
            "mc:shirasu": 1,
            "mc:sansho": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "chazuke_kombu_tsukudani": {
        "name": "mc:chazuke_kombu_tsukudani",
        "result": "mc:chazuke_kombu_tsukudani",
        "requiredLevel": 189,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:green_tea_leaves": 1,
            "mc:nori": 1,
            "mc:kombu": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "chazuke_egg_yolk_miso": {
        "name": "mc:chazuke_egg_yolk_miso",
        "result": "mc:chazuke_egg_yolk_miso",
        "requiredLevel": 147,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:green_tea_leaves": 1,
            "mc:nori": 1,
            "minecraft:egg": 1,
            "mc:miso": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "chazuke_salmon_flake": {
        "name": "mc:chazuke_salmon_flake",
        "result": "mc:chazuke_salmon_flake",
        "requiredLevel": 147,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:green_tea_leaves": 1,
            "mc:nori": 1,
            "mc:salmon_fillet": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "chazuke_wasabi_nori": {
        "name": "mc:chazuke_wasabi_nori",
        "result": "mc:chazuke_wasabi_nori",
        "requiredLevel": 147,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:green_tea_leaves": 1,
            "mc:nori": 2,
            "mc:grated_wasabi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "chazuke_sake_lees": {
        "name": "mc:chazuke_sake_lees",
        "result": "mc:chazuke_sake_lees",
        "requiredLevel": 169,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:green_tea_leaves": 1,
            "mc:nori": 1,
            "mc:sake_lees": 1,
            "mc:salmon_fillet": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 420.6,
        "baseXp": 280.4
    },
    "chazuke_tai": {
        "name": "mc:chazuke_tai",
        "result": "mc:chazuke_tai",
        "requiredLevel": 178,
        "needHeat": [
            80,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:green_tea_leaves": 1,
            "mc:nori": 1,
            "mc:tai": 1,
            "mc:sesame_paste": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 442.2,
        "baseXp": 294.8
    }
    // Food catalog end
};
