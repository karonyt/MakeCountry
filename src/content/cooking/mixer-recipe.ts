export const MixerRecipes = {
    "doughnut_dough": {
        name: "mc:doughnut_dough",
        result: "mc:doughnut_dough",
        requiredLevel: 4,
        needSpeed: [30, 65],
        baseActions: 9,
        ingredients: {
            "mc:flour": 3,
            "minecraft:sugar": 2,
            "mc:food_oil": 1,
        },
        additives: {},
        maxAdditives: 0,
        baseMoney: 18,
        baseXp: 20
    },
    "food_oil": {
        name: "mc:food_oil",
        result: "mc:food_oil",
        requiredLevel: 1,
        needSpeed: [40, 80],
        baseActions: 8,
        ingredients: {
            "minecraft:wheat_seeds": 5,
            "mc:oil_bottle": 1,
        },
        additives: {
            "minecraft:honey_bottle": 2
        },
        maxAdditives: 1,
        baseMoney: 15,
        baseXp: 20
    },
    "ovlive_oil": {
        name: "mc:ovlive_oil",
        result: "mc:ovlive_oil",
        requiredLevel: 1,
        needSpeed: [50, 90],
        baseActions: 8,
        ingredients: {
            "mc:ovlive": 5,
            "mc:oil_bottle": 1,
        },
        additives: {
            "minecraft:honey_bottle": 2
        },
        maxAdditives: 1,
        baseMoney: 15,
        baseXp: 20
    },
    "canned_sweet_berry_juice": {
        name: "mc:canned_sweet_berry_juice",
        result: "mc:canned_sweet_berry_juice",
        requiredLevel: 1,
        needSpeed: [35, 75],
        baseActions: 8,
        ingredients: {
            "minecraft:sweet_berries": 8,
            "minecraft:sugar": 2,
            "minecraft:ice": 1,
            "mc:can": 1,
        },
        additives: {
            "minecraft:honey_bottle": 2
        },
        maxAdditives: 1,
        baseMoney: 15,
        baseXp: 20
    },
    "salt": {
        name: "mc:salt",
        result: "mc:salt",
        requiredLevel: 2,
        needSpeed: [35, 75],
        baseActions: 8,
        ingredients: {
            "minecraft:tuff": 1,
        },
        additives: {
        },
        maxAdditives: 1,
        baseMoney: 15,
        baseXp: 20
    },
    "pepper": {
        name: "mc:pepper",
        result: "mc:pepper",
        requiredLevel: 2,
        needSpeed: [35, 75],
        baseActions: 8,
        ingredients: {
            "minecraft:vine": 1,
        },
        additives: {
        },
        maxAdditives: 1,
        baseMoney: 15,
        baseXp: 20
    },
    "potato_mizin": {
        name: "mc:potato_mizin",
        result: "mc:potato_mizin",
        requiredLevel: 3,
        needSpeed: [35, 75],
        baseActions: 8,
        ingredients: {
            "minecraft:potato": 1,
        },
        additives: {
        },
        maxAdditives: 1,
        baseMoney: 15,
        baseXp: 20
    },
    "carrot_mizin": {
        name: "mc:carrot_mizin",
        result: "mc:carrot_mizin",
        requiredLevel: 3,
        needSpeed: [35, 75],
        baseActions: 8,
        ingredients: {
            "minecraft:carrot": 1,
        },
        additives: {
        },
        maxAdditives: 1,
        baseMoney: 15,
        baseXp: 20
    },
    "onion_mizin": {
        name: "mc:onion_mizin",
        result: "mc:onion_mizin",
        requiredLevel: 4,
        needSpeed: [35, 75],
        baseActions: 8,
        ingredients: {
            "mc:onion": 1,
        },
        additives: {
        },
        maxAdditives: 1,
        baseMoney: 15,
        baseXp: 20
    },
    "garlic_mizin": {
        name: "mc:garlic_mizin",
        result: "mc:garlic_mizin",
        requiredLevel: 4,
        needSpeed: [35, 75],
        baseActions: 8,
        ingredients: {
            "mc:garlic": 1,
        },
        additives: {
        },
        maxAdditives: 1,
        baseMoney: 15,
        baseXp: 20
    },
    // @ts-ignore TS(1117): An object literal cannot have multiple properties ... Remove this comment to see the full error message
    "garlic_mizin": {
        name: "mc:garlic_mizin",
        result: "mc:garlic_mizin",
        requiredLevel: 4,
        needSpeed: [35, 75],
        baseActions: 8,
        ingredients: {
            "mc:garlic": 1,
        },
        additives: {
        },
        maxAdditives: 1,
        baseMoney: 15,
        baseXp: 20
    },
    "flour": {
        name: "mc:flour",
        result: {
            id: "mc:flour",
            count: 3
        },
        requiredLevel: 1,
        needSpeed: [35, 75],
        baseActions: 8,
        ingredients: {
            "minecraft:wheat": 1,
        },
        additives: {
        },
        maxAdditives: 1,
        baseMoney: 15,
        baseXp: 20
    },
    "bread_material": {
        name: "mc:bread_material",
        result: {
            id: "mc:bread_material",
            count: 2
        },
        requiredLevel: 4,
        needSpeed: [30, 65],
        baseActions: 9,
        ingredients: {
            "mc:flour": 2,
            "mc:yeast": 1,
            "mc:water_cup": 1,
        },
        additives: {
            "minecraft:egg": 1
        },
        maxAdditives: 1,
        baseMoney: 18,
        baseXp: 22
    },
    "noodle": {
        name: "mc:noodle",
        result: {
            id: "mc:noodle",
            count: 3
        },
        requiredLevel: 3,
        needSpeed: [40, 70],
        baseActions: 9,
        ingredients: {
            "mc:flour": 2,
            "minecraft:egg": 1,
            "mc:water_cup": 1,
        },
        additives: {
            "mc:salt": 1
        },
        maxAdditives: 1,
        baseMoney: 18,
        baseXp: 22
    },
    "pizza_dough": {
        name: "mc:pizza_dough",
        result: "mc:pizza_dough",
        requiredLevel: 7,
        needSpeed: [35, 65],
        baseActions: 9,
        ingredients: {
            "mc:bread_material": 1,
            "mc:ovlive_oil": 1,
        },
        additives: {
        },
        maxAdditives: 0,
        baseMoney: 20,
        baseXp: 24
    },
    "rice_powder": {
        name: "mc:rice_powder",
        result: "mc:rice_powder",
        requiredLevel: 1,
        needSpeed: [35, 75],
        baseActions: 8,
        ingredients: {
            "mc:rice": 1,
        },
        additives: {
        },
        maxAdditives: 1,
        baseMoney: 15,
        baseXp: 20
    },
    "beef_leg": {
        name: "mc:beef_minced_meat",
        result: "mc:beef_minced_meat",
        requiredLevel: 6,
        needSpeed: [35, 75],
        baseActions: 8,
        ingredients: {
            "mc:beef_leg": 1,
        },
        additives: {
        },
        maxAdditives: 1,
        baseMoney: 15,
        baseXp: 20
    },
    "canned_apple_juice": {
        name: "mc:canned_apple_juice",
        result: "mc:canned_apple_juice",
        requiredLevel: 7,
        needSpeed: [30, 70],
        baseActions: 7,
        ingredients: {
            "minecraft:apple": 8,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:can": 1,
        },
        additives: {
            "minecraft:sweet_berries": 1
        },
        maxAdditives: 1,
        baseMoney: 12,
        baseXp: 18
    },
    "tomato_juice": {
        name: "mc:tomato_juice",
        result: "mc:tomato_juice",
        requiredLevel: 8,
        needSpeed: [40, 90],
        baseActions: 9,
        ingredients: {
            "mc:tomato": 6,
            "minecraft:sugar": 2,
            "minecraft:ice": 3,
            "mc:cup": 1,
        },
        additives: {
            "minecraft:honey_bottle": 2,
            "minecraft:glow_berries": 1
        },
        maxAdditives: 2,
        baseMoney: 20,
        baseXp: 25
    },
    "tomato_sauce": {
        name: "mc:tomato_sauce",
        result: "mc:tomato_sauce",
        requiredLevel: 8,
        needSpeed: [40, 90],
        baseActions: 9,
        ingredients: {
            "mc:tomato_juice": 1,
        },
        additives: {
        },
        maxAdditives: 0,
        baseMoney: 20,
        baseXp: 25
    },
    "canned_mikan_juice": {
        name: "mc:canned_mikan_juice",
        result: "mc:canned_mikan_juice",
        requiredLevel: 9,
        needSpeed: [60, 90],
        baseActions: 9,
        ingredients: {
            "mc:mikan": 6,
            "minecraft:sugar": 2,
            "minecraft:ice": 3,
            "mc:can": 1,
        },
        additives: {
            "minecraft:honey_bottle": 2,
            "minecraft:glow_berries": 1
        },
        maxAdditives: 2,
        baseMoney: 20,
        baseXp: 25
    },
    // @ts-ignore TS(1117): An object literal cannot have multiple properties ... Remove this comment to see the full error message
    "canned_glow_berry_juice": {
        name: "mc:canned_glow_berry_juice",
        result: "mc:canned_glow_berry_juice",
        requiredLevel: 11,
        needSpeed: [80, 95],
        baseActions: 10,
        ingredients: {
            "minecraft:glow_berries": 8,
            "minecraft:sugar": 2,
            "minecraft:ice": 2,
            "mc:can": 1,
        },
        additives: {
            "minecraft:sugar": 1
        },
        maxAdditives: 1,
        baseMoney: 25,
        baseXp: 30
    },
    "canned_aoziru": {
        name: "mc:canned_aoziru",
        result: "mc:canned_aoziru",
        requiredLevel: 11,
        needSpeed: [80, 95],
        baseActions: 10,
        ingredients: {
            "mc:water_can": 1,
            "minecraft:apple": 2,
            "minecraft:kelp": 2,
            "minecraft:fern": 2,
        },
        additives: {
            "minecraft:sugar": 1
        },
        maxAdditives: 1,
        baseMoney: 25,
        baseXp: 30
    },
    // Food catalog start
    "mixed_minced": {
        "name": "mc:mixed_minced",
        "result": {
            "id": "mc:mixed_minced",
            "count": 2
        },
        "requiredLevel": 78,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:beef_minced_meat": 1,
            "mc:pork_minced": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 202.2,
        "baseXp": 134.8
    },
    "egg_beaten": {
        "name": "mc:egg_beaten",
        "result": "mc:egg_beaten",
        "requiredLevel": 34,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 7,
        "ingredients": {
            "minecraft:egg": 2
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "fresh_cream": {
        "name": "mc:fresh_cream",
        "result": [
            {
                "id": "mc:fresh_cream",
                "count": 1
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 34,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:milk": 2
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "soy_milk": {
        "name": "mc:soy_milk",
        "result": "mc:soy_milk",
        "requiredLevel": 44,
        "needSpeed": [
            60,
            90
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:soybeans": 2,
            "mc:water_cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 120.6,
        "baseXp": 80.4
    },
    "fish_paste": {
        "name": "mc:fish_paste",
        "result": {
            "id": "mc:fish_paste",
            "count": 2
        },
        "requiredLevel": 85,
        "needSpeed": [
            50,
            80
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:white_fish_fillet": 2,
            "mc:salt": 1,
            "mc:potato_starch": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 219.0,
        "baseXp": 146.0
    },
    "karashi": {
        "name": "mc:karashi",
        "result": [
            {
                "id": "mc:karashi",
                "count": 2
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 61,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:mustard_seed": 2,
            "mc:water_cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "coconut_milk": {
        "name": "mc:coconut_milk",
        "result": {
            "id": "mc:coconut_milk",
            "count": 2
        },
        "requiredLevel": 61,
        "needSpeed": [
            60,
            90
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:coconut": 1,
            "mc:water_cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "buckwheat_flour": {
        "name": "mc:buckwheat_flour",
        "result": "mc:buckwheat_flour",
        "requiredLevel": 34,
        "needSpeed": [
            70,
            100
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:buckwheat": 3
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "shiratamako": {
        "name": "mc:shiratamako",
        "result": "mc:shiratamako",
        "requiredLevel": 34,
        "needSpeed": [
            70,
            100
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:glutinous_rice": 3
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "joshinko": {
        "name": "mc:joshinko",
        "result": "mc:joshinko",
        "requiredLevel": 34,
        "needSpeed": [
            70,
            100
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:rice": 3
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "baking_powder": {
        "name": "mc:baking_powder",
        "result": {
            "id": "mc:baking_powder",
            "count": 3
        },
        "requiredLevel": 78,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:potato_starch": 1,
            "mc:salt": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 202.2,
        "baseXp": 134.8
    },
    "matcha": {
        "name": "mc:matcha",
        "result": "mc:matcha",
        "requiredLevel": 34,
        "needSpeed": [
            80,
            100
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:green_tea_leaves": 2
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "cocoa_powder": {
        "name": "mc:cocoa_powder",
        "result": "mc:cocoa_powder",
        "requiredLevel": 34,
        "needSpeed": [
            70,
            100
        ],
        "baseActions": 7,
        "ingredients": {
            "minecraft:cocoa_beans": 3
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "sesame_paste": {
        "name": "mc:sesame_paste",
        "result": "mc:sesame_paste",
        "requiredLevel": 49,
        "needSpeed": [
            70,
            100
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:roasted_sesame": 2
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 132.6,
        "baseXp": 88.4
    },
    "sesame_oil": {
        "name": "mc:sesame_oil",
        "result": "mc:sesame_oil",
        "requiredLevel": 59,
        "needSpeed": [
            60,
            90
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:roasted_sesame": 3,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 156.6,
        "baseXp": 104.4
    },
    "sansho_powder": {
        "name": "mc:sansho_powder",
        "result": {
            "id": "mc:sansho_powder",
            "count": 2
        },
        "requiredLevel": 34,
        "needSpeed": [
            70,
            100
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:sansho": 2
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "shichimi": {
        "name": "mc:shichimi",
        "result": {
            "id": "mc:shichimi",
            "count": 4
        },
        "requiredLevel": 139,
        "needSpeed": [
            60,
            90
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chili_powder": 1,
            "mc:sansho_powder": 1,
            "mc:roasted_sesame": 1,
            "mc:yuzu_peel": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 348.6,
        "baseXp": 232.4
    },
    "cinnamon_powder": {
        "name": "mc:cinnamon_powder",
        "result": {
            "id": "mc:cinnamon_powder",
            "count": 2
        },
        "requiredLevel": 34,
        "needSpeed": [
            70,
            100
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:cinnamon": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "turmeric_powder": {
        "name": "mc:turmeric_powder",
        "result": {
            "id": "mc:turmeric_powder",
            "count": 2
        },
        "requiredLevel": 34,
        "needSpeed": [
            70,
            100
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:turmeric": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "ponzu": {
        "name": "mc:ponzu",
        "result": {
            "id": "mc:ponzu",
            "count": 3
        },
        "requiredLevel": 83,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:syoyu": 1,
            "mc:yuzu": 1,
            "mc:rice_vinegar": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 214.2,
        "baseXp": 142.8
    },
    "sushi_vinegar": {
        "name": "mc:sushi_vinegar",
        "result": {
            "id": "mc:sushi_vinegar",
            "count": 3
        },
        "requiredLevel": 75,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 195.0,
        "baseXp": 130.0
    },
    "goma_dare": {
        "name": "mc:goma_dare",
        "result": {
            "id": "mc:goma_dare",
            "count": 3
        },
        "requiredLevel": 90,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:sesame_paste": 1,
            "mc:syoyu": 1,
            "mc:rice_vinegar": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 231.0,
        "baseXp": 154.0
    },
    "tartar_sauce": {
        "name": "mc:tartar_sauce",
        "result": {
            "id": "mc:tartar_sauce",
            "count": 2
        },
        "requiredLevel": 108,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:mayonnaise": 1,
            "minecraft:egg": 1,
            "mc:onion_mizin": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 274.2,
        "baseXp": 182.8
    },
    "pesto": {
        "name": "mc:pesto",
        "result": {
            "id": "mc:pesto",
            "count": 2
        },
        "requiredLevel": 139,
        "needSpeed": [
            60,
            90
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:basil": 2,
            "mc:ovlive_oil": 1,
            "mc:parmesan": 1,
            "mc:garlic": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 348.6,
        "baseXp": 232.4
    },
    "honey_mustard": {
        "name": "mc:honey_mustard",
        "result": [
            {
                "id": "mc:honey_mustard",
                "count": 2
            },
            {
                "id": "minecraft:glass_bottle",
                "count": 1
            }
        ],
        "requiredLevel": 78,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 8,
        "ingredients": {
            "minecraft:honey_bottle": 1,
            "mc:karashi": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 202.2,
        "baseXp": 134.8
    },
    "spaghetti_noodle": {
        "name": "mc:spaghetti_noodle",
        "result": {
            "id": "mc:spaghetti_noodle",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            60,
            90
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:flour": 2,
            "minecraft:egg": 1,
            "mc:salt": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "lasagna_sheet": {
        "name": "mc:lasagna_sheet",
        "result": {
            "id": "mc:lasagna_sheet",
            "count": 3
        },
        "requiredLevel": 61,
        "needSpeed": [
            60,
            90
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:flour": 2,
            "minecraft:egg": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "somen_noodle": {
        "name": "mc:somen_noodle",
        "result": [
            {
                "id": "mc:somen_noodle",
                "count": 3
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 91,
        "needSpeed": [
            50,
            80
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:flour": 2,
            "mc:salt": 1,
            "mc:water_cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "rice_noodle": {
        "name": "mc:rice_noodle",
        "result": [
            {
                "id": "mc:rice_noodle",
                "count": 3
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 78,
        "needSpeed": [
            50,
            80
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:joshinko": 2,
            "mc:water_cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 202.2,
        "baseXp": 134.8
    },
    "harusame": {
        "name": "mc:harusame",
        "result": [
            {
                "id": "mc:harusame",
                "count": 3
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 78,
        "needSpeed": [
            50,
            80
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:potato_starch": 2,
            "mc:water_cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 202.2,
        "baseXp": 134.8
    },
    "gyoza_wrapper": {
        "name": "mc:gyoza_wrapper",
        "result": [
            {
                "id": "mc:gyoza_wrapper",
                "count": 6
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 61,
        "needSpeed": [
            50,
            80
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:flour": 2,
            "mc:water_cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "cookie_dough": {
        "name": "mc:cookie_dough",
        "result": {
            "id": "mc:cookie_dough",
            "count": 4
        },
        "requiredLevel": 72,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:flour": 2,
            "mc:butter": 1,
            "minecraft:sugar": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 187.8,
        "baseXp": 125.2
    },
    "pancake_batter": {
        "name": "mc:pancake_batter",
        "result": {
            "id": "mc:pancake_batter",
            "count": 3
        },
        "requiredLevel": 88,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:flour": 2,
            "minecraft:egg": 1,
            "mc:milk": 1,
            "mc:baking_powder": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "naan_dough": {
        "name": "mc:naan_dough",
        "result": {
            "id": "mc:naan_dough",
            "count": 2
        },
        "requiredLevel": 108,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:flour": 2,
            "mc:yogurt": 1,
            "mc:yeast": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 274.2,
        "baseXp": 182.8
    },
    "dumpling_filling": {
        "name": "mc:dumpling_filling",
        "result": {
            "id": "mc:dumpling_filling",
            "count": 3
        },
        "requiredLevel": 139,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pork_minced": 1,
            "mc:cabbage_chopped": 1,
            "mc:nira": 1,
            "mc:garlic_mizin": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 348.6,
        "baseXp": 232.4
    },
    "sushi_rice": {
        "name": "mc:sushi_rice",
        "result": {
            "id": "mc:sushi_rice",
            "count": 2
        },
        "requiredLevel": 76,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:sushi_vinegar": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 197.4,
        "baseXp": 131.6
    },
    "mashed_sweet_potato": {
        "name": "mc:mashed_sweet_potato",
        "result": {
            "id": "mc:mashed_sweet_potato",
            "count": 2
        },
        "requiredLevel": 54,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:sweet_potato": 2,
            "mc:butter": 1,
            "minecraft:sugar": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "chestnut_paste": {
        "name": "mc:chestnut_paste",
        "result": {
            "id": "mc:chestnut_paste",
            "count": 2
        },
        "requiredLevel": 54,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:chestnut": 3,
            "minecraft:sugar": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "whipped_matcha_cream": {
        "name": "mc:whipped_matcha_cream",
        "result": {
            "id": "mc:whipped_matcha_cream",
            "count": 2
        },
        "requiredLevel": 108,
        "needSpeed": [
            50,
            80
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:matcha": 1,
            "minecraft:sugar": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 274.2,
        "baseXp": 182.8
    },
    "chili_powder": {
        "name": "mc:chili_powder",
        "result": {
            "id": "mc:chili_powder",
            "count": 2
        },
        "requiredLevel": 34,
        "needSpeed": [
            70,
            100
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:chili_pepper": 2
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "sesame_seed_powder": {
        "name": "mc:sesame_seed_powder",
        "result": {
            "id": "mc:sesame_seed_powder",
            "count": 2
        },
        "requiredLevel": 49,
        "needSpeed": [
            60,
            90
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:roasted_sesame": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 132.6,
        "baseXp": 88.4
    },
    "peanut_butter": {
        "name": "mc:peanut_butter",
        "result": {
            "id": "mc:peanut_butter",
            "count": 2
        },
        "requiredLevel": 61,
        "needSpeed": [
            70,
            100
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:peanut": 3,
            "mc:salt": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "tempura_batter": {
        "name": "mc:tempura_batter",
        "result": [
            {
                "id": "mc:tempura_batter",
                "count": 3
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 86,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "mc:water_cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 221.4,
        "baseXp": 147.6
    },
    "mayonnaise": {
        "name": "mc:mayonnaise",
        "result": {
            "id": "mc:mayonnaise",
            "count": 3
        },
        "requiredLevel": 62,
        "needSpeed": [
            60,
            90
        ],
        "baseActions": 9,
        "ingredients": {
            "minecraft:egg": 1,
            "mc:vinegar": 1,
            "mc:food_oil": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "mashed_potato": {
        "name": "mc:mashed_potato",
        "result": {
            "id": "mc:mashed_potato",
            "count": 2
        },
        "requiredLevel": 91,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 9,
        "ingredients": {
            "minecraft:baked_potato": 2,
            "mc:butter": 1,
            "mc:milk": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "potato_starch": {
        "name": "mc:potato_starch",
        "result": [
            {
                "id": "mc:potato_starch",
                "count": 2
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 61,
        "needSpeed": [
            70,
            100
        ],
        "baseActions": 8,
        "ingredients": {
            "minecraft:potato": 3,
            "mc:water_cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "corn_starch": {
        "name": "mc:corn_starch",
        "result": [
            {
                "id": "mc:corn_starch",
                "count": 2
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 61,
        "needSpeed": [
            70,
            100
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:sweet_corn": 3,
            "mc:water_cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "udon_noodle": {
        "name": "mc:udon_noodle",
        "result": [
            {
                "id": "mc:udon_noodle",
                "count": 3
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 91,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:flour": 3,
            "mc:salt": 1,
            "mc:water_cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "soba_noodle": {
        "name": "mc:soba_noodle",
        "result": [
            {
                "id": "mc:soba_noodle",
                "count": 3
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 108,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:buckwheat_flour": 2,
            "mc:flour": 1,
            "mc:water_cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 274.2,
        "baseXp": 182.8
    },
    "tortilla_dough": {
        "name": "mc:tortilla_dough",
        "result": [
            {
                "id": "mc:tortilla_dough",
                "count": 3
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 48,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:flour": 2,
            "mc:food_oil": 1,
            "mc:water_cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 130.2,
        "baseXp": 86.8
    },
    "pie_dough": {
        "name": "mc:pie_dough",
        "result": [
            {
                "id": "mc:pie_dough",
                "count": 3
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:flour": 2,
            "mc:butter": 2,
            "mc:water_cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "whipped_cream": {
        "name": "mc:whipped_cream",
        "result": {
            "id": "mc:whipped_cream",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            70,
            100
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "cocoa_paste": {
        "name": "mc:cocoa_paste",
        "result": "mc:cocoa_paste",
        "requiredLevel": 34,
        "needSpeed": [
            70,
            90
        ],
        "baseActions": 7,
        "ingredients": {
            "minecraft:cocoa_beans": 3
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "cocoa_butter": {
        "name": "mc:cocoa_butter",
        "result": "mc:cocoa_butter",
        "requiredLevel": 34,
        "needSpeed": [
            60,
            80
        ],
        "baseActions": 7,
        "ingredients": {
            "minecraft:cocoa_beans": 3
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "cornmeal": {
        "name": "mc:cornmeal",
        "result": {
            "id": "mc:cornmeal",
            "count": 2
        },
        "requiredLevel": 34,
        "needSpeed": [
            80,
            100
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:sweet_corn": 2
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "mustard": {
        "name": "mc:mustard",
        "result": {
            "id": "mc:mustard",
            "count": 3
        },
        "requiredLevel": 128,
        "needSpeed": [
            60,
            80
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:mustard_seed": 2,
            "mc:rice_vinegar": 1,
            "mc:salt": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "thousand_dressing": {
        "name": "mc:thousand_dressing",
        "result": {
            "id": "mc:thousand_dressing",
            "count": 3
        },
        "requiredLevel": 144,
        "needSpeed": [
            40,
            60
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:mayonnaise": 1,
            "mc:tomato_catsup": 1,
            "mc:pickles": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "penne": {
        "name": "mc:penne",
        "result": {
            "id": "mc:penne",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            50,
            80
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:flour": 2,
            "minecraft:egg": 1,
            "mc:salt": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "green_curry_paste": {
        "name": "mc:green_curry_paste",
        "result": {
            "id": "mc:green_curry_paste",
            "count": 3
        },
        "requiredLevel": 121,
        "needSpeed": [
            60,
            90
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chili_pepper": 2,
            "mc:lemongrass": 1,
            "mc:garlic": 1,
            "mc:cilantro": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 305.4,
        "baseXp": 203.6
    },
    "red_curry_paste": {
        "name": "mc:red_curry_paste",
        "result": {
            "id": "mc:red_curry_paste",
            "count": 3
        },
        "requiredLevel": 121,
        "needSpeed": [
            60,
            90
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chili_pepper": 3,
            "mc:lemongrass": 1,
            "mc:garlic": 1,
            "mc:onion": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 305.4,
        "baseXp": 203.6
    },
    "liver_pate": {
        "name": "mc:liver_pate",
        "result": {
            "id": "mc:liver_pate",
            "count": 3
        },
        "requiredLevel": 108,
        "needSpeed": [
            50,
            80
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:liver": 1,
            "mc:butter": 1,
            "mc:onion_mizin": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 274.2,
        "baseXp": 182.8
    },
    "hoisin_peanut_sauce": {
        "name": "mc:hoisin_peanut_sauce",
        "result": {
            "id": "mc:hoisin_peanut_sauce",
            "count": 3
        },
        "requiredLevel": 139,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:peanut_butter": 1,
            "mc:syoyu": 1,
            "mc:lime": 1,
            "minecraft:sugar": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 348.6,
        "baseXp": 232.4
    },
    "sambal": {
        "name": "mc:sambal",
        "result": {
            "id": "mc:sambal",
            "count": 3
        },
        "requiredLevel": 121,
        "needSpeed": [
            50,
            80
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chili_pepper": 3,
            "mc:garlic": 1,
            "mc:lime": 1,
            "mc:salt": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 305.4,
        "baseXp": 203.6
    },
    "chickpea_flour": {
        "name": "mc:chickpea_flour",
        "result": {
            "id": "mc:chickpea_flour",
            "count": 2
        },
        "requiredLevel": 34,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:chickpeas": 3
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "coconut_chutney": {
        "name": "mc:coconut_chutney",
        "result": {
            "id": "mc:coconut_chutney",
            "count": 3
        },
        "requiredLevel": 121,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:coconut": 1,
            "mc:chili_pepper": 1,
            "mc:mustard_seed": 1,
            "mc:salt": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 305.4,
        "baseXp": 203.6
    },
    "fettuccine": {
        "name": "mc:fettuccine",
        "result": {
            "id": "mc:fettuccine",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            50,
            80
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:flour": 2,
            "minecraft:egg": 1,
            "mc:salt": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "linguine": {
        "name": "mc:linguine",
        "result": {
            "id": "mc:linguine",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            50,
            80
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:flour": 2,
            "mc:salt": 1,
            "mc:water_cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "horenso_gomaae": {
        "name": "mc:horenso_gomaae",
        "result": {
            "id": "mc:horenso_gomaae",
            "count": 2
        },
        "requiredLevel": 107,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spinach_chopped": 1,
            "mc:sesame_seed_powder": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 271.8,
        "baseXp": 181.2
    },
    "ingen_gomaae": {
        "name": "mc:ingen_gomaae",
        "result": {
            "id": "mc:ingen_gomaae",
            "count": 2
        },
        "requiredLevel": 107,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:green_beans": 2,
            "mc:sesame_seed_powder": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 271.8,
        "baseXp": 181.2
    },
    "sunomono": {
        "name": "mc:sunomono",
        "result": {
            "id": "mc:sunomono",
            "count": 2
        },
        "requiredLevel": 102,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cucumber_slice": 1,
            "mc:wakame": 1,
            "mc:sweet_vinegar": 1,
            "minecraft:bowl": 1
        },
        "additives": {
            "mc:roasted_sesame": 1,
            "mc:shirasu": 1
        },
        "maxAdditives": 2,
        "baseMoney": 259.8,
        "baseXp": 173.2
    },
    "potato_salad": {
        "name": "mc:potato_salad",
        "result": {
            "id": "mc:potato_salad",
            "count": 2
        },
        "requiredLevel": 139,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:mashed_potato": 1,
            "mc:cucumber_slice": 1,
            "mc:ham": 1,
            "mc:mayonnaise": 1,
            "minecraft:carrot": 1,
            "mc:plate": 1
        },
        "additives": {
            "mc:pepper": 1
        },
        "maxAdditives": 1,
        "baseMoney": 348.6,
        "baseXp": 232.4
    },
    "macaroni_salad": {
        "name": "mc:macaroni_salad",
        "result": {
            "id": "mc:macaroni_salad",
            "count": 2
        },
        "requiredLevel": 119,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:macaroni": 1,
            "mc:cucumber_slice": 1,
            "mc:ham": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        },
        "additives": {
            "mc:pepper": 1
        },
        "maxAdditives": 1,
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "tamago_salad": {
        "name": "mc:tamago_salad",
        "result": {
            "id": "mc:tamago_salad",
            "count": 2
        },
        "requiredLevel": 79,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:boiled_egg": 2,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        },
        "additives": {
            "mc:pepper": 1,
            "mc:parsley": 1
        },
        "maxAdditives": 2,
        "baseMoney": 204.6,
        "baseXp": 136.4
    },
    "harusame_salad": {
        "name": "mc:harusame_salad",
        "result": {
            "id": "mc:harusame_salad",
            "count": 2
        },
        "requiredLevel": 146,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:harusame": 1,
            "mc:cucumber_slice": 1,
            "mc:ham": 1,
            "mc:sweet_vinegar": 1,
            "mc:sesame_oil": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "coleslaw": {
        "name": "mc:coleslaw",
        "result": {
            "id": "mc:coleslaw",
            "count": 2
        },
        "requiredLevel": 102,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cabbage_shredded": 1,
            "minecraft:carrot": 1,
            "mc:mayonnaise": 1,
            "mc:vinegar": 1,
            "mc:plate": 1
        },
        "additives": {
            "mc:sweet_corn": 1
        },
        "maxAdditives": 1,
        "baseMoney": 259.8,
        "baseXp": 173.2
    },
    "okura_natto": {
        "name": "mc:okura_natto",
        "result": "mc:okura_natto",
        "requiredLevel": 78,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:okra": 2,
            "mc:natto": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 202.2,
        "baseXp": 134.8
    },
    "moyashi_namul": {
        "name": "mc:moyashi_namul",
        "result": {
            "id": "mc:moyashi_namul",
            "count": 2
        },
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bean_sprouts": 1,
            "mc:sesame_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "additives": {
            "mc:roasted_sesame": 1,
            "mc:garlic_mizin": 1
        },
        "maxAdditives": 2,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "shira_ae": {
        "name": "mc:shira_ae",
        "result": {
            "id": "mc:shira_ae",
            "count": 2
        },
        "requiredLevel": 126,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tofu": 1,
            "mc:spinach_chopped": 1,
            "minecraft:carrot": 1,
            "mc:sesame_paste": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 317.4,
        "baseXp": 211.6
    },
    "hiyajiru": {
        "name": "mc:hiyajiru",
        "result": {
            "id": "mc:hiyajiru",
            "count": 2
        },
        "requiredLevel": 173,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:miso": 1,
            "mc:blue_fish_fillet": 1,
            "mc:tofu": 1,
            "mc:cucumber": 1,
            "mc:roasted_sesame": 1,
            "mc:cooked_rice": 1,
            "minecraft:bowl": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 430.2,
        "baseXp": 286.8
    },
    "black_chocolate": {
        "name": "mc:black_chocolate",
        "result": {
            "id": "mc:black_chocolate",
            "count": 3
        },
        "requiredLevel": 58,
        "needSpeed": [
            60,
            80
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:cocoa_paste": 2,
            "minecraft:sugar": 1
        },
        "additives": {
            "mc:cocoa_butter": 1
        },
        "maxAdditives": 1,
        "baseMoney": 154.2,
        "baseXp": 102.8
    },
    "milk_chocolate": {
        "name": "mc:milk_chocolate",
        "result": {
            "id": "mc:milk_chocolate",
            "count": 3
        },
        "requiredLevel": 71,
        "needSpeed": [
            60,
            80
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "minecraft:milk_bucket": 1
        },
        "additives": {
            "mc:vanilla": 1
        },
        "maxAdditives": 1,
        "baseMoney": 185.4,
        "baseXp": 123.6
    },
    "white_chocolate": {
        "name": "mc:white_chocolate",
        "result": {
            "id": "mc:white_chocolate",
            "count": 3
        },
        "requiredLevel": 75,
        "needSpeed": [
            60,
            80
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cocoa_butter": 2,
            "minecraft:sugar": 1,
            "minecraft:milk_bucket": 1
        },
        "additives": {
            "mc:vanilla": 1
        },
        "maxAdditives": 1,
        "baseMoney": 195.0,
        "baseXp": 130.0
    },
    "cotton_candy": {
        "name": "mc:cotton_candy",
        "result": "mc:cotton_candy",
        "requiredLevel": 35,
        "needSpeed": [
            80,
            100
        ],
        "baseActions": 8,
        "ingredients": {
            "minecraft:sugar": 2,
            "minecraft:stick": 2
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 99.0,
        "baseXp": 66.0
    },
    "apple_juice": {
        "name": "mc:apple_juice",
        "result": "mc:apple_juice",
        "requiredLevel": 31,
        "needSpeed": [
            60,
            80
        ],
        "baseActions": 8,
        "ingredients": {
            "minecraft:apple": 2,
            "mc:cup": 1
        },
        "additives": {
            "mc:lemon_juice": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "mikan_juice": {
        "name": "mc:mikan_juice",
        "result": "mc:mikan_juice",
        "requiredLevel": 31,
        "needSpeed": [
            60,
            80
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:mikan": 3,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "sweet_berry_juice": {
        "name": "mc:sweet_berry_juice",
        "result": "mc:sweet_berry_juice",
        "requiredLevel": 31,
        "needSpeed": [
            60,
            80
        ],
        "baseActions": 8,
        "ingredients": {
            "minecraft:sweet_berries": 3,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "glow_berry_juice": {
        "name": "mc:glow_berry_juice",
        "result": "mc:glow_berry_juice",
        "requiredLevel": 31,
        "needSpeed": [
            60,
            80
        ],
        "baseActions": 8,
        "ingredients": {
            "minecraft:glow_berries": 3,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "aoziru": {
        "name": "mc:aoziru",
        "result": "mc:aoziru",
        "requiredLevel": 36,
        "needSpeed": [
            70,
            90
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:komatsuna": 3,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "minecraft:apple": 1
        },
        "maxAdditives": 2,
        "baseMoney": 101.4,
        "baseXp": 67.6
    },
    "melon_soda": {
        "name": "mc:melon_soda",
        "result": "mc:melon_soda",
        "requiredLevel": 81,
        "needSpeed": [
            50,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:melon_slice": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {
            "mc:softcream": 1,
            "mc:cherry": 1
        },
        "maxAdditives": 2,
        "baseMoney": 209.4,
        "baseXp": 139.6
    },
    "fruit_strawberry_juice": {
        "name": "mc:fruit_strawberry_juice",
        "result": "mc:fruit_strawberry_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:straw_berry": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_strawberry_smoothie": {
        "name": "mc:fruit_strawberry_smoothie",
        "result": "mc:fruit_strawberry_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:straw_berry": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_strawberry_milk": {
        "name": "mc:fruit_strawberry_milk",
        "result": "mc:fruit_strawberry_milk",
        "requiredLevel": 60,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:straw_berry": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 159.0,
        "baseXp": 106.0
    },
    "fruit_strawberry_jelly": {
        "name": "mc:fruit_strawberry_jelly",
        "result": {
            "id": "mc:fruit_strawberry_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:straw_berry": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_strawberry_mousse": {
        "name": "mc:fruit_strawberry_mousse",
        "result": {
            "id": "mc:fruit_strawberry_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:straw_berry": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_strawberry_parfait": {
        "name": "mc:fruit_strawberry_parfait",
        "result": "mc:fruit_strawberry_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:straw_berry": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_strawberry_shortcake": {
        "name": "mc:fruit_strawberry_shortcake",
        "result": {
            "id": "mc:fruit_strawberry_shortcake",
            "count": 4
        },
        "requiredLevel": 106,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:straw_berry": 2,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 269.4,
        "baseXp": 179.6
    },
    "fruit_strawberry_lemonade": {
        "name": "mc:fruit_strawberry_lemonade",
        "result": "mc:fruit_strawberry_lemonade",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:straw_berry": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fruit_mikan_jelly": {
        "name": "mc:fruit_mikan_jelly",
        "result": {
            "id": "mc:fruit_mikan_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:mikan": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_mikan_parfait": {
        "name": "mc:fruit_mikan_parfait",
        "result": "mc:fruit_mikan_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mikan": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_mikan_smoothie": {
        "name": "mc:fruit_mikan_smoothie",
        "result": "mc:fruit_mikan_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mikan": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_mikan_milk": {
        "name": "mc:fruit_mikan_milk",
        "result": "mc:fruit_mikan_milk",
        "requiredLevel": 60,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:mikan": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 159.0,
        "baseXp": 106.0
    },
    "fruit_mikan_mousse": {
        "name": "mc:fruit_mikan_mousse",
        "result": {
            "id": "mc:fruit_mikan_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mikan": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_mikan_lemonade": {
        "name": "mc:fruit_mikan_lemonade",
        "result": "mc:fruit_mikan_lemonade",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mikan": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fruit_pineapple_juice": {
        "name": "mc:fruit_pineapple_juice",
        "result": "mc:fruit_pineapple_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:pineapple": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_pineapple_smoothie": {
        "name": "mc:fruit_pineapple_smoothie",
        "result": "mc:fruit_pineapple_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pineapple": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_pineapple_jelly": {
        "name": "mc:fruit_pineapple_jelly",
        "result": {
            "id": "mc:fruit_pineapple_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pineapple": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_pineapple_parfait": {
        "name": "mc:fruit_pineapple_parfait",
        "result": "mc:fruit_pineapple_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pineapple": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_pineapple_soda": {
        "name": "mc:fruit_pineapple_soda",
        "result": "mc:fruit_pineapple_soda",
        "requiredLevel": 67,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pineapple": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:ice": 1
        },
        "maxAdditives": 1,
        "baseMoney": 175.8,
        "baseXp": 117.2
    },
    "fruit_pineapple_squash": {
        "name": "mc:fruit_pineapple_squash",
        "result": "mc:fruit_pineapple_squash",
        "requiredLevel": 67,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pineapple": 1,
            "mc:soda": 1,
            "minecraft:honey_bottle": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:ice": 1
        },
        "maxAdditives": 1,
        "baseMoney": 175.8,
        "baseXp": 117.2
    },
    "fruit_pineapple_mousse": {
        "name": "mc:fruit_pineapple_mousse",
        "result": {
            "id": "mc:fruit_pineapple_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pineapple": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_pineapple_lemonade": {
        "name": "mc:fruit_pineapple_lemonade",
        "result": "mc:fruit_pineapple_lemonade",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pineapple": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fruit_apple_smoothie": {
        "name": "mc:fruit_apple_smoothie",
        "result": "mc:fruit_apple_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:apple": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_apple_jelly": {
        "name": "mc:fruit_apple_jelly",
        "result": {
            "id": "mc:fruit_apple_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:apple": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_apple_milk": {
        "name": "mc:fruit_apple_milk",
        "result": "mc:fruit_apple_milk",
        "requiredLevel": 60,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:apple": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 159.0,
        "baseXp": 106.0
    },
    "fruit_apple_mousse": {
        "name": "mc:fruit_apple_mousse",
        "result": {
            "id": "mc:fruit_apple_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:apple": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_apple_parfait": {
        "name": "mc:fruit_apple_parfait",
        "result": "mc:fruit_apple_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:apple": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_melon_juice": {
        "name": "mc:fruit_melon_juice",
        "result": "mc:fruit_melon_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "minecraft:melon_slice": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_melon_smoothie": {
        "name": "mc:fruit_melon_smoothie",
        "result": "mc:fruit_melon_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:melon_slice": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_melon_parfait": {
        "name": "mc:fruit_melon_parfait",
        "result": "mc:fruit_melon_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:melon_slice": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_melon_shortcake": {
        "name": "mc:fruit_melon_shortcake",
        "result": {
            "id": "mc:fruit_melon_shortcake",
            "count": 4
        },
        "requiredLevel": 106,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:melon_slice": 2,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 269.4,
        "baseXp": 179.6
    },
    "fruit_melon_jelly": {
        "name": "mc:fruit_melon_jelly",
        "result": {
            "id": "mc:fruit_melon_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:melon_slice": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_melon_milk": {
        "name": "mc:fruit_melon_milk",
        "result": "mc:fruit_melon_milk",
        "requiredLevel": 60,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:melon_slice": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 159.0,
        "baseXp": 106.0
    },
    "fruit_melon_mousse": {
        "name": "mc:fruit_melon_mousse",
        "result": {
            "id": "mc:fruit_melon_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:melon_slice": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_lemon_juice": {
        "name": "mc:fruit_lemon_juice",
        "result": "mc:fruit_lemon_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:lemon": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_lemon_lemonade": {
        "name": "mc:fruit_lemon_lemonade",
        "result": "mc:fruit_lemon_lemonade",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lemon": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fruit_lemon_squash": {
        "name": "mc:fruit_lemon_squash",
        "result": "mc:fruit_lemon_squash",
        "requiredLevel": 67,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:lemon": 1,
            "mc:soda": 1,
            "minecraft:honey_bottle": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:ice": 1
        },
        "maxAdditives": 1,
        "baseMoney": 175.8,
        "baseXp": 117.2
    },
    "fruit_lemon_jelly": {
        "name": "mc:fruit_lemon_jelly",
        "result": {
            "id": "mc:fruit_lemon_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:lemon": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_lemon_mousse": {
        "name": "mc:fruit_lemon_mousse",
        "result": {
            "id": "mc:fruit_lemon_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lemon": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_lemon_soda": {
        "name": "mc:fruit_lemon_soda",
        "result": "mc:fruit_lemon_soda",
        "requiredLevel": 67,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:lemon": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:ice": 1
        },
        "maxAdditives": 1,
        "baseMoney": 175.8,
        "baseXp": 117.2
    },
    "fruit_lemon_parfait": {
        "name": "mc:fruit_lemon_parfait",
        "result": "mc:fruit_lemon_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lemon": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_lemon_shortcake": {
        "name": "mc:fruit_lemon_shortcake",
        "result": {
            "id": "mc:fruit_lemon_shortcake",
            "count": 4
        },
        "requiredLevel": 106,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:lemon": 2,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 269.4,
        "baseXp": 179.6
    },
    "fruit_lime_lemonade": {
        "name": "mc:fruit_lime_lemonade",
        "result": "mc:fruit_lime_lemonade",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lime": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fruit_lime_squash": {
        "name": "mc:fruit_lime_squash",
        "result": "mc:fruit_lime_squash",
        "requiredLevel": 67,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:lime": 1,
            "mc:soda": 1,
            "minecraft:honey_bottle": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:ice": 1
        },
        "maxAdditives": 1,
        "baseMoney": 175.8,
        "baseXp": 117.2
    },
    "fruit_lime_jelly": {
        "name": "mc:fruit_lime_jelly",
        "result": {
            "id": "mc:fruit_lime_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:lime": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_lime_juice": {
        "name": "mc:fruit_lime_juice",
        "result": "mc:fruit_lime_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:lime": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_lime_smoothie": {
        "name": "mc:fruit_lime_smoothie",
        "result": "mc:fruit_lime_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lime": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_lime_mousse": {
        "name": "mc:fruit_lime_mousse",
        "result": {
            "id": "mc:fruit_lime_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lime": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_yuzu_jelly": {
        "name": "mc:fruit_yuzu_jelly",
        "result": {
            "id": "mc:fruit_yuzu_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:yuzu": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_yuzu_lemonade": {
        "name": "mc:fruit_yuzu_lemonade",
        "result": "mc:fruit_yuzu_lemonade",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:yuzu": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fruit_yuzu_juice": {
        "name": "mc:fruit_yuzu_juice",
        "result": "mc:fruit_yuzu_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:yuzu": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_yuzu_squash": {
        "name": "mc:fruit_yuzu_squash",
        "result": "mc:fruit_yuzu_squash",
        "requiredLevel": 67,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:yuzu": 1,
            "mc:soda": 1,
            "minecraft:honey_bottle": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:ice": 1
        },
        "maxAdditives": 1,
        "baseMoney": 175.8,
        "baseXp": 117.2
    },
    "fruit_ume_jelly": {
        "name": "mc:fruit_ume_jelly",
        "result": {
            "id": "mc:fruit_ume_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:ume": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_ume_soda": {
        "name": "mc:fruit_ume_soda",
        "result": "mc:fruit_ume_soda",
        "requiredLevel": 67,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:ume": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:ice": 1
        },
        "maxAdditives": 1,
        "baseMoney": 175.8,
        "baseXp": 117.2
    },
    "fruit_ume_juice": {
        "name": "mc:fruit_ume_juice",
        "result": "mc:fruit_ume_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:ume": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_ume_lemonade": {
        "name": "mc:fruit_ume_lemonade",
        "result": "mc:fruit_ume_lemonade",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:ume": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fruit_peach_juice": {
        "name": "mc:fruit_peach_juice",
        "result": "mc:fruit_peach_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:peach": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_peach_smoothie": {
        "name": "mc:fruit_peach_smoothie",
        "result": "mc:fruit_peach_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:peach": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_peach_jelly": {
        "name": "mc:fruit_peach_jelly",
        "result": {
            "id": "mc:fruit_peach_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:peach": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_peach_parfait": {
        "name": "mc:fruit_peach_parfait",
        "result": "mc:fruit_peach_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:peach": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_peach_shortcake": {
        "name": "mc:fruit_peach_shortcake",
        "result": {
            "id": "mc:fruit_peach_shortcake",
            "count": 4
        },
        "requiredLevel": 106,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:peach": 2,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 269.4,
        "baseXp": 179.6
    },
    "fruit_peach_mousse": {
        "name": "mc:fruit_peach_mousse",
        "result": {
            "id": "mc:fruit_peach_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:peach": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_peach_milk": {
        "name": "mc:fruit_peach_milk",
        "result": "mc:fruit_peach_milk",
        "requiredLevel": 60,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:peach": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 159.0,
        "baseXp": 106.0
    },
    "fruit_peach_lemonade": {
        "name": "mc:fruit_peach_lemonade",
        "result": "mc:fruit_peach_lemonade",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:peach": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fruit_grape_juice": {
        "name": "mc:fruit_grape_juice",
        "result": "mc:fruit_grape_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:grape": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_grape_smoothie": {
        "name": "mc:fruit_grape_smoothie",
        "result": "mc:fruit_grape_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:grape": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_grape_jelly": {
        "name": "mc:fruit_grape_jelly",
        "result": {
            "id": "mc:fruit_grape_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:grape": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_grape_parfait": {
        "name": "mc:fruit_grape_parfait",
        "result": "mc:fruit_grape_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:grape": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_grape_squash": {
        "name": "mc:fruit_grape_squash",
        "result": "mc:fruit_grape_squash",
        "requiredLevel": 67,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:grape": 1,
            "mc:soda": 1,
            "minecraft:honey_bottle": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:ice": 1
        },
        "maxAdditives": 1,
        "baseMoney": 175.8,
        "baseXp": 117.2
    },
    "fruit_grape_mousse": {
        "name": "mc:fruit_grape_mousse",
        "result": {
            "id": "mc:fruit_grape_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:grape": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_grape_milk": {
        "name": "mc:fruit_grape_milk",
        "result": "mc:fruit_grape_milk",
        "requiredLevel": 60,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:grape": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 159.0,
        "baseXp": 106.0
    },
    "fruit_banana_juice": {
        "name": "mc:fruit_banana_juice",
        "result": "mc:fruit_banana_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:banana": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_banana_smoothie": {
        "name": "mc:fruit_banana_smoothie",
        "result": "mc:fruit_banana_smoothie",
        "requiredLevel": 84,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:banana": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1
        },
        "maxAdditives": 1,
        "baseMoney": 216.6,
        "baseXp": 144.4
    },
    "fruit_banana_milk": {
        "name": "mc:fruit_banana_milk",
        "result": "mc:fruit_banana_milk",
        "requiredLevel": 60,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:banana": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 159.0,
        "baseXp": 106.0
    },
    "fruit_banana_parfait": {
        "name": "mc:fruit_banana_parfait",
        "result": "mc:fruit_banana_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:banana": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_banana_soda": {
        "name": "mc:fruit_banana_soda",
        "result": "mc:fruit_banana_soda",
        "requiredLevel": 67,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:banana": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:ice": 1
        },
        "maxAdditives": 1,
        "baseMoney": 175.8,
        "baseXp": 117.2
    },
    "fruit_banana_shortcake": {
        "name": "mc:fruit_banana_shortcake",
        "result": {
            "id": "mc:fruit_banana_shortcake",
            "count": 4
        },
        "requiredLevel": 106,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:banana": 2,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 269.4,
        "baseXp": 179.6
    },
    "fruit_banana_jelly": {
        "name": "mc:fruit_banana_jelly",
        "result": {
            "id": "mc:fruit_banana_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:banana": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_coconut_juice": {
        "name": "mc:fruit_coconut_juice",
        "result": "mc:fruit_coconut_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:coconut": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_coconut_smoothie": {
        "name": "mc:fruit_coconut_smoothie",
        "result": "mc:fruit_coconut_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:coconut": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_coconut_jelly": {
        "name": "mc:fruit_coconut_jelly",
        "result": {
            "id": "mc:fruit_coconut_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:coconut": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_coconut_parfait": {
        "name": "mc:fruit_coconut_parfait",
        "result": "mc:fruit_coconut_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:coconut": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_coconut_shortcake": {
        "name": "mc:fruit_coconut_shortcake",
        "result": {
            "id": "mc:fruit_coconut_shortcake",
            "count": 4
        },
        "requiredLevel": 106,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:coconut": 2,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 269.4,
        "baseXp": 179.6
    },
    "fruit_mango_juice": {
        "name": "mc:fruit_mango_juice",
        "result": "mc:fruit_mango_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:mango": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_mango_smoothie": {
        "name": "mc:fruit_mango_smoothie",
        "result": "mc:fruit_mango_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mango": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_mango_mousse": {
        "name": "mc:fruit_mango_mousse",
        "result": {
            "id": "mc:fruit_mango_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mango": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_mango_parfait": {
        "name": "mc:fruit_mango_parfait",
        "result": "mc:fruit_mango_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mango": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_mango_milk": {
        "name": "mc:fruit_mango_milk",
        "result": "mc:fruit_mango_milk",
        "requiredLevel": 60,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:mango": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 159.0,
        "baseXp": 106.0
    },
    "fruit_mango_lemonade": {
        "name": "mc:fruit_mango_lemonade",
        "result": "mc:fruit_mango_lemonade",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mango": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fruit_mango_jelly": {
        "name": "mc:fruit_mango_jelly",
        "result": {
            "id": "mc:fruit_mango_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:mango": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_mango_shortcake": {
        "name": "mc:fruit_mango_shortcake",
        "result": {
            "id": "mc:fruit_mango_shortcake",
            "count": 4
        },
        "requiredLevel": 106,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:mango": 2,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 269.4,
        "baseXp": 179.6
    },
    "fruit_kiwi_juice": {
        "name": "mc:fruit_kiwi_juice",
        "result": "mc:fruit_kiwi_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:kiwi": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_kiwi_smoothie": {
        "name": "mc:fruit_kiwi_smoothie",
        "result": "mc:fruit_kiwi_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:kiwi": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_kiwi_jelly": {
        "name": "mc:fruit_kiwi_jelly",
        "result": {
            "id": "mc:fruit_kiwi_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:kiwi": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_kiwi_parfait": {
        "name": "mc:fruit_kiwi_parfait",
        "result": "mc:fruit_kiwi_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:kiwi": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_kiwi_mousse": {
        "name": "mc:fruit_kiwi_mousse",
        "result": {
            "id": "mc:fruit_kiwi_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:kiwi": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_kiwi_lemonade": {
        "name": "mc:fruit_kiwi_lemonade",
        "result": "mc:fruit_kiwi_lemonade",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:kiwi": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fruit_cherry_juice": {
        "name": "mc:fruit_cherry_juice",
        "result": "mc:fruit_cherry_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:cherry": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_cherry_jelly": {
        "name": "mc:fruit_cherry_jelly",
        "result": {
            "id": "mc:fruit_cherry_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:cherry": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_cherry_parfait": {
        "name": "mc:fruit_cherry_parfait",
        "result": "mc:fruit_cherry_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cherry": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_cherry_smoothie": {
        "name": "mc:fruit_cherry_smoothie",
        "result": "mc:fruit_cherry_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cherry": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_cherry_mousse": {
        "name": "mc:fruit_cherry_mousse",
        "result": {
            "id": "mc:fruit_cherry_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cherry": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_cherry_shortcake": {
        "name": "mc:fruit_cherry_shortcake",
        "result": {
            "id": "mc:fruit_cherry_shortcake",
            "count": 4
        },
        "requiredLevel": 106,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:cherry": 2,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 269.4,
        "baseXp": 179.6
    },
    "fruit_blueberry_juice": {
        "name": "mc:fruit_blueberry_juice",
        "result": "mc:fruit_blueberry_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:blueberry": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_blueberry_smoothie": {
        "name": "mc:fruit_blueberry_smoothie",
        "result": "mc:fruit_blueberry_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:blueberry": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_blueberry_parfait": {
        "name": "mc:fruit_blueberry_parfait",
        "result": "mc:fruit_blueberry_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:blueberry": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_blueberry_mousse": {
        "name": "mc:fruit_blueberry_mousse",
        "result": {
            "id": "mc:fruit_blueberry_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:blueberry": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_blueberry_jelly": {
        "name": "mc:fruit_blueberry_jelly",
        "result": {
            "id": "mc:fruit_blueberry_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:blueberry": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_blueberry_lemonade": {
        "name": "mc:fruit_blueberry_lemonade",
        "result": "mc:fruit_blueberry_lemonade",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:blueberry": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fruit_blueberry_shortcake": {
        "name": "mc:fruit_blueberry_shortcake",
        "result": {
            "id": "mc:fruit_blueberry_shortcake",
            "count": 4
        },
        "requiredLevel": 106,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:blueberry": 2,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 269.4,
        "baseXp": 179.6
    },
    "fruit_persimmon_jelly": {
        "name": "mc:fruit_persimmon_jelly",
        "result": {
            "id": "mc:fruit_persimmon_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:persimmon": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_persimmon_smoothie": {
        "name": "mc:fruit_persimmon_smoothie",
        "result": "mc:fruit_persimmon_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:persimmon": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_persimmon_juice": {
        "name": "mc:fruit_persimmon_juice",
        "result": "mc:fruit_persimmon_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:persimmon": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_persimmon_parfait": {
        "name": "mc:fruit_persimmon_parfait",
        "result": "mc:fruit_persimmon_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:persimmon": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_persimmon_mousse": {
        "name": "mc:fruit_persimmon_mousse",
        "result": {
            "id": "mc:fruit_persimmon_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:persimmon": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_pear_juice": {
        "name": "mc:fruit_pear_juice",
        "result": "mc:fruit_pear_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:pear": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_pear_jelly": {
        "name": "mc:fruit_pear_jelly",
        "result": {
            "id": "mc:fruit_pear_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pear": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_pear_smoothie": {
        "name": "mc:fruit_pear_smoothie",
        "result": "mc:fruit_pear_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pear": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_pear_parfait": {
        "name": "mc:fruit_pear_parfait",
        "result": "mc:fruit_pear_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pear": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_pear_mousse": {
        "name": "mc:fruit_pear_mousse",
        "result": {
            "id": "mc:fruit_pear_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pear": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_chestnut_parfait": {
        "name": "mc:fruit_chestnut_parfait",
        "result": "mc:fruit_chestnut_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chestnut": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_raspberry_juice": {
        "name": "mc:fruit_raspberry_juice",
        "result": "mc:fruit_raspberry_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:raspberry": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_raspberry_mousse": {
        "name": "mc:fruit_raspberry_mousse",
        "result": {
            "id": "mc:fruit_raspberry_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:raspberry": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_raspberry_jelly": {
        "name": "mc:fruit_raspberry_jelly",
        "result": {
            "id": "mc:fruit_raspberry_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:raspberry": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_raspberry_parfait": {
        "name": "mc:fruit_raspberry_parfait",
        "result": "mc:fruit_raspberry_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:raspberry": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_raspberry_smoothie": {
        "name": "mc:fruit_raspberry_smoothie",
        "result": "mc:fruit_raspberry_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:raspberry": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_raspberry_shortcake": {
        "name": "mc:fruit_raspberry_shortcake",
        "result": {
            "id": "mc:fruit_raspberry_shortcake",
            "count": 4
        },
        "requiredLevel": 106,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:raspberry": 2,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 269.4,
        "baseXp": 179.6
    },
    "fruit_raspberry_lemonade": {
        "name": "mc:fruit_raspberry_lemonade",
        "result": "mc:fruit_raspberry_lemonade",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:raspberry": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fruit_papaya_juice": {
        "name": "mc:fruit_papaya_juice",
        "result": "mc:fruit_papaya_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:papaya": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_papaya_smoothie": {
        "name": "mc:fruit_papaya_smoothie",
        "result": "mc:fruit_papaya_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:papaya": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_papaya_milk": {
        "name": "mc:fruit_papaya_milk",
        "result": "mc:fruit_papaya_milk",
        "requiredLevel": 60,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:papaya": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 159.0,
        "baseXp": 106.0
    },
    "fruit_papaya_jelly": {
        "name": "mc:fruit_papaya_jelly",
        "result": {
            "id": "mc:fruit_papaya_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:papaya": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_papaya_parfait": {
        "name": "mc:fruit_papaya_parfait",
        "result": "mc:fruit_papaya_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:papaya": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_papaya_mousse": {
        "name": "mc:fruit_papaya_mousse",
        "result": {
            "id": "mc:fruit_papaya_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:papaya": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_sweet_berry_jelly": {
        "name": "mc:fruit_sweet_berry_jelly",
        "result": {
            "id": "mc:fruit_sweet_berry_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:sweet_berries": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_sweet_berry_parfait": {
        "name": "mc:fruit_sweet_berry_parfait",
        "result": "mc:fruit_sweet_berry_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:sweet_berries": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_sweet_berry_smoothie": {
        "name": "mc:fruit_sweet_berry_smoothie",
        "result": "mc:fruit_sweet_berry_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:sweet_berries": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_sweet_berry_soda": {
        "name": "mc:fruit_sweet_berry_soda",
        "result": "mc:fruit_sweet_berry_soda",
        "requiredLevel": 67,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:sweet_berries": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:ice": 1
        },
        "maxAdditives": 1,
        "baseMoney": 175.8,
        "baseXp": 117.2
    },
    "fruit_sweet_berry_milk": {
        "name": "mc:fruit_sweet_berry_milk",
        "result": "mc:fruit_sweet_berry_milk",
        "requiredLevel": 60,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:sweet_berries": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 159.0,
        "baseXp": 106.0
    },
    "fruit_glow_berry_jelly": {
        "name": "mc:fruit_glow_berry_jelly",
        "result": {
            "id": "mc:fruit_glow_berry_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:glow_berries": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_glow_berry_soda": {
        "name": "mc:fruit_glow_berry_soda",
        "result": "mc:fruit_glow_berry_soda",
        "requiredLevel": 67,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:glow_berries": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:ice": 1
        },
        "maxAdditives": 1,
        "baseMoney": 175.8,
        "baseXp": 117.2
    },
    "fruit_glow_berry_smoothie": {
        "name": "mc:fruit_glow_berry_smoothie",
        "result": "mc:fruit_glow_berry_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:glow_berries": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_glow_berry_milk": {
        "name": "mc:fruit_glow_berry_milk",
        "result": "mc:fruit_glow_berry_milk",
        "requiredLevel": 60,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:glow_berries": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 159.0,
        "baseXp": 106.0
    },
    "fruit_glow_berry_mousse": {
        "name": "mc:fruit_glow_berry_mousse",
        "result": {
            "id": "mc:fruit_glow_berry_mousse",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:glow_berries": 1,
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "fruit_glow_berry_parfait": {
        "name": "mc:fruit_glow_berry_parfait",
        "result": "mc:fruit_glow_berry_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:glow_berries": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_glow_berry_lemonade": {
        "name": "mc:fruit_glow_berry_lemonade",
        "result": "mc:fruit_glow_berry_lemonade",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:glow_berries": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fruit_watermelon_juice": {
        "name": "mc:fruit_watermelon_juice",
        "result": "mc:fruit_watermelon_juice",
        "requiredLevel": 31,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "minecraft:melon_slice": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "fruit_watermelon_smoothie": {
        "name": "mc:fruit_watermelon_smoothie",
        "result": "mc:fruit_watermelon_smoothie",
        "requiredLevel": 89,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:melon_slice": 1,
            "mc:yogurt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:honey_bottle": 1,
            "mc:banana": 1
        },
        "maxAdditives": 2,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "fruit_watermelon_jelly": {
        "name": "mc:fruit_watermelon_jelly",
        "result": {
            "id": "mc:fruit_watermelon_jelly",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:melon_slice": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_watermelon_soda": {
        "name": "mc:fruit_watermelon_soda",
        "result": "mc:fruit_watermelon_soda",
        "requiredLevel": 67,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:melon_slice": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:ice": 1
        },
        "maxAdditives": 1,
        "baseMoney": 175.8,
        "baseXp": 117.2
    },
    "fruit_watermelon_lemonade": {
        "name": "mc:fruit_watermelon_lemonade",
        "result": "mc:fruit_watermelon_lemonade",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:melon_slice": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fruit_watermelon_squash": {
        "name": "mc:fruit_watermelon_squash",
        "result": "mc:fruit_watermelon_squash",
        "requiredLevel": 67,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:melon_slice": 1,
            "mc:soda": 1,
            "minecraft:honey_bottle": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:ice": 1
        },
        "maxAdditives": 1,
        "baseMoney": 175.8,
        "baseXp": 117.2
    },
    "fruit_watermelon_parfait": {
        "name": "mc:fruit_watermelon_parfait",
        "result": "mc:fruit_watermelon_parfait",
        "requiredLevel": 125,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:melon_slice": 2,
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "fruit_watermelon_milk": {
        "name": "mc:fruit_watermelon_milk",
        "result": "mc:fruit_watermelon_milk",
        "requiredLevel": 60,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:melon_slice": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 159.0,
        "baseXp": 106.0
    },
    "sw_shortcake_plain": {
        "name": "mc:sw_shortcake_plain",
        "result": {
            "id": "mc:sw_shortcake_plain",
            "count": 4
        },
        "requiredLevel": 106,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 269.4,
        "baseXp": 179.6
    },
    "sw_shortcake_choco": {
        "name": "mc:sw_shortcake_choco",
        "result": {
            "id": "mc:sw_shortcake_choco",
            "count": 4
        },
        "requiredLevel": 125,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:sugar": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_shortcake_matcha": {
        "name": "mc:sw_shortcake_matcha",
        "result": {
            "id": "mc:sw_shortcake_matcha",
            "count": 4
        },
        "requiredLevel": 125,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:sugar": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_shortcake_caramel": {
        "name": "mc:sw_shortcake_caramel",
        "result": {
            "id": "mc:sw_shortcake_caramel",
            "count": 4
        },
        "requiredLevel": 125,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:sugar": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_shortcake_chestnut": {
        "name": "mc:sw_shortcake_chestnut",
        "result": {
            "id": "mc:sw_shortcake_chestnut",
            "count": 4
        },
        "requiredLevel": 125,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:sugar": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_shortcake_earl_grey": {
        "name": "mc:sw_shortcake_earl_grey",
        "result": {
            "id": "mc:sw_shortcake_earl_grey",
            "count": 4
        },
        "requiredLevel": 125,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:sugar": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_shortcake_coffee": {
        "name": "mc:sw_shortcake_coffee",
        "result": {
            "id": "mc:sw_shortcake_coffee",
            "count": 4
        },
        "requiredLevel": 125,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:sugar": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_shortcake_hojicha": {
        "name": "mc:sw_shortcake_hojicha",
        "result": {
            "id": "mc:sw_shortcake_hojicha",
            "count": 4
        },
        "requiredLevel": 125,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:sugar": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_shortcake_cheese": {
        "name": "mc:sw_shortcake_cheese",
        "result": {
            "id": "mc:sw_shortcake_cheese",
            "count": 4
        },
        "requiredLevel": 125,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:sugar": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_shortcake_white_choco": {
        "name": "mc:sw_shortcake_white_choco",
        "result": {
            "id": "mc:sw_shortcake_white_choco",
            "count": 4
        },
        "requiredLevel": 125,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:sugar": 1,
            "mc:cocoa_butter": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_shortcake_black_sesame": {
        "name": "mc:sw_shortcake_black_sesame",
        "result": {
            "id": "mc:sw_shortcake_black_sesame",
            "count": 4
        },
        "requiredLevel": 125,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:sugar": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_shortcake_kinako": {
        "name": "mc:sw_shortcake_kinako",
        "result": {
            "id": "mc:sw_shortcake_kinako",
            "count": 4
        },
        "requiredLevel": 125,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_shortcake_sweet_potato": {
        "name": "mc:sw_shortcake_sweet_potato",
        "result": {
            "id": "mc:sw_shortcake_sweet_potato",
            "count": 4
        },
        "requiredLevel": 125,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:sugar": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_shortcake_pumpkin": {
        "name": "mc:sw_shortcake_pumpkin",
        "result": {
            "id": "mc:sw_shortcake_pumpkin",
            "count": 4
        },
        "requiredLevel": 125,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:sugar": 1,
            "mc:pumpkin_dice": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_shortcake_yuzu": {
        "name": "mc:sw_shortcake_yuzu",
        "result": {
            "id": "mc:sw_shortcake_yuzu",
            "count": 4
        },
        "requiredLevel": 125,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:sugar": 1,
            "mc:yuzu_peel": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_shortcake_honey": {
        "name": "mc:sw_shortcake_honey",
        "result": {
            "id": "mc:sw_shortcake_honey",
            "count": 4
        },
        "requiredLevel": 125,
        "needSpeed": [
            40,
            70
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_mousse_choco": {
        "name": "mc:sw_mousse_choco",
        "result": {
            "id": "mc:sw_mousse_choco",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cocoa_powder": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "sw_mousse_matcha": {
        "name": "mc:sw_mousse_matcha",
        "result": {
            "id": "mc:sw_mousse_matcha",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:matcha": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "sw_mousse_caramel": {
        "name": "mc:sw_mousse_caramel",
        "result": {
            "id": "mc:sw_mousse_caramel",
            "count": 2
        },
        "requiredLevel": 107,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:caramel_sauce": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 271.8,
        "baseXp": 181.2
    },
    "sw_mousse_white_choco": {
        "name": "mc:sw_mousse_white_choco",
        "result": {
            "id": "mc:sw_mousse_white_choco",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cocoa_butter": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "sw_mousse_coffee": {
        "name": "mc:sw_mousse_coffee",
        "result": {
            "id": "mc:sw_mousse_coffee",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "sw_mousse_cheese": {
        "name": "mc:sw_mousse_cheese",
        "result": {
            "id": "mc:sw_mousse_cheese",
            "count": 2
        },
        "requiredLevel": 107,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cream_cheese": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 271.8,
        "baseXp": 181.2
    },
    "sw_mousse_earl_grey": {
        "name": "mc:sw_mousse_earl_grey",
        "result": {
            "id": "mc:sw_mousse_earl_grey",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:black_tea_leaves": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "sw_mousse_chestnut": {
        "name": "mc:sw_mousse_chestnut",
        "result": {
            "id": "mc:sw_mousse_chestnut",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:chestnut_paste": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "sw_mousse_hojicha": {
        "name": "mc:sw_mousse_hojicha",
        "result": {
            "id": "mc:sw_mousse_hojicha",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:green_tea_leaves": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "sw_mousse_yuzu": {
        "name": "mc:sw_mousse_yuzu",
        "result": {
            "id": "mc:sw_mousse_yuzu",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:yuzu_peel": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "sw_mousse_black_sesame": {
        "name": "mc:sw_mousse_black_sesame",
        "result": {
            "id": "mc:sw_mousse_black_sesame",
            "count": 2
        },
        "requiredLevel": 107,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:sesame_seed_powder": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 271.8,
        "baseXp": 181.2
    },
    "sw_mousse_kinako": {
        "name": "mc:sw_mousse_kinako",
        "result": {
            "id": "mc:sw_mousse_kinako",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "sw_mousse_sweet_potato": {
        "name": "mc:sw_mousse_sweet_potato",
        "result": {
            "id": "mc:sw_mousse_sweet_potato",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "sw_mousse_pumpkin": {
        "name": "mc:sw_mousse_pumpkin",
        "result": {
            "id": "mc:sw_mousse_pumpkin",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:pumpkin_dice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "sw_mousse_mint": {
        "name": "mc:sw_mousse_mint",
        "result": {
            "id": "mc:sw_mousse_mint",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:mint": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "sw_mousse_coconut": {
        "name": "mc:sw_mousse_coconut",
        "result": {
            "id": "mc:sw_mousse_coconut",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:coconut": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "sw_parfait_choco": {
        "name": "mc:sw_parfait_choco",
        "result": "mc:sw_parfait_choco",
        "requiredLevel": 144,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:cocoa_powder": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "sw_parfait_matcha": {
        "name": "mc:sw_parfait_matcha",
        "result": "mc:sw_parfait_matcha",
        "requiredLevel": 144,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:matcha": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "sw_parfait_caramel": {
        "name": "mc:sw_parfait_caramel",
        "result": "mc:sw_parfait_caramel",
        "requiredLevel": 144,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:caramel_sauce": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "sw_parfait_hojicha": {
        "name": "mc:sw_parfait_hojicha",
        "result": "mc:sw_parfait_hojicha",
        "requiredLevel": 144,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:green_tea_leaves": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "sw_parfait_coffee": {
        "name": "mc:sw_parfait_coffee",
        "result": "mc:sw_parfait_coffee",
        "requiredLevel": 144,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "sw_parfait_sweet_potato": {
        "name": "mc:sw_parfait_sweet_potato",
        "result": "mc:sw_parfait_sweet_potato",
        "requiredLevel": 144,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "sw_parfait_pumpkin": {
        "name": "mc:sw_parfait_pumpkin",
        "result": "mc:sw_parfait_pumpkin",
        "requiredLevel": 144,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:pumpkin_dice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "sw_parfait_kinako": {
        "name": "mc:sw_parfait_kinako",
        "result": "mc:sw_parfait_kinako",
        "requiredLevel": 144,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "sw_parfait_anko": {
        "name": "mc:sw_parfait_anko",
        "result": "mc:sw_parfait_anko",
        "requiredLevel": 144,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:koshian": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "sw_parfait_earl_grey": {
        "name": "mc:sw_parfait_earl_grey",
        "result": "mc:sw_parfait_earl_grey",
        "requiredLevel": 144,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:black_tea_leaves": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "sw_parfait_black_sesame": {
        "name": "mc:sw_parfait_black_sesame",
        "result": "mc:sw_parfait_black_sesame",
        "requiredLevel": 144,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:sesame_seed_powder": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "sw_parfait_cheese": {
        "name": "mc:sw_parfait_cheese",
        "result": "mc:sw_parfait_cheese",
        "requiredLevel": 144,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:cream_cheese": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "sw_parfait_white_choco": {
        "name": "mc:sw_parfait_white_choco",
        "result": "mc:sw_parfait_white_choco",
        "requiredLevel": 144,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:cocoa_butter": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "sw_parfait_yuzu": {
        "name": "mc:sw_parfait_yuzu",
        "result": "mc:sw_parfait_yuzu",
        "requiredLevel": 144,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:whipped_cream": 1,
            "mc:sponge_cake": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:yuzu_peel": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "sw_cream_puff_plain": {
        "name": "mc:sw_cream_puff_plain",
        "result": {
            "id": "mc:sw_cream_puff_plain",
            "count": 3
        },
        "requiredLevel": 68,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 178.2,
        "baseXp": 118.8
    },
    "sw_cream_puff_choco": {
        "name": "mc:sw_cream_puff_choco",
        "result": {
            "id": "mc:sw_cream_puff_choco",
            "count": 3
        },
        "requiredLevel": 86,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 221.4,
        "baseXp": 147.6
    },
    "sw_cream_puff_matcha": {
        "name": "mc:sw_cream_puff_matcha",
        "result": {
            "id": "mc:sw_cream_puff_matcha",
            "count": 3
        },
        "requiredLevel": 86,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 221.4,
        "baseXp": 147.6
    },
    "sw_cream_puff_caramel": {
        "name": "mc:sw_cream_puff_caramel",
        "result": {
            "id": "mc:sw_cream_puff_caramel",
            "count": 3
        },
        "requiredLevel": 97,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 247.8,
        "baseXp": 165.2
    },
    "sw_cream_puff_hojicha": {
        "name": "mc:sw_cream_puff_hojicha",
        "result": {
            "id": "mc:sw_cream_puff_hojicha",
            "count": 3
        },
        "requiredLevel": 86,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 221.4,
        "baseXp": 147.6
    },
    "sw_cream_puff_coffee": {
        "name": "mc:sw_cream_puff_coffee",
        "result": {
            "id": "mc:sw_cream_puff_coffee",
            "count": 3
        },
        "requiredLevel": 86,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 221.4,
        "baseXp": 147.6
    },
    "sw_cream_puff_chestnut": {
        "name": "mc:sw_cream_puff_chestnut",
        "result": {
            "id": "mc:sw_cream_puff_chestnut",
            "count": 3
        },
        "requiredLevel": 86,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 221.4,
        "baseXp": 147.6
    },
    "sw_cream_puff_earl_grey": {
        "name": "mc:sw_cream_puff_earl_grey",
        "result": {
            "id": "mc:sw_cream_puff_earl_grey",
            "count": 3
        },
        "requiredLevel": 86,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 221.4,
        "baseXp": 147.6
    },
    "sw_cream_puff_sweet_potato": {
        "name": "mc:sw_cream_puff_sweet_potato",
        "result": {
            "id": "mc:sw_cream_puff_sweet_potato",
            "count": 3
        },
        "requiredLevel": 86,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 221.4,
        "baseXp": 147.6
    },
    "sw_cream_puff_cheese": {
        "name": "mc:sw_cream_puff_cheese",
        "result": {
            "id": "mc:sw_cream_puff_cheese",
            "count": 3
        },
        "requiredLevel": 97,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 247.8,
        "baseXp": 165.2
    },
    "sw_cream_puff_black_sesame": {
        "name": "mc:sw_cream_puff_black_sesame",
        "result": {
            "id": "mc:sw_cream_puff_black_sesame",
            "count": 3
        },
        "requiredLevel": 97,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 247.8,
        "baseXp": 165.2
    },
    "sw_cream_puff_pumpkin": {
        "name": "mc:sw_cream_puff_pumpkin",
        "result": {
            "id": "mc:sw_cream_puff_pumpkin",
            "count": 3
        },
        "requiredLevel": 86,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:pumpkin_dice": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 221.4,
        "baseXp": 147.6
    },
    "sw_cream_puff_white_choco": {
        "name": "mc:sw_cream_puff_white_choco",
        "result": {
            "id": "mc:sw_cream_puff_white_choco",
            "count": 3
        },
        "requiredLevel": 86,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:cocoa_butter": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 221.4,
        "baseXp": 147.6
    },
    "sw_eclair_choco": {
        "name": "mc:sw_eclair_choco",
        "result": {
            "id": "mc:sw_eclair_choco",
            "count": 3
        },
        "requiredLevel": 127,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "sw_eclair_matcha": {
        "name": "mc:sw_eclair_matcha",
        "result": {
            "id": "mc:sw_eclair_matcha",
            "count": 3
        },
        "requiredLevel": 127,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:chocolate_ganache": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "sw_eclair_caramel": {
        "name": "mc:sw_eclair_caramel",
        "result": {
            "id": "mc:sw_eclair_caramel",
            "count": 3
        },
        "requiredLevel": 127,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:chocolate_ganache": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "sw_eclair_coffee": {
        "name": "mc:sw_eclair_coffee",
        "result": {
            "id": "mc:sw_eclair_coffee",
            "count": 3
        },
        "requiredLevel": 127,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:chocolate_ganache": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "sw_eclair_white_choco": {
        "name": "mc:sw_eclair_white_choco",
        "result": {
            "id": "mc:sw_eclair_white_choco",
            "count": 3
        },
        "requiredLevel": 127,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:chocolate_ganache": 1,
            "mc:cocoa_butter": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "sw_eclair_earl_grey": {
        "name": "mc:sw_eclair_earl_grey",
        "result": {
            "id": "mc:sw_eclair_earl_grey",
            "count": 3
        },
        "requiredLevel": 127,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:chocolate_ganache": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "sw_eclair_hojicha": {
        "name": "mc:sw_eclair_hojicha",
        "result": {
            "id": "mc:sw_eclair_hojicha",
            "count": 3
        },
        "requiredLevel": 127,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:chocolate_ganache": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "sw_eclair_cheese": {
        "name": "mc:sw_eclair_cheese",
        "result": {
            "id": "mc:sw_eclair_cheese",
            "count": 3
        },
        "requiredLevel": 127,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:chocolate_ganache": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "sw_eclair_chestnut": {
        "name": "mc:sw_eclair_chestnut",
        "result": {
            "id": "mc:sw_eclair_chestnut",
            "count": 3
        },
        "requiredLevel": 127,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:chocolate_ganache": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "sw_eclair_black_sesame": {
        "name": "mc:sw_eclair_black_sesame",
        "result": {
            "id": "mc:sw_eclair_black_sesame",
            "count": 3
        },
        "requiredLevel": 127,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:chocolate_ganache": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "sw_eclair_sweet_potato": {
        "name": "mc:sw_eclair_sweet_potato",
        "result": {
            "id": "mc:sw_eclair_sweet_potato",
            "count": 3
        },
        "requiredLevel": 127,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:chocolate_ganache": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "sw_eclair_pumpkin": {
        "name": "mc:sw_eclair_pumpkin",
        "result": {
            "id": "mc:sw_eclair_pumpkin",
            "count": 3
        },
        "requiredLevel": 127,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:custard_cream": 1,
            "mc:chocolate_ganache": 1,
            "mc:pumpkin_dice": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "sw_milkshake_vanilla": {
        "name": "mc:sw_milkshake_vanilla",
        "result": "mc:sw_milkshake_vanilla",
        "requiredLevel": 115,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:vanilla": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "sw_milkshake_choco": {
        "name": "mc:sw_milkshake_choco",
        "result": "mc:sw_milkshake_choco",
        "requiredLevel": 115,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cocoa_powder": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "sw_milkshake_matcha": {
        "name": "mc:sw_milkshake_matcha",
        "result": "mc:sw_milkshake_matcha",
        "requiredLevel": 115,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:matcha": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "sw_milkshake_caramel": {
        "name": "mc:sw_milkshake_caramel",
        "result": "mc:sw_milkshake_caramel",
        "requiredLevel": 126,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:caramel_sauce": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 317.4,
        "baseXp": 211.6
    },
    "sw_milkshake_coffee": {
        "name": "mc:sw_milkshake_coffee",
        "result": "mc:sw_milkshake_coffee",
        "requiredLevel": 115,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "sw_milkshake_mint": {
        "name": "mc:sw_milkshake_mint",
        "result": "mc:sw_milkshake_mint",
        "requiredLevel": 115,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:mint": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "sw_milkshake_peanut": {
        "name": "mc:sw_milkshake_peanut",
        "result": "mc:sw_milkshake_peanut",
        "requiredLevel": 115,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:peanut_butter": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "sw_milkshake_black_sesame": {
        "name": "mc:sw_milkshake_black_sesame",
        "result": "mc:sw_milkshake_black_sesame",
        "requiredLevel": 126,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:sesame_seed_powder": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 317.4,
        "baseXp": 211.6
    },
    "sw_milkshake_hojicha": {
        "name": "mc:sw_milkshake_hojicha",
        "result": "mc:sw_milkshake_hojicha",
        "requiredLevel": 115,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:green_tea_leaves": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "sw_milkshake_cheese": {
        "name": "mc:sw_milkshake_cheese",
        "result": "mc:sw_milkshake_cheese",
        "requiredLevel": 126,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cream_cheese": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 317.4,
        "baseXp": 211.6
    },
    "sw_milkshake_kinako": {
        "name": "mc:sw_milkshake_kinako",
        "result": "mc:sw_milkshake_kinako",
        "requiredLevel": 115,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:kinako": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "sw_milkshake_chestnut": {
        "name": "mc:sw_milkshake_chestnut",
        "result": "mc:sw_milkshake_chestnut",
        "requiredLevel": 115,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:chestnut_paste": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "sw_milkshake_sweet_potato": {
        "name": "mc:sw_milkshake_sweet_potato",
        "result": "mc:sw_milkshake_sweet_potato",
        "requiredLevel": 115,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "sw_milkshake_pumpkin": {
        "name": "mc:sw_milkshake_pumpkin",
        "result": "mc:sw_milkshake_pumpkin",
        "requiredLevel": 115,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:pumpkin_dice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "sw_milkshake_coconut": {
        "name": "mc:sw_milkshake_coconut",
        "result": "mc:sw_milkshake_coconut",
        "requiredLevel": 115,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:coconut": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "sw_milkshake_white_choco": {
        "name": "mc:sw_milkshake_white_choco",
        "result": "mc:sw_milkshake_white_choco",
        "requiredLevel": 115,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cocoa_butter": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "sw_chocolate_matcha": {
        "name": "mc:sw_chocolate_matcha",
        "result": {
            "id": "mc:sw_chocolate_matcha",
            "count": 3
        },
        "requiredLevel": 88,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_chocolate_hojicha": {
        "name": "mc:sw_chocolate_hojicha",
        "result": {
            "id": "mc:sw_chocolate_hojicha",
            "count": 3
        },
        "requiredLevel": 88,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_chocolate_caramel": {
        "name": "mc:sw_chocolate_caramel",
        "result": {
            "id": "mc:sw_chocolate_caramel",
            "count": 3
        },
        "requiredLevel": 99,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 252.6,
        "baseXp": 168.4
    },
    "sw_chocolate_almond": {
        "name": "mc:sw_chocolate_almond",
        "result": {
            "id": "mc:sw_chocolate_almond",
            "count": 3
        },
        "requiredLevel": 88,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "mc:sliced_almonds": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_chocolate_peanut": {
        "name": "mc:sw_chocolate_peanut",
        "result": {
            "id": "mc:sw_chocolate_peanut",
            "count": 3
        },
        "requiredLevel": 88,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "mc:peanut_butter": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_chocolate_walnut": {
        "name": "mc:sw_chocolate_walnut",
        "result": {
            "id": "mc:sw_chocolate_walnut",
            "count": 3
        },
        "requiredLevel": 88,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "mc:chopped_walnuts": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_chocolate_coffee": {
        "name": "mc:sw_chocolate_coffee",
        "result": {
            "id": "mc:sw_chocolate_coffee",
            "count": 3
        },
        "requiredLevel": 88,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_chocolate_earl_grey": {
        "name": "mc:sw_chocolate_earl_grey",
        "result": {
            "id": "mc:sw_chocolate_earl_grey",
            "count": 3
        },
        "requiredLevel": 88,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_chocolate_mint": {
        "name": "mc:sw_chocolate_mint",
        "result": {
            "id": "mc:sw_chocolate_mint",
            "count": 3
        },
        "requiredLevel": 88,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "mc:mint": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_chocolate_salt": {
        "name": "mc:sw_chocolate_salt",
        "result": {
            "id": "mc:sw_chocolate_salt",
            "count": 3
        },
        "requiredLevel": 88,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_chocolate_coconut": {
        "name": "mc:sw_chocolate_coconut",
        "result": {
            "id": "mc:sw_chocolate_coconut",
            "count": 3
        },
        "requiredLevel": 88,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "mc:coconut": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_chocolate_black_sesame": {
        "name": "mc:sw_chocolate_black_sesame",
        "result": {
            "id": "mc:sw_chocolate_black_sesame",
            "count": 3
        },
        "requiredLevel": 99,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 252.6,
        "baseXp": 168.4
    },
    "sw_chocolate_yuzu": {
        "name": "mc:sw_chocolate_yuzu",
        "result": {
            "id": "mc:sw_chocolate_yuzu",
            "count": 3
        },
        "requiredLevel": 88,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "mc:yuzu_peel": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_chocolate_kinako": {
        "name": "mc:sw_chocolate_kinako",
        "result": {
            "id": "mc:sw_chocolate_kinako",
            "count": 3
        },
        "requiredLevel": 88,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_chocolate_cinnamon": {
        "name": "mc:sw_chocolate_cinnamon",
        "result": {
            "id": "mc:sw_chocolate_cinnamon",
            "count": 3
        },
        "requiredLevel": 88,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "mc:cinnamon_powder": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_chocolate_honey": {
        "name": "mc:sw_chocolate_honey",
        "result": {
            "id": "mc:sw_chocolate_honey",
            "count": 3
        },
        "requiredLevel": 88,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_chocolate_brown_sugar": {
        "name": "mc:sw_chocolate_brown_sugar",
        "result": {
            "id": "mc:sw_chocolate_brown_sugar",
            "count": 3
        },
        "requiredLevel": 88,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:cocoa_butter": 1,
            "minecraft:sugar": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_truffle_plain": {
        "name": "mc:sw_truffle_plain",
        "result": {
            "id": "mc:sw_truffle_plain",
            "count": 3
        },
        "requiredLevel": 73,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "sw_truffle_matcha": {
        "name": "mc:sw_truffle_matcha",
        "result": {
            "id": "mc:sw_truffle_matcha",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_truffle_caramel": {
        "name": "mc:sw_truffle_caramel",
        "result": {
            "id": "mc:sw_truffle_caramel",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_truffle_coffee": {
        "name": "mc:sw_truffle_coffee",
        "result": {
            "id": "mc:sw_truffle_coffee",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_truffle_earl_grey": {
        "name": "mc:sw_truffle_earl_grey",
        "result": {
            "id": "mc:sw_truffle_earl_grey",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_truffle_white_choco": {
        "name": "mc:sw_truffle_white_choco",
        "result": {
            "id": "mc:sw_truffle_white_choco",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "mc:cocoa_butter": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_truffle_hojicha": {
        "name": "mc:sw_truffle_hojicha",
        "result": {
            "id": "mc:sw_truffle_hojicha",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_truffle_coconut": {
        "name": "mc:sw_truffle_coconut",
        "result": {
            "id": "mc:sw_truffle_coconut",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "mc:coconut": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_truffle_black_sesame": {
        "name": "mc:sw_truffle_black_sesame",
        "result": {
            "id": "mc:sw_truffle_black_sesame",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_truffle_yuzu": {
        "name": "mc:sw_truffle_yuzu",
        "result": {
            "id": "mc:sw_truffle_yuzu",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "mc:yuzu_peel": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_truffle_mint": {
        "name": "mc:sw_truffle_mint",
        "result": {
            "id": "mc:sw_truffle_mint",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "mc:mint": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_truffle_almond": {
        "name": "mc:sw_truffle_almond",
        "result": {
            "id": "mc:sw_truffle_almond",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "mc:sliced_almonds": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_truffle_salt": {
        "name": "mc:sw_truffle_salt",
        "result": {
            "id": "mc:sw_truffle_salt",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_truffle_chestnut": {
        "name": "mc:sw_truffle_chestnut",
        "result": {
            "id": "mc:sw_truffle_chestnut",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_truffle_kinako": {
        "name": "mc:sw_truffle_kinako",
        "result": {
            "id": "mc:sw_truffle_kinako",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "mc:kinako": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_truffle_cinnamon": {
        "name": "mc:sw_truffle_cinnamon",
        "result": {
            "id": "mc:sw_truffle_cinnamon",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "mc:cinnamon_powder": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_truffle_honey": {
        "name": "mc:sw_truffle_honey",
        "result": {
            "id": "mc:sw_truffle_honey",
            "count": 3
        },
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chocolate_ganache": 1,
            "mc:cocoa_powder": 1,
            "minecraft:honey_bottle": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "wagashi_ujikintoki": {
        "name": "mc:wagashi_ujikintoki",
        "result": {
            "id": "mc:wagashi_ujikintoki",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:ice": 1,
            "mc:matcha": 1,
            "mc:koshian": 1,
            "mc:condensed_milk": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "wagashi_mizu_shingen": {
        "name": "mc:wagashi_mizu_shingen",
        "result": {
            "id": "mc:wagashi_mizu_shingen",
            "count": 2
        },
        "requiredLevel": 78,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:kanten": 1,
            "mc:kinako": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 202.2,
        "baseXp": 134.8
    },
    "yogashi_creme_brulee": {
        "name": "mc:yogashi_creme_brulee",
        "result": {
            "id": "mc:yogashi_creme_brulee",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:egg": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:vanilla": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "yogashi_souffle": {
        "name": "mc:yogashi_souffle",
        "result": {
            "id": "mc:yogashi_souffle",
            "count": 2
        },
        "requiredLevel": 86,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:egg": 2,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 221.4,
        "baseXp": 147.6
    },
    "yogashi_sticky_toffee": {
        "name": "mc:yogashi_sticky_toffee",
        "result": {
            "id": "mc:yogashi_sticky_toffee",
            "count": 2
        },
        "requiredLevel": 107,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:raisin": 1,
            "mc:brown_sugar": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 271.8,
        "baseXp": 181.2
    },
    "yogashi_flan": {
        "name": "mc:yogashi_flan",
        "result": {
            "id": "mc:yogashi_flan",
            "count": 2
        },
        "requiredLevel": 89,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:egg": 2,
            "mc:condensed_milk": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "mango_pudding": {
        "name": "mc:mango_pudding",
        "result": {
            "id": "mc:mango_pudding",
            "count": 2
        },
        "requiredLevel": 111,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mango_dice": 1,
            "mc:gelatin": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {
            "mc:condensed_milk": 1
        },
        "maxAdditives": 1,
        "baseMoney": 281.4,
        "baseXp": 187.6
    },
    "annin_tofu": {
        "name": "mc:annin_tofu",
        "result": {
            "id": "mc:annin_tofu",
            "count": 2
        },
        "requiredLevel": 108,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "mc:kanten": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {
            "mc:kiwi": 1,
            "mc:mango_dice": 1
        },
        "maxAdditives": 2,
        "baseMoney": 274.2,
        "baseXp": 182.8
    },
    "vietnamese_coffee": {
        "name": "mc:vietnamese_coffee",
        "result": "mc:vietnamese_coffee",
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "mc:condensed_milk": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "lassi": {
        "name": "mc:lassi",
        "result": {
            "id": "mc:lassi",
            "count": 2
        },
        "requiredLevel": 70,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:yogurt": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "mango_lassi": {
        "name": "mc:mango_lassi",
        "result": {
            "id": "mc:mango_lassi",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:yogurt": 1,
            "mc:mango_dice": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "tiramisu": {
        "name": "mc:tiramisu",
        "result": {
            "id": "mc:tiramisu",
            "count": 4
        },
        "requiredLevel": 144,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "mc:fresh_cream": 1,
            "mc:sponge_cake": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "panna_cotta_berry": {
        "name": "mc:panna_cotta_berry",
        "result": {
            "id": "mc:panna_cotta_berry",
            "count": 2
        },
        "requiredLevel": 96,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:blueberry_jam": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 245.4,
        "baseXp": 163.6
    },
    "gazpacho": {
        "name": "mc:gazpacho",
        "result": {
            "id": "mc:gazpacho",
            "count": 2
        },
        "requiredLevel": 157,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:tomato": 2,
            "mc:cucumber": 1,
            "mc:bell_pepper": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "minecraft:bowl": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 391.8,
        "baseXp": 261.2
    },
    "hummus": {
        "name": "mc:hummus",
        "result": {
            "id": "mc:hummus",
            "count": 2
        },
        "requiredLevel": 141,
        "needSpeed": [
            50,
            80
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chickpeas": 2,
            "mc:sesame_paste": 1,
            "mc:lemon_juice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "minecraft:bowl": 1
        },
        "additives": {
            "mc:pita": 1
        },
        "maxAdditives": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "w3_mango_sago": {
        "name": "mc:w3_mango_sago",
        "result": "mc:w3_mango_sago",
        "requiredLevel": 116,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mango_dice": 1,
            "mc:coconut_milk": 1,
            "mc:tapioca_pearls": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:bowl": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 293.4,
        "baseXp": 195.6
    },
    "w3_zuppa_inglese": {
        "name": "mc:w3_zuppa_inglese",
        "result": {
            "id": "mc:w3_zuppa_inglese",
            "count": 2
        },
        "requiredLevel": 95,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:custard_cream": 1,
            "mc:cocoa_powder": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 243.0,
        "baseXp": 162.0
    },
    "w3_eton_mess": {
        "name": "mc:w3_eton_mess",
        "result": "mc:w3_eton_mess",
        "requiredLevel": 116,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:whipped_cream": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "minecraft:sweet_berries": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 293.4,
        "baseXp": 195.6
    },
    "w3_nanaimo": {
        "name": "mc:w3_nanaimo",
        "result": {
            "id": "mc:w3_nanaimo",
            "count": 4
        },
        "requiredLevel": 127,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:custard_cream": 1,
            "mc:chocolate_ganache": 1,
            "mc:coconut": 1,
            "mc:plate": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "w3_acai_bowl": {
        "name": "mc:w3_acai_bowl",
        "result": "mc:w3_acai_bowl",
        "requiredLevel": 114,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:blueberry": 2,
            "mc:banana_slice": 1,
            "minecraft:honey_bottle": 1,
            "minecraft:ice": 1,
            "minecraft:bowl": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 288.6,
        "baseXp": 192.4
    },
    "iced_coffee": {
        "name": "mc:iced_coffee",
        "result": "mc:iced_coffee",
        "requiredLevel": 64,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "mc:water_cup": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1,
            "minecraft:milk_bucket": 1
        },
        "maxAdditives": 2,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "affogato": {
        "name": "mc:affogato",
        "result": "mc:affogato",
        "requiredLevel": 88,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "mc:fresh_cream": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "dalgona": {
        "name": "mc:dalgona",
        "result": "mc:dalgona",
        "requiredLevel": 88,
        "needSpeed": [
            50,
            80
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "minecraft:sugar": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "coffee_jelly": {
        "name": "mc:coffee_jelly",
        "result": {
            "id": "mc:coffee_jelly",
            "count": 2
        },
        "requiredLevel": 75,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {
            "mc:fresh_cream": 1
        },
        "maxAdditives": 1,
        "baseMoney": 195.0,
        "baseXp": 130.0
    },
    "iced_cocoa": {
        "name": "mc:iced_cocoa",
        "result": "mc:iced_cocoa",
        "requiredLevel": 88,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_powder": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "coffee_milk": {
        "name": "mc:coffee_milk",
        "result": "mc:coffee_milk",
        "requiredLevel": 70,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "fruit_milk": {
        "name": "mc:fruit_milk",
        "result": "mc:fruit_milk",
        "requiredLevel": 78,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:banana": 1,
            "mc:mikan": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 202.2,
        "baseXp": 134.8
    },
    "tapioca_milk_tea": {
        "name": "mc:tapioca_milk_tea",
        "result": "mc:tapioca_milk_tea",
        "requiredLevel": 126,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:black_tea_leaves": 1,
            "minecraft:milk_bucket": 1,
            "mc:tapioca_pearls": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 317.4,
        "baseXp": 211.6
    },
    "brown_sugar_boba": {
        "name": "mc:brown_sugar_boba",
        "result": "mc:brown_sugar_boba",
        "requiredLevel": 107,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:tapioca_pearls": 1,
            "mc:brown_sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 271.8,
        "baseXp": 181.2
    },
    "thai_tea": {
        "name": "mc:thai_tea",
        "result": "mc:thai_tea",
        "requiredLevel": 88,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:black_tea_leaves": 1,
            "mc:condensed_milk": 1,
            "minecraft:ice": 1,
            "mc:star_anise": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "ginger_ale": {
        "name": "mc:ginger_ale",
        "result": "mc:ginger_ale",
        "requiredLevel": 53,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soda": 1,
            "mc:grated_ginger": 1,
            "minecraft:sugar": 1,
            "mc:lemon_juice": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:ice": 1
        },
        "maxAdditives": 1,
        "baseMoney": 142.2,
        "baseXp": 94.8
    },
    "tonic_water": {
        "name": "mc:tonic_water",
        "result": "mc:tonic_water",
        "requiredLevel": 54,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:soda": 1,
            "mc:lemon_juice": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "ramune": {
        "name": "mc:ramune",
        "result": "mc:ramune",
        "requiredLevel": 62,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "mc:lemon_juice": 1,
            "minecraft:glass_bottle": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "cream_soda": {
        "name": "mc:cream_soda",
        "result": "mc:cream_soda",
        "requiredLevel": 89,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:melon_soda": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "coffee_float": {
        "name": "mc:coffee_float",
        "result": "mc:coffee_float",
        "requiredLevel": 78,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "mc:fresh_cream": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 202.2,
        "baseXp": 134.8
    },
    "soy_milk_drink": {
        "name": "mc:soy_milk_drink",
        "result": "mc:soy_milk_drink",
        "requiredLevel": 45,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:soy_milk": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 123.0,
        "baseXp": 82.0
    },
    "horchata": {
        "name": "mc:horchata",
        "result": {
            "id": "mc:horchata",
            "count": 2
        },
        "requiredLevel": 94,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:cinnamon_powder": 1,
            "minecraft:sugar": 1,
            "minecraft:milk_bucket": 1,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:ice": 1
        },
        "maxAdditives": 1,
        "baseMoney": 240.6,
        "baseXp": 160.4
    },
    "shandy": {
        "name": "mc:shandy",
        "result": "mc:shandy",
        "requiredLevel": 54,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:beer": 1,
            "mc:ginger_ale": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "red_eye": {
        "name": "mc:red_eye",
        "result": "mc:red_eye",
        "requiredLevel": 45,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:beer": 1,
            "mc:tomato_juice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 123.0,
        "baseXp": 82.0
    },
    "imo_shochu_rock": {
        "name": "mc:imo_shochu_rock",
        "result": "mc:imo_shochu_rock",
        "requiredLevel": 64,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:shochu": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "chuhai_lemon": {
        "name": "mc:chuhai_lemon",
        "result": "mc:chuhai_lemon",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "mc:lemon": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "grapefruit_sour": {
        "name": "mc:grapefruit_sour",
        "result": "mc:grapefruit_sour",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "mc:mikan": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "oolong_hai": {
        "name": "mc:oolong_hai",
        "result": "mc:oolong_hai",
        "requiredLevel": 82,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:shochu": 1,
            "mc:green_tea_leaves": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "umeshu_soda": {
        "name": "mc:umeshu_soda",
        "result": "mc:umeshu_soda",
        "requiredLevel": 82,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:fruit_ume_liqueur": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "highball": {
        "name": "mc:highball",
        "result": "mc:highball",
        "requiredLevel": 67,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:whiskey": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {
            "mc:lemon": 1
        },
        "maxAdditives": 1,
        "baseMoney": 175.8,
        "baseXp": 117.2
    },
    "mizuwari": {
        "name": "mc:mizuwari",
        "result": "mc:mizuwari",
        "requiredLevel": 62,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:whiskey": 1,
            "mc:water_cup": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "moscow_mule": {
        "name": "mc:moscow_mule",
        "result": "mc:moscow_mule",
        "requiredLevel": 90,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:vodka": 1,
            "mc:ginger_ale": 1,
            "mc:lime": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 231.0,
        "baseXp": 154.0
    },
    "screwdriver": {
        "name": "mc:screwdriver",
        "result": "mc:screwdriver",
        "requiredLevel": 62,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:vodka": 1,
            "mc:mikan_juice": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "bloody_mary": {
        "name": "mc:bloody_mary",
        "result": "mc:bloody_mary",
        "requiredLevel": 94,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:vodka": 1,
            "mc:tomato_juice": 1,
            "mc:lemon_juice": 1,
            "mc:pepper": 1,
            "mc:cup": 1
        },
        "additives": {
            "mc:celery": 1
        },
        "maxAdditives": 1,
        "baseMoney": 240.6,
        "baseXp": 160.4
    },
    "salty_dog": {
        "name": "mc:salty_dog",
        "result": "mc:salty_dog",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:vodka": 1,
            "mc:mikan_juice": 1,
            "mc:salt": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "mojito": {
        "name": "mc:mojito",
        "result": "mc:mojito",
        "requiredLevel": 128,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:rum": 1,
            "mc:mint": 1,
            "mc:lime": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "cuba_libre": {
        "name": "mc:cuba_libre",
        "result": "mc:cuba_libre",
        "requiredLevel": 90,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:rum": 1,
            "mc:cola": 1,
            "mc:lime": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 231.0,
        "baseXp": 154.0
    },
    "pina_colada": {
        "name": "mc:pina_colada",
        "result": "mc:pina_colada",
        "requiredLevel": 99,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:rum": 1,
            "mc:pineapple": 1,
            "mc:coconut_milk": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 252.6,
        "baseXp": 168.4
    },
    "daiquiri": {
        "name": "mc:daiquiri",
        "result": "mc:daiquiri",
        "requiredLevel": 90,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:rum": 1,
            "mc:lime": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 231.0,
        "baseXp": 154.0
    },
    "gin_tonic": {
        "name": "mc:gin_tonic",
        "result": "mc:gin_tonic",
        "requiredLevel": 90,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:gin": 1,
            "mc:tonic_water": 1,
            "mc:lime": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 231.0,
        "baseXp": 154.0
    },
    "gin_fizz": {
        "name": "mc:gin_fizz",
        "result": "mc:gin_fizz",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:gin": 1,
            "mc:lemon_juice": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "martini": {
        "name": "mc:martini",
        "result": "mc:martini",
        "requiredLevel": 62,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:gin": 1,
            "mc:white_wine": 1,
            "mc:ovlive": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "margarita": {
        "name": "mc:margarita",
        "result": "mc:margarita",
        "requiredLevel": 98,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tequila": 1,
            "mc:lime": 1,
            "mc:salt": 1,
            "mc:mikan": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 250.2,
        "baseXp": 166.8
    },
    "tequila_sunrise": {
        "name": "mc:tequila_sunrise",
        "result": "mc:tequila_sunrise",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tequila": 1,
            "mc:mikan_juice": 1,
            "mc:raspberry": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "kahlua_milk": {
        "name": "mc:kahlua_milk",
        "result": "mc:kahlua_milk",
        "requiredLevel": 91,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:coffee_liqueur": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "cassis_orange": {
        "name": "mc:cassis_orange",
        "result": "mc:cassis_orange",
        "requiredLevel": 82,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:fruit_blueberry_liqueur": 1,
            "mc:mikan_juice": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "peach_fizz": {
        "name": "mc:peach_fizz",
        "result": "mc:peach_fizz",
        "requiredLevel": 82,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:fruit_peach_liqueur": 1,
            "mc:mikan_juice": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "spritz": {
        "name": "mc:spritz",
        "result": "mc:spritz",
        "requiredLevel": 62,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:white_wine": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "kir": {
        "name": "mc:kir",
        "result": "mc:kir",
        "requiredLevel": 64,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:white_wine": 1,
            "mc:fruit_blueberry_liqueur": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "mimosa": {
        "name": "mc:mimosa",
        "result": "mc:mimosa",
        "requiredLevel": 45,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:sparkling_wine": 1,
            "mc:mikan_juice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 123.0,
        "baseXp": 82.0
    },
    "sour_lime": {
        "name": "mc:sour_lime",
        "result": "mc:sour_lime",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:lime": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sour_yuzu": {
        "name": "mc:sour_yuzu",
        "result": "mc:sour_yuzu",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:yuzu": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sour_ume": {
        "name": "mc:sour_ume",
        "result": "mc:sour_ume",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:ume": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sour_grape": {
        "name": "mc:sour_grape",
        "result": "mc:sour_grape",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:grape": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sour_peach": {
        "name": "mc:sour_peach",
        "result": "mc:sour_peach",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:peach": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sour_apple": {
        "name": "mc:sour_apple",
        "result": "mc:sour_apple",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "minecraft:apple": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sour_pineapple": {
        "name": "mc:sour_pineapple",
        "result": "mc:sour_pineapple",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:pineapple": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sour_mango": {
        "name": "mc:sour_mango",
        "result": "mc:sour_mango",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:mango": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sour_kiwi": {
        "name": "mc:sour_kiwi",
        "result": "mc:sour_kiwi",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:kiwi": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sour_strawberry": {
        "name": "mc:sour_strawberry",
        "result": "mc:sour_strawberry",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:straw_berry": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sour_blueberry": {
        "name": "mc:sour_blueberry",
        "result": "mc:sour_blueberry",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:blueberry": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sour_cherry": {
        "name": "mc:sour_cherry",
        "result": "mc:sour_cherry",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:cherry": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sour_pear": {
        "name": "mc:sour_pear",
        "result": "mc:sour_pear",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:pear": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sour_melon": {
        "name": "mc:sour_melon",
        "result": "mc:sour_melon",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "minecraft:melon_slice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sour_raspberry": {
        "name": "mc:sour_raspberry",
        "result": "mc:sour_raspberry",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:raspberry": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sour_passion": {
        "name": "mc:sour_passion",
        "result": "mc:sour_passion",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:papaya": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sour_persimmon": {
        "name": "mc:sour_persimmon",
        "result": "mc:sour_persimmon",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shochu": 1,
            "mc:soda": 1,
            "minecraft:ice": 1,
            "mc:persimmon": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "fsoda_lime": {
        "name": "mc:fsoda_lime",
        "result": "mc:fsoda_lime",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:lime": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fsoda_yuzu": {
        "name": "mc:fsoda_yuzu",
        "result": "mc:fsoda_yuzu",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:yuzu": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fsoda_grape": {
        "name": "mc:fsoda_grape",
        "result": "mc:fsoda_grape",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:grape": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fsoda_peach": {
        "name": "mc:fsoda_peach",
        "result": "mc:fsoda_peach",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:peach": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fsoda_apple": {
        "name": "mc:fsoda_apple",
        "result": "mc:fsoda_apple",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "minecraft:apple": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fsoda_mango": {
        "name": "mc:fsoda_mango",
        "result": "mc:fsoda_mango",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:mango": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fsoda_kiwi": {
        "name": "mc:fsoda_kiwi",
        "result": "mc:fsoda_kiwi",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:kiwi": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fsoda_strawberry": {
        "name": "mc:fsoda_strawberry",
        "result": "mc:fsoda_strawberry",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:straw_berry": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fsoda_mikan": {
        "name": "mc:fsoda_mikan",
        "result": "mc:fsoda_mikan",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:mikan": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fsoda_blueberry": {
        "name": "mc:fsoda_blueberry",
        "result": "mc:fsoda_blueberry",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:blueberry": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fsoda_cherry": {
        "name": "mc:fsoda_cherry",
        "result": "mc:fsoda_cherry",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:cherry": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fsoda_pear": {
        "name": "mc:fsoda_pear",
        "result": "mc:fsoda_pear",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:pear": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fsoda_raspberry": {
        "name": "mc:fsoda_raspberry",
        "result": "mc:fsoda_raspberry",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:raspberry": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "fsoda_passion": {
        "name": "mc:fsoda_passion",
        "result": "mc:fsoda_passion",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:papaya": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "lassi_peach": {
        "name": "mc:lassi_peach",
        "result": "mc:lassi_peach",
        "requiredLevel": 88,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:yogurt": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:peach": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "lassi_apple": {
        "name": "mc:lassi_apple",
        "result": "mc:lassi_apple",
        "requiredLevel": 88,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:yogurt": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "minecraft:apple": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "lassi_pineapple": {
        "name": "mc:lassi_pineapple",
        "result": "mc:lassi_pineapple",
        "requiredLevel": 88,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:yogurt": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:pineapple": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "lassi_kiwi": {
        "name": "mc:lassi_kiwi",
        "result": "mc:lassi_kiwi",
        "requiredLevel": 88,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:yogurt": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:kiwi": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "lassi_strawberry": {
        "name": "mc:lassi_strawberry",
        "result": "mc:lassi_strawberry",
        "requiredLevel": 88,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:yogurt": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:straw_berry": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "lassi_mikan": {
        "name": "mc:lassi_mikan",
        "result": "mc:lassi_mikan",
        "requiredLevel": 88,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:yogurt": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:mikan": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "lassi_blueberry": {
        "name": "mc:lassi_blueberry",
        "result": "mc:lassi_blueberry",
        "requiredLevel": 88,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:yogurt": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:blueberry": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "lassi_melon": {
        "name": "mc:lassi_melon",
        "result": "mc:lassi_melon",
        "requiredLevel": 88,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:yogurt": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "minecraft:melon_slice": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "lassi_raspberry": {
        "name": "mc:lassi_raspberry",
        "result": "mc:lassi_raspberry",
        "requiredLevel": 88,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:yogurt": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:raspberry": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "lassi_passion": {
        "name": "mc:lassi_passion",
        "result": "mc:lassi_passion",
        "requiredLevel": 88,
        "needSpeed": [
            30,
            60
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:yogurt": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:papaya": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "cocktx_ginger_hi": {
        "name": "mc:cocktx_ginger_hi",
        "result": "mc:cocktx_ginger_hi",
        "requiredLevel": 98,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:ice": 1,
            "mc:whiskey": 1,
            "mc:grated_ginger": 1,
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 250.2,
        "baseXp": 166.8
    },
    "cocktx_coke_hi": {
        "name": "mc:cocktx_coke_hi",
        "result": "mc:cocktx_coke_hi",
        "requiredLevel": 72,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:ice": 1,
            "mc:whiskey": 1,
            "mc:cola": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 187.8,
        "baseXp": 125.2
    },
    "cocktx_oolong_hai2": {
        "name": "mc:cocktx_oolong_hai2",
        "result": "mc:cocktx_oolong_hai2",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:ice": 1,
            "mc:shochu": 1,
            "mc:black_tea_leaves": 1,
            "mc:green_tea_leaves": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "cocktx_umeshu_rock": {
        "name": "mc:cocktx_umeshu_rock",
        "result": "mc:cocktx_umeshu_rock",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:ice": 1,
            "mc:ume": 2,
            "mc:shochu": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "cocktx_oyuwari": {
        "name": "mc:cocktx_oyuwari",
        "result": "mc:cocktx_oyuwari",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:ice": 1,
            "mc:shochu": 1,
            "mc:umeboshi": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "cocktx_hoppy": {
        "name": "mc:cocktx_hoppy",
        "result": "mc:cocktx_hoppy",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:ice": 1,
            "mc:shochu": 1,
            "mc:hops": 1,
            "mc:soda": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "cocktx_kitty": {
        "name": "mc:cocktx_kitty",
        "result": "mc:cocktx_kitty",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:ice": 1,
            "mc:red_wine": 1,
            "mc:grated_ginger": 1,
            "mc:soda": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "cocktx_gimlet": {
        "name": "mc:cocktx_gimlet",
        "result": "mc:cocktx_gimlet",
        "requiredLevel": 80,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:ice": 1,
            "mc:gin": 1,
            "mc:lime": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 207.0,
        "baseXp": 138.0
    },
    "cocktx_kahlua_milk": {
        "name": "mc:cocktx_kahlua_milk",
        "result": "mc:cocktx_kahlua_milk",
        "requiredLevel": 82,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:ice": 1,
            "mc:coffee_liqueur": 1,
            "minecraft:milk_bucket": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "cocktx_tamago_zake": {
        "name": "mc:cocktx_tamago_zake",
        "result": "mc:cocktx_tamago_zake",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:ice": 1,
            "mc:sake": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "cocktx_amazake_ginger": {
        "name": "mc:cocktx_amazake_ginger",
        "result": "mc:cocktx_amazake_ginger",
        "requiredLevel": 90,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:ice": 1,
            "mc:koji": 1,
            "mc:cooked_rice": 1,
            "mc:grated_ginger": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 231.0,
        "baseXp": 154.0
    },
    "cocktx_soju_yakult": {
        "name": "mc:cocktx_soju_yakult",
        "result": "mc:cocktx_soju_yakult",
        "requiredLevel": 101,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:ice": 1,
            "mc:shochu": 1,
            "mc:yogurt": 1,
            "mc:soda": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    }
    // Food catalog end
};
