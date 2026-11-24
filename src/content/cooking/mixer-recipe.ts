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
        "requiredLevel": 24,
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
        "baseMoney": 72.6,
        "baseXp": 48.4
    },
    "egg_beaten": {
        "name": "mc:egg_beaten",
        "result": "mc:egg_beaten",
        "requiredLevel": 6,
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
        "baseMoney": 29.4,
        "baseXp": 19.6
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
        "requiredLevel": 6,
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
        "baseMoney": 29.4,
        "baseXp": 19.6
    },
    "soy_milk": {
        "name": "mc:soy_milk",
        "result": "mc:soy_milk",
        "requiredLevel": 8,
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
        "baseMoney": 34.2,
        "baseXp": 22.8
    },
    "fish_paste": {
        "name": "mc:fish_paste",
        "result": {
            "id": "mc:fish_paste",
            "count": 2
        },
        "requiredLevel": 28,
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
        "baseMoney": 82.2,
        "baseXp": 54.8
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
        "requiredLevel": 8,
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
        "baseMoney": 34.2,
        "baseXp": 22.8
    },
    "coconut_milk": {
        "name": "mc:coconut_milk",
        "result": {
            "id": "mc:coconut_milk",
            "count": 2
        },
        "requiredLevel": 7,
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
        "baseMoney": 31.8,
        "baseXp": 21.2
    },
    "buckwheat_flour": {
        "name": "mc:buckwheat_flour",
        "result": "mc:buckwheat_flour",
        "requiredLevel": 6,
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
        "baseMoney": 29.4,
        "baseXp": 19.6
    },
    "shiratamako": {
        "name": "mc:shiratamako",
        "result": "mc:shiratamako",
        "requiredLevel": 6,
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
        "baseMoney": 29.4,
        "baseXp": 19.6
    },
    "joshinko": {
        "name": "mc:joshinko",
        "result": "mc:joshinko",
        "requiredLevel": 6,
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
        "baseMoney": 29.4,
        "baseXp": 19.6
    },
    "baking_powder": {
        "name": "mc:baking_powder",
        "result": {
            "id": "mc:baking_powder",
            "count": 3
        },
        "requiredLevel": 23,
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
        "baseMoney": 70.2,
        "baseXp": 46.8
    },
    "matcha": {
        "name": "mc:matcha",
        "result": "mc:matcha",
        "requiredLevel": 6,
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
        "baseMoney": 29.4,
        "baseXp": 19.6
    },
    "cocoa_powder": {
        "name": "mc:cocoa_powder",
        "result": "mc:cocoa_powder",
        "requiredLevel": 6,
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
        "baseMoney": 29.4,
        "baseXp": 19.6
    },
    "sesame_paste": {
        "name": "mc:sesame_paste",
        "result": "mc:sesame_paste",
        "requiredLevel": 19,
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
        "baseMoney": 60.6,
        "baseXp": 40.4
    },
    "sesame_oil": {
        "name": "mc:sesame_oil",
        "result": "mc:sesame_oil",
        "requiredLevel": 24,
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
        "baseMoney": 72.6,
        "baseXp": 48.4
    },
    "sansho_powder": {
        "name": "mc:sansho_powder",
        "result": {
            "id": "mc:sansho_powder",
            "count": 2
        },
        "requiredLevel": 6,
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
        "baseMoney": 29.4,
        "baseXp": 19.6
    },
    "shichimi": {
        "name": "mc:shichimi",
        "result": {
            "id": "mc:shichimi",
            "count": 4
        },
        "requiredLevel": 37,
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
        "baseMoney": 103.8,
        "baseXp": 69.2
    },
    "cinnamon_powder": {
        "name": "mc:cinnamon_powder",
        "result": {
            "id": "mc:cinnamon_powder",
            "count": 2
        },
        "requiredLevel": 6,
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
        "baseMoney": 29.4,
        "baseXp": 19.6
    },
    "turmeric_powder": {
        "name": "mc:turmeric_powder",
        "result": {
            "id": "mc:turmeric_powder",
            "count": 2
        },
        "requiredLevel": 7,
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
        "baseMoney": 31.8,
        "baseXp": 21.2
    },
    "ponzu": {
        "name": "mc:ponzu",
        "result": {
            "id": "mc:ponzu",
            "count": 3
        },
        "requiredLevel": 156,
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
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "sushi_vinegar": {
        "name": "mc:sushi_vinegar",
        "result": {
            "id": "mc:sushi_vinegar",
            "count": 3
        },
        "requiredLevel": 156,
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
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "goma_dare": {
        "name": "mc:goma_dare",
        "result": {
            "id": "mc:goma_dare",
            "count": 3
        },
        "requiredLevel": 155,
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
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "tartar_sauce": {
        "name": "mc:tartar_sauce",
        "result": {
            "id": "mc:tartar_sauce",
            "count": 2
        },
        "requiredLevel": 29,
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
        "baseMoney": 84.6,
        "baseXp": 56.4
    },
    "pesto": {
        "name": "mc:pesto",
        "result": {
            "id": "mc:pesto",
            "count": 2
        },
        "requiredLevel": 36,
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
        "baseMoney": 101.4,
        "baseXp": 67.6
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
        "requiredLevel": 24,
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
        "baseMoney": 72.6,
        "baseXp": 48.4
    },
    "spaghetti_noodle": {
        "name": "mc:spaghetti_noodle",
        "result": {
            "id": "mc:spaghetti_noodle",
            "count": 3
        },
        "requiredLevel": 11,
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
        "baseMoney": 41.4,
        "baseXp": 27.6
    },
    "lasagna_sheet": {
        "name": "mc:lasagna_sheet",
        "result": {
            "id": "mc:lasagna_sheet",
            "count": 3
        },
        "requiredLevel": 8,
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
        "baseMoney": 34.2,
        "baseXp": 22.8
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
        "requiredLevel": 11,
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
        "baseMoney": 41.4,
        "baseXp": 27.6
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
        "requiredLevel": 24,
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
        "baseMoney": 72.6,
        "baseXp": 48.4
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
        "requiredLevel": 24,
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
        "baseMoney": 72.6,
        "baseXp": 48.4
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
        "requiredLevel": 7,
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
        "baseMoney": 31.8,
        "baseXp": 21.2
    },
    "cookie_dough": {
        "name": "mc:cookie_dough",
        "result": {
            "id": "mc:cookie_dough",
            "count": 4
        },
        "requiredLevel": 9,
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
        "baseMoney": 36.6,
        "baseXp": 24.4
    },
    "pancake_batter": {
        "name": "mc:pancake_batter",
        "result": {
            "id": "mc:pancake_batter",
            "count": 3
        },
        "requiredLevel": 75,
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
        "baseMoney": 195.0,
        "baseXp": 130.0
    },
    "naan_dough": {
        "name": "mc:naan_dough",
        "result": {
            "id": "mc:naan_dough",
            "count": 2
        },
        "requiredLevel": 29,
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
        "baseMoney": 84.6,
        "baseXp": 56.4
    },
    "dumpling_filling": {
        "name": "mc:dumpling_filling",
        "result": {
            "id": "mc:dumpling_filling",
            "count": 3
        },
        "requiredLevel": 36,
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
        "baseMoney": 101.4,
        "baseXp": 67.6
    },
    "sushi_rice": {
        "name": "mc:sushi_rice",
        "result": {
            "id": "mc:sushi_rice",
            "count": 2
        },
        "requiredLevel": 176,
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
        "baseMoney": 437.4,
        "baseXp": 291.6
    },
    "mashed_sweet_potato": {
        "name": "mc:mashed_sweet_potato",
        "result": {
            "id": "mc:mashed_sweet_potato",
            "count": 2
        },
        "requiredLevel": 11,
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
        "baseMoney": 41.4,
        "baseXp": 27.6
    },
    "chestnut_paste": {
        "name": "mc:chestnut_paste",
        "result": {
            "id": "mc:chestnut_paste",
            "count": 2
        },
        "requiredLevel": 7,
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
        "baseMoney": 31.8,
        "baseXp": 21.2
    },
    "whipped_matcha_cream": {
        "name": "mc:whipped_matcha_cream",
        "result": {
            "id": "mc:whipped_matcha_cream",
            "count": 2
        },
        "requiredLevel": 29,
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
        "baseMoney": 84.6,
        "baseXp": 56.4
    },
    "chili_powder": {
        "name": "mc:chili_powder",
        "result": {
            "id": "mc:chili_powder",
            "count": 2
        },
        "requiredLevel": 6,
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
        "baseMoney": 29.4,
        "baseXp": 19.6
    },
    "sesame_seed_powder": {
        "name": "mc:sesame_seed_powder",
        "result": {
            "id": "mc:sesame_seed_powder",
            "count": 2
        },
        "requiredLevel": 19,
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
        "baseMoney": 60.6,
        "baseXp": 40.4
    },
    "peanut_butter": {
        "name": "mc:peanut_butter",
        "result": {
            "id": "mc:peanut_butter",
            "count": 2
        },
        "requiredLevel": 8,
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
        "baseMoney": 34.2,
        "baseXp": 22.8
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
        "requiredLevel": 12,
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
        "baseMoney": 43.8,
        "baseXp": 29.2
    },
    "mayonnaise": {
        "name": "mc:mayonnaise",
        "result": {
            "id": "mc:mayonnaise",
            "count": 3
        },
        "requiredLevel": 11,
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
        "baseMoney": 41.4,
        "baseXp": 27.6
    },
    "mashed_potato": {
        "name": "mc:mashed_potato",
        "result": {
            "id": "mc:mashed_potato",
            "count": 2
        },
        "requiredLevel": 11,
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
        "baseMoney": 41.4,
        "baseXp": 27.6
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
        "requiredLevel": 8,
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
        "baseMoney": 34.2,
        "baseXp": 22.8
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
        "requiredLevel": 7,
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
        "baseMoney": 31.8,
        "baseXp": 21.2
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
        "requiredLevel": 12,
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
        "baseMoney": 43.8,
        "baseXp": 29.2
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
        "requiredLevel": 29,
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
        "baseMoney": 84.6,
        "baseXp": 56.4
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
        "requiredLevel": 12,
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
        "baseMoney": 43.8,
        "baseXp": 29.2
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
        "requiredLevel": 11,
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
        "baseMoney": 41.4,
        "baseXp": 27.6
    },
    "whipped_cream": {
        "name": "mc:whipped_cream",
        "result": {
            "id": "mc:whipped_cream",
            "count": 2
        },
        "requiredLevel": 25,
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
        "baseMoney": 75.0,
        "baseXp": 50.0
    },
    "cocoa_paste": {
        "name": "mc:cocoa_paste",
        "result": "mc:cocoa_paste",
        "requiredLevel": 6,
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
        "baseMoney": 29.4,
        "baseXp": 19.6
    },
    "cocoa_butter": {
        "name": "mc:cocoa_butter",
        "result": "mc:cocoa_butter",
        "requiredLevel": 6,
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
        "baseMoney": 29.4,
        "baseXp": 19.6
    },
    "cornmeal": {
        "name": "mc:cornmeal",
        "result": {
            "id": "mc:cornmeal",
            "count": 2
        },
        "requiredLevel": 6,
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
        "baseMoney": 29.4,
        "baseXp": 19.6
    },
    "mustard": {
        "name": "mc:mustard",
        "result": {
            "id": "mc:mustard",
            "count": 3
        },
        "requiredLevel": 156,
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
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "thousand_dressing": {
        "name": "mc:thousand_dressing",
        "result": {
            "id": "mc:thousand_dressing",
            "count": 3
        },
        "requiredLevel": 185,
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
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "penne": {
        "name": "mc:penne",
        "result": {
            "id": "mc:penne",
            "count": 3
        },
        "requiredLevel": 11,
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
        "baseMoney": 41.4,
        "baseXp": 27.6
    },
    "green_curry_paste": {
        "name": "mc:green_curry_paste",
        "result": {
            "id": "mc:green_curry_paste",
            "count": 3
        },
        "requiredLevel": 16,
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
        "baseMoney": 53.4,
        "baseXp": 35.6
    },
    "red_curry_paste": {
        "name": "mc:red_curry_paste",
        "result": {
            "id": "mc:red_curry_paste",
            "count": 3
        },
        "requiredLevel": 16,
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
        "baseMoney": 53.4,
        "baseXp": 35.6
    },
    "liver_pate": {
        "name": "mc:liver_pate",
        "result": {
            "id": "mc:liver_pate",
            "count": 3
        },
        "requiredLevel": 28,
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
        "baseMoney": 82.2,
        "baseXp": 54.8
    },
    "hoisin_peanut_sauce": {
        "name": "mc:hoisin_peanut_sauce",
        "result": {
            "id": "mc:hoisin_peanut_sauce",
            "count": 3
        },
        "requiredLevel": 36,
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
        "baseMoney": 101.4,
        "baseXp": 67.6
    },
    "sambal": {
        "name": "mc:sambal",
        "result": {
            "id": "mc:sambal",
            "count": 3
        },
        "requiredLevel": 16,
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
        "baseMoney": 53.4,
        "baseXp": 35.6
    },
    "chickpea_flour": {
        "name": "mc:chickpea_flour",
        "result": {
            "id": "mc:chickpea_flour",
            "count": 2
        },
        "requiredLevel": 6,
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
        "baseMoney": 29.4,
        "baseXp": 19.6
    },
    "coconut_chutney": {
        "name": "mc:coconut_chutney",
        "result": {
            "id": "mc:coconut_chutney",
            "count": 3
        },
        "requiredLevel": 16,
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
        "baseMoney": 53.4,
        "baseXp": 35.6
    },
    "fettuccine": {
        "name": "mc:fettuccine",
        "result": {
            "id": "mc:fettuccine",
            "count": 3
        },
        "requiredLevel": 9,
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
        "baseMoney": 36.6,
        "baseXp": 24.4
    },
    "linguine": {
        "name": "mc:linguine",
        "result": {
            "id": "mc:linguine",
            "count": 3
        },
        "requiredLevel": 11,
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
        "baseMoney": 41.4,
        "baseXp": 27.6
    },
    "horenso_gomaae": {
        "name": "mc:horenso_gomaae",
        "result": {
            "id": "mc:horenso_gomaae",
            "count": 2
        },
        "requiredLevel": 124,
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
        "baseMoney": 312.6,
        "baseXp": 208.4
    },
    "ingen_gomaae": {
        "name": "mc:ingen_gomaae",
        "result": {
            "id": "mc:ingen_gomaae",
            "count": 2
        },
        "requiredLevel": 124,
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
        "baseMoney": 312.6,
        "baseXp": 208.4
    },
    "sunomono": {
        "name": "mc:sunomono",
        "result": {
            "id": "mc:sunomono",
            "count": 2
        },
        "requiredLevel": 246,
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
        "baseMoney": 605.4,
        "baseXp": 403.6
    },
    "potato_salad": {
        "name": "mc:potato_salad",
        "result": {
            "id": "mc:potato_salad",
            "count": 2
        },
        "requiredLevel": 107,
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
        "baseMoney": 271.8,
        "baseXp": 181.2
    },
    "macaroni_salad": {
        "name": "mc:macaroni_salad",
        "result": {
            "id": "mc:macaroni_salad",
            "count": 2
        },
        "requiredLevel": 95,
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
        "baseMoney": 243.0,
        "baseXp": 162.0
    },
    "tamago_salad": {
        "name": "mc:tamago_salad",
        "result": {
            "id": "mc:tamago_salad",
            "count": 2
        },
        "requiredLevel": 65,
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
        "baseMoney": 171.0,
        "baseXp": 114.0
    },
    "harusame_salad": {
        "name": "mc:harusame_salad",
        "result": {
            "id": "mc:harusame_salad",
            "count": 2
        },
        "requiredLevel": 257,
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
        "baseMoney": 631.8,
        "baseXp": 421.2
    },
    "coleslaw": {
        "name": "mc:coleslaw",
        "result": {
            "id": "mc:coleslaw",
            "count": 2
        },
        "requiredLevel": 82,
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
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "okura_natto": {
        "name": "mc:okura_natto",
        "result": "mc:okura_natto",
        "requiredLevel": 56,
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
        "baseMoney": 149.4,
        "baseXp": 99.6
    },
    "moyashi_namul": {
        "name": "mc:moyashi_namul",
        "result": {
            "id": "mc:moyashi_namul",
            "count": 2
        },
        "requiredLevel": 114,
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
        "baseMoney": 288.6,
        "baseXp": 192.4
    },
    "shira_ae": {
        "name": "mc:shira_ae",
        "result": {
            "id": "mc:shira_ae",
            "count": 2
        },
        "requiredLevel": 146,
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
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "hiyajiru": {
        "name": "mc:hiyajiru",
        "result": {
            "id": "mc:hiyajiru",
            "count": 2
        },
        "requiredLevel": 187,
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
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "black_chocolate": {
        "name": "mc:black_chocolate",
        "result": {
            "id": "mc:black_chocolate",
            "count": 3
        },
        "requiredLevel": 45,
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
        "baseMoney": 123.0,
        "baseXp": 82.0
    },
    "milk_chocolate": {
        "name": "mc:milk_chocolate",
        "result": {
            "id": "mc:milk_chocolate",
            "count": 3
        },
        "requiredLevel": 56,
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
        "baseMoney": 149.4,
        "baseXp": 99.6
    },
    "white_chocolate": {
        "name": "mc:white_chocolate",
        "result": {
            "id": "mc:white_chocolate",
            "count": 3
        },
        "requiredLevel": 56,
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
        "baseMoney": 149.4,
        "baseXp": 99.6
    },
    "cotton_candy": {
        "name": "mc:cotton_candy",
        "result": "mc:cotton_candy",
        "requiredLevel": 12,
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
        "baseMoney": 43.8,
        "baseXp": 29.2
    },
    "apple_juice": {
        "name": "mc:apple_juice",
        "result": "mc:apple_juice",
        "requiredLevel": 11,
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
        "baseMoney": 41.4,
        "baseXp": 27.6
    },
    "mikan_juice": {
        "name": "mc:mikan_juice",
        "result": "mc:mikan_juice",
        "requiredLevel": 14,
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
        "baseMoney": 48.6,
        "baseXp": 32.4
    },
    "sweet_berry_juice": {
        "name": "mc:sweet_berry_juice",
        "result": "mc:sweet_berry_juice",
        "requiredLevel": 14,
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
        "baseMoney": 48.6,
        "baseXp": 32.4
    },
    "glow_berry_juice": {
        "name": "mc:glow_berry_juice",
        "result": "mc:glow_berry_juice",
        "requiredLevel": 13,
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
        "baseMoney": 46.2,
        "baseXp": 30.8
    },
    "aoziru": {
        "name": "mc:aoziru",
        "result": "mc:aoziru",
        "requiredLevel": 18,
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
        "baseMoney": 58.2,
        "baseXp": 38.8
    },
    "melon_soda": {
        "name": "mc:melon_soda",
        "result": "mc:melon_soda",
        "requiredLevel": 62,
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
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "fruit_strawberry_juice": {
        "name": "mc:fruit_strawberry_juice",
        "result": "mc:fruit_strawberry_juice",
        "requiredLevel": 13,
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
        "baseMoney": 46.2,
        "baseXp": 30.8
    },
    "fruit_strawberry_smoothie": {
        "name": "mc:fruit_strawberry_smoothie",
        "result": "mc:fruit_strawberry_smoothie",
        "requiredLevel": 72,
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
        "baseMoney": 187.8,
        "baseXp": 125.2
    },
    "fruit_strawberry_milk": {
        "name": "mc:fruit_strawberry_milk",
        "result": "mc:fruit_strawberry_milk",
        "requiredLevel": 25,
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
        "baseMoney": 75.0,
        "baseXp": 50.0
    },
    "fruit_strawberry_jelly": {
        "name": "mc:fruit_strawberry_jelly",
        "result": {
            "id": "mc:fruit_strawberry_jelly",
            "count": 2
        },
        "requiredLevel": 49,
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
        "baseMoney": 132.6,
        "baseXp": 88.4
    },
    "fruit_strawberry_mousse": {
        "name": "mc:fruit_strawberry_mousse",
        "result": {
            "id": "mc:fruit_strawberry_mousse",
            "count": 2
        },
        "requiredLevel": 72,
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
        "baseMoney": 187.8,
        "baseXp": 125.2
    },
    "fruit_strawberry_parfait": {
        "name": "mc:fruit_strawberry_parfait",
        "result": "mc:fruit_strawberry_parfait",
        "requiredLevel": 146,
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
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "fruit_strawberry_shortcake": {
        "name": "mc:fruit_strawberry_shortcake",
        "result": {
            "id": "mc:fruit_strawberry_shortcake",
            "count": 4
        },
        "requiredLevel": 124,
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
        "baseMoney": 312.6,
        "baseXp": 208.4
    },
    "fruit_mikan_jelly": {
        "name": "mc:fruit_mikan_jelly",
        "result": {
            "id": "mc:fruit_mikan_jelly",
            "count": 2
        },
        "requiredLevel": 49,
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
        "baseMoney": 132.6,
        "baseXp": 88.4
    },
    "fruit_mikan_parfait": {
        "name": "mc:fruit_mikan_parfait",
        "result": "mc:fruit_mikan_parfait",
        "requiredLevel": 146,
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
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "fruit_mikan_smoothie": {
        "name": "mc:fruit_mikan_smoothie",
        "result": "mc:fruit_mikan_smoothie",
        "requiredLevel": 72,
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
        "baseMoney": 187.8,
        "baseXp": 125.2
    },
    "fruit_pineapple_juice": {
        "name": "mc:fruit_pineapple_juice",
        "result": "mc:fruit_pineapple_juice",
        "requiredLevel": 13,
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
        "baseMoney": 46.2,
        "baseXp": 30.8
    },
    "fruit_pineapple_smoothie": {
        "name": "mc:fruit_pineapple_smoothie",
        "result": "mc:fruit_pineapple_smoothie",
        "requiredLevel": 72,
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
        "baseMoney": 187.8,
        "baseXp": 125.2
    },
    "fruit_pineapple_jelly": {
        "name": "mc:fruit_pineapple_jelly",
        "result": {
            "id": "mc:fruit_pineapple_jelly",
            "count": 2
        },
        "requiredLevel": 49,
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
        "baseMoney": 132.6,
        "baseXp": 88.4
    },
    "fruit_pineapple_parfait": {
        "name": "mc:fruit_pineapple_parfait",
        "result": "mc:fruit_pineapple_parfait",
        "requiredLevel": 146,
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
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "fruit_apple_smoothie": {
        "name": "mc:fruit_apple_smoothie",
        "result": "mc:fruit_apple_smoothie",
        "requiredLevel": 71,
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
        "baseMoney": 185.4,
        "baseXp": 123.6
    },
    "fruit_apple_jelly": {
        "name": "mc:fruit_apple_jelly",
        "result": {
            "id": "mc:fruit_apple_jelly",
            "count": 2
        },
        "requiredLevel": 47,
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
        "baseMoney": 127.8,
        "baseXp": 85.2
    },
    "fruit_melon_juice": {
        "name": "mc:fruit_melon_juice",
        "result": "mc:fruit_melon_juice",
        "requiredLevel": 12,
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
        "baseMoney": 43.8,
        "baseXp": 29.2
    },
    "fruit_melon_smoothie": {
        "name": "mc:fruit_melon_smoothie",
        "result": "mc:fruit_melon_smoothie",
        "requiredLevel": 72,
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
        "baseMoney": 187.8,
        "baseXp": 125.2
    },
    "fruit_melon_parfait": {
        "name": "mc:fruit_melon_parfait",
        "result": "mc:fruit_melon_parfait",
        "requiredLevel": 146,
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
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "fruit_melon_shortcake": {
        "name": "mc:fruit_melon_shortcake",
        "result": {
            "id": "mc:fruit_melon_shortcake",
            "count": 4
        },
        "requiredLevel": 124,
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
        "baseMoney": 312.6,
        "baseXp": 208.4
    },
    "fruit_melon_jelly": {
        "name": "mc:fruit_melon_jelly",
        "result": {
            "id": "mc:fruit_melon_jelly",
            "count": 2
        },
        "requiredLevel": 48,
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
        "baseMoney": 130.2,
        "baseXp": 86.8
    },
    "fruit_lemon_juice": {
        "name": "mc:fruit_lemon_juice",
        "result": "mc:fruit_lemon_juice",
        "requiredLevel": 12,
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
        "baseMoney": 43.8,
        "baseXp": 29.2
    },
    "fruit_lemon_lemonade": {
        "name": "mc:fruit_lemon_lemonade",
        "result": "mc:fruit_lemon_lemonade",
        "requiredLevel": 54,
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
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "fruit_lemon_squash": {
        "name": "mc:fruit_lemon_squash",
        "result": "mc:fruit_lemon_squash",
        "requiredLevel": 48,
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
        "baseMoney": 130.2,
        "baseXp": 86.8
    },
    "fruit_lemon_jelly": {
        "name": "mc:fruit_lemon_jelly",
        "result": {
            "id": "mc:fruit_lemon_jelly",
            "count": 2
        },
        "requiredLevel": 48,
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
        "baseMoney": 130.2,
        "baseXp": 86.8
    },
    "fruit_lemon_mousse": {
        "name": "mc:fruit_lemon_mousse",
        "result": {
            "id": "mc:fruit_lemon_mousse",
            "count": 2
        },
        "requiredLevel": 71,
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
        "baseMoney": 185.4,
        "baseXp": 123.6
    },
    "fruit_lime_lemonade": {
        "name": "mc:fruit_lime_lemonade",
        "result": "mc:fruit_lime_lemonade",
        "requiredLevel": 54,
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
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "fruit_lime_squash": {
        "name": "mc:fruit_lime_squash",
        "result": "mc:fruit_lime_squash",
        "requiredLevel": 48,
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
        "baseMoney": 130.2,
        "baseXp": 86.8
    },
    "fruit_lime_jelly": {
        "name": "mc:fruit_lime_jelly",
        "result": {
            "id": "mc:fruit_lime_jelly",
            "count": 2
        },
        "requiredLevel": 48,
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
        "baseMoney": 130.2,
        "baseXp": 86.8
    },
    "fruit_yuzu_jelly": {
        "name": "mc:fruit_yuzu_jelly",
        "result": {
            "id": "mc:fruit_yuzu_jelly",
            "count": 2
        },
        "requiredLevel": 49,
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
        "baseMoney": 132.6,
        "baseXp": 88.4
    },
    "fruit_yuzu_lemonade": {
        "name": "mc:fruit_yuzu_lemonade",
        "result": "mc:fruit_yuzu_lemonade",
        "requiredLevel": 54,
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
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "fruit_ume_jelly": {
        "name": "mc:fruit_ume_jelly",
        "result": {
            "id": "mc:fruit_ume_jelly",
            "count": 2
        },
        "requiredLevel": 49,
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
        "baseMoney": 132.6,
        "baseXp": 88.4
    },
    "fruit_ume_soda": {
        "name": "mc:fruit_ume_soda",
        "result": "mc:fruit_ume_soda",
        "requiredLevel": 49,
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
        "baseMoney": 132.6,
        "baseXp": 88.4
    },
    "fruit_peach_juice": {
        "name": "mc:fruit_peach_juice",
        "result": "mc:fruit_peach_juice",
        "requiredLevel": 13,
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
        "baseMoney": 46.2,
        "baseXp": 30.8
    },
    "fruit_peach_smoothie": {
        "name": "mc:fruit_peach_smoothie",
        "result": "mc:fruit_peach_smoothie",
        "requiredLevel": 72,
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
        "baseMoney": 187.8,
        "baseXp": 125.2
    },
    "fruit_peach_jelly": {
        "name": "mc:fruit_peach_jelly",
        "result": {
            "id": "mc:fruit_peach_jelly",
            "count": 2
        },
        "requiredLevel": 49,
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
        "baseMoney": 132.6,
        "baseXp": 88.4
    },
    "fruit_peach_parfait": {
        "name": "mc:fruit_peach_parfait",
        "result": "mc:fruit_peach_parfait",
        "requiredLevel": 146,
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
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "fruit_peach_shortcake": {
        "name": "mc:fruit_peach_shortcake",
        "result": {
            "id": "mc:fruit_peach_shortcake",
            "count": 4
        },
        "requiredLevel": 124,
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
        "baseMoney": 312.6,
        "baseXp": 208.4
    },
    "fruit_peach_mousse": {
        "name": "mc:fruit_peach_mousse",
        "result": {
            "id": "mc:fruit_peach_mousse",
            "count": 2
        },
        "requiredLevel": 72,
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
        "baseMoney": 187.8,
        "baseXp": 125.2
    },
    "fruit_grape_juice": {
        "name": "mc:fruit_grape_juice",
        "result": "mc:fruit_grape_juice",
        "requiredLevel": 12,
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
        "baseMoney": 43.8,
        "baseXp": 29.2
    },
    "fruit_grape_smoothie": {
        "name": "mc:fruit_grape_smoothie",
        "result": "mc:fruit_grape_smoothie",
        "requiredLevel": 71,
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
        "baseMoney": 185.4,
        "baseXp": 123.6
    },
    "fruit_grape_jelly": {
        "name": "mc:fruit_grape_jelly",
        "result": {
            "id": "mc:fruit_grape_jelly",
            "count": 2
        },
        "requiredLevel": 48,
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
        "baseMoney": 130.2,
        "baseXp": 86.8
    },
    "fruit_grape_parfait": {
        "name": "mc:fruit_grape_parfait",
        "result": "mc:fruit_grape_parfait",
        "requiredLevel": 146,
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
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "fruit_grape_squash": {
        "name": "mc:fruit_grape_squash",
        "result": "mc:fruit_grape_squash",
        "requiredLevel": 48,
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
        "baseMoney": 130.2,
        "baseXp": 86.8
    },
    "fruit_banana_juice": {
        "name": "mc:fruit_banana_juice",
        "result": "mc:fruit_banana_juice",
        "requiredLevel": 12,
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
        "baseMoney": 43.8,
        "baseXp": 29.2
    },
    "fruit_banana_smoothie": {
        "name": "mc:fruit_banana_smoothie",
        "result": "mc:fruit_banana_smoothie",
        "requiredLevel": 61,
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
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "fruit_banana_milk": {
        "name": "mc:fruit_banana_milk",
        "result": "mc:fruit_banana_milk",
        "requiredLevel": 25,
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
        "baseMoney": 75.0,
        "baseXp": 50.0
    },
    "fruit_banana_parfait": {
        "name": "mc:fruit_banana_parfait",
        "result": "mc:fruit_banana_parfait",
        "requiredLevel": 145,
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
        "baseMoney": 363.0,
        "baseXp": 242.0
    },
    "fruit_coconut_juice": {
        "name": "mc:fruit_coconut_juice",
        "result": "mc:fruit_coconut_juice",
        "requiredLevel": 12,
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
        "baseMoney": 43.8,
        "baseXp": 29.2
    },
    "fruit_coconut_smoothie": {
        "name": "mc:fruit_coconut_smoothie",
        "result": "mc:fruit_coconut_smoothie",
        "requiredLevel": 71,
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
        "baseMoney": 185.4,
        "baseXp": 123.6
    },
    "fruit_coconut_jelly": {
        "name": "mc:fruit_coconut_jelly",
        "result": {
            "id": "mc:fruit_coconut_jelly",
            "count": 2
        },
        "requiredLevel": 48,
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
        "baseMoney": 130.2,
        "baseXp": 86.8
    },
    "fruit_mango_juice": {
        "name": "mc:fruit_mango_juice",
        "result": "mc:fruit_mango_juice",
        "requiredLevel": 12,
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
        "baseMoney": 43.8,
        "baseXp": 29.2
    },
    "fruit_mango_smoothie": {
        "name": "mc:fruit_mango_smoothie",
        "result": "mc:fruit_mango_smoothie",
        "requiredLevel": 72,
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
        "baseMoney": 187.8,
        "baseXp": 125.2
    },
    "fruit_mango_mousse": {
        "name": "mc:fruit_mango_mousse",
        "result": {
            "id": "mc:fruit_mango_mousse",
            "count": 2
        },
        "requiredLevel": 71,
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
        "baseMoney": 185.4,
        "baseXp": 123.6
    },
    "fruit_mango_parfait": {
        "name": "mc:fruit_mango_parfait",
        "result": "mc:fruit_mango_parfait",
        "requiredLevel": 146,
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
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "fruit_kiwi_juice": {
        "name": "mc:fruit_kiwi_juice",
        "result": "mc:fruit_kiwi_juice",
        "requiredLevel": 12,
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
        "baseMoney": 43.8,
        "baseXp": 29.2
    },
    "fruit_kiwi_smoothie": {
        "name": "mc:fruit_kiwi_smoothie",
        "result": "mc:fruit_kiwi_smoothie",
        "requiredLevel": 71,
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
        "baseMoney": 185.4,
        "baseXp": 123.6
    },
    "fruit_kiwi_jelly": {
        "name": "mc:fruit_kiwi_jelly",
        "result": {
            "id": "mc:fruit_kiwi_jelly",
            "count": 2
        },
        "requiredLevel": 48,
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
        "baseMoney": 130.2,
        "baseXp": 86.8
    },
    "fruit_kiwi_parfait": {
        "name": "mc:fruit_kiwi_parfait",
        "result": "mc:fruit_kiwi_parfait",
        "requiredLevel": 146,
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
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "fruit_cherry_juice": {
        "name": "mc:fruit_cherry_juice",
        "result": "mc:fruit_cherry_juice",
        "requiredLevel": 12,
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
        "baseMoney": 43.8,
        "baseXp": 29.2
    },
    "fruit_cherry_jelly": {
        "name": "mc:fruit_cherry_jelly",
        "result": {
            "id": "mc:fruit_cherry_jelly",
            "count": 2
        },
        "requiredLevel": 48,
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
        "baseMoney": 130.2,
        "baseXp": 86.8
    },
    "fruit_cherry_parfait": {
        "name": "mc:fruit_cherry_parfait",
        "result": "mc:fruit_cherry_parfait",
        "requiredLevel": 145,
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
        "baseMoney": 363.0,
        "baseXp": 242.0
    },
    "fruit_blueberry_juice": {
        "name": "mc:fruit_blueberry_juice",
        "result": "mc:fruit_blueberry_juice",
        "requiredLevel": 12,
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
        "baseMoney": 43.8,
        "baseXp": 29.2
    },
    "fruit_blueberry_smoothie": {
        "name": "mc:fruit_blueberry_smoothie",
        "result": "mc:fruit_blueberry_smoothie",
        "requiredLevel": 71,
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
        "baseMoney": 185.4,
        "baseXp": 123.6
    },
    "fruit_blueberry_parfait": {
        "name": "mc:fruit_blueberry_parfait",
        "result": "mc:fruit_blueberry_parfait",
        "requiredLevel": 145,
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
        "baseMoney": 363.0,
        "baseXp": 242.0
    },
    "fruit_blueberry_mousse": {
        "name": "mc:fruit_blueberry_mousse",
        "result": {
            "id": "mc:fruit_blueberry_mousse",
            "count": 2
        },
        "requiredLevel": 71,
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
        "baseMoney": 185.4,
        "baseXp": 123.6
    },
    "fruit_persimmon_jelly": {
        "name": "mc:fruit_persimmon_jelly",
        "result": {
            "id": "mc:fruit_persimmon_jelly",
            "count": 2
        },
        "requiredLevel": 49,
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
        "baseMoney": 132.6,
        "baseXp": 88.4
    },
    "fruit_persimmon_smoothie": {
        "name": "mc:fruit_persimmon_smoothie",
        "result": "mc:fruit_persimmon_smoothie",
        "requiredLevel": 72,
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
        "baseMoney": 187.8,
        "baseXp": 125.2
    },
    "fruit_pear_juice": {
        "name": "mc:fruit_pear_juice",
        "result": "mc:fruit_pear_juice",
        "requiredLevel": 13,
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
        "baseMoney": 46.2,
        "baseXp": 30.8
    },
    "fruit_pear_jelly": {
        "name": "mc:fruit_pear_jelly",
        "result": {
            "id": "mc:fruit_pear_jelly",
            "count": 2
        },
        "requiredLevel": 49,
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
        "baseMoney": 132.6,
        "baseXp": 88.4
    },
    "fruit_chestnut_parfait": {
        "name": "mc:fruit_chestnut_parfait",
        "result": "mc:fruit_chestnut_parfait",
        "requiredLevel": 146,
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
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "fruit_raspberry_juice": {
        "name": "mc:fruit_raspberry_juice",
        "result": "mc:fruit_raspberry_juice",
        "requiredLevel": 13,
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
        "baseMoney": 46.2,
        "baseXp": 30.8
    },
    "fruit_raspberry_mousse": {
        "name": "mc:fruit_raspberry_mousse",
        "result": {
            "id": "mc:fruit_raspberry_mousse",
            "count": 2
        },
        "requiredLevel": 72,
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
        "baseMoney": 187.8,
        "baseXp": 125.2
    },
    "fruit_raspberry_jelly": {
        "name": "mc:fruit_raspberry_jelly",
        "result": {
            "id": "mc:fruit_raspberry_jelly",
            "count": 2
        },
        "requiredLevel": 49,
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
        "baseMoney": 132.6,
        "baseXp": 88.4
    },
    "fruit_raspberry_parfait": {
        "name": "mc:fruit_raspberry_parfait",
        "result": "mc:fruit_raspberry_parfait",
        "requiredLevel": 146,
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
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "fruit_papaya_juice": {
        "name": "mc:fruit_papaya_juice",
        "result": "mc:fruit_papaya_juice",
        "requiredLevel": 12,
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
        "baseMoney": 43.8,
        "baseXp": 29.2
    },
    "fruit_papaya_smoothie": {
        "name": "mc:fruit_papaya_smoothie",
        "result": "mc:fruit_papaya_smoothie",
        "requiredLevel": 72,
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
        "baseMoney": 187.8,
        "baseXp": 125.2
    },
    "fruit_sweet_berry_jelly": {
        "name": "mc:fruit_sweet_berry_jelly",
        "result": {
            "id": "mc:fruit_sweet_berry_jelly",
            "count": 2
        },
        "requiredLevel": 49,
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
        "baseMoney": 132.6,
        "baseXp": 88.4
    },
    "fruit_sweet_berry_parfait": {
        "name": "mc:fruit_sweet_berry_parfait",
        "result": "mc:fruit_sweet_berry_parfait",
        "requiredLevel": 146,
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
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "fruit_sweet_berry_smoothie": {
        "name": "mc:fruit_sweet_berry_smoothie",
        "result": "mc:fruit_sweet_berry_smoothie",
        "requiredLevel": 72,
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
        "baseMoney": 187.8,
        "baseXp": 125.2
    },
    "fruit_glow_berry_juice": {
        "name": "mc:fruit_glow_berry_juice",
        "result": "mc:fruit_glow_berry_juice",
        "requiredLevel": 12,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 8,
        "ingredients": {
            "minecraft:glow_berries": 2,
            "mc:cup": 1
        },
        "additives": {
            "minecraft:sugar": 1
        },
        "maxAdditives": 1,
        "baseMoney": 43.8,
        "baseXp": 29.2
    },
    "fruit_glow_berry_jelly": {
        "name": "mc:fruit_glow_berry_jelly",
        "result": {
            "id": "mc:fruit_glow_berry_jelly",
            "count": 2
        },
        "requiredLevel": 48,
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
        "baseMoney": 130.2,
        "baseXp": 86.8
    },
    "fruit_glow_berry_soda": {
        "name": "mc:fruit_glow_berry_soda",
        "result": "mc:fruit_glow_berry_soda",
        "requiredLevel": 48,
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
        "baseMoney": 130.2,
        "baseXp": 86.8
    },
    "fruit_watermelon_juice": {
        "name": "mc:fruit_watermelon_juice",
        "result": "mc:fruit_watermelon_juice",
        "requiredLevel": 13,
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
        "baseMoney": 46.2,
        "baseXp": 30.8
    },
    "fruit_watermelon_smoothie": {
        "name": "mc:fruit_watermelon_smoothie",
        "result": "mc:fruit_watermelon_smoothie",
        "requiredLevel": 73,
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
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "fruit_watermelon_jelly": {
        "name": "mc:fruit_watermelon_jelly",
        "result": {
            "id": "mc:fruit_watermelon_jelly",
            "count": 2
        },
        "requiredLevel": 49,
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
        "baseMoney": 132.6,
        "baseXp": 88.4
    },
    "fruit_watermelon_soda": {
        "name": "mc:fruit_watermelon_soda",
        "result": "mc:fruit_watermelon_soda",
        "requiredLevel": 49,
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
        "baseMoney": 132.6,
        "baseXp": 88.4
    },
    "sw_shortcake_plain": {
        "name": "mc:sw_shortcake_plain",
        "result": {
            "id": "mc:sw_shortcake_plain",
            "count": 4
        },
        "requiredLevel": 125,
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
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_shortcake_choco": {
        "name": "mc:sw_shortcake_choco",
        "result": {
            "id": "mc:sw_shortcake_choco",
            "count": 4
        },
        "requiredLevel": 147,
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
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_shortcake_matcha": {
        "name": "mc:sw_shortcake_matcha",
        "result": {
            "id": "mc:sw_shortcake_matcha",
            "count": 4
        },
        "requiredLevel": 148,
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
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_shortcake_caramel": {
        "name": "mc:sw_shortcake_caramel",
        "result": {
            "id": "mc:sw_shortcake_caramel",
            "count": 4
        },
        "requiredLevel": 147,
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
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_shortcake_chestnut": {
        "name": "mc:sw_shortcake_chestnut",
        "result": {
            "id": "mc:sw_shortcake_chestnut",
            "count": 4
        },
        "requiredLevel": 147,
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
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_shortcake_earl_grey": {
        "name": "mc:sw_shortcake_earl_grey",
        "result": {
            "id": "mc:sw_shortcake_earl_grey",
            "count": 4
        },
        "requiredLevel": 147,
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
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_shortcake_coffee": {
        "name": "mc:sw_shortcake_coffee",
        "result": {
            "id": "mc:sw_shortcake_coffee",
            "count": 4
        },
        "requiredLevel": 147,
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
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_shortcake_hojicha": {
        "name": "mc:sw_shortcake_hojicha",
        "result": {
            "id": "mc:sw_shortcake_hojicha",
            "count": 4
        },
        "requiredLevel": 147,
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
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_shortcake_cheese": {
        "name": "mc:sw_shortcake_cheese",
        "result": {
            "id": "mc:sw_shortcake_cheese",
            "count": 4
        },
        "requiredLevel": 147,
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
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_mousse_choco": {
        "name": "mc:sw_mousse_choco",
        "result": {
            "id": "mc:sw_mousse_choco",
            "count": 2
        },
        "requiredLevel": 73,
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
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "sw_mousse_matcha": {
        "name": "mc:sw_mousse_matcha",
        "result": {
            "id": "mc:sw_mousse_matcha",
            "count": 2
        },
        "requiredLevel": 74,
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
        "baseMoney": 192.6,
        "baseXp": 128.4
    },
    "sw_mousse_caramel": {
        "name": "mc:sw_mousse_caramel",
        "result": {
            "id": "mc:sw_mousse_caramel",
            "count": 2
        },
        "requiredLevel": 125,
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
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_mousse_white_choco": {
        "name": "mc:sw_mousse_white_choco",
        "result": {
            "id": "mc:sw_mousse_white_choco",
            "count": 2
        },
        "requiredLevel": 74,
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
        "baseMoney": 192.6,
        "baseXp": 128.4
    },
    "sw_mousse_coffee": {
        "name": "mc:sw_mousse_coffee",
        "result": {
            "id": "mc:sw_mousse_coffee",
            "count": 2
        },
        "requiredLevel": 73,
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
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "sw_mousse_cheese": {
        "name": "mc:sw_mousse_cheese",
        "result": {
            "id": "mc:sw_mousse_cheese",
            "count": 2
        },
        "requiredLevel": 125,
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
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "sw_mousse_earl_grey": {
        "name": "mc:sw_mousse_earl_grey",
        "result": {
            "id": "mc:sw_mousse_earl_grey",
            "count": 2
        },
        "requiredLevel": 73,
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
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "sw_mousse_chestnut": {
        "name": "mc:sw_mousse_chestnut",
        "result": {
            "id": "mc:sw_mousse_chestnut",
            "count": 2
        },
        "requiredLevel": 73,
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
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "sw_mousse_hojicha": {
        "name": "mc:sw_mousse_hojicha",
        "result": {
            "id": "mc:sw_mousse_hojicha",
            "count": 2
        },
        "requiredLevel": 73,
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
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "sw_mousse_yuzu": {
        "name": "mc:sw_mousse_yuzu",
        "result": {
            "id": "mc:sw_mousse_yuzu",
            "count": 2
        },
        "requiredLevel": 74,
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
        "baseMoney": 192.6,
        "baseXp": 128.4
    },
    "sw_mousse_black_sesame": {
        "name": "mc:sw_mousse_black_sesame",
        "result": {
            "id": "mc:sw_mousse_black_sesame",
            "count": 2
        },
        "requiredLevel": 124,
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
        "baseMoney": 312.6,
        "baseXp": 208.4
    },
    "sw_parfait_choco": {
        "name": "mc:sw_parfait_choco",
        "result": "mc:sw_parfait_choco",
        "requiredLevel": 166,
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
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_parfait_matcha": {
        "name": "mc:sw_parfait_matcha",
        "result": "mc:sw_parfait_matcha",
        "requiredLevel": 166,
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
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_parfait_caramel": {
        "name": "mc:sw_parfait_caramel",
        "result": "mc:sw_parfait_caramel",
        "requiredLevel": 166,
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
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_parfait_hojicha": {
        "name": "mc:sw_parfait_hojicha",
        "result": "mc:sw_parfait_hojicha",
        "requiredLevel": 166,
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
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_parfait_coffee": {
        "name": "mc:sw_parfait_coffee",
        "result": "mc:sw_parfait_coffee",
        "requiredLevel": 166,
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
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_parfait_sweet_potato": {
        "name": "mc:sw_parfait_sweet_potato",
        "result": "mc:sw_parfait_sweet_potato",
        "requiredLevel": 166,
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
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_parfait_pumpkin": {
        "name": "mc:sw_parfait_pumpkin",
        "result": "mc:sw_parfait_pumpkin",
        "requiredLevel": 166,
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
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_parfait_kinako": {
        "name": "mc:sw_parfait_kinako",
        "result": "mc:sw_parfait_kinako",
        "requiredLevel": 166,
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
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_parfait_anko": {
        "name": "mc:sw_parfait_anko",
        "result": "mc:sw_parfait_anko",
        "requiredLevel": 166,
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
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_parfait_earl_grey": {
        "name": "mc:sw_parfait_earl_grey",
        "result": "mc:sw_parfait_earl_grey",
        "requiredLevel": 166,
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
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_parfait_black_sesame": {
        "name": "mc:sw_parfait_black_sesame",
        "result": "mc:sw_parfait_black_sesame",
        "requiredLevel": 166,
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
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_cream_puff_plain": {
        "name": "mc:sw_cream_puff_plain",
        "result": {
            "id": "mc:sw_cream_puff_plain",
            "count": 3
        },
        "requiredLevel": 50,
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
        "baseMoney": 135.0,
        "baseXp": 90.0
    },
    "sw_cream_puff_choco": {
        "name": "mc:sw_cream_puff_choco",
        "result": {
            "id": "mc:sw_cream_puff_choco",
            "count": 3
        },
        "requiredLevel": 64,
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
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "sw_cream_puff_matcha": {
        "name": "mc:sw_cream_puff_matcha",
        "result": {
            "id": "mc:sw_cream_puff_matcha",
            "count": 3
        },
        "requiredLevel": 64,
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
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "sw_cream_puff_caramel": {
        "name": "mc:sw_cream_puff_caramel",
        "result": {
            "id": "mc:sw_cream_puff_caramel",
            "count": 3
        },
        "requiredLevel": 114,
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
        "baseMoney": 288.6,
        "baseXp": 192.4
    },
    "sw_cream_puff_hojicha": {
        "name": "mc:sw_cream_puff_hojicha",
        "result": {
            "id": "mc:sw_cream_puff_hojicha",
            "count": 3
        },
        "requiredLevel": 64,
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
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "sw_cream_puff_coffee": {
        "name": "mc:sw_cream_puff_coffee",
        "result": {
            "id": "mc:sw_cream_puff_coffee",
            "count": 3
        },
        "requiredLevel": 64,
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
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "sw_cream_puff_chestnut": {
        "name": "mc:sw_cream_puff_chestnut",
        "result": {
            "id": "mc:sw_cream_puff_chestnut",
            "count": 3
        },
        "requiredLevel": 64,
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
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "sw_cream_puff_earl_grey": {
        "name": "mc:sw_cream_puff_earl_grey",
        "result": {
            "id": "mc:sw_cream_puff_earl_grey",
            "count": 3
        },
        "requiredLevel": 64,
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
        "baseMoney": 168.6,
        "baseXp": 112.4
    },
    "sw_cream_puff_sweet_potato": {
        "name": "mc:sw_cream_puff_sweet_potato",
        "result": {
            "id": "mc:sw_cream_puff_sweet_potato",
            "count": 3
        },
        "requiredLevel": 65,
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
        "baseMoney": 171.0,
        "baseXp": 114.0
    },
    "sw_cream_puff_cheese": {
        "name": "mc:sw_cream_puff_cheese",
        "result": {
            "id": "mc:sw_cream_puff_cheese",
            "count": 3
        },
        "requiredLevel": 114,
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
        "baseMoney": 288.6,
        "baseXp": 192.4
    },
    "sw_cream_puff_black_sesame": {
        "name": "mc:sw_cream_puff_black_sesame",
        "result": {
            "id": "mc:sw_cream_puff_black_sesame",
            "count": 3
        },
        "requiredLevel": 114,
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
        "baseMoney": 288.6,
        "baseXp": 192.4
    },
    "sw_cream_puff_pumpkin": {
        "name": "mc:sw_cream_puff_pumpkin",
        "result": {
            "id": "mc:sw_cream_puff_pumpkin",
            "count": 3
        },
        "requiredLevel": 65,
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
        "baseMoney": 171.0,
        "baseXp": 114.0
    },
    "sw_cream_puff_white_choco": {
        "name": "mc:sw_cream_puff_white_choco",
        "result": {
            "id": "mc:sw_cream_puff_white_choco",
            "count": 3
        },
        "requiredLevel": 65,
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
        "baseMoney": 171.0,
        "baseXp": 114.0
    },
    "sw_eclair_choco": {
        "name": "mc:sw_eclair_choco",
        "result": {
            "id": "mc:sw_eclair_choco",
            "count": 3
        },
        "requiredLevel": 197,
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
        "baseMoney": 487.8,
        "baseXp": 325.2
    },
    "sw_eclair_matcha": {
        "name": "mc:sw_eclair_matcha",
        "result": {
            "id": "mc:sw_eclair_matcha",
            "count": 3
        },
        "requiredLevel": 197,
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
        "baseMoney": 487.8,
        "baseXp": 325.2
    },
    "sw_eclair_caramel": {
        "name": "mc:sw_eclair_caramel",
        "result": {
            "id": "mc:sw_eclair_caramel",
            "count": 3
        },
        "requiredLevel": 197,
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
        "baseMoney": 487.8,
        "baseXp": 325.2
    },
    "sw_eclair_coffee": {
        "name": "mc:sw_eclair_coffee",
        "result": {
            "id": "mc:sw_eclair_coffee",
            "count": 3
        },
        "requiredLevel": 197,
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
        "baseMoney": 487.8,
        "baseXp": 325.2
    },
    "sw_eclair_white_choco": {
        "name": "mc:sw_eclair_white_choco",
        "result": {
            "id": "mc:sw_eclair_white_choco",
            "count": 3
        },
        "requiredLevel": 197,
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
        "baseMoney": 487.8,
        "baseXp": 325.2
    },
    "sw_eclair_earl_grey": {
        "name": "mc:sw_eclair_earl_grey",
        "result": {
            "id": "mc:sw_eclair_earl_grey",
            "count": 3
        },
        "requiredLevel": 197,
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
        "baseMoney": 487.8,
        "baseXp": 325.2
    },
    "sw_eclair_hojicha": {
        "name": "mc:sw_eclair_hojicha",
        "result": {
            "id": "mc:sw_eclair_hojicha",
            "count": 3
        },
        "requiredLevel": 197,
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
        "baseMoney": 487.8,
        "baseXp": 325.2
    },
    "sw_milkshake_vanilla": {
        "name": "mc:sw_milkshake_vanilla",
        "result": "mc:sw_milkshake_vanilla",
        "requiredLevel": 89,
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
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "sw_milkshake_choco": {
        "name": "mc:sw_milkshake_choco",
        "result": "mc:sw_milkshake_choco",
        "requiredLevel": 88,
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
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_milkshake_matcha": {
        "name": "mc:sw_milkshake_matcha",
        "result": "mc:sw_milkshake_matcha",
        "requiredLevel": 89,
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
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "sw_milkshake_caramel": {
        "name": "mc:sw_milkshake_caramel",
        "result": "mc:sw_milkshake_caramel",
        "requiredLevel": 147,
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
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_milkshake_coffee": {
        "name": "mc:sw_milkshake_coffee",
        "result": "mc:sw_milkshake_coffee",
        "requiredLevel": 88,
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
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_milkshake_mint": {
        "name": "mc:sw_milkshake_mint",
        "result": "mc:sw_milkshake_mint",
        "requiredLevel": 89,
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
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "sw_milkshake_peanut": {
        "name": "mc:sw_milkshake_peanut",
        "result": "mc:sw_milkshake_peanut",
        "requiredLevel": 89,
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
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "sw_milkshake_black_sesame": {
        "name": "mc:sw_milkshake_black_sesame",
        "result": "mc:sw_milkshake_black_sesame",
        "requiredLevel": 147,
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
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_milkshake_hojicha": {
        "name": "mc:sw_milkshake_hojicha",
        "result": "mc:sw_milkshake_hojicha",
        "requiredLevel": 88,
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
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_milkshake_cheese": {
        "name": "mc:sw_milkshake_cheese",
        "result": "mc:sw_milkshake_cheese",
        "requiredLevel": 147,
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
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_milkshake_kinako": {
        "name": "mc:sw_milkshake_kinako",
        "result": "mc:sw_milkshake_kinako",
        "requiredLevel": 88,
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
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_chocolate_matcha": {
        "name": "mc:sw_chocolate_matcha",
        "result": {
            "id": "mc:sw_chocolate_matcha",
            "count": 3
        },
        "requiredLevel": 63,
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
        "baseMoney": 166.2,
        "baseXp": 110.8
    },
    "sw_chocolate_hojicha": {
        "name": "mc:sw_chocolate_hojicha",
        "result": {
            "id": "mc:sw_chocolate_hojicha",
            "count": 3
        },
        "requiredLevel": 62,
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
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "sw_chocolate_caramel": {
        "name": "mc:sw_chocolate_caramel",
        "result": {
            "id": "mc:sw_chocolate_caramel",
            "count": 3
        },
        "requiredLevel": 114,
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
        "baseMoney": 288.6,
        "baseXp": 192.4
    },
    "sw_chocolate_almond": {
        "name": "mc:sw_chocolate_almond",
        "result": {
            "id": "mc:sw_chocolate_almond",
            "count": 3
        },
        "requiredLevel": 62,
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
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "sw_chocolate_peanut": {
        "name": "mc:sw_chocolate_peanut",
        "result": {
            "id": "mc:sw_chocolate_peanut",
            "count": 3
        },
        "requiredLevel": 63,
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
        "baseMoney": 166.2,
        "baseXp": 110.8
    },
    "sw_chocolate_walnut": {
        "name": "mc:sw_chocolate_walnut",
        "result": {
            "id": "mc:sw_chocolate_walnut",
            "count": 3
        },
        "requiredLevel": 63,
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
        "baseMoney": 166.2,
        "baseXp": 110.8
    },
    "sw_chocolate_coffee": {
        "name": "mc:sw_chocolate_coffee",
        "result": {
            "id": "mc:sw_chocolate_coffee",
            "count": 3
        },
        "requiredLevel": 62,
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
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "sw_chocolate_earl_grey": {
        "name": "mc:sw_chocolate_earl_grey",
        "result": {
            "id": "mc:sw_chocolate_earl_grey",
            "count": 3
        },
        "requiredLevel": 62,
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
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "sw_chocolate_mint": {
        "name": "mc:sw_chocolate_mint",
        "result": {
            "id": "mc:sw_chocolate_mint",
            "count": 3
        },
        "requiredLevel": 63,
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
        "baseMoney": 166.2,
        "baseXp": 110.8
    },
    "sw_chocolate_salt": {
        "name": "mc:sw_chocolate_salt",
        "result": {
            "id": "mc:sw_chocolate_salt",
            "count": 3
        },
        "requiredLevel": 63,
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
        "baseMoney": 166.2,
        "baseXp": 110.8
    },
    "sw_chocolate_coconut": {
        "name": "mc:sw_chocolate_coconut",
        "result": {
            "id": "mc:sw_chocolate_coconut",
            "count": 3
        },
        "requiredLevel": 62,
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
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "sw_chocolate_black_sesame": {
        "name": "mc:sw_chocolate_black_sesame",
        "result": {
            "id": "mc:sw_chocolate_black_sesame",
            "count": 3
        },
        "requiredLevel": 114,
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
        "baseMoney": 288.6,
        "baseXp": 192.4
    },
    "sw_chocolate_yuzu": {
        "name": "mc:sw_chocolate_yuzu",
        "result": {
            "id": "mc:sw_chocolate_yuzu",
            "count": 3
        },
        "requiredLevel": 63,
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
        "baseMoney": 166.2,
        "baseXp": 110.8
    },
    "sw_chocolate_kinako": {
        "name": "mc:sw_chocolate_kinako",
        "result": {
            "id": "mc:sw_chocolate_kinako",
            "count": 3
        },
        "requiredLevel": 63,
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
        "baseMoney": 166.2,
        "baseXp": 110.8
    },
    "sw_chocolate_cinnamon": {
        "name": "mc:sw_chocolate_cinnamon",
        "result": {
            "id": "mc:sw_chocolate_cinnamon",
            "count": 3
        },
        "requiredLevel": 62,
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
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "sw_chocolate_honey": {
        "name": "mc:sw_chocolate_honey",
        "result": {
            "id": "mc:sw_chocolate_honey",
            "count": 3
        },
        "requiredLevel": 63,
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
        "baseMoney": 166.2,
        "baseXp": 110.8
    },
    "sw_chocolate_brown_sugar": {
        "name": "mc:sw_chocolate_brown_sugar",
        "result": {
            "id": "mc:sw_chocolate_brown_sugar",
            "count": 3
        },
        "requiredLevel": 62,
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
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "sw_truffle_plain": {
        "name": "mc:sw_truffle_plain",
        "result": {
            "id": "mc:sw_truffle_plain",
            "count": 3
        },
        "requiredLevel": 145,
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
        "baseMoney": 363.0,
        "baseXp": 242.0
    },
    "sw_truffle_matcha": {
        "name": "mc:sw_truffle_matcha",
        "result": {
            "id": "mc:sw_truffle_matcha",
            "count": 3
        },
        "requiredLevel": 164,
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
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_truffle_caramel": {
        "name": "mc:sw_truffle_caramel",
        "result": {
            "id": "mc:sw_truffle_caramel",
            "count": 3
        },
        "requiredLevel": 164,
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
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_truffle_coffee": {
        "name": "mc:sw_truffle_coffee",
        "result": {
            "id": "mc:sw_truffle_coffee",
            "count": 3
        },
        "requiredLevel": 164,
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
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_truffle_earl_grey": {
        "name": "mc:sw_truffle_earl_grey",
        "result": {
            "id": "mc:sw_truffle_earl_grey",
            "count": 3
        },
        "requiredLevel": 164,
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
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_truffle_white_choco": {
        "name": "mc:sw_truffle_white_choco",
        "result": {
            "id": "mc:sw_truffle_white_choco",
            "count": 3
        },
        "requiredLevel": 165,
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
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "sw_truffle_hojicha": {
        "name": "mc:sw_truffle_hojicha",
        "result": {
            "id": "mc:sw_truffle_hojicha",
            "count": 3
        },
        "requiredLevel": 164,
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
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_truffle_coconut": {
        "name": "mc:sw_truffle_coconut",
        "result": {
            "id": "mc:sw_truffle_coconut",
            "count": 3
        },
        "requiredLevel": 164,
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
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_truffle_black_sesame": {
        "name": "mc:sw_truffle_black_sesame",
        "result": {
            "id": "mc:sw_truffle_black_sesame",
            "count": 3
        },
        "requiredLevel": 164,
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
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_truffle_yuzu": {
        "name": "mc:sw_truffle_yuzu",
        "result": {
            "id": "mc:sw_truffle_yuzu",
            "count": 3
        },
        "requiredLevel": 165,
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
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "sw_truffle_mint": {
        "name": "mc:sw_truffle_mint",
        "result": {
            "id": "mc:sw_truffle_mint",
            "count": 3
        },
        "requiredLevel": 164,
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
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_truffle_almond": {
        "name": "mc:sw_truffle_almond",
        "result": {
            "id": "mc:sw_truffle_almond",
            "count": 3
        },
        "requiredLevel": 164,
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
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_truffle_salt": {
        "name": "mc:sw_truffle_salt",
        "result": {
            "id": "mc:sw_truffle_salt",
            "count": 3
        },
        "requiredLevel": 165,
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
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "wagashi_ujikintoki": {
        "name": "mc:wagashi_ujikintoki",
        "result": {
            "id": "mc:wagashi_ujikintoki",
            "count": 2
        },
        "requiredLevel": 74,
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
        "baseMoney": 192.6,
        "baseXp": 128.4
    },
    "wagashi_mizu_shingen": {
        "name": "mc:wagashi_mizu_shingen",
        "result": {
            "id": "mc:wagashi_mizu_shingen",
            "count": 2
        },
        "requiredLevel": 56,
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
        "baseMoney": 149.4,
        "baseXp": 99.6
    },
    "yogashi_creme_brulee": {
        "name": "mc:yogashi_creme_brulee",
        "result": {
            "id": "mc:yogashi_creme_brulee",
            "count": 2
        },
        "requiredLevel": 74,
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
        "baseMoney": 192.6,
        "baseXp": 128.4
    },
    "yogashi_souffle": {
        "name": "mc:yogashi_souffle",
        "result": {
            "id": "mc:yogashi_souffle",
            "count": 2
        },
        "requiredLevel": 34,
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
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "yogashi_sticky_toffee": {
        "name": "mc:yogashi_sticky_toffee",
        "result": {
            "id": "mc:yogashi_sticky_toffee",
            "count": 2
        },
        "requiredLevel": 125,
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
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "yogashi_flan": {
        "name": "mc:yogashi_flan",
        "result": {
            "id": "mc:yogashi_flan",
            "count": 2
        },
        "requiredLevel": 105,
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
        "baseMoney": 267.0,
        "baseXp": 178.0
    },
    "mango_pudding": {
        "name": "mc:mango_pudding",
        "result": {
            "id": "mc:mango_pudding",
            "count": 2
        },
        "requiredLevel": 88,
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
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "annin_tofu": {
        "name": "mc:annin_tofu",
        "result": {
            "id": "mc:annin_tofu",
            "count": 2
        },
        "requiredLevel": 87,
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
        "baseMoney": 223.8,
        "baseXp": 149.2
    },
    "vietnamese_coffee": {
        "name": "mc:vietnamese_coffee",
        "result": "mc:vietnamese_coffee",
        "requiredLevel": 50,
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
        "baseMoney": 135.0,
        "baseXp": 90.0
    },
    "lassi": {
        "name": "mc:lassi",
        "result": {
            "id": "mc:lassi",
            "count": 2
        },
        "requiredLevel": 50,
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
        "baseMoney": 135.0,
        "baseXp": 90.0
    },
    "mango_lassi": {
        "name": "mc:mango_lassi",
        "result": {
            "id": "mc:mango_lassi",
            "count": 2
        },
        "requiredLevel": 73,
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
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "tiramisu": {
        "name": "mc:tiramisu",
        "result": {
            "id": "mc:tiramisu",
            "count": 4
        },
        "requiredLevel": 167,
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
        "baseMoney": 415.8,
        "baseXp": 277.2
    },
    "panna_cotta_berry": {
        "name": "mc:panna_cotta_berry",
        "result": {
            "id": "mc:panna_cotta_berry",
            "count": 2
        },
        "requiredLevel": 73,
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
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "gazpacho": {
        "name": "mc:gazpacho",
        "result": {
            "id": "mc:gazpacho",
            "count": 2
        },
        "requiredLevel": 242,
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
        "baseMoney": 595.8,
        "baseXp": 397.2
    },
    "hummus": {
        "name": "mc:hummus",
        "result": {
            "id": "mc:hummus",
            "count": 2
        },
        "requiredLevel": 165,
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
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "iced_coffee": {
        "name": "mc:iced_coffee",
        "result": "mc:iced_coffee",
        "requiredLevel": 50,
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
        "baseMoney": 135.0,
        "baseXp": 90.0
    },
    "affogato": {
        "name": "mc:affogato",
        "result": "mc:affogato",
        "requiredLevel": 61,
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
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "dalgona": {
        "name": "mc:dalgona",
        "result": "mc:dalgona",
        "requiredLevel": 61,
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
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "coffee_jelly": {
        "name": "mc:coffee_jelly",
        "result": {
            "id": "mc:coffee_jelly",
            "count": 2
        },
        "requiredLevel": 54,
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
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "iced_cocoa": {
        "name": "mc:iced_cocoa",
        "result": "mc:iced_cocoa",
        "requiredLevel": 61,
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
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "coffee_milk": {
        "name": "mc:coffee_milk",
        "result": "mc:coffee_milk",
        "requiredLevel": 47,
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
        "baseMoney": 127.8,
        "baseXp": 85.2
    },
    "fruit_milk": {
        "name": "mc:fruit_milk",
        "result": "mc:fruit_milk",
        "requiredLevel": 31,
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
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "tapioca_milk_tea": {
        "name": "mc:tapioca_milk_tea",
        "result": "mc:tapioca_milk_tea",
        "requiredLevel": 148,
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
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "brown_sugar_boba": {
        "name": "mc:brown_sugar_boba",
        "result": "mc:brown_sugar_boba",
        "requiredLevel": 124,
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
        "baseMoney": 312.6,
        "baseXp": 208.4
    },
    "thai_tea": {
        "name": "mc:thai_tea",
        "result": "mc:thai_tea",
        "requiredLevel": 65,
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
        "baseMoney": 171.0,
        "baseXp": 114.0
    },
    "ginger_ale": {
        "name": "mc:ginger_ale",
        "result": "mc:ginger_ale",
        "requiredLevel": 61,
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
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "tonic_water": {
        "name": "mc:tonic_water",
        "result": "mc:tonic_water",
        "requiredLevel": 40,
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
        "baseMoney": 111.0,
        "baseXp": 74.0
    },
    "ramune": {
        "name": "mc:ramune",
        "result": "mc:ramune",
        "requiredLevel": 45,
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
        "baseMoney": 123.0,
        "baseXp": 82.0
    },
    "cream_soda": {
        "name": "mc:cream_soda",
        "result": "mc:cream_soda",
        "requiredLevel": 104,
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
        "baseMoney": 264.6,
        "baseXp": 176.4
    },
    "coffee_float": {
        "name": "mc:coffee_float",
        "result": "mc:coffee_float",
        "requiredLevel": 54,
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
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "soy_milk_drink": {
        "name": "mc:soy_milk_drink",
        "result": "mc:soy_milk_drink",
        "requiredLevel": 36,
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
        "baseMoney": 101.4,
        "baseXp": 67.6
    },
    "horchata": {
        "name": "mc:horchata",
        "result": {
            "id": "mc:horchata",
            "count": 2
        },
        "requiredLevel": 73,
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
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "shandy": {
        "name": "mc:shandy",
        "result": "mc:shandy",
        "requiredLevel": 78,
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
        "baseMoney": 202.2,
        "baseXp": 134.8
    },
    "red_eye": {
        "name": "mc:red_eye",
        "result": "mc:red_eye",
        "requiredLevel": 36,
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
        "baseMoney": 101.4,
        "baseXp": 67.6
    },
    "imo_shochu_rock": {
        "name": "mc:imo_shochu_rock",
        "result": "mc:imo_shochu_rock",
        "requiredLevel": 131,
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
        "baseMoney": 329.4,
        "baseXp": 219.6
    },
    "chuhai_lemon": {
        "name": "mc:chuhai_lemon",
        "result": "mc:chuhai_lemon",
        "requiredLevel": 170,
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
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "grapefruit_sour": {
        "name": "mc:grapefruit_sour",
        "result": "mc:grapefruit_sour",
        "requiredLevel": 171,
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
        "baseMoney": 425.4,
        "baseXp": 283.6
    },
    "oolong_hai": {
        "name": "mc:oolong_hai",
        "result": "mc:oolong_hai",
        "requiredLevel": 154,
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
        "baseMoney": 384.6,
        "baseXp": 256.4
    },
    "umeshu_soda": {
        "name": "mc:umeshu_soda",
        "result": "mc:umeshu_soda",
        "requiredLevel": 210,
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
        "baseMoney": 519.0,
        "baseXp": 346.0
    },
    "highball": {
        "name": "mc:highball",
        "result": "mc:highball",
        "requiredLevel": 50,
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
        "baseMoney": 135.0,
        "baseXp": 90.0
    },
    "mizuwari": {
        "name": "mc:mizuwari",
        "result": "mc:mizuwari",
        "requiredLevel": 45,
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
        "baseMoney": 123.0,
        "baseXp": 82.0
    },
    "moscow_mule": {
        "name": "mc:moscow_mule",
        "result": "mc:moscow_mule",
        "requiredLevel": 105,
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
        "baseMoney": 267.0,
        "baseXp": 178.0
    },
    "screwdriver": {
        "name": "mc:screwdriver",
        "result": "mc:screwdriver",
        "requiredLevel": 45,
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
        "baseMoney": 123.0,
        "baseXp": 82.0
    },
    "bloody_mary": {
        "name": "mc:bloody_mary",
        "result": "mc:bloody_mary",
        "requiredLevel": 70,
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
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "salty_dog": {
        "name": "mc:salty_dog",
        "result": "mc:salty_dog",
        "requiredLevel": 56,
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
        "baseMoney": 149.4,
        "baseXp": 99.6
    },
    "mojito": {
        "name": "mc:mojito",
        "result": "mc:mojito",
        "requiredLevel": 146,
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
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "cuba_libre": {
        "name": "mc:cuba_libre",
        "result": "mc:cuba_libre",
        "requiredLevel": 104,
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
        "baseMoney": 264.6,
        "baseXp": 176.4
    },
    "pina_colada": {
        "name": "mc:pina_colada",
        "result": "mc:pina_colada",
        "requiredLevel": 114,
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
        "baseMoney": 288.6,
        "baseXp": 192.4
    },
    "daiquiri": {
        "name": "mc:daiquiri",
        "result": "mc:daiquiri",
        "requiredLevel": 104,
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
        "baseMoney": 264.6,
        "baseXp": 176.4
    },
    "gin_tonic": {
        "name": "mc:gin_tonic",
        "result": "mc:gin_tonic",
        "requiredLevel": 105,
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
        "baseMoney": 267.0,
        "baseXp": 178.0
    },
    "gin_fizz": {
        "name": "mc:gin_fizz",
        "result": "mc:gin_fizz",
        "requiredLevel": 55,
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
        "baseMoney": 147.0,
        "baseXp": 98.0
    },
    "martini": {
        "name": "mc:martini",
        "result": "mc:martini",
        "requiredLevel": 45,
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
        "baseMoney": 123.0,
        "baseXp": 82.0
    },
    "margarita": {
        "name": "mc:margarita",
        "result": "mc:margarita",
        "requiredLevel": 73,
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
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "tequila_sunrise": {
        "name": "mc:tequila_sunrise",
        "result": "mc:tequila_sunrise",
        "requiredLevel": 56,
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
        "baseMoney": 149.4,
        "baseXp": 99.6
    },
    "kahlua_milk": {
        "name": "mc:kahlua_milk",
        "result": "mc:kahlua_milk",
        "requiredLevel": 161,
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
        "baseMoney": 401.4,
        "baseXp": 267.6
    },
    "cassis_orange": {
        "name": "mc:cassis_orange",
        "result": "mc:cassis_orange",
        "requiredLevel": 207,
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
        "baseMoney": 511.8,
        "baseXp": 341.2
    },
    "peach_fizz": {
        "name": "mc:peach_fizz",
        "result": "mc:peach_fizz",
        "requiredLevel": 209,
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
        "baseMoney": 516.6,
        "baseXp": 344.4
    },
    "spritz": {
        "name": "mc:spritz",
        "result": "mc:spritz",
        "requiredLevel": 46,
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
        "baseMoney": 125.4,
        "baseXp": 83.6
    },
    "kir": {
        "name": "mc:kir",
        "result": "mc:kir",
        "requiredLevel": 194,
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
        "baseMoney": 480.6,
        "baseXp": 320.4
    },
    "mimosa": {
        "name": "mc:mimosa",
        "result": "mc:mimosa",
        "requiredLevel": 36,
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
        "baseMoney": 101.4,
        "baseXp": 67.6
    },
    "sour_lime": {
        "name": "mc:sour_lime",
        "result": "mc:sour_lime",
        "requiredLevel": 174,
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
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "sour_yuzu": {
        "name": "mc:sour_yuzu",
        "result": "mc:sour_yuzu",
        "requiredLevel": 174,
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
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "sour_ume": {
        "name": "mc:sour_ume",
        "result": "mc:sour_ume",
        "requiredLevel": 174,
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
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "sour_grape": {
        "name": "mc:sour_grape",
        "result": "mc:sour_grape",
        "requiredLevel": 173,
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
        "baseMoney": 430.2,
        "baseXp": 286.8
    },
    "sour_peach": {
        "name": "mc:sour_peach",
        "result": "mc:sour_peach",
        "requiredLevel": 174,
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
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "sour_apple": {
        "name": "mc:sour_apple",
        "result": "mc:sour_apple",
        "requiredLevel": 173,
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
        "baseMoney": 430.2,
        "baseXp": 286.8
    },
    "sour_pineapple": {
        "name": "mc:sour_pineapple",
        "result": "mc:sour_pineapple",
        "requiredLevel": 174,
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
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "sour_mango": {
        "name": "mc:sour_mango",
        "result": "mc:sour_mango",
        "requiredLevel": 174,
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
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "sour_kiwi": {
        "name": "mc:sour_kiwi",
        "result": "mc:sour_kiwi",
        "requiredLevel": 173,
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
        "baseMoney": 430.2,
        "baseXp": 286.8
    },
    "sour_strawberry": {
        "name": "mc:sour_strawberry",
        "result": "mc:sour_strawberry",
        "requiredLevel": 174,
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
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "sour_blueberry": {
        "name": "mc:sour_blueberry",
        "result": "mc:sour_blueberry",
        "requiredLevel": 173,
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
        "baseMoney": 430.2,
        "baseXp": 286.8
    },
    "sour_cherry": {
        "name": "mc:sour_cherry",
        "result": "mc:sour_cherry",
        "requiredLevel": 173,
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
        "baseMoney": 430.2,
        "baseXp": 286.8
    },
    "sour_pear": {
        "name": "mc:sour_pear",
        "result": "mc:sour_pear",
        "requiredLevel": 174,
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
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "sour_melon": {
        "name": "mc:sour_melon",
        "result": "mc:sour_melon",
        "requiredLevel": 174,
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
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "sour_raspberry": {
        "name": "mc:sour_raspberry",
        "result": "mc:sour_raspberry",
        "requiredLevel": 174,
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
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "sour_passion": {
        "name": "mc:sour_passion",
        "result": "mc:sour_passion",
        "requiredLevel": 174,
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
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "sour_persimmon": {
        "name": "mc:sour_persimmon",
        "result": "mc:sour_persimmon",
        "requiredLevel": 174,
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
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "fsoda_lime": {
        "name": "mc:fsoda_lime",
        "result": "mc:fsoda_lime",
        "requiredLevel": 54,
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
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "fsoda_yuzu": {
        "name": "mc:fsoda_yuzu",
        "result": "mc:fsoda_yuzu",
        "requiredLevel": 55,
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
        "baseMoney": 147.0,
        "baseXp": 98.0
    },
    "fsoda_grape": {
        "name": "mc:fsoda_grape",
        "result": "mc:fsoda_grape",
        "requiredLevel": 54,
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
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "fsoda_peach": {
        "name": "mc:fsoda_peach",
        "result": "mc:fsoda_peach",
        "requiredLevel": 55,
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
        "baseMoney": 147.0,
        "baseXp": 98.0
    },
    "fsoda_apple": {
        "name": "mc:fsoda_apple",
        "result": "mc:fsoda_apple",
        "requiredLevel": 54,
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
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "fsoda_pineapple": {
        "name": "mc:fsoda_pineapple",
        "result": "mc:fsoda_pineapple",
        "requiredLevel": 55,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soda": 1,
            "minecraft:sugar": 1,
            "minecraft:ice": 1,
            "mc:pineapple": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 147.0,
        "baseXp": 98.0
    },
    "fsoda_mango": {
        "name": "mc:fsoda_mango",
        "result": "mc:fsoda_mango",
        "requiredLevel": 55,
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
        "baseMoney": 147.0,
        "baseXp": 98.0
    },
    "fsoda_kiwi": {
        "name": "mc:fsoda_kiwi",
        "result": "mc:fsoda_kiwi",
        "requiredLevel": 54,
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
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "fsoda_strawberry": {
        "name": "mc:fsoda_strawberry",
        "result": "mc:fsoda_strawberry",
        "requiredLevel": 55,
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
        "baseMoney": 147.0,
        "baseXp": 98.0
    },
    "fsoda_mikan": {
        "name": "mc:fsoda_mikan",
        "result": "mc:fsoda_mikan",
        "requiredLevel": 55,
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
        "baseMoney": 147.0,
        "baseXp": 98.0
    },
    "fsoda_blueberry": {
        "name": "mc:fsoda_blueberry",
        "result": "mc:fsoda_blueberry",
        "requiredLevel": 54,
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
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "fsoda_cherry": {
        "name": "mc:fsoda_cherry",
        "result": "mc:fsoda_cherry",
        "requiredLevel": 54,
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
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "fsoda_pear": {
        "name": "mc:fsoda_pear",
        "result": "mc:fsoda_pear",
        "requiredLevel": 55,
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
        "baseMoney": 147.0,
        "baseXp": 98.0
    },
    "fsoda_raspberry": {
        "name": "mc:fsoda_raspberry",
        "result": "mc:fsoda_raspberry",
        "requiredLevel": 55,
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
        "baseMoney": 147.0,
        "baseXp": 98.0
    },
    "fsoda_passion": {
        "name": "mc:fsoda_passion",
        "result": "mc:fsoda_passion",
        "requiredLevel": 55,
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
        "baseMoney": 147.0,
        "baseXp": 98.0
    },
    "lassi_peach": {
        "name": "mc:lassi_peach",
        "result": "mc:lassi_peach",
        "requiredLevel": 62,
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
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "lassi_apple": {
        "name": "mc:lassi_apple",
        "result": "mc:lassi_apple",
        "requiredLevel": 61,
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
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "lassi_pineapple": {
        "name": "mc:lassi_pineapple",
        "result": "mc:lassi_pineapple",
        "requiredLevel": 62,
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
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "lassi_kiwi": {
        "name": "mc:lassi_kiwi",
        "result": "mc:lassi_kiwi",
        "requiredLevel": 61,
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
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "lassi_strawberry": {
        "name": "mc:lassi_strawberry",
        "result": "mc:lassi_strawberry",
        "requiredLevel": 62,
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
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "lassi_mikan": {
        "name": "mc:lassi_mikan",
        "result": "mc:lassi_mikan",
        "requiredLevel": 61,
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
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "lassi_blueberry": {
        "name": "mc:lassi_blueberry",
        "result": "mc:lassi_blueberry",
        "requiredLevel": 61,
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
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "lassi_melon": {
        "name": "mc:lassi_melon",
        "result": "mc:lassi_melon",
        "requiredLevel": 61,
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
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "lassi_raspberry": {
        "name": "mc:lassi_raspberry",
        "result": "mc:lassi_raspberry",
        "requiredLevel": 62,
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
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "lassi_passion": {
        "name": "mc:lassi_passion",
        "result": "mc:lassi_passion",
        "requiredLevel": 62,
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
        "baseMoney": 163.8,
        "baseXp": 109.2
    },
    "cocktx_ginger_hi": {
        "name": "mc:cocktx_ginger_hi",
        "result": "mc:cocktx_ginger_hi",
        "requiredLevel": 71,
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
        "baseMoney": 185.4,
        "baseXp": 123.6
    },
    "cocktx_coke_hi": {
        "name": "mc:cocktx_coke_hi",
        "result": "mc:cocktx_coke_hi",
        "requiredLevel": 93,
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
        "baseMoney": 238.2,
        "baseXp": 158.8
    },
    "cocktx_oolong_hai2": {
        "name": "mc:cocktx_oolong_hai2",
        "result": "mc:cocktx_oolong_hai2",
        "requiredLevel": 170,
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
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "cocktx_umeshu_rock": {
        "name": "mc:cocktx_umeshu_rock",
        "result": "mc:cocktx_umeshu_rock",
        "requiredLevel": 171,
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
        "baseMoney": 425.4,
        "baseXp": 283.6
    },
    "cocktx_oyuwari": {
        "name": "mc:cocktx_oyuwari",
        "result": "mc:cocktx_oyuwari",
        "requiredLevel": 170,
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
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "cocktx_hoppy": {
        "name": "mc:cocktx_hoppy",
        "result": "mc:cocktx_hoppy",
        "requiredLevel": 170,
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
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "cocktx_kitty": {
        "name": "mc:cocktx_kitty",
        "result": "mc:cocktx_kitty",
        "requiredLevel": 53,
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
        "baseMoney": 142.2,
        "baseXp": 94.8
    },
    "cocktx_cuba_libre": {
        "name": "mc:cocktx_cuba_libre",
        "result": "mc:cocktx_cuba_libre",
        "requiredLevel": 104,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:ice": 1,
            "mc:rum": 1,
            "mc:cola": 1,
            "mc:lime": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 264.6,
        "baseXp": 176.4
    },
    "cocktx_gimlet": {
        "name": "mc:cocktx_gimlet",
        "result": "mc:cocktx_gimlet",
        "requiredLevel": 53,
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
        "baseMoney": 142.2,
        "baseXp": 94.8
    },
    "cocktx_tequila_sunrise": {
        "name": "mc:cocktx_tequila_sunrise",
        "result": "mc:cocktx_tequila_sunrise",
        "requiredLevel": 54,
        "needSpeed": [
            30,
            50
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:ice": 1,
            "mc:tequila": 1,
            "mc:mikan": 1,
            "minecraft:sweet_berries": 1,
            "mc:cup": 1
        },
        "additives": {},
        "maxAdditives": 0,
        "baseMoney": 144.6,
        "baseXp": 96.4
    },
    "cocktx_kahlua_milk": {
        "name": "mc:cocktx_kahlua_milk",
        "result": "mc:cocktx_kahlua_milk",
        "requiredLevel": 152,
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
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "cocktx_tamago_zake": {
        "name": "mc:cocktx_tamago_zake",
        "result": "mc:cocktx_tamago_zake",
        "requiredLevel": 171,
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
        "baseMoney": 425.4,
        "baseXp": 283.6
    },
    "cocktx_amazake_ginger": {
        "name": "mc:cocktx_amazake_ginger",
        "result": "mc:cocktx_amazake_ginger",
        "requiredLevel": 104,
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
        "baseMoney": 264.6,
        "baseXp": 176.4
    },
    "cocktx_soju_yakult": {
        "name": "mc:cocktx_soju_yakult",
        "result": "mc:cocktx_soju_yakult",
        "requiredLevel": 171,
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
        "baseMoney": 425.4,
        "baseXp": 283.6
    }
    // Food catalog end
};
