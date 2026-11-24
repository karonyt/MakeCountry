export const FryingPanRecipes = {
    steak: {
        name: "minecraft:cooked_beef",
    // 製茶 4: 中揉。弱い火で乾かしながら、もう一度揉む
    middle_rolled_tea_leaves: {
        name: "mc:middle_rolled_tea_leaves",
        ingredients: {
            "mc:rolled_tea_leaves": 1,
        },
        seasonings: {},
        result: "mc:middle_rolled_tea_leaves",
        needHeat: [40, 60],
        maxSeasonings: 0,
        baseMoney: 3,
        baseXp: 4,
        baseActions: 7,
        requiredLevel: 2
    },
        ingredients: {
            "mc:beef_loin": 1,
            "mc:food_oil": 1,
        },
        seasonings: {
            "mc:pepper": 1,
            "mc:salt": 2
        },
        result: "minecraft:cooked_beef",
        needHeat: [50, 80],
        maxSeasonings: 5,
        baseMoney: 0.5,
        baseXp: 0.05,
        baseActions: 7,
        requiredLevel: 1
    },
    porkchop: {
        name: "minecraft:cooked_porkchop",
        ingredients: {
            "mc:pork_chop": 1,
            "mc:food_oil": 1,
        },
        seasonings: {
            "mc:pepper": 1,
            "mc:salt": 2
        },
        result: "minecraft:cooked_porkchop",
        needHeat: [65, 95],
        maxSeasonings: 5,
        baseMoney: 0.5,
        baseXp: 0.05,
        baseActions: 7,
        requiredLevel: 1
    },

    fish: {
        name: "minecraft:cooked_cod",
        ingredients: {
            "minecraft:cod": 1,
            "mc:food_oil": 1,
        },
        seasonings: {
            "mc:salt": 2
        }
        , result: "minecraft:cooked_cod",
        needHeat: [40, 70],
        maxSeasonings: 5,
        baseMoney: 0.5,
        baseXp: 0.05,
        baseActions: 5,
        requiredLevel: 3
    },

    meatsauce: {
        name: "mc:meatsauce",
        ingredients: {
            "mc:beef_minced_meat": 1,
            "mc:ovlive_oil": 1,
            "mc:pepper": 1,
            "mc:garlic_mizin": 1,
            "mc:red_wine": 1,
            "mc:tomato_sauce": 1,
            "mc:carrot_mizin": 1,
        },
        seasonings: {
            "mc:salt": 2,
            "mc:syoyu": 2,
        }
        , result: "mc:meatsauce",
        needHeat: [115, 145],
        maxSeasonings: 5,
        baseMoney: 2,
        baseXp: 0.5,
        baseActions: 9,
        requiredLevel: 4
    },
    // Food catalog start
    "kinako": {
        "name": "mc:kinako",
        "result": "mc:kinako",
        "requiredLevel": 7,
        "needHeat": [
            60,
            90
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:soybeans": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 31.8,
        "baseXp": 21.2
    },
    "roasted_sesame": {
        "name": "mc:roasted_sesame",
        "result": {
            "id": "mc:roasted_sesame",
            "count": 2
        },
        "requiredLevel": 7,
        "needHeat": [
            60,
            90
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:sesame": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 31.8,
        "baseXp": 21.2
    },
    "garam_masala": {
        "name": "mc:garam_masala",
        "result": {
            "id": "mc:garam_masala",
            "count": 3
        },
        "requiredLevel": 21,
        "needHeat": [
            40,
            70
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:cumin": 1,
            "mc:cinnamon": 1,
            "mc:pepper": 1,
            "mc:star_anise": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 65.4,
        "baseXp": 43.6
    },
    "curry_roux": {
        "name": "mc:curry_roux",
        "result": {
            "id": "mc:curry_roux",
            "count": 3
        },
        "requiredLevel": 70,
        "needHeat": [
            60,
            90
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:curry_powder": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "stew_roux": {
        "name": "mc:stew_roux",
        "result": {
            "id": "mc:stew_roux",
            "count": 3
        },
        "requiredLevel": 15,
        "needHeat": [
            50,
            80
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:milk": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 51.0,
        "baseXp": 34.0
    },
    "bechamel": {
        "name": "mc:bechamel",
        "result": {
            "id": "mc:bechamel",
            "count": 2
        },
        "requiredLevel": 15,
        "needHeat": [
            50,
            80
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:butter": 1,
            "mc:flour": 1,
            "mc:milk": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 51.0,
        "baseXp": 34.0
    },
    "gravy": {
        "name": "mc:gravy",
        "result": {
            "id": "mc:gravy",
            "count": 2
        },
        "requiredLevel": 33,
        "needHeat": [
            70,
            100
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:flour": 1,
            "mc:consomme": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 94.2,
        "baseXp": 62.8
    },
    "chili_oil": {
        "name": "mc:chili_oil",
        "result": {
            "id": "mc:chili_oil",
            "count": 2
        },
        "requiredLevel": 57,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:chili_powder": 1,
            "mc:sesame_oil": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 151.8,
        "baseXp": 101.2
    },
    "crepe_sheet": {
        "name": "mc:crepe_sheet",
        "result": {
            "id": "mc:crepe_sheet",
            "count": 3
        },
        "requiredLevel": 15,
        "needHeat": [
            60,
            90
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "mc:milk": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 51.0,
        "baseXp": 34.0
    },
    "curry_powder": {
        "name": "mc:curry_powder",
        "result": {
            "id": "mc:curry_powder",
            "count": 3
        },
        "requiredLevel": 40,
        "needHeat": [
            60,
            90
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:turmeric_powder": 1,
            "mc:cumin": 1,
            "mc:chili_powder": 1,
            "mc:pepper": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 111.0,
        "baseXp": 74.0
    },
    "cream_sauce": {
        "name": "mc:cream_sauce",
        "result": {
            "id": "mc:cream_sauce",
            "count": 2
        },
        "requiredLevel": 33,
        "needHeat": [
            50,
            80
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:butter": 1,
            "mc:flour": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 94.2,
        "baseXp": 62.8
    },
    "white_sauce": {
        "name": "mc:white_sauce",
        "result": {
            "id": "mc:white_sauce",
            "count": 2
        },
        "requiredLevel": 27,
        "needHeat": [
            50,
            80
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:bechamel": 1,
            "mc:cheese": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 79.8,
        "baseXp": 53.2
    },
    "caramel_sauce": {
        "name": "mc:caramel_sauce",
        "result": {
            "id": "mc:caramel_sauce",
            "count": 2
        },
        "requiredLevel": 27,
        "needHeat": [
            110,
            140
        ],
        "baseActions": 8,
        "ingredients": {
            "minecraft:sugar": 2,
            "mc:fresh_cream": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 79.8,
        "baseXp": 53.2
    },
    "bread_crouton": {
        "name": "mc:bread_crouton",
        "result": {
            "id": "mc:bread_crouton",
            "count": 4
        },
        "requiredLevel": 26,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:butter": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 77.4,
        "baseXp": 51.6
    },
    "roasted_coffee_beans": {
        "name": "mc:roasted_coffee_beans",
        "result": {
            "id": "mc:roasted_coffee_beans",
            "count": 2
        },
        "requiredLevel": 7,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:coffee_beans": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 31.8,
        "baseXp": 21.2
    },
    "ginger_pork": {
        "name": "mc:ginger_pork",
        "result": {
            "id": "mc:ginger_pork",
            "count": 2
        },
        "requiredLevel": 252,
        "needHeat": [
            90,
            130
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:grated_ginger": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cooking_sake": 1,
            "mc:cabbage_shredded": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 619.8,
        "baseXp": 413.2
    },
    "tori_teriyaki": {
        "name": "mc:tori_teriyaki",
        "result": {
            "id": "mc:tori_teriyaki",
            "count": 2
        },
        "requiredLevel": 261,
        "needHeat": [
            80,
            120
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:teriyaki_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:sesame_seed_powder": 1,
            "mc:cabbage_shredded": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 641.4,
        "baseXp": 427.6
    },
    "hamburg_japanese": {
        "name": "mc:hamburg_japanese",
        "result": {
            "id": "mc:hamburg_japanese",
            "count": 2
        },
        "requiredLevel": 275,
        "needHeat": [
            90,
            120
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:mixed_minced": 1,
            "mc:onion_mizin": 1,
            "mc:breadcrumbs": 1,
            "minecraft:egg": 1,
            "mc:daikon_grated": 1,
            "mc:ponzu": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:shiso_leaf": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 675.0,
        "baseXp": 450.0
    },
    "tofu_hamburg": {
        "name": "mc:tofu_hamburg",
        "result": {
            "id": "mc:tofu_hamburg",
            "count": 2
        },
        "requiredLevel": 195,
        "needHeat": [
            80,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tofu": 1,
            "mc:chicken_minced": 1,
            "mc:onion_mizin": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mentsuyu": 1,
            "mc:daikon_grated": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 483.0,
        "baseXp": 322.0
    },
    "butadon": {
        "name": "mc:butadon",
        "result": "mc:butadon",
        "requiredLevel": 261,
        "needHeat": [
            100,
            140
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:cooked_rice": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 641.4,
        "baseXp": 427.6
    },
    "soboro_don": {
        "name": "mc:soboro_don",
        "result": "mc:soboro_don",
        "requiredLevel": 221,
        "needHeat": [
            70,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_minced": 1,
            "mc:egg_beaten": 1,
            "mc:snow_peas": 1,
            "mc:cooked_rice": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:pickled_ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 545.4,
        "baseXp": 363.6
    },
    "yakitori_don": {
        "name": "mc:yakitori_don",
        "result": "mc:yakitori_don",
        "requiredLevel": 272,
        "needHeat": [
            100,
            140
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:leek": 1,
            "mc:cooked_rice": 1,
            "mc:teriyaki_sauce": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:sansho_powder": 1,
            "mc:nori": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 667.8,
        "baseXp": 445.2
    },
    "buta_kimchi": {
        "name": "mc:buta_kimchi",
        "result": {
            "id": "mc:buta_kimchi",
            "count": 2
        },
        "requiredLevel": 181,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:kimchi": 1,
            "mc:sesame_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "minecraft:egg": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 449.4,
        "baseXp": 299.6
    },
    "nasu_miso_itame": {
        "name": "mc:nasu_miso_itame",
        "result": {
            "id": "mc:nasu_miso_itame",
            "count": 2
        },
        "requiredLevel": 266,
        "needHeat": [
            100,
            140
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:eggplant": 2,
            "mc:pork_thin_slices": 1,
            "mc:sweet_miso": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bell_pepper": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 653.4,
        "baseXp": 435.6
    },
    "hoikoro": {
        "name": "mc:hoikoro",
        "result": {
            "id": "mc:hoikoro",
            "count": 2
        },
        "requiredLevel": 172,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:cabbage_chopped": 1,
            "mc:bell_pepper": 1,
            "mc:tianmianjiang": 1,
            "mc:doubanjiang": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:garlic_mizin": 1,
            "mc:leek": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "yasai_itame": {
        "name": "mc:yasai_itame",
        "result": {
            "id": "mc:yasai_itame",
            "count": 2
        },
        "requiredLevel": 156,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cabbage_chopped": 1,
            "mc:bean_sprouts": 1,
            "mc:carrot_julienne": 1,
            "mc:pork_thin_slices": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "nira_reba": {
        "name": "mc:nira_reba",
        "result": {
            "id": "mc:nira_reba",
            "count": 2
        },
        "requiredLevel": 154,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:liver": 1,
            "mc:nira": 1,
            "mc:bean_sprouts": 1,
            "mc:oyster_sauce": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:garlic_mizin": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 384.6,
        "baseXp": 256.4
    },
    "goya_champuru": {
        "name": "mc:goya_champuru",
        "result": {
            "id": "mc:goya_champuru",
            "count": 2
        },
        "requiredLevel": 208,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:bitter_melon": 1,
            "mc:tofu": 1,
            "mc:pork_boned_rib": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:katsuobushi": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 514.2,
        "baseXp": 342.8
    },
    "tonteki": {
        "name": "mc:tonteki",
        "result": {
            "id": "mc:tonteki",
            "count": 2
        },
        "requiredLevel": 145,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:garlic": 1,
            "mc:worcestershire_sauce": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cabbage_shredded": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 363.0,
        "baseXp": 242.0
    },
    "mabo_nasu": {
        "name": "mc:mabo_nasu",
        "result": {
            "id": "mc:mabo_nasu",
            "count": 2
        },
        "requiredLevel": 161,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:eggplant": 2,
            "mc:pork_minced": 1,
            "mc:doubanjiang": 1,
            "mc:chicken_stock": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:sansho_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 401.4,
        "baseXp": 267.6
    },
    "sake_teriyaki": {
        "name": "mc:sake_teriyaki",
        "result": {
            "id": "mc:sake_teriyaki",
            "count": 2
        },
        "requiredLevel": 259,
        "needHeat": [
            80,
            120
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:salmon_fillet": 1,
            "mc:teriyaki_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:green_beans": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 636.6,
        "baseXp": 424.4
    },
    "buri_teriyaki": {
        "name": "mc:buri_teriyaki",
        "result": {
            "id": "mc:buri_teriyaki",
            "count": 2
        },
        "requiredLevel": 260,
        "needHeat": [
            80,
            120
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:buri": 1,
            "mc:teriyaki_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pickled_ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 639.0,
        "baseXp": 426.0
    },
    "tamagoyaki_dashi": {
        "name": "mc:tamagoyaki_dashi",
        "result": {
            "id": "mc:tamagoyaki_dashi",
            "count": 2
        },
        "requiredLevel": 200,
        "needHeat": [
            60,
            90
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:egg_beaten": 2,
            "mc:awase_dashi": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:daikon_grated": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "tamagoyaki_sweet": {
        "name": "mc:tamagoyaki_sweet",
        "result": {
            "id": "mc:tamagoyaki_sweet",
            "count": 2
        },
        "requiredLevel": 77,
        "needHeat": [
            60,
            90
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:egg_beaten": 2,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:syoyu": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 199.8,
        "baseXp": 133.2
    },
    "medamayaki_bacon": {
        "name": "mc:medamayaki_bacon",
        "result": "mc:medamayaki_bacon",
        "requiredLevel": 43,
        "needHeat": [
            70,
            100
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:bacon": 1,
            "minecraft:egg": 2,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:lettuce_leaf": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 118.2,
        "baseXp": 78.8
    },
    "mapo_tofu": {
        "name": "mc:mapo_tofu",
        "result": {
            "id": "mc:mapo_tofu",
            "count": 2
        },
        "requiredLevel": 216,
        "needHeat": [
            100,
            140
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:tofu": 1,
            "mc:pork_minced": 1,
            "mc:doubanjiang": 1,
            "mc:chicken_stock": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:sansho_powder": 1,
            "mc:green_onion": 1,
            "mc:chili_oil": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 533.4,
        "baseXp": 355.6
    },
    "iri_dofu": {
        "name": "mc:iri_dofu",
        "result": {
            "id": "mc:iri_dofu",
            "count": 2
        },
        "requiredLevel": 182,
        "needHeat": [
            80,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tofu": 1,
            "minecraft:carrot": 1,
            "mc:shiitake": 1,
            "mc:egg_beaten": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 451.8,
        "baseXp": 301.2
    },
    "burdock_kinpira": {
        "name": "mc:burdock_kinpira",
        "result": {
            "id": "mc:burdock_kinpira",
            "count": 2
        },
        "requiredLevel": 181,
        "needHeat": [
            100,
            140
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:burdock_shaved": 1,
            "mc:carrot_julienne": 1,
            "mc:sesame_oil": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1,
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 449.4,
        "baseXp": 299.6
    },
    "kinpira_renkon": {
        "name": "mc:kinpira_renkon",
        "result": {
            "id": "mc:kinpira_renkon",
            "count": 2
        },
        "requiredLevel": 238,
        "needHeat": [
            100,
            140
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lotus_root_slice": 1,
            "mc:sesame_oil": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 586.2,
        "baseXp": 390.8
    },
    "omurice": {
        "name": "mc:omurice",
        "result": "mc:omurice",
        "requiredLevel": 187,
        "needHeat": [
            80,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:chicken_breast": 1,
            "mc:onion_mizin": 1,
            "mc:tomato_catsup": 1,
            "mc:egg_beaten": 2,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "chahan_home": {
        "name": "mc:chahan_home",
        "result": "mc:chahan_home",
        "requiredLevel": 259,
        "needHeat": [
            130,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 1,
            "mc:green_onion": 1,
            "mc:chashu": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:chicken_stock": 1,
            "mc:pepper": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 636.6,
        "baseXp": 424.4
    },
    "atsuyaki_tamago": {
        "name": "mc:atsuyaki_tamago",
        "result": {
            "id": "mc:atsuyaki_tamago",
            "count": 2
        },
        "requiredLevel": 234,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:egg": 3,
            "mc:fish_paste": 1,
            "minecraft:sugar": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 576.6,
        "baseXp": 384.4
    },
    "taco_rice": {
        "name": "mc:taco_rice",
        "result": "mc:taco_rice",
        "requiredLevel": 197,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:beef_minced_meat": 1,
            "mc:chili_powder": 1,
            "mc:lettuce_leaf": 1,
            "mc:tomato_cut": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:salsa": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 487.8,
        "baseXp": 325.2
    },
    "sara_udon": {
        "name": "mc:sara_udon",
        "result": "mc:sara_udon",
        "requiredLevel": 210,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:noodle": 1,
            "mc:food_oil": 1,
            "mc:cabbage_chopped": 1,
            "mc:squid_rings": 1,
            "mc:peeled_shrimp": 1,
            "mc:pork_thin_slices": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:kamaboko": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 519.0,
        "baseXp": 346.0
    },
    "mentai_tamagoyaki": {
        "name": "mc:mentai_tamagoyaki",
        "result": {
            "id": "mc:mentai_tamagoyaki",
            "count": 2
        },
        "requiredLevel": 199,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:egg": 3,
            "mc:awase_dashi": 1,
            "mc:mentaiko": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 492.6,
        "baseXp": 328.4
    },
    "tazukuri": {
        "name": "mc:tazukuri",
        "result": {
            "id": "mc:tazukuri",
            "count": 3
        },
        "requiredLevel": 67,
        "needHeat": [
            100,
            130
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:niboshi": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "mc:roasted_sesame": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 175.8,
        "baseXp": 117.2
    },
    "pancakes": {
        "name": "mc:pancakes",
        "result": {
            "id": "mc:pancakes",
            "count": 2
        },
        "requiredLevel": 205,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:whipped_cream": 1,
            "minecraft:honey_bottle": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "napoletana_spaghetti": {
        "name": "mc:napoletana_spaghetti",
        "result": "mc:napoletana_spaghetti",
        "requiredLevel": 217,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:tomato_catsup": 1,
            "mc:onion_slice": 1,
            "mc:bell_pepper_slice": 1,
            "mc:sausage": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parmesan": 1,
            "mc:butter": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 535.8,
        "baseXp": 357.2
    },
    "bolognese_spaghetti": {
        "name": "mc:bolognese_spaghetti",
        "result": "mc:bolognese_spaghetti",
        "requiredLevel": 120,
        "needHeat": [
            100,
            140
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:meatsauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parmesan": 1,
            "mc:basil": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "carbonara_spaghetti": {
        "name": "mc:carbonara_spaghetti",
        "result": "mc:carbonara_spaghetti",
        "requiredLevel": 152,
        "needHeat": [
            80,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:bacon": 1,
            "mc:egg_beaten": 1,
            "mc:parmesan": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "asparagus_bacon": {
        "name": "mc:asparagus_bacon",
        "result": {
            "id": "mc:asparagus_bacon",
            "count": 2
        },
        "requiredLevel": 83,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:asparagus_cut": 1,
            "mc:bacon": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:butter": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 214.2,
        "baseXp": 142.8
    },
    "stuffed_bell_pepper": {
        "name": "mc:stuffed_bell_pepper",
        "result": {
            "id": "mc:stuffed_bell_pepper",
            "count": 2
        },
        "requiredLevel": 195,
        "needHeat": [
            100,
            140
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:bell_pepper": 2,
            "mc:mixed_minced": 1,
            "mc:onion_mizin": 1,
            "mc:flour": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:tomato_catsup": 1,
            "mc:worcestershire_sauce": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 483.0,
        "baseXp": 322.0
    },
    "karaage_chahan": {
        "name": "mc:karaage_chahan",
        "result": "mc:karaage_chahan",
        "requiredLevel": 226,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:karaage": 1,
            "mc:egg_beaten": 1,
            "mc:leek_chopped": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:syoyu": 1,
            "mc:pepper": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 557.4,
        "baseXp": 371.6
    },
    "sunny_side_up_eggs": {
        "name": "mc:sunny_side_up_eggs",
        "result": "mc:sunny_side_up_eggs",
        "requiredLevel": 32,
        "needHeat": [
            100,
            140
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:egg": 2,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:salt": 1,
            "mc:pepper": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 91.8,
        "baseXp": 61.2
    },
    "eggplant_miso": {
        "name": "mc:eggplant_miso",
        "result": {
            "id": "mc:eggplant_miso",
            "count": 2
        },
        "requiredLevel": 251,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:eggplant": 1,
            "mc:sweet_miso": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 617.4,
        "baseXp": 411.6
    },
    "gyoza": {
        "name": "mc:gyoza",
        "result": {
            "id": "mc:gyoza",
            "count": 2
        },
        "requiredLevel": 177,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:dumpling_filling": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:chili_oil": 1,
            "mc:rice_vinegar": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "ebi_chili": {
        "name": "mc:ebi_chili",
        "result": {
            "id": "mc:ebi_chili",
            "count": 2
        },
        "requiredLevel": 161,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:peeled_shrimp": 2,
            "mc:doubanjiang": 1,
            "mc:tomato_catsup": 1,
            "mc:leek_chopped": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:garlic_mizin": 1,
            "mc:grated_ginger": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 401.4,
        "baseXp": 267.6
    },
    "grilled_cheese": {
        "name": "mc:grilled_cheese",
        "result": "mc:grilled_cheese",
        "requiredLevel": 98,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:cheese": 2,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 250.2,
        "baseXp": 166.8
    },
    "hash_browns": {
        "name": "mc:hash_browns",
        "result": {
            "id": "mc:hash_browns",
            "count": 2
        },
        "requiredLevel": 38,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:potato": 2,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 106.2,
        "baseXp": 70.8
    },
    "french_toast": {
        "name": "mc:french_toast",
        "result": {
            "id": "mc:french_toast",
            "count": 2
        },
        "requiredLevel": 153,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:shokupan": 1,
            "minecraft:egg": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "minecraft:honey_bottle": 1,
            "mc:cinnamon_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 382.2,
        "baseXp": 254.8
    },
    "western_omelet": {
        "name": "mc:western_omelet",
        "result": "mc:western_omelet",
        "requiredLevel": 145,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:egg_beaten": 2,
            "mc:ham": 1,
            "mc:bell_pepper_slice": 1,
            "mc:onion_mizin": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cheese": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 363.0,
        "baseXp": 242.0
    },
    "tuna_steak": {
        "name": "mc:tuna_steak",
        "result": "mc:tuna_steak",
        "requiredLevel": 94,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tuna": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:garlic": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 240.6,
        "baseXp": 160.4
    },
    "mackerel_teriyaki": {
        "name": "mc:mackerel_teriyaki",
        "result": {
            "id": "mc:mackerel_teriyaki",
            "count": 2
        },
        "requiredLevel": 259,
        "needHeat": [
            100,
            140
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:mackerel": 1,
            "mc:teriyaki_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bell_pepper_slice": 1,
            "mc:daikon_grated": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 636.6,
        "baseXp": 424.4
    },
    "hairtail_muniel": {
        "name": "mc:hairtail_muniel",
        "result": {
            "id": "mc:hairtail_muniel",
            "count": 2
        },
        "requiredLevel": 69,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:hairtail": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 180.6,
        "baseXp": 120.4
    },
    "flounder_muniel": {
        "name": "mc:flounder_muniel",
        "result": {
            "id": "mc:flounder_muniel",
            "count": 2
        },
        "requiredLevel": 69,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flounder": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 180.6,
        "baseXp": 120.4
    },
    "spanish_mackerel_teriyaki": {
        "name": "mc:spanish_mackerel_teriyaki",
        "result": {
            "id": "mc:spanish_mackerel_teriyaki",
            "count": 2
        },
        "requiredLevel": 259,
        "needHeat": [
            100,
            140
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:spanish_mackerel": 1,
            "mc:teriyaki_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bell_pepper_slice": 1,
            "mc:daikon_grated": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 636.6,
        "baseXp": 424.4
    },
    "spanish_mackerel_muniel": {
        "name": "mc:spanish_mackerel_muniel",
        "result": {
            "id": "mc:spanish_mackerel_muniel",
            "count": 2
        },
        "requiredLevel": 70,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spanish_mackerel": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "sea_bass_muniel": {
        "name": "mc:sea_bass_muniel",
        "result": {
            "id": "mc:sea_bass_muniel",
            "count": 2
        },
        "requiredLevel": 70,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sea_bass": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "yamame_trout_muniel": {
        "name": "mc:yamame_trout_muniel",
        "result": {
            "id": "mc:yamame_trout_muniel",
            "count": 2
        },
        "requiredLevel": 70,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:yamame_trout": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "rainbow_trout_muniel": {
        "name": "mc:rainbow_trout_muniel",
        "result": {
            "id": "mc:rainbow_trout_muniel",
            "count": 2
        },
        "requiredLevel": 69,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:rainbow_trout": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 180.6,
        "baseXp": 120.4
    },
    "cherry_salmon_muniel": {
        "name": "mc:cherry_salmon_muniel",
        "result": {
            "id": "mc:cherry_salmon_muniel",
            "count": 2
        },
        "requiredLevel": 68,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cherry_salmon": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 178.2,
        "baseXp": 118.8
    },
    "pollock_muniel": {
        "name": "mc:pollock_muniel",
        "result": {
            "id": "mc:pollock_muniel",
            "count": 2
        },
        "requiredLevel": 69,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pollock": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 180.6,
        "baseXp": 120.4
    },
    "shrimp_garlic_butter": {
        "name": "mc:shrimp_garlic_butter",
        "result": "mc:shrimp_garlic_butter",
        "requiredLevel": 70,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shrimp": 1,
            "mc:butter": 1,
            "mc:garlic_mizin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1,
            "mc:lemon": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "crab_chili_crab": {
        "name": "mc:crab_chili_crab",
        "result": "mc:crab_chili_crab",
        "requiredLevel": 124,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:crab": 1,
            "mc:tomato_catsup": 1,
            "mc:chili_pepper": 1,
            "mc:garlic_mizin": 1,
            "minecraft:egg": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cilantro": 1,
            "mc:francepan": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 312.6,
        "baseXp": 208.4
    },
    "lobster_garlic_butter": {
        "name": "mc:lobster_garlic_butter",
        "result": "mc:lobster_garlic_butter",
        "requiredLevel": 69,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lobster": 1,
            "mc:butter": 1,
            "mc:garlic_mizin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1,
            "mc:lemon": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 180.6,
        "baseXp": 120.4
    },
    "scallop_garlic_butter": {
        "name": "mc:scallop_garlic_butter",
        "result": "mc:scallop_garlic_butter",
        "requiredLevel": 70,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:scallop": 1,
            "mc:butter": 1,
            "mc:garlic_mizin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1,
            "mc:lemon": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "abalone_steak": {
        "name": "mc:abalone_steak",
        "result": "mc:abalone_steak",
        "requiredLevel": 93,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:abalone": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:garlic": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 238.2,
        "baseXp": 158.8
    },
    "swordfish_steak": {
        "name": "mc:swordfish_steak",
        "result": "mc:swordfish_steak",
        "requiredLevel": 94,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:swordfish": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:garlic": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 240.6,
        "baseXp": 160.4
    },
    "swordfish_teriyaki": {
        "name": "mc:swordfish_teriyaki",
        "result": {
            "id": "mc:swordfish_teriyaki",
            "count": 2
        },
        "requiredLevel": 259,
        "needHeat": [
            100,
            140
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:swordfish": 1,
            "mc:teriyaki_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bell_pepper_slice": 1,
            "mc:daikon_grated": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 636.6,
        "baseXp": 424.4
    },
    "swordfish_muniel": {
        "name": "mc:swordfish_muniel",
        "result": {
            "id": "mc:swordfish_muniel",
            "count": 2
        },
        "requiredLevel": 70,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:swordfish": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "mahi_mahi_muniel": {
        "name": "mc:mahi_mahi_muniel",
        "result": {
            "id": "mc:mahi_mahi_muniel",
            "count": 2
        },
        "requiredLevel": 69,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mahi_mahi": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 180.6,
        "baseXp": 120.4
    },
    "mahi_mahi_teriyaki": {
        "name": "mc:mahi_mahi_teriyaki",
        "result": {
            "id": "mc:mahi_mahi_teriyaki",
            "count": 2
        },
        "requiredLevel": 259,
        "needHeat": [
            100,
            140
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:mahi_mahi": 1,
            "mc:teriyaki_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bell_pepper_slice": 1,
            "mc:daikon_grated": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 636.6,
        "baseXp": 424.4
    },
    "snapper_muniel": {
        "name": "mc:snapper_muniel",
        "result": {
            "id": "mc:snapper_muniel",
            "count": 2
        },
        "requiredLevel": 70,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:snapper": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "tilapia_muniel": {
        "name": "mc:tilapia_muniel",
        "result": {
            "id": "mc:tilapia_muniel",
            "count": 2
        },
        "requiredLevel": 70,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tilapia": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 183.0,
        "baseXp": 122.0
    },
    "crayfish_mala_crayfish": {
        "name": "mc:crayfish_mala_crayfish",
        "result": "mc:crayfish_mala_crayfish",
        "requiredLevel": 242,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:crayfish": 2,
            "mc:chili_oil": 1,
            "mc:sansho_powder": 1,
            "mc:doubanjiang": 1,
            "mc:garlic": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cumin": 1,
            "mc:beer": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 595.8,
        "baseXp": 397.2
    },
    "halibut_muniel": {
        "name": "mc:halibut_muniel",
        "result": {
            "id": "mc:halibut_muniel",
            "count": 2
        },
        "requiredLevel": 69,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:halibut": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 180.6,
        "baseXp": 120.4
    },
    "halibut_steak": {
        "name": "mc:halibut_steak",
        "result": "mc:halibut_steak",
        "requiredLevel": 93,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:halibut": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:garlic": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 238.2,
        "baseXp": 158.8
    },
    "haddock_muniel": {
        "name": "mc:haddock_muniel",
        "result": {
            "id": "mc:haddock_muniel",
            "count": 2
        },
        "requiredLevel": 69,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:haddock": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 180.6,
        "baseXp": 120.4
    },
    "veg_cabbage_garlic_stirfry": {
        "name": "mc:veg_cabbage_garlic_stirfry",
        "result": {
            "id": "mc:veg_cabbage_garlic_stirfry",
            "count": 2
        },
        "requiredLevel": 44,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cabbage": 1,
            "mc:garlic": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 120.6,
        "baseXp": 80.4
    },
    "veg_napa_garlic_stirfry": {
        "name": "mc:veg_napa_garlic_stirfry",
        "result": {
            "id": "mc:veg_napa_garlic_stirfry",
            "count": 2
        },
        "requiredLevel": 45,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:garlic": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 123.0,
        "baseXp": 82.0
    },
    "veg_tomato_stuffed": {
        "name": "mc:veg_tomato_stuffed",
        "result": {
            "id": "mc:veg_tomato_stuffed",
            "count": 2
        },
        "requiredLevel": 196,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tomato": 1,
            "mc:mixed_minced": 1,
            "mc:onion_mizin": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:tomato_catsup": 1,
            "mc:worcestershire_sauce": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "veg_potato_butter_saute": {
        "name": "mc:veg_potato_butter_saute",
        "result": {
            "id": "mc:veg_potato_butter_saute",
            "count": 2
        },
        "requiredLevel": 40,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 111.0,
        "baseXp": 74.0
    },
    "veg_potato_bacon_roll": {
        "name": "mc:veg_potato_bacon_roll",
        "result": {
            "id": "mc:veg_potato_bacon_roll",
            "count": 2
        },
        "requiredLevel": 40,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:bacon": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 111.0,
        "baseXp": 74.0
    },
    "veg_potato_kinpira": {
        "name": "mc:veg_potato_kinpira",
        "result": {
            "id": "mc:veg_potato_kinpira",
            "count": 2
        },
        "requiredLevel": 240,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:sesame_oil": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1,
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 591.0,
        "baseXp": 394.0
    },
    "veg_carrot_kinpira": {
        "name": "mc:veg_carrot_kinpira",
        "result": {
            "id": "mc:veg_carrot_kinpira",
            "count": 2
        },
        "requiredLevel": 239,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:carrot": 1,
            "mc:sesame_oil": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1,
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 588.6,
        "baseXp": 392.4
    },
    "veg_carrot_butter_saute": {
        "name": "mc:veg_carrot_butter_saute",
        "result": {
            "id": "mc:veg_carrot_butter_saute",
            "count": 2
        },
        "requiredLevel": 39,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:carrot": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 108.6,
        "baseXp": 72.4
    },
    "veg_daikon_kinpira": {
        "name": "mc:veg_daikon_kinpira",
        "result": {
            "id": "mc:veg_daikon_kinpira",
            "count": 2
        },
        "requiredLevel": 240,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:daikon": 1,
            "mc:sesame_oil": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1,
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 591.0,
        "baseXp": 394.0
    },
    "veg_eggplant_mabo": {
        "name": "mc:veg_eggplant_mabo",
        "result": {
            "id": "mc:veg_eggplant_mabo",
            "count": 2
        },
        "requiredLevel": 135,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:eggplant": 1,
            "mc:pork_minced": 1,
            "mc:doubanjiang": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:leek_chopped": 1,
            "mc:sansho_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 339.0,
        "baseXp": 226.0
    },
    "veg_eggplant_stuffed": {
        "name": "mc:veg_eggplant_stuffed",
        "result": {
            "id": "mc:veg_eggplant_stuffed",
            "count": 2
        },
        "requiredLevel": 195,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:eggplant": 1,
            "mc:mixed_minced": 1,
            "mc:onion_mizin": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:tomato_catsup": 1,
            "mc:worcestershire_sauce": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 483.0,
        "baseXp": 322.0
    },
    "veg_spinach_butter_saute": {
        "name": "mc:veg_spinach_butter_saute",
        "result": {
            "id": "mc:veg_spinach_butter_saute",
            "count": 2
        },
        "requiredLevel": 40,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spinach": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 111.0,
        "baseXp": 74.0
    },
    "veg_spinach_bacon_roll": {
        "name": "mc:veg_spinach_bacon_roll",
        "result": {
            "id": "mc:veg_spinach_bacon_roll",
            "count": 2
        },
        "requiredLevel": 40,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:spinach": 1,
            "mc:bacon": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 111.0,
        "baseXp": 74.0
    },
    "veg_corn_butter_saute": {
        "name": "mc:veg_corn_butter_saute",
        "result": {
            "id": "mc:veg_corn_butter_saute",
            "count": 2
        },
        "requiredLevel": 39,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 108.6,
        "baseXp": 72.4
    },
    "veg_bell_pepper_garlic_stirfry": {
        "name": "mc:veg_bell_pepper_garlic_stirfry",
        "result": {
            "id": "mc:veg_bell_pepper_garlic_stirfry",
            "count": 2
        },
        "requiredLevel": 44,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bell_pepper": 1,
            "mc:garlic": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 120.6,
        "baseXp": 80.4
    },
    "veg_bell_pepper_kinpira": {
        "name": "mc:veg_bell_pepper_kinpira",
        "result": {
            "id": "mc:veg_bell_pepper_kinpira",
            "count": 2
        },
        "requiredLevel": 239,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:bell_pepper": 1,
            "mc:sesame_oil": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1,
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 588.6,
        "baseXp": 392.4
    },
    "veg_lettuce_garlic_stirfry": {
        "name": "mc:veg_lettuce_garlic_stirfry",
        "result": {
            "id": "mc:veg_lettuce_garlic_stirfry",
            "count": 2
        },
        "requiredLevel": 44,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lettuce": 1,
            "mc:garlic": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 120.6,
        "baseXp": 80.4
    },
    "veg_leek_butter_saute": {
        "name": "mc:veg_leek_butter_saute",
        "result": {
            "id": "mc:veg_leek_butter_saute",
            "count": 2
        },
        "requiredLevel": 39,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:leek": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 108.6,
        "baseXp": 72.4
    },
    "veg_lotus_stuffed": {
        "name": "mc:veg_lotus_stuffed",
        "result": {
            "id": "mc:veg_lotus_stuffed",
            "count": 2
        },
        "requiredLevel": 196,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:lotus_root": 1,
            "mc:mixed_minced": 1,
            "mc:onion_mizin": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:tomato_catsup": 1,
            "mc:worcestershire_sauce": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "veg_lotus_garlic_stirfry": {
        "name": "mc:veg_lotus_garlic_stirfry",
        "result": {
            "id": "mc:veg_lotus_garlic_stirfry",
            "count": 2
        },
        "requiredLevel": 45,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lotus_root": 1,
            "mc:garlic": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 123.0,
        "baseXp": 82.0
    },
    "veg_asparagus_butter_saute": {
        "name": "mc:veg_asparagus_butter_saute",
        "result": {
            "id": "mc:veg_asparagus_butter_saute",
            "count": 2
        },
        "requiredLevel": 38,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:asparagus": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 106.2,
        "baseXp": 70.8
    },
    "veg_asparagus_bacon_roll": {
        "name": "mc:veg_asparagus_bacon_roll",
        "result": {
            "id": "mc:veg_asparagus_bacon_roll",
            "count": 2
        },
        "requiredLevel": 38,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:asparagus": 1,
            "mc:bacon": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 106.2,
        "baseXp": 70.8
    },
    "veg_zucchini_butter_saute": {
        "name": "mc:veg_zucchini_butter_saute",
        "result": {
            "id": "mc:veg_zucchini_butter_saute",
            "count": 2
        },
        "requiredLevel": 40,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:zucchini": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 111.0,
        "baseXp": 74.0
    },
    "veg_zucchini_stuffed": {
        "name": "mc:veg_zucchini_stuffed",
        "result": {
            "id": "mc:veg_zucchini_stuffed",
            "count": 2
        },
        "requiredLevel": 196,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:zucchini": 1,
            "mc:mixed_minced": 1,
            "mc:onion_mizin": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:tomato_catsup": 1,
            "mc:worcestershire_sauce": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "veg_broccoli_garlic_stirfry": {
        "name": "mc:veg_broccoli_garlic_stirfry",
        "result": {
            "id": "mc:veg_broccoli_garlic_stirfry",
            "count": 2
        },
        "requiredLevel": 44,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:broccoli": 1,
            "mc:garlic": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 120.6,
        "baseXp": 80.4
    },
    "veg_broccoli_bacon_roll": {
        "name": "mc:veg_broccoli_bacon_roll",
        "result": {
            "id": "mc:veg_broccoli_bacon_roll",
            "count": 2
        },
        "requiredLevel": 39,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:broccoli": 1,
            "mc:bacon": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 108.6,
        "baseXp": 72.4
    },
    "veg_cauliflower_butter_saute": {
        "name": "mc:veg_cauliflower_butter_saute",
        "result": {
            "id": "mc:veg_cauliflower_butter_saute",
            "count": 2
        },
        "requiredLevel": 39,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cauliflower": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 108.6,
        "baseXp": 72.4
    },
    "veg_komatsuna_garlic_stirfry": {
        "name": "mc:veg_komatsuna_garlic_stirfry",
        "result": {
            "id": "mc:veg_komatsuna_garlic_stirfry",
            "count": 2
        },
        "requiredLevel": 44,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:komatsuna": 1,
            "mc:garlic": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 120.6,
        "baseXp": 80.4
    },
    "veg_komatsuna_butter_saute": {
        "name": "mc:veg_komatsuna_butter_saute",
        "result": {
            "id": "mc:veg_komatsuna_butter_saute",
            "count": 2
        },
        "requiredLevel": 39,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:komatsuna": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 108.6,
        "baseXp": 72.4
    },
    "veg_bok_choy_garlic_stirfry": {
        "name": "mc:veg_bok_choy_garlic_stirfry",
        "result": {
            "id": "mc:veg_bok_choy_garlic_stirfry",
            "count": 2
        },
        "requiredLevel": 44,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bok_choy": 1,
            "mc:garlic": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 120.6,
        "baseXp": 80.4
    },
    "veg_bok_choy_butter_saute": {
        "name": "mc:veg_bok_choy_butter_saute",
        "result": {
            "id": "mc:veg_bok_choy_butter_saute",
            "count": 2
        },
        "requiredLevel": 39,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bok_choy": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 108.6,
        "baseXp": 72.4
    },
    "veg_nira_garlic_stirfry": {
        "name": "mc:veg_nira_garlic_stirfry",
        "result": {
            "id": "mc:veg_nira_garlic_stirfry",
            "count": 2
        },
        "requiredLevel": 45,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:nira": 1,
            "mc:garlic": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 123.0,
        "baseXp": 82.0
    },
    "veg_okra_bacon_roll": {
        "name": "mc:veg_okra_bacon_roll",
        "result": {
            "id": "mc:veg_okra_bacon_roll",
            "count": 2
        },
        "requiredLevel": 39,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:okra": 1,
            "mc:bacon": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 108.6,
        "baseXp": 72.4
    },
    "veg_snow_peas_garlic_stirfry": {
        "name": "mc:veg_snow_peas_garlic_stirfry",
        "result": {
            "id": "mc:veg_snow_peas_garlic_stirfry",
            "count": 2
        },
        "requiredLevel": 45,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:snow_peas": 1,
            "mc:garlic": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 123.0,
        "baseXp": 82.0
    },
    "veg_snow_peas_butter_saute": {
        "name": "mc:veg_snow_peas_butter_saute",
        "result": {
            "id": "mc:veg_snow_peas_butter_saute",
            "count": 2
        },
        "requiredLevel": 40,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:snow_peas": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 111.0,
        "baseXp": 74.0
    },
    "veg_green_beans_butter_saute": {
        "name": "mc:veg_green_beans_butter_saute",
        "result": {
            "id": "mc:veg_green_beans_butter_saute",
            "count": 2
        },
        "requiredLevel": 39,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:green_beans": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 108.6,
        "baseXp": 72.4
    },
    "veg_green_beans_bacon_roll": {
        "name": "mc:veg_green_beans_bacon_roll",
        "result": {
            "id": "mc:veg_green_beans_bacon_roll",
            "count": 2
        },
        "requiredLevel": 39,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:green_beans": 1,
            "mc:bacon": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 108.6,
        "baseXp": 72.4
    },
    "veg_green_beans_garlic_stirfry": {
        "name": "mc:veg_green_beans_garlic_stirfry",
        "result": {
            "id": "mc:veg_green_beans_garlic_stirfry",
            "count": 2
        },
        "requiredLevel": 44,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:green_beans": 1,
            "mc:garlic": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 120.6,
        "baseXp": 80.4
    },
    "veg_paprika_kinpira": {
        "name": "mc:veg_paprika_kinpira",
        "result": {
            "id": "mc:veg_paprika_kinpira",
            "count": 2
        },
        "requiredLevel": 240,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:paprika": 1,
            "mc:sesame_oil": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1,
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 591.0,
        "baseXp": 394.0
    },
    "veg_paprika_stuffed": {
        "name": "mc:veg_paprika_stuffed",
        "result": {
            "id": "mc:veg_paprika_stuffed",
            "count": 2
        },
        "requiredLevel": 196,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:paprika": 1,
            "mc:mixed_minced": 1,
            "mc:onion_mizin": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:tomato_catsup": 1,
            "mc:worcestershire_sauce": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "veg_paprika_garlic_stirfry": {
        "name": "mc:veg_paprika_garlic_stirfry",
        "result": {
            "id": "mc:veg_paprika_garlic_stirfry",
            "count": 2
        },
        "requiredLevel": 45,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:paprika": 1,
            "mc:garlic": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 123.0,
        "baseXp": 82.0
    },
    "veg_turnip_butter_saute": {
        "name": "mc:veg_turnip_butter_saute",
        "result": {
            "id": "mc:veg_turnip_butter_saute",
            "count": 2
        },
        "requiredLevel": 40,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:turnip": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 111.0,
        "baseXp": 74.0
    },
    "veg_sweet_potato_kinpira": {
        "name": "mc:veg_sweet_potato_kinpira",
        "result": {
            "id": "mc:veg_sweet_potato_kinpira",
            "count": 2
        },
        "requiredLevel": 240,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sweet_potato": 1,
            "mc:sesame_oil": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1,
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 591.0,
        "baseXp": 394.0
    },
    "veg_sweet_potato_butter_saute": {
        "name": "mc:veg_sweet_potato_butter_saute",
        "result": {
            "id": "mc:veg_sweet_potato_butter_saute",
            "count": 2
        },
        "requiredLevel": 40,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sweet_potato": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 111.0,
        "baseXp": 74.0
    },
    "veg_nagaimo_butter_saute": {
        "name": "mc:veg_nagaimo_butter_saute",
        "result": {
            "id": "mc:veg_nagaimo_butter_saute",
            "count": 2
        },
        "requiredLevel": 39,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:nagaimo": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 108.6,
        "baseXp": 72.4
    },
    "veg_celery_kinpira": {
        "name": "mc:veg_celery_kinpira",
        "result": {
            "id": "mc:veg_celery_kinpira",
            "count": 2
        },
        "requiredLevel": 239,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:celery": 1,
            "mc:sesame_oil": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1,
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 588.6,
        "baseXp": 392.4
    },
    "veg_celery_garlic_stirfry": {
        "name": "mc:veg_celery_garlic_stirfry",
        "result": {
            "id": "mc:veg_celery_garlic_stirfry",
            "count": 2
        },
        "requiredLevel": 44,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:celery": 1,
            "mc:garlic": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 120.6,
        "baseXp": 80.4
    },
    "veg_bean_sprouts_garlic_stirfry": {
        "name": "mc:veg_bean_sprouts_garlic_stirfry",
        "result": {
            "id": "mc:veg_bean_sprouts_garlic_stirfry",
            "count": 2
        },
        "requiredLevel": 92,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bean_sprouts": 1,
            "mc:garlic": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 235.8,
        "baseXp": 157.2
    },
    "veg_shiitake_butter_saute": {
        "name": "mc:veg_shiitake_butter_saute",
        "result": {
            "id": "mc:veg_shiitake_butter_saute",
            "count": 2
        },
        "requiredLevel": 86,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shiitake": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 221.4,
        "baseXp": 147.6
    },
    "veg_shiitake_stuffed": {
        "name": "mc:veg_shiitake_stuffed",
        "result": {
            "id": "mc:veg_shiitake_stuffed",
            "count": 2
        },
        "requiredLevel": 196,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:shiitake": 1,
            "mc:mixed_minced": 1,
            "mc:onion_mizin": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:tomato_catsup": 1,
            "mc:worcestershire_sauce": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "veg_shimeji_butter_saute": {
        "name": "mc:veg_shimeji_butter_saute",
        "result": {
            "id": "mc:veg_shimeji_butter_saute",
            "count": 2
        },
        "requiredLevel": 87,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shimeji": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 223.8,
        "baseXp": 149.2
    },
    "veg_enoki_butter_saute": {
        "name": "mc:veg_enoki_butter_saute",
        "result": {
            "id": "mc:veg_enoki_butter_saute",
            "count": 2
        },
        "requiredLevel": 143,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:enoki": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 358.2,
        "baseXp": 238.8
    },
    "veg_enoki_bacon_roll": {
        "name": "mc:veg_enoki_bacon_roll",
        "result": {
            "id": "mc:veg_enoki_bacon_roll",
            "count": 2
        },
        "requiredLevel": 142,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:enoki": 1,
            "mc:bacon": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 355.8,
        "baseXp": 237.2
    },
    "veg_mushroom_butter_saute": {
        "name": "mc:veg_mushroom_butter_saute",
        "result": {
            "id": "mc:veg_mushroom_butter_saute",
            "count": 2
        },
        "requiredLevel": 39,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:brown_mushroom": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 108.6,
        "baseXp": 72.4
    },
    "veg_mushroom_stuffed": {
        "name": "mc:veg_mushroom_stuffed",
        "result": {
            "id": "mc:veg_mushroom_stuffed",
            "count": 2
        },
        "requiredLevel": 196,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:brown_mushroom": 1,
            "mc:mixed_minced": 1,
            "mc:onion_mizin": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:tomato_catsup": 1,
            "mc:worcestershire_sauce": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "veg_edamame_garlic_stirfry": {
        "name": "mc:veg_edamame_garlic_stirfry",
        "result": {
            "id": "mc:veg_edamame_garlic_stirfry",
            "count": 2
        },
        "requiredLevel": 44,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:green_soybeans": 1,
            "mc:garlic": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 120.6,
        "baseXp": 80.4
    },
    "veg_bamboo_kinpira": {
        "name": "mc:veg_bamboo_kinpira",
        "result": {
            "id": "mc:veg_bamboo_kinpira",
            "count": 2
        },
        "requiredLevel": 239,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:bamboo_shoot": 1,
            "mc:sesame_oil": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1,
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 588.6,
        "baseXp": 392.4
    },
    "veg_bamboo_butter_saute": {
        "name": "mc:veg_bamboo_butter_saute",
        "result": {
            "id": "mc:veg_bamboo_butter_saute",
            "count": 2
        },
        "requiredLevel": 142,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bamboo_shoot": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:syoyu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 355.8,
        "baseXp": 237.2
    },
    "fruit_strawberry_crepe": {
        "name": "mc:fruit_strawberry_crepe",
        "result": "mc:fruit_strawberry_crepe",
        "requiredLevel": 149,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:straw_berry": 1,
            "mc:whipped_cream": 1,
            "minecraft:paper": 1
        },
        "seasonings": {
            "mc:chocolate_ganache": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 372.6,
        "baseXp": 248.4
    },
    "fruit_mikan_crepe": {
        "name": "mc:fruit_mikan_crepe",
        "result": "mc:fruit_mikan_crepe",
        "requiredLevel": 148,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:mikan": 1,
            "mc:whipped_cream": 1,
            "minecraft:paper": 1
        },
        "seasonings": {
            "mc:chocolate_ganache": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "fruit_apple_crepe": {
        "name": "mc:fruit_apple_crepe",
        "result": "mc:fruit_apple_crepe",
        "requiredLevel": 148,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "minecraft:apple": 1,
            "mc:whipped_cream": 1,
            "minecraft:paper": 1
        },
        "seasonings": {
            "mc:chocolate_ganache": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "fruit_melon_crepe": {
        "name": "mc:fruit_melon_crepe",
        "result": "mc:fruit_melon_crepe",
        "requiredLevel": 148,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "minecraft:melon_slice": 1,
            "mc:whipped_cream": 1,
            "minecraft:paper": 1
        },
        "seasonings": {
            "mc:chocolate_ganache": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "fruit_peach_crepe": {
        "name": "mc:fruit_peach_crepe",
        "result": "mc:fruit_peach_crepe",
        "requiredLevel": 149,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:peach": 1,
            "mc:whipped_cream": 1,
            "minecraft:paper": 1
        },
        "seasonings": {
            "mc:chocolate_ganache": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 372.6,
        "baseXp": 248.4
    },
    "fruit_banana_crepe": {
        "name": "mc:fruit_banana_crepe",
        "result": "mc:fruit_banana_crepe",
        "requiredLevel": 148,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:banana": 1,
            "mc:whipped_cream": 1,
            "minecraft:paper": 1
        },
        "seasonings": {
            "mc:chocolate_ganache": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "fruit_mango_crepe": {
        "name": "mc:fruit_mango_crepe",
        "result": "mc:fruit_mango_crepe",
        "requiredLevel": 148,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:mango": 1,
            "mc:whipped_cream": 1,
            "minecraft:paper": 1
        },
        "seasonings": {
            "mc:chocolate_ganache": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "fruit_blueberry_crepe": {
        "name": "mc:fruit_blueberry_crepe",
        "result": "mc:fruit_blueberry_crepe",
        "requiredLevel": 148,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:blueberry": 1,
            "mc:whipped_cream": 1,
            "minecraft:paper": 1
        },
        "seasonings": {
            "mc:chocolate_ganache": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "fruit_raspberry_crepe": {
        "name": "mc:fruit_raspberry_crepe",
        "result": "mc:fruit_raspberry_crepe",
        "requiredLevel": 149,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:raspberry": 1,
            "mc:whipped_cream": 1,
            "minecraft:paper": 1
        },
        "seasonings": {
            "mc:chocolate_ganache": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 372.6,
        "baseXp": 248.4
    },
    "meat_beef_thin_don": {
        "name": "mc:meat_beef_thin_don",
        "result": "mc:meat_beef_thin_don",
        "requiredLevel": 264,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:beef_thin_slices": 1,
            "mc:onion_slice": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:egg": 1,
            "mc:pickled_ginger": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 648.6,
        "baseXp": 432.4
    },
    "meat_beef_thin_stirfry_veg": {
        "name": "mc:meat_beef_thin_stirfry_veg",
        "result": {
            "id": "mc:meat_beef_thin_stirfry_veg",
            "count": 2
        },
        "requiredLevel": 172,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:cabbage_chopped": 1,
            "mc:bean_sprouts": 1,
            "minecraft:carrot": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "meat_beef_thin_pepper_stirfry": {
        "name": "mc:meat_beef_thin_pepper_stirfry",
        "result": {
            "id": "mc:meat_beef_thin_pepper_stirfry",
            "count": 2
        },
        "requiredLevel": 132,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:pepper": 1,
            "mc:onion_slice": 1,
            "mc:oyster_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "meat_beef_thin_shogayaki": {
        "name": "mc:meat_beef_thin_shogayaki",
        "result": {
            "id": "mc:meat_beef_thin_shogayaki",
            "count": 2
        },
        "requiredLevel": 249,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:grated_ginger": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cabbage_shredded": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 612.6,
        "baseXp": 408.4
    },
    "meat_beef_thin_potato_stirfry": {
        "name": "mc:meat_beef_thin_potato_stirfry",
        "result": {
            "id": "mc:meat_beef_thin_potato_stirfry",
            "count": 2
        },
        "requiredLevel": 122,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "minecraft:potato": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 307.8,
        "baseXp": 205.2
    },
    "meat_beef_rib_don": {
        "name": "mc:meat_beef_rib_don",
        "result": "mc:meat_beef_rib_don",
        "requiredLevel": 264,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:beef_short_rib": 1,
            "mc:onion_slice": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:egg": 1,
            "mc:pickled_ginger": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 648.6,
        "baseXp": 432.4
    },
    "meat_beef_tongue_don": {
        "name": "mc:meat_beef_tongue_don",
        "result": "mc:meat_beef_tongue_don",
        "requiredLevel": 264,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:beef_tongue": 1,
            "mc:onion_slice": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:egg": 1,
            "mc:pickled_ginger": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 648.6,
        "baseXp": 432.4
    },
    "meat_beef_loin_poele": {
        "name": "mc:meat_beef_loin_poele",
        "result": "mc:meat_beef_loin_poele",
        "requiredLevel": 93,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_loin": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mashed_potato": 1,
            "mc:gravy": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 238.2,
        "baseXp": 158.8
    },
    "meat_beef_loin_don": {
        "name": "mc:meat_beef_loin_don",
        "result": "mc:meat_beef_loin_don",
        "requiredLevel": 264,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:beef_loin": 1,
            "mc:onion_slice": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:egg": 1,
            "mc:pickled_ginger": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 648.6,
        "baseXp": 432.4
    },
    "meat_pork_thin_shogayaki": {
        "name": "mc:meat_pork_thin_shogayaki",
        "result": {
            "id": "mc:meat_pork_thin_shogayaki",
            "count": 2
        },
        "requiredLevel": 249,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_thin_slices": 1,
            "mc:grated_ginger": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cabbage_shredded": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 612.6,
        "baseXp": 408.4
    },
    "meat_pork_thin_stirfry_veg": {
        "name": "mc:meat_pork_thin_stirfry_veg",
        "result": {
            "id": "mc:meat_pork_thin_stirfry_veg",
            "count": 2
        },
        "requiredLevel": 172,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_thin_slices": 1,
            "mc:cabbage_chopped": 1,
            "mc:bean_sprouts": 1,
            "minecraft:carrot": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "meat_pork_thin_miso_stirfry": {
        "name": "mc:meat_pork_thin_miso_stirfry",
        "result": {
            "id": "mc:meat_pork_thin_miso_stirfry",
            "count": 2
        },
        "requiredLevel": 249,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_thin_slices": 1,
            "mc:cabbage_chopped": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 612.6,
        "baseXp": 408.4
    },
    "meat_pork_thin_don": {
        "name": "mc:meat_pork_thin_don",
        "result": "mc:meat_pork_thin_don",
        "requiredLevel": 264,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:pork_thin_slices": 1,
            "mc:onion_slice": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:egg": 1,
            "mc:pickled_ginger": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 648.6,
        "baseXp": 432.4
    },
    "meat_pork_thin_pepper_stirfry": {
        "name": "mc:meat_pork_thin_pepper_stirfry",
        "result": {
            "id": "mc:meat_pork_thin_pepper_stirfry",
            "count": 2
        },
        "requiredLevel": 132,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_thin_slices": 1,
            "mc:pepper": 1,
            "mc:onion_slice": 1,
            "mc:oyster_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "meat_pork_thin_curry_stirfry": {
        "name": "mc:meat_pork_thin_curry_stirfry",
        "result": {
            "id": "mc:meat_pork_thin_curry_stirfry",
            "count": 2
        },
        "requiredLevel": 183,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_thin_slices": 1,
            "mc:curry_powder": 1,
            "mc:onion_slice": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "meat_pork_thin_potato_stirfry": {
        "name": "mc:meat_pork_thin_potato_stirfry",
        "result": {
            "id": "mc:meat_pork_thin_potato_stirfry",
            "count": 2
        },
        "requiredLevel": 122,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_thin_slices": 1,
            "minecraft:potato": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 307.8,
        "baseXp": 205.2
    },
    "meat_pork_loin_shogayaki": {
        "name": "mc:meat_pork_loin_shogayaki",
        "result": {
            "id": "mc:meat_pork_loin_shogayaki",
            "count": 2
        },
        "requiredLevel": 249,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:grated_ginger": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cabbage_shredded": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 612.6,
        "baseXp": 408.4
    },
    "meat_pork_loin_poele": {
        "name": "mc:meat_pork_loin_poele",
        "result": "mc:meat_pork_loin_poele",
        "requiredLevel": 93,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mashed_potato": 1,
            "mc:gravy": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 238.2,
        "baseXp": 158.8
    },
    "meat_pork_loin_miso_stirfry": {
        "name": "mc:meat_pork_loin_miso_stirfry",
        "result": {
            "id": "mc:meat_pork_loin_miso_stirfry",
            "count": 2
        },
        "requiredLevel": 249,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:cabbage_chopped": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 612.6,
        "baseXp": 408.4
    },
    "meat_pork_loin_teriyaki": {
        "name": "mc:meat_pork_loin_teriyaki",
        "result": {
            "id": "mc:meat_pork_loin_teriyaki",
            "count": 2
        },
        "requiredLevel": 260,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:teriyaki_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mayonnaise": 1,
            "mc:lettuce_leaf": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 639.0,
        "baseXp": 426.0
    },
    "meat_pork_loin_don": {
        "name": "mc:meat_pork_loin_don",
        "result": "mc:meat_pork_loin_don",
        "requiredLevel": 264,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:pork_loin": 1,
            "mc:onion_slice": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:egg": 1,
            "mc:pickled_ginger": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 648.6,
        "baseXp": 432.4
    },
    "meat_pork_shoulder_shogayaki": {
        "name": "mc:meat_pork_shoulder_shogayaki",
        "result": {
            "id": "mc:meat_pork_shoulder_shogayaki",
            "count": 2
        },
        "requiredLevel": 249,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "mc:grated_ginger": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cabbage_shredded": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 612.6,
        "baseXp": 408.4
    },
    "meat_pork_shoulder_don": {
        "name": "mc:meat_pork_shoulder_don",
        "result": "mc:meat_pork_shoulder_don",
        "requiredLevel": 264,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:pork_shoulder_loin": 1,
            "mc:onion_slice": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:egg": 1,
            "mc:pickled_ginger": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 648.6,
        "baseXp": 432.4
    },
    "meat_pork_shoulder_teriyaki": {
        "name": "mc:meat_pork_shoulder_teriyaki",
        "result": {
            "id": "mc:meat_pork_shoulder_teriyaki",
            "count": 2
        },
        "requiredLevel": 260,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "mc:teriyaki_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mayonnaise": 1,
            "mc:lettuce_leaf": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 639.0,
        "baseXp": 426.0
    },
    "meat_chicken_thigh_teriyaki": {
        "name": "mc:meat_chicken_thigh_teriyaki",
        "result": {
            "id": "mc:meat_chicken_thigh_teriyaki",
            "count": 2
        },
        "requiredLevel": 260,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:teriyaki_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mayonnaise": 1,
            "mc:lettuce_leaf": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 639.0,
        "baseXp": 426.0
    },
    "meat_chicken_thigh_poele": {
        "name": "mc:meat_chicken_thigh_poele",
        "result": "mc:meat_chicken_thigh_poele",
        "requiredLevel": 154,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mashed_potato": 1,
            "mc:gravy": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 384.6,
        "baseXp": 256.4
    },
    "meat_chicken_thigh_don": {
        "name": "mc:meat_chicken_thigh_don",
        "result": "mc:meat_chicken_thigh_don",
        "requiredLevel": 264,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:chicken_thigh": 1,
            "mc:onion_slice": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:egg": 1,
            "mc:pickled_ginger": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 648.6,
        "baseXp": 432.4
    },
    "meat_chicken_thigh_curry_stirfry": {
        "name": "mc:meat_chicken_thigh_curry_stirfry",
        "result": {
            "id": "mc:meat_chicken_thigh_curry_stirfry",
            "count": 2
        },
        "requiredLevel": 182,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:curry_powder": 1,
            "mc:onion_slice": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 451.8,
        "baseXp": 301.2
    },
    "meat_chicken_thigh_pasta": {
        "name": "mc:meat_chicken_thigh_pasta",
        "result": "mc:meat_chicken_thigh_pasta",
        "requiredLevel": 154,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:chicken_thigh": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1,
            "mc:parmesan": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 384.6,
        "baseXp": 256.4
    },
    "meat_chicken_thigh_fried_rice": {
        "name": "mc:meat_chicken_thigh_fried_rice",
        "result": "mc:meat_chicken_thigh_fried_rice",
        "requiredLevel": 161,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:chicken_thigh": 1,
            "minecraft:egg": 1,
            "mc:green_onion": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 401.4,
        "baseXp": 267.6
    },
    "meat_chicken_thigh_miso_stirfry": {
        "name": "mc:meat_chicken_thigh_miso_stirfry",
        "result": {
            "id": "mc:meat_chicken_thigh_miso_stirfry",
            "count": 2
        },
        "requiredLevel": 249,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:cabbage_chopped": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 612.6,
        "baseXp": 408.4
    },
    "meat_chicken_breast_poele": {
        "name": "mc:meat_chicken_breast_poele",
        "result": "mc:meat_chicken_breast_poele",
        "requiredLevel": 153,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mashed_potato": 1,
            "mc:gravy": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 382.2,
        "baseXp": 254.8
    },
    "meat_chicken_breast_pasta": {
        "name": "mc:meat_chicken_breast_pasta",
        "result": "mc:meat_chicken_breast_pasta",
        "requiredLevel": 153,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:chicken_breast": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1,
            "mc:parmesan": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 382.2,
        "baseXp": 254.8
    },
    "meat_chicken_breast_stirfry_veg": {
        "name": "mc:meat_chicken_breast_stirfry_veg",
        "result": {
            "id": "mc:meat_chicken_breast_stirfry_veg",
            "count": 2
        },
        "requiredLevel": 172,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:cabbage_chopped": 1,
            "mc:bean_sprouts": 1,
            "minecraft:carrot": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "meat_chicken_breast_pepper_stirfry": {
        "name": "mc:meat_chicken_breast_pepper_stirfry",
        "result": {
            "id": "mc:meat_chicken_breast_pepper_stirfry",
            "count": 2
        },
        "requiredLevel": 132,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:pepper": 1,
            "mc:onion_slice": 1,
            "mc:oyster_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "meat_chicken_wing_teriyaki": {
        "name": "mc:meat_chicken_wing_teriyaki",
        "result": {
            "id": "mc:meat_chicken_wing_teriyaki",
            "count": 2
        },
        "requiredLevel": 260,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:chicken_wing": 1,
            "mc:teriyaki_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mayonnaise": 1,
            "mc:lettuce_leaf": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 639.0,
        "baseXp": 426.0
    },
    "meat_chicken_wing_curry_stirfry": {
        "name": "mc:meat_chicken_wing_curry_stirfry",
        "result": {
            "id": "mc:meat_chicken_wing_curry_stirfry",
            "count": 2
        },
        "requiredLevel": 183,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_wing": 1,
            "mc:curry_powder": 1,
            "mc:onion_slice": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "meat_liver_shogayaki": {
        "name": "mc:meat_liver_shogayaki",
        "result": {
            "id": "mc:meat_liver_shogayaki",
            "count": 2
        },
        "requiredLevel": 249,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:liver": 1,
            "mc:grated_ginger": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cabbage_shredded": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 612.6,
        "baseXp": 408.4
    },
    "meat_liver_pepper_stirfry": {
        "name": "mc:meat_liver_pepper_stirfry",
        "result": {
            "id": "mc:meat_liver_pepper_stirfry",
            "count": 2
        },
        "requiredLevel": 132,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:liver": 1,
            "mc:pepper": 1,
            "mc:onion_slice": 1,
            "mc:oyster_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "meat_lamb_poele": {
        "name": "mc:meat_lamb_poele",
        "result": "mc:meat_lamb_poele",
        "requiredLevel": 154,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:lamb": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mashed_potato": 1,
            "mc:gravy": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 384.6,
        "baseXp": 256.4
    },
    "meat_lamb_pepper_stirfry": {
        "name": "mc:meat_lamb_pepper_stirfry",
        "result": {
            "id": "mc:meat_lamb_pepper_stirfry",
            "count": 2
        },
        "requiredLevel": 132,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lamb": 1,
            "mc:pepper": 1,
            "mc:onion_slice": 1,
            "mc:oyster_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "meat_lamb_curry_stirfry": {
        "name": "mc:meat_lamb_curry_stirfry",
        "result": {
            "id": "mc:meat_lamb_curry_stirfry",
            "count": 2
        },
        "requiredLevel": 183,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lamb": 1,
            "mc:curry_powder": 1,
            "mc:onion_slice": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "meat_mutton_curry_stirfry": {
        "name": "mc:meat_mutton_curry_stirfry",
        "result": {
            "id": "mc:meat_mutton_curry_stirfry",
            "count": 2
        },
        "requiredLevel": 183,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:mutton": 1,
            "mc:curry_powder": 1,
            "mc:onion_slice": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "meat_rabbit_poele": {
        "name": "mc:meat_rabbit_poele",
        "result": "mc:meat_rabbit_poele",
        "requiredLevel": 93,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:rabbit": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:mashed_potato": 1,
            "mc:gravy": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 238.2,
        "baseXp": 158.8
    },
    "meat_mince_meatball": {
        "name": "mc:meat_mince_meatball",
        "result": {
            "id": "mc:meat_mince_meatball",
            "count": 2
        },
        "requiredLevel": 183,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mixed_minced": 1,
            "mc:onion_mizin": 1,
            "mc:breadcrumbs": 1,
            "mc:tomato_catsup": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "meat_mince_gyoza": {
        "name": "mc:meat_mince_gyoza",
        "result": {
            "id": "mc:meat_mince_gyoza",
            "count": 2
        },
        "requiredLevel": 208,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:mixed_minced": 1,
            "mc:cabbage_chopped": 1,
            "mc:nira": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:chili_oil": 1,
            "mc:rice_vinegar": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 514.2,
        "baseXp": 342.8
    },
    "meat_mince_omelet": {
        "name": "mc:meat_mince_omelet",
        "result": "mc:meat_mince_omelet",
        "requiredLevel": 169,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mixed_minced": 1,
            "mc:egg_beaten": 2,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:tomato_catsup": 1,
            "mc:cheese": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 420.6,
        "baseXp": 280.4
    },
    "meat_mince_don": {
        "name": "mc:meat_mince_don",
        "result": "mc:meat_mince_don",
        "requiredLevel": 264,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:mixed_minced": 1,
            "mc:onion_slice": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:egg": 1,
            "mc:pickled_ginger": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 648.6,
        "baseXp": 432.4
    },
    "meat_mince_pasta": {
        "name": "mc:meat_mince_pasta",
        "result": "mc:meat_mince_pasta",
        "requiredLevel": 209,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:mixed_minced": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1,
            "mc:parmesan": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 516.6,
        "baseXp": 344.4
    },
    "meat_mince_fried_rice": {
        "name": "mc:meat_mince_fried_rice",
        "result": "mc:meat_mince_fried_rice",
        "requiredLevel": 213,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:mixed_minced": 1,
            "minecraft:egg": 1,
            "mc:green_onion": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 526.2,
        "baseXp": 350.8
    },
    "meat_mince_mapo": {
        "name": "mc:meat_mince_mapo",
        "result": {
            "id": "mc:meat_mince_mapo",
            "count": 2
        },
        "requiredLevel": 183,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:harusame": 1,
            "mc:mixed_minced": 1,
            "mc:doubanjiang": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:leek_chopped": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "meat_sausage_stirfry_veg": {
        "name": "mc:meat_sausage_stirfry_veg",
        "result": {
            "id": "mc:meat_sausage_stirfry_veg",
            "count": 2
        },
        "requiredLevel": 217,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:sausage": 1,
            "mc:cabbage_chopped": 1,
            "mc:bean_sprouts": 1,
            "minecraft:carrot": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 535.8,
        "baseXp": 357.2
    },
    "meat_sausage_potato_stirfry": {
        "name": "mc:meat_sausage_potato_stirfry",
        "result": {
            "id": "mc:meat_sausage_potato_stirfry",
            "count": 2
        },
        "requiredLevel": 184,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sausage": 1,
            "minecraft:potato": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "meat_sausage_eggs_bacon": {
        "name": "mc:meat_sausage_eggs_bacon",
        "result": "mc:meat_sausage_eggs_bacon",
        "requiredLevel": 150,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sausage": 1,
            "minecraft:egg": 2,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:shokupan": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "meat_sausage_pasta": {
        "name": "mc:meat_sausage_pasta",
        "result": "mc:meat_sausage_pasta",
        "requiredLevel": 209,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:sausage": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1,
            "mc:parmesan": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 516.6,
        "baseXp": 344.4
    },
    "meat_sausage_fried_rice": {
        "name": "mc:meat_sausage_fried_rice",
        "result": "mc:meat_sausage_fried_rice",
        "requiredLevel": 213,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:sausage": 1,
            "minecraft:egg": 1,
            "mc:green_onion": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 526.2,
        "baseXp": 350.8
    },
    "meat_sausage_curry_stirfry": {
        "name": "mc:meat_sausage_curry_stirfry",
        "result": {
            "id": "mc:meat_sausage_curry_stirfry",
            "count": 2
        },
        "requiredLevel": 184,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sausage": 1,
            "mc:curry_powder": 1,
            "mc:onion_slice": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "meat_sausage_omelet": {
        "name": "mc:meat_sausage_omelet",
        "result": "mc:meat_sausage_omelet",
        "requiredLevel": 169,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sausage": 1,
            "mc:egg_beaten": 2,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:tomato_catsup": 1,
            "mc:cheese": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 420.6,
        "baseXp": 280.4
    },
    "meat_bacon_pasta": {
        "name": "mc:meat_bacon_pasta",
        "result": "mc:meat_bacon_pasta",
        "requiredLevel": 153,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:bacon": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1,
            "mc:parmesan": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 382.2,
        "baseXp": 254.8
    },
    "meat_bacon_potato_stirfry": {
        "name": "mc:meat_bacon_potato_stirfry",
        "result": {
            "id": "mc:meat_bacon_potato_stirfry",
            "count": 2
        },
        "requiredLevel": 69,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bacon": 1,
            "minecraft:potato": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 180.6,
        "baseXp": 120.4
    },
    "meat_bacon_fried_rice": {
        "name": "mc:meat_bacon_fried_rice",
        "result": "mc:meat_bacon_fried_rice",
        "requiredLevel": 99,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:bacon": 1,
            "minecraft:egg": 1,
            "mc:green_onion": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 252.6,
        "baseXp": 168.4
    },
    "meat_bacon_stirfry_veg": {
        "name": "mc:meat_bacon_stirfry_veg",
        "result": {
            "id": "mc:meat_bacon_stirfry_veg",
            "count": 2
        },
        "requiredLevel": 172,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:bacon": 1,
            "mc:cabbage_chopped": 1,
            "mc:bean_sprouts": 1,
            "minecraft:carrot": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "meat_bacon_omelet": {
        "name": "mc:meat_bacon_omelet",
        "result": "mc:meat_bacon_omelet",
        "requiredLevel": 102,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bacon": 1,
            "mc:egg_beaten": 2,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:tomato_catsup": 1,
            "mc:cheese": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 259.8,
        "baseXp": 173.2
    },
    "meat_ham_eggs_bacon": {
        "name": "mc:meat_ham_eggs_bacon",
        "result": "mc:meat_ham_eggs_bacon",
        "requiredLevel": 91,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:ham": 1,
            "minecraft:egg": 2,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pepper": 1,
            "mc:shokupan": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "meat_ham_omelet": {
        "name": "mc:meat_ham_omelet",
        "result": "mc:meat_ham_omelet",
        "requiredLevel": 103,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:ham": 1,
            "mc:egg_beaten": 2,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:tomato_catsup": 1,
            "mc:cheese": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 262.2,
        "baseXp": 174.8
    },
    "meat_ham_fried_rice": {
        "name": "mc:meat_ham_fried_rice",
        "result": "mc:meat_ham_fried_rice",
        "requiredLevel": 161,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:ham": 1,
            "minecraft:egg": 1,
            "mc:green_onion": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 401.4,
        "baseXp": 267.6
    },
    "meat_ham_pasta": {
        "name": "mc:meat_ham_pasta",
        "result": "mc:meat_ham_pasta",
        "requiredLevel": 154,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:ham": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1,
            "mc:parmesan": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 384.6,
        "baseXp": 256.4
    },
    "meat_tofu_tofu_steak": {
        "name": "mc:meat_tofu_tofu_steak",
        "result": {
            "id": "mc:meat_tofu_tofu_steak",
            "count": 2
        },
        "requiredLevel": 178,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tofu": 1,
            "mc:potato_starch": 1,
            "mc:butter": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:katsuobushi": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 442.2,
        "baseXp": 294.8
    },
    "meat_tofu_mapo": {
        "name": "mc:meat_tofu_mapo",
        "result": {
            "id": "mc:meat_tofu_mapo",
            "count": 2
        },
        "requiredLevel": 184,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tofu": 1,
            "mc:pork_minced": 1,
            "mc:doubanjiang": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:leek_chopped": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "meat_tofu_stirfry_veg": {
        "name": "mc:meat_tofu_stirfry_veg",
        "result": {
            "id": "mc:meat_tofu_stirfry_veg",
            "count": 2
        },
        "requiredLevel": 217,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:tofu": 1,
            "mc:cabbage_chopped": 1,
            "mc:bean_sprouts": 1,
            "minecraft:carrot": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 535.8,
        "baseXp": 357.2
    },
    "meat_tofu_miso_stirfry": {
        "name": "mc:meat_tofu_miso_stirfry",
        "result": {
            "id": "mc:meat_tofu_miso_stirfry",
            "count": 2
        },
        "requiredLevel": 249,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tofu": 1,
            "mc:cabbage_chopped": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 612.6,
        "baseXp": 408.4
    },
    "meat_atsuage_miso_stirfry": {
        "name": "mc:meat_atsuage_miso_stirfry",
        "result": {
            "id": "mc:meat_atsuage_miso_stirfry",
            "count": 2
        },
        "requiredLevel": 249,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:atsuage": 1,
            "mc:cabbage_chopped": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 612.6,
        "baseXp": 408.4
    },
    "meat_atsuage_mapo": {
        "name": "mc:meat_atsuage_mapo",
        "result": {
            "id": "mc:meat_atsuage_mapo",
            "count": 2
        },
        "requiredLevel": 223,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:atsuage": 1,
            "mc:pork_minced": 1,
            "mc:doubanjiang": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:leek_chopped": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 550.2,
        "baseXp": 366.8
    },
    "meat_atsuage_stirfry_veg": {
        "name": "mc:meat_atsuage_stirfry_veg",
        "result": {
            "id": "mc:meat_atsuage_stirfry_veg",
            "count": 2
        },
        "requiredLevel": 243,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:atsuage": 1,
            "mc:cabbage_chopped": 1,
            "mc:bean_sprouts": 1,
            "minecraft:carrot": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 598.2,
        "baseXp": 398.8
    },
    "pancake_maple": {
        "name": "mc:pancake_maple",
        "result": "mc:pancake_maple",
        "requiredLevel": 212,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:butter": 1,
            "mc:maple_syrup": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 523.8,
        "baseXp": 349.2
    },
    "pancake_berry": {
        "name": "mc:pancake_berry",
        "result": "mc:pancake_berry",
        "requiredLevel": 230,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:butter": 1,
            "mc:straw_berry": 1,
            "mc:blueberry": 1,
            "mc:whipped_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 567.0,
        "baseXp": 378.0
    },
    "pancake_banana_choco": {
        "name": "mc:pancake_banana_choco",
        "result": "mc:pancake_banana_choco",
        "requiredLevel": 219,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:butter": 1,
            "mc:banana_slice": 1,
            "mc:chocolate_ganache": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 540.6,
        "baseXp": 360.4
    },
    "pancake_souffle": {
        "name": "mc:pancake_souffle",
        "result": "mc:pancake_souffle",
        "requiredLevel": 220,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:butter": 1,
            "minecraft:egg": 2,
            "mc:whipped_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 543.0,
        "baseXp": 362.0
    },
    "pancake_bacon_egg": {
        "name": "mc:pancake_bacon_egg",
        "result": "mc:pancake_bacon_egg",
        "requiredLevel": 219,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:butter": 1,
            "mc:bacon": 1,
            "minecraft:egg": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 540.6,
        "baseXp": 360.4
    },
    "pancake_ricotta": {
        "name": "mc:pancake_ricotta",
        "result": "mc:pancake_ricotta",
        "requiredLevel": 220,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:butter": 1,
            "mc:ricotta": 1,
            "minecraft:honey_bottle": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 543.0,
        "baseXp": 362.0
    },
    "pancake_matcha": {
        "name": "mc:pancake_matcha",
        "result": "mc:pancake_matcha",
        "requiredLevel": 230,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:butter": 1,
            "mc:matcha": 1,
            "mc:whipped_matcha_cream": 1,
            "mc:koshian": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 567.0,
        "baseXp": 378.0
    },
    "pancake_caramel_nut": {
        "name": "mc:pancake_caramel_nut",
        "result": "mc:pancake_caramel_nut",
        "requiredLevel": 219,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:butter": 1,
            "mc:caramel_sauce": 1,
            "mc:chopped_walnuts": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 540.6,
        "baseXp": 360.4
    },
    "sw_crepe_choco": {
        "name": "mc:sw_crepe_choco",
        "result": "mc:sw_crepe_choco",
        "requiredLevel": 140,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:whipped_cream": 1,
            "mc:cocoa_powder": 1,
            "minecraft:paper": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 351.0,
        "baseXp": 234.0
    },
    "sw_crepe_matcha": {
        "name": "mc:sw_crepe_matcha",
        "result": "mc:sw_crepe_matcha",
        "requiredLevel": 140,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:whipped_cream": 1,
            "mc:matcha": 1,
            "minecraft:paper": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 351.0,
        "baseXp": 234.0
    },
    "sw_crepe_caramel": {
        "name": "mc:sw_crepe_caramel",
        "result": "mc:sw_crepe_caramel",
        "requiredLevel": 139,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:whipped_cream": 1,
            "mc:caramel_sauce": 1,
            "minecraft:paper": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 348.6,
        "baseXp": 232.4
    },
    "sw_crepe_anko": {
        "name": "mc:sw_crepe_anko",
        "result": "mc:sw_crepe_anko",
        "requiredLevel": 139,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:whipped_cream": 1,
            "mc:koshian": 1,
            "minecraft:paper": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 348.6,
        "baseXp": 232.4
    },
    "sw_crepe_cheese": {
        "name": "mc:sw_crepe_cheese",
        "result": "mc:sw_crepe_cheese",
        "requiredLevel": 139,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:whipped_cream": 1,
            "mc:cream_cheese": 1,
            "minecraft:paper": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 348.6,
        "baseXp": 232.4
    },
    "sw_crepe_honey": {
        "name": "mc:sw_crepe_honey",
        "result": "mc:sw_crepe_honey",
        "requiredLevel": 140,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:whipped_cream": 1,
            "minecraft:honey_bottle": 1,
            "minecraft:paper": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 351.0,
        "baseXp": 234.0
    },
    "sw_crepe_cinnamon": {
        "name": "mc:sw_crepe_cinnamon",
        "result": "mc:sw_crepe_cinnamon",
        "requiredLevel": 140,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:whipped_cream": 1,
            "mc:cinnamon_powder": 1,
            "minecraft:paper": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 351.0,
        "baseXp": 234.0
    },
    "sw_crepe_kinako": {
        "name": "mc:sw_crepe_kinako",
        "result": "mc:sw_crepe_kinako",
        "requiredLevel": 140,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:whipped_cream": 1,
            "mc:kinako": 1,
            "minecraft:paper": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 351.0,
        "baseXp": 234.0
    },
    "sw_crepe_chestnut": {
        "name": "mc:sw_crepe_chestnut",
        "result": "mc:sw_crepe_chestnut",
        "requiredLevel": 140,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:whipped_cream": 1,
            "mc:chestnut_paste": 1,
            "minecraft:paper": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 351.0,
        "baseXp": 234.0
    },
    "sw_crepe_white_choco": {
        "name": "mc:sw_crepe_white_choco",
        "result": "mc:sw_crepe_white_choco",
        "requiredLevel": 140,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:whipped_cream": 1,
            "mc:cocoa_butter": 1,
            "minecraft:paper": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 351.0,
        "baseXp": 234.0
    },
    "sw_crepe_brown_sugar": {
        "name": "mc:sw_crepe_brown_sugar",
        "result": "mc:sw_crepe_brown_sugar",
        "requiredLevel": 139,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:whipped_cream": 1,
            "mc:brown_sugar": 1,
            "minecraft:paper": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 348.6,
        "baseXp": 232.4
    },
    "sw_crepe_hojicha": {
        "name": "mc:sw_crepe_hojicha",
        "result": "mc:sw_crepe_hojicha",
        "requiredLevel": 140,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:whipped_cream": 1,
            "mc:green_tea_leaves": 1,
            "minecraft:paper": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 351.0,
        "baseXp": 234.0
    },
    "sw_crepe_coffee": {
        "name": "mc:sw_crepe_coffee",
        "result": "mc:sw_crepe_coffee",
        "requiredLevel": 140,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crepe_sheet": 1,
            "mc:whipped_cream": 1,
            "mc:roasted_coffee_beans": 1,
            "minecraft:paper": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 351.0,
        "baseXp": 234.0
    },
    "sw_dorayaki_anko": {
        "name": "mc:sw_dorayaki_anko",
        "result": {
            "id": "mc:sw_dorayaki_anko",
            "count": 2
        },
        "requiredLevel": 188,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pancake_batter": 1,
            "minecraft:honey_bottle": 1,
            "mc:koshian": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 466.2,
        "baseXp": 310.8
    },
    "sw_dorayaki_matcha": {
        "name": "mc:sw_dorayaki_matcha",
        "result": {
            "id": "mc:sw_dorayaki_matcha",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pancake_batter": 1,
            "minecraft:honey_bottle": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "sw_dorayaki_chestnut": {
        "name": "mc:sw_dorayaki_chestnut",
        "result": {
            "id": "mc:sw_dorayaki_chestnut",
            "count": 2
        },
        "requiredLevel": 188,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pancake_batter": 1,
            "minecraft:honey_bottle": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 466.2,
        "baseXp": 310.8
    },
    "sw_dorayaki_cheese": {
        "name": "mc:sw_dorayaki_cheese",
        "result": {
            "id": "mc:sw_dorayaki_cheese",
            "count": 2
        },
        "requiredLevel": 188,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pancake_batter": 1,
            "minecraft:honey_bottle": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 466.2,
        "baseXp": 310.8
    },
    "sw_dorayaki_caramel": {
        "name": "mc:sw_dorayaki_caramel",
        "result": {
            "id": "mc:sw_dorayaki_caramel",
            "count": 2
        },
        "requiredLevel": 188,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pancake_batter": 1,
            "minecraft:honey_bottle": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 466.2,
        "baseXp": 310.8
    },
    "sw_dorayaki_sweet_potato": {
        "name": "mc:sw_dorayaki_sweet_potato",
        "result": {
            "id": "mc:sw_dorayaki_sweet_potato",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pancake_batter": 1,
            "minecraft:honey_bottle": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "sw_dorayaki_black_sesame": {
        "name": "mc:sw_dorayaki_black_sesame",
        "result": {
            "id": "mc:sw_dorayaki_black_sesame",
            "count": 2
        },
        "requiredLevel": 188,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pancake_batter": 1,
            "minecraft:honey_bottle": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 466.2,
        "baseXp": 310.8
    },
    "sw_dorayaki_hojicha": {
        "name": "mc:sw_dorayaki_hojicha",
        "result": {
            "id": "mc:sw_dorayaki_hojicha",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pancake_batter": 1,
            "minecraft:honey_bottle": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "sw_dorayaki_choco": {
        "name": "mc:sw_dorayaki_choco",
        "result": {
            "id": "mc:sw_dorayaki_choco",
            "count": 2
        },
        "requiredLevel": 188,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pancake_batter": 1,
            "minecraft:honey_bottle": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 466.2,
        "baseXp": 310.8
    },
    "sw_dorayaki_brown_sugar": {
        "name": "mc:sw_dorayaki_brown_sugar",
        "result": {
            "id": "mc:sw_dorayaki_brown_sugar",
            "count": 2
        },
        "requiredLevel": 188,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pancake_batter": 1,
            "minecraft:honey_bottle": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 466.2,
        "baseXp": 310.8
    },
    "sw_dorayaki_pumpkin": {
        "name": "mc:sw_dorayaki_pumpkin",
        "result": {
            "id": "mc:sw_dorayaki_pumpkin",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pancake_batter": 1,
            "minecraft:honey_bottle": 1,
            "mc:pumpkin_dice": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "sw_dorayaki_salt": {
        "name": "mc:sw_dorayaki_salt",
        "result": {
            "id": "mc:sw_dorayaki_salt",
            "count": 2
        },
        "requiredLevel": 189,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pancake_batter": 1,
            "minecraft:honey_bottle": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "don_ten": {
        "name": "mc:don_ten",
        "result": "mc:don_ten",
        "requiredLevel": 268,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:shrimp_tempra": 1,
            "mc:tempura_batter": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 658.2,
        "baseXp": 438.8
    },
    "don_una": {
        "name": "mc:don_una",
        "result": "mc:don_una",
        "requiredLevel": 253,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:eel_fillet": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 622.2,
        "baseXp": 414.8
    },
    "don_butadon": {
        "name": "mc:don_butadon",
        "result": "mc:don_butadon",
        "requiredLevel": 93,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:pork_loin": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 238.2,
        "baseXp": 158.8
    },
    "don_sutadon": {
        "name": "mc:don_sutadon",
        "result": "mc:don_sutadon",
        "requiredLevel": 186,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:pork_thin_slices": 1,
            "mc:garlic": 1,
            "mc:nira": 1,
            "minecraft:egg": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "don_chicken_katsu": {
        "name": "mc:don_chicken_katsu",
        "result": "mc:don_chicken_katsu",
        "requiredLevel": 277,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:chicken_breast": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:egg_beaten": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 679.8,
        "baseXp": 453.2
    },
    "don_sauce_katsu": {
        "name": "mc:don_sauce_katsu",
        "result": "mc:don_sauce_katsu",
        "requiredLevel": 235,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:tonkatsu": 1,
            "mc:worcestershire_sauce": 1,
            "mc:cabbage_shredded": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 579.0,
        "baseXp": 386.0
    },
    "don_negitoro": {
        "name": "mc:don_negitoro",
        "result": "mc:don_negitoro",
        "requiredLevel": 152,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:tuna_fillet": 1,
            "mc:green_onion": 1,
            "mc:nori": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "don_kaisen": {
        "name": "mc:don_kaisen",
        "result": "mc:don_kaisen",
        "requiredLevel": 280,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:tuna_fillet": 1,
            "mc:salmon_fillet": 1,
            "mc:salmon_roe": 1,
            "mc:peeled_shrimp": 1,
            "mc:sushi_rice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 687.0,
        "baseXp": 458.0
    },
    "don_ikura": {
        "name": "mc:don_ikura",
        "result": "mc:don_ikura",
        "requiredLevel": 131,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:salmon_roe": 2,
            "mc:nori": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 329.4,
        "baseXp": 219.6
    },
    "don_oyako_salmon": {
        "name": "mc:don_oyako_salmon",
        "result": "mc:don_oyako_salmon",
        "requiredLevel": 279,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:salmon_fillet": 1,
            "mc:salmon_roe": 1,
            "mc:sushi_rice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 684.6,
        "baseXp": 456.4
    },
    "don_shirasu": {
        "name": "mc:don_shirasu",
        "result": "mc:don_shirasu",
        "requiredLevel": 153,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:shirasu": 2,
            "mc:green_onion": 1,
            "minecraft:egg": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 382.2,
        "baseXp": 254.8
    },
    "don_tekka": {
        "name": "mc:don_tekka",
        "result": "mc:don_tekka",
        "requiredLevel": 280,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:tuna_fillet": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:sushi_rice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 687.0,
        "baseXp": 458.0
    },
    "don_mabo": {
        "name": "mc:don_mabo",
        "result": "mc:don_mabo",
        "requiredLevel": 216,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:tofu": 1,
            "mc:pork_minced": 1,
            "mc:doubanjiang": 1,
            "mc:potato_starch": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 533.4,
        "baseXp": 355.6
    },
    "don_karubi": {
        "name": "mc:don_karubi",
        "result": "mc:don_karubi",
        "requiredLevel": 193,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:beef_short_rib": 1,
            "mc:yakiniku_sauce": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 478.2,
        "baseXp": 318.8
    },
    "don_steak": {
        "name": "mc:don_steak",
        "result": "mc:don_steak",
        "requiredLevel": 104,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:beef_loin": 1,
            "mc:garlic": 1,
            "mc:syoyu": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 264.6,
        "baseXp": 176.4
    },
    "don_roast_beef": {
        "name": "mc:don_roast_beef",
        "result": "mc:don_roast_beef",
        "requiredLevel": 208,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:beef_loin": 1,
            "minecraft:egg": 1,
            "mc:gravy": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 514.2,
        "baseXp": 342.8
    },
    "don_chukadon_egg": {
        "name": "mc:don_chukadon_egg",
        "result": "mc:don_chukadon_egg",
        "requiredLevel": 273,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "minecraft:egg": 2,
            "mc:crab_meat": 1,
            "mc:sweet_vinegar": 1,
            "mc:potato_starch": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 670.2,
        "baseXp": 446.8
    },
    "don_natto_okra": {
        "name": "mc:don_natto_okra",
        "result": "mc:don_natto_okra",
        "requiredLevel": 171,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:natto": 1,
            "mc:okra": 1,
            "mc:grated_nagaimo": 1,
            "minecraft:egg": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 425.4,
        "baseXp": 283.6
    },
    "don_kakiage": {
        "name": "mc:don_kakiage",
        "result": "mc:don_kakiage",
        "requiredLevel": 277,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 679.8,
        "baseXp": 453.2
    },
    "don_tamago": {
        "name": "mc:don_tamago",
        "result": "mc:don_tamago",
        "requiredLevel": 268,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 2,
            "mc:onion_slice": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 658.2,
        "baseXp": 438.8
    },
    "don_kinoko": {
        "name": "mc:don_kinoko",
        "result": "mc:don_kinoko",
        "requiredLevel": 247,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:shimeji": 1,
            "mc:shiitake": 1,
            "mc:enoki": 1,
            "mc:awase_dashi": 1,
            "mc:potato_starch": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 607.8,
        "baseXp": 405.2
    },
    "pasta_carbonara_fet": {
        "name": "mc:pasta_carbonara_fet",
        "result": "mc:pasta_carbonara_fet",
        "requiredLevel": 154,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:fettuccine": 1,
            "mc:bacon": 1,
            "minecraft:egg": 1,
            "mc:parmesan": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 384.6,
        "baseXp": 256.4
    },
    "pasta_alfredo": {
        "name": "mc:pasta_alfredo",
        "result": "mc:pasta_alfredo",
        "requiredLevel": 132,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fettuccine": 1,
            "mc:butter": 1,
            "mc:parmesan": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "pasta_bolognese_tag": {
        "name": "mc:pasta_bolognese_tag",
        "result": "mc:pasta_bolognese_tag",
        "requiredLevel": 113,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:fettuccine": 1,
            "mc:meatsauce": 1,
            "mc:parmesan": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "pasta_penne_tomato": {
        "name": "mc:pasta_penne_tomato",
        "result": "mc:pasta_penne_tomato",
        "requiredLevel": 133,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:penne": 1,
            "mc:tomato_sauce": 1,
            "mc:basil": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "pasta_penne_cream": {
        "name": "mc:pasta_penne_cream",
        "result": "mc:pasta_penne_cream",
        "requiredLevel": 113,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:penne": 1,
            "mc:salmon_fillet": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "pasta_linguine_pesto": {
        "name": "mc:pasta_linguine_pesto",
        "result": "mc:pasta_linguine_pesto",
        "requiredLevel": 195,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:linguine": 1,
            "mc:pesto": 1,
            "minecraft:potato": 1,
            "mc:green_beans": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 483.0,
        "baseXp": 322.0
    },
    "pasta_linguine_clam": {
        "name": "mc:pasta_linguine_clam",
        "result": "mc:pasta_linguine_clam",
        "requiredLevel": 133,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:linguine": 1,
            "mc:clam_meat": 1,
            "mc:tomato_sauce": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "pasta_linguine_lobster": {
        "name": "mc:pasta_linguine_lobster",
        "result": "mc:pasta_linguine_lobster",
        "requiredLevel": 133,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:linguine": 1,
            "mc:lobster": 1,
            "mc:tomato_sauce": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "pasta_napolitan": {
        "name": "mc:pasta_napolitan",
        "result": "mc:pasta_napolitan",
        "requiredLevel": 217,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:tomato_catsup": 1,
            "mc:sausage": 1,
            "mc:onion_slice": 1,
            "mc:bell_pepper_slice": 1,
            "minecraft:egg": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 535.8,
        "baseXp": 357.2
    },
    "pasta_ankake_spa": {
        "name": "mc:pasta_ankake_spa",
        "result": "mc:pasta_ankake_spa",
        "requiredLevel": 209,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:tomato_sauce": 1,
            "mc:potato_starch": 1,
            "mc:pepper": 1,
            "mc:sausage": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 516.6,
        "baseXp": 344.4
    },
    "pasta_natto_spa": {
        "name": "mc:pasta_natto_spa",
        "result": "mc:pasta_natto_spa",
        "requiredLevel": 155,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:natto": 1,
            "mc:syoyu": 1,
            "mc:butter": 1,
            "mc:nori": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "pasta_tarako_spa": {
        "name": "mc:pasta_tarako_spa",
        "result": "mc:pasta_tarako_spa",
        "requiredLevel": 134,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:tarako": 1,
            "mc:butter": 1,
            "mc:nori": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 336.6,
        "baseXp": 224.4
    },
    "pasta_ume_shiso_spa": {
        "name": "mc:pasta_ume_shiso_spa",
        "result": "mc:pasta_ume_shiso_spa",
        "requiredLevel": 134,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:umeboshi": 1,
            "mc:shiso_leaf": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 336.6,
        "baseXp": 224.4
    },
    "pasta_uni_cream": {
        "name": "mc:pasta_uni_cream",
        "result": "mc:pasta_uni_cream",
        "requiredLevel": 113,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:sea_urchin": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "pasta_nero": {
        "name": "mc:pasta_nero",
        "result": "mc:pasta_nero",
        "requiredLevel": 133,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:squid_rings": 1,
            "minecraft:ink_sac": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "pasta_gorgonzola": {
        "name": "mc:pasta_gorgonzola",
        "result": "mc:pasta_gorgonzola",
        "requiredLevel": 194,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:flour": 1,
            "mc:blue_cheese_dip": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 480.6,
        "baseXp": 320.4
    },
    "pasta_mac_tomato": {
        "name": "mc:pasta_mac_tomato",
        "result": "mc:pasta_mac_tomato",
        "requiredLevel": 178,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:macaroni": 1,
            "mc:tomato_sauce": 1,
            "mc:sausage": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 442.2,
        "baseXp": 294.8
    },
    "pasta_orecchiette": {
        "name": "mc:pasta_orecchiette",
        "result": "mc:pasta_orecchiette",
        "requiredLevel": 133,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:broccoli_florets": 1,
            "mc:anchovy_fillet": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "chahan_kani": {
        "name": "mc:chahan_kani",
        "result": "mc:chahan_kani",
        "requiredLevel": 160,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:crab_meat": 1,
            "mc:green_onion": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 399.0,
        "baseXp": 266.0
    },
    "chahan_ebi": {
        "name": "mc:chahan_ebi",
        "result": "mc:chahan_ebi",
        "requiredLevel": 160,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:peeled_shrimp": 1,
            "mc:green_onion": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 399.0,
        "baseXp": 266.0
    },
    "chahan_takana": {
        "name": "mc:chahan_takana",
        "result": "mc:chahan_takana",
        "requiredLevel": 241,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:nozawana_pickle": 1,
            "mc:chili_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 593.4,
        "baseXp": 395.6
    },
    "chahan_lettuce": {
        "name": "mc:chahan_lettuce",
        "result": "mc:chahan_lettuce",
        "requiredLevel": 259,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:lettuce_leaf": 1,
            "mc:chashu": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 636.6,
        "baseXp": 424.4
    },
    "chahan_salmon": {
        "name": "mc:chahan_salmon",
        "result": "mc:chahan_salmon",
        "requiredLevel": 160,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:salmon_fillet": 1,
            "mc:green_onion": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 399.0,
        "baseXp": 266.0
    },
    "chahan_garlic": {
        "name": "mc:chahan_garlic",
        "result": "mc:chahan_garlic",
        "requiredLevel": 179,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:garlic": 2,
            "mc:butter": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 444.6,
        "baseXp": 296.4
    },
    "chahan_ankake": {
        "name": "mc:chahan_ankake",
        "result": "mc:chahan_ankake",
        "requiredLevel": 196,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:chicken_stock": 1,
            "mc:potato_starch": 1,
            "mc:napa_cabbage_chopped": 1,
            "mc:peeled_shrimp": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "chahan_pineapple": {
        "name": "mc:chahan_pineapple",
        "result": "mc:chahan_pineapple",
        "requiredLevel": 220,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:pineapple": 1,
            "mc:peeled_shrimp": 1,
            "mc:curry_powder": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 543.0,
        "baseXp": 362.0
    },
    "chahan_omu_chahan": {
        "name": "mc:chahan_omu_chahan",
        "result": "mc:chahan_omu_chahan",
        "requiredLevel": 196,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "minecraft:egg": 2,
            "mc:crab_meat": 1,
            "mc:potato_starch": 1,
            "mc:chicken_stock": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "chahan_bokkeumbap": {
        "name": "mc:chahan_bokkeumbap",
        "result": "mc:chahan_bokkeumbap",
        "requiredLevel": 231,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:kimchi": 1,
            "mc:gochujang": 1,
            "minecraft:egg": 1,
            "mc:nori": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "chahan_yangzhou": {
        "name": "mc:chahan_yangzhou",
        "result": "mc:chahan_yangzhou",
        "requiredLevel": 267,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:peeled_shrimp": 1,
            "mc:chashu": 1,
            "mc:green_peas": 1,
            "minecraft:carrot": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 655.8,
        "baseXp": 437.2
    },
    "chahan_pilaf_shrimp": {
        "name": "mc:chahan_pilaf_shrimp",
        "result": "mc:chahan_pilaf_shrimp",
        "requiredLevel": 210,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:peeled_shrimp": 1,
            "mc:butter": 1,
            "mc:consomme": 1,
            "mc:green_peas": 1,
            "mc:sweet_corn": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 519.0,
        "baseXp": 346.0
    },
    "chahan_pilaf_chicken": {
        "name": "mc:chahan_pilaf_chicken",
        "result": "mc:chahan_pilaf_chicken",
        "requiredLevel": 196,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:chicken_thigh": 1,
            "mc:butter": 1,
            "mc:consomme": 1,
            "mc:mushroom_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "chahan_biryani": {
        "name": "mc:chahan_biryani",
        "result": "mc:chahan_biryani",
        "requiredLevel": 210,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:chicken_thigh": 1,
            "mc:garam_masala": 1,
            "mc:yogurt": 1,
            "mc:cardamom": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 519.0,
        "baseXp": 346.0
    },
    "chahan_plov": {
        "name": "mc:chahan_plov",
        "result": "mc:chahan_plov",
        "requiredLevel": 196,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:lamb": 1,
            "minecraft:carrot": 2,
            "mc:cumin": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "omurice_demi": {
        "name": "mc:omurice_demi",
        "result": "mc:omurice_demi",
        "requiredLevel": 217,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "minecraft:egg": 2,
            "mc:butter": 1,
            "mc:demi_glace_sauce": 1,
            "mc:chicken_thigh": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 535.8,
        "baseXp": 357.2
    },
    "omurice_white": {
        "name": "mc:omurice_white",
        "result": "mc:omurice_white",
        "requiredLevel": 217,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "minecraft:egg": 2,
            "mc:butter": 1,
            "mc:white_sauce": 1,
            "mc:chicken_thigh": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 535.8,
        "baseXp": 357.2
    },
    "omurice_curry": {
        "name": "mc:omurice_curry",
        "result": "mc:omurice_curry",
        "requiredLevel": 243,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "minecraft:egg": 2,
            "mc:butter": 1,
            "mc:curry_roux": 1,
            "mc:chicken_thigh": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 598.2,
        "baseXp": 398.8
    },
    "omurice_mentai": {
        "name": "mc:omurice_mentai",
        "result": "mc:omurice_mentai",
        "requiredLevel": 217,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "minecraft:egg": 2,
            "mc:butter": 1,
            "mc:mentaiko": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 535.8,
        "baseXp": 357.2
    },
    "omurice_hayashi": {
        "name": "mc:omurice_hayashi",
        "result": "mc:omurice_hayashi",
        "requiredLevel": 226,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "minecraft:egg": 2,
            "mc:butter": 1,
            "mc:beef_thin_slices": 1,
            "mc:demi_glace_sauce": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 557.4,
        "baseXp": 371.6
    },
    "omurice_tomato_cream": {
        "name": "mc:omurice_tomato_cream",
        "result": "mc:omurice_tomato_cream",
        "requiredLevel": 187,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "minecraft:egg": 2,
            "mc:butter": 1,
            "mc:tomato_sauce": 1,
            "mc:fresh_cream": 1,
            "mc:chicken_thigh": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "omurice_kinoko": {
        "name": "mc:omurice_kinoko",
        "result": "mc:omurice_kinoko",
        "requiredLevel": 253,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:cooked_rice": 1,
            "minecraft:egg": 2,
            "mc:butter": 1,
            "mc:shimeji": 1,
            "mc:mushroom_slice": 1,
            "mc:awase_dashi": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 622.2,
        "baseXp": 414.8
    },
    "omurice_cheese": {
        "name": "mc:omurice_cheese",
        "result": "mc:omurice_cheese",
        "requiredLevel": 105,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "minecraft:egg": 2,
            "mc:butter": 1,
            "mc:cheese": 2,
            "mc:tomato_catsup": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 267.0,
        "baseXp": 178.0
    },
    "pasta_pomodoro_spaghetti": {
        "name": "mc:pasta_pomodoro_spaghetti",
        "result": "mc:pasta_pomodoro_spaghetti",
        "requiredLevel": 133,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:tomato_sauce": 1,
            "mc:basil": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "pasta_pomodoro_linguine": {
        "name": "mc:pasta_pomodoro_linguine",
        "result": "mc:pasta_pomodoro_linguine",
        "requiredLevel": 133,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:linguine": 1,
            "mc:tomato_sauce": 1,
            "mc:basil": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "pasta_arrabbiata_spaghetti": {
        "name": "mc:pasta_arrabbiata_spaghetti",
        "result": "mc:pasta_arrabbiata_spaghetti",
        "requiredLevel": 133,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:tomato_sauce": 1,
            "mc:chili_powder": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "pasta_arrabbiata_penne": {
        "name": "mc:pasta_arrabbiata_penne",
        "result": "mc:pasta_arrabbiata_penne",
        "requiredLevel": 133,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:penne": 1,
            "mc:tomato_sauce": 1,
            "mc:chili_powder": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "pasta_arrabbiata_linguine": {
        "name": "mc:pasta_arrabbiata_linguine",
        "result": "mc:pasta_arrabbiata_linguine",
        "requiredLevel": 133,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:linguine": 1,
            "mc:tomato_sauce": 1,
            "mc:chili_powder": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "pasta_carbonara_linguine": {
        "name": "mc:pasta_carbonara_linguine",
        "result": "mc:pasta_carbonara_linguine",
        "requiredLevel": 154,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:linguine": 1,
            "mc:bacon": 1,
            "minecraft:egg": 1,
            "mc:parmesan": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 384.6,
        "baseXp": 256.4
    },
    "pasta_carbonara_penne": {
        "name": "mc:pasta_carbonara_penne",
        "result": "mc:pasta_carbonara_penne",
        "requiredLevel": 154,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:penne": 1,
            "mc:bacon": 1,
            "minecraft:egg": 1,
            "mc:parmesan": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 384.6,
        "baseXp": 256.4
    },
    "pasta_pesto_spaghetti": {
        "name": "mc:pasta_pesto_spaghetti",
        "result": "mc:pasta_pesto_spaghetti",
        "requiredLevel": 178,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:pesto": 1,
            "mc:parmesan": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 442.2,
        "baseXp": 294.8
    },
    "pasta_pesto_penne": {
        "name": "mc:pasta_pesto_penne",
        "result": "mc:pasta_pesto_penne",
        "requiredLevel": 178,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:penne": 1,
            "mc:pesto": 1,
            "mc:parmesan": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 442.2,
        "baseXp": 294.8
    },
    "pasta_pesto_fettuccine": {
        "name": "mc:pasta_pesto_fettuccine",
        "result": "mc:pasta_pesto_fettuccine",
        "requiredLevel": 178,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:fettuccine": 1,
            "mc:pesto": 1,
            "mc:parmesan": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 442.2,
        "baseXp": 294.8
    },
    "pasta_bolognese_penne": {
        "name": "mc:pasta_bolognese_penne",
        "result": "mc:pasta_bolognese_penne",
        "requiredLevel": 113,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:penne": 1,
            "mc:meatsauce": 1,
            "mc:parmesan": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "pasta_bolognese_linguine": {
        "name": "mc:pasta_bolognese_linguine",
        "result": "mc:pasta_bolognese_linguine",
        "requiredLevel": 113,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:linguine": 1,
            "mc:meatsauce": 1,
            "mc:parmesan": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "pasta_bolognese_macaroni": {
        "name": "mc:pasta_bolognese_macaroni",
        "result": "mc:pasta_bolognese_macaroni",
        "requiredLevel": 113,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:macaroni": 1,
            "mc:meatsauce": 1,
            "mc:parmesan": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "pasta_aglio_linguine": {
        "name": "mc:pasta_aglio_linguine",
        "result": "mc:pasta_aglio_linguine",
        "requiredLevel": 154,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:linguine": 1,
            "mc:garlic": 2,
            "mc:ovlive_oil": 1,
            "mc:chili_powder": 1,
            "mc:parsley": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 384.6,
        "baseXp": 256.4
    },
    "pasta_vongole_spaghetti": {
        "name": "mc:pasta_vongole_spaghetti",
        "result": "mc:pasta_vongole_spaghetti",
        "requiredLevel": 155,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:clam_meat": 2,
            "mc:garlic": 1,
            "mc:white_wine": 1,
            "mc:parsley": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "pasta_puttanesca_penne": {
        "name": "mc:pasta_puttanesca_penne",
        "result": "mc:pasta_puttanesca_penne",
        "requiredLevel": 155,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:penne": 1,
            "mc:tomato_sauce": 1,
            "mc:anchovy_fillet": 1,
            "mc:garlic": 1,
            "mc:chili_powder": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "pasta_puttanesca_linguine": {
        "name": "mc:pasta_puttanesca_linguine",
        "result": "mc:pasta_puttanesca_linguine",
        "requiredLevel": 155,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:linguine": 1,
            "mc:tomato_sauce": 1,
            "mc:anchovy_fillet": 1,
            "mc:garlic": 1,
            "mc:chili_powder": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "pasta_amatriciana_penne": {
        "name": "mc:pasta_amatriciana_penne",
        "result": "mc:pasta_amatriciana_penne",
        "requiredLevel": 154,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:penne": 1,
            "mc:tomato_sauce": 1,
            "mc:bacon": 1,
            "mc:cheese": 1,
            "mc:chili_powder": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 384.6,
        "baseXp": 256.4
    },
    "pasta_amatriciana_linguine": {
        "name": "mc:pasta_amatriciana_linguine",
        "result": "mc:pasta_amatriciana_linguine",
        "requiredLevel": 154,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:linguine": 1,
            "mc:tomato_sauce": 1,
            "mc:bacon": 1,
            "mc:cheese": 1,
            "mc:chili_powder": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 384.6,
        "baseXp": 256.4
    },
    "pasta_alfredo_spaghetti": {
        "name": "mc:pasta_alfredo_spaghetti",
        "result": "mc:pasta_alfredo_spaghetti",
        "requiredLevel": 133,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:butter": 1,
            "mc:parmesan": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "pasta_alfredo_penne": {
        "name": "mc:pasta_alfredo_penne",
        "result": "mc:pasta_alfredo_penne",
        "requiredLevel": 133,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:penne": 1,
            "mc:butter": 1,
            "mc:parmesan": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "pasta_alfredo_linguine": {
        "name": "mc:pasta_alfredo_linguine",
        "result": "mc:pasta_alfredo_linguine",
        "requiredLevel": 133,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:linguine": 1,
            "mc:butter": 1,
            "mc:parmesan": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "pasta_salmon_cream_spaghetti": {
        "name": "mc:pasta_salmon_cream_spaghetti",
        "result": "mc:pasta_salmon_cream_spaghetti",
        "requiredLevel": 134,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:salmon_fillet": 1,
            "mc:fresh_cream": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 336.6,
        "baseXp": 224.4
    },
    "pasta_salmon_cream_fettuccine": {
        "name": "mc:pasta_salmon_cream_fettuccine",
        "result": "mc:pasta_salmon_cream_fettuccine",
        "requiredLevel": 134,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fettuccine": 1,
            "mc:salmon_fillet": 1,
            "mc:fresh_cream": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 336.6,
        "baseXp": 224.4
    },
    "pasta_salmon_cream_linguine": {
        "name": "mc:pasta_salmon_cream_linguine",
        "result": "mc:pasta_salmon_cream_linguine",
        "requiredLevel": 134,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:linguine": 1,
            "mc:salmon_fillet": 1,
            "mc:fresh_cream": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 336.6,
        "baseXp": 224.4
    },
    "pasta_mushroom_cream_spaghetti": {
        "name": "mc:pasta_mushroom_cream_spaghetti",
        "result": "mc:pasta_mushroom_cream_spaghetti",
        "requiredLevel": 155,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:mushroom_slice": 1,
            "mc:shimeji": 1,
            "mc:fresh_cream": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "pasta_mushroom_cream_penne": {
        "name": "mc:pasta_mushroom_cream_penne",
        "result": "mc:pasta_mushroom_cream_penne",
        "requiredLevel": 155,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:penne": 1,
            "mc:mushroom_slice": 1,
            "mc:shimeji": 1,
            "mc:fresh_cream": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "pasta_mushroom_cream_fettuccine": {
        "name": "mc:pasta_mushroom_cream_fettuccine",
        "result": "mc:pasta_mushroom_cream_fettuccine",
        "requiredLevel": 155,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:fettuccine": 1,
            "mc:mushroom_slice": 1,
            "mc:shimeji": 1,
            "mc:fresh_cream": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "pasta_mushroom_cream_linguine": {
        "name": "mc:pasta_mushroom_cream_linguine",
        "result": "mc:pasta_mushroom_cream_linguine",
        "requiredLevel": 155,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:linguine": 1,
            "mc:mushroom_slice": 1,
            "mc:shimeji": 1,
            "mc:fresh_cream": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "pasta_gorgonzola_spaghetti": {
        "name": "mc:pasta_gorgonzola_spaghetti",
        "result": "mc:pasta_gorgonzola_spaghetti",
        "requiredLevel": 178,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:blue_cheese_dip": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 442.2,
        "baseXp": 294.8
    },
    "pasta_gorgonzola_fettuccine": {
        "name": "mc:pasta_gorgonzola_fettuccine",
        "result": "mc:pasta_gorgonzola_fettuccine",
        "requiredLevel": 178,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:fettuccine": 1,
            "mc:blue_cheese_dip": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 442.2,
        "baseXp": 294.8
    },
    "pasta_gorgonzola_linguine": {
        "name": "mc:pasta_gorgonzola_linguine",
        "result": "mc:pasta_gorgonzola_linguine",
        "requiredLevel": 178,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:linguine": 1,
            "mc:blue_cheese_dip": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 442.2,
        "baseXp": 294.8
    },
    "pasta_pescatore_linguine": {
        "name": "mc:pasta_pescatore_linguine",
        "result": "mc:pasta_pescatore_linguine",
        "requiredLevel": 155,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:linguine": 1,
            "mc:peeled_shrimp": 1,
            "mc:clam_meat": 1,
            "mc:squid_rings": 1,
            "mc:tomato_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "pasta_pescatore_penne": {
        "name": "mc:pasta_pescatore_penne",
        "result": "mc:pasta_pescatore_penne",
        "requiredLevel": 155,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:penne": 1,
            "mc:peeled_shrimp": 1,
            "mc:clam_meat": 1,
            "mc:squid_rings": 1,
            "mc:tomato_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "pasta_mentaiko_penne": {
        "name": "mc:pasta_mentaiko_penne",
        "result": "mc:pasta_mentaiko_penne",
        "requiredLevel": 195,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:penne": 1,
            "mc:mentaiko": 1,
            "mc:butter": 1,
            "mc:nori": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 483.0,
        "baseXp": 322.0
    },
    "pasta_mentaiko_fettuccine": {
        "name": "mc:pasta_mentaiko_fettuccine",
        "result": "mc:pasta_mentaiko_fettuccine",
        "requiredLevel": 195,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fettuccine": 1,
            "mc:mentaiko": 1,
            "mc:butter": 1,
            "mc:nori": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 483.0,
        "baseXp": 322.0
    },
    "pasta_mentaiko_linguine": {
        "name": "mc:pasta_mentaiko_linguine",
        "result": "mc:pasta_mentaiko_linguine",
        "requiredLevel": 195,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:linguine": 1,
            "mc:mentaiko": 1,
            "mc:butter": 1,
            "mc:nori": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 483.0,
        "baseXp": 322.0
    },
    "pasta_wafu_kinoko_penne": {
        "name": "mc:pasta_wafu_kinoko_penne",
        "result": "mc:pasta_wafu_kinoko_penne",
        "requiredLevel": 156,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:penne": 1,
            "mc:shimeji": 1,
            "mc:shiitake": 1,
            "mc:syoyu": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "pasta_wafu_kinoko_linguine": {
        "name": "mc:pasta_wafu_kinoko_linguine",
        "result": "mc:pasta_wafu_kinoko_linguine",
        "requiredLevel": 156,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:linguine": 1,
            "mc:shimeji": 1,
            "mc:shiitake": 1,
            "mc:syoyu": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "pasta_wafu_kinoko_fettuccine": {
        "name": "mc:pasta_wafu_kinoko_fettuccine",
        "result": "mc:pasta_wafu_kinoko_fettuccine",
        "requiredLevel": 156,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:fettuccine": 1,
            "mc:shimeji": 1,
            "mc:shiitake": 1,
            "mc:syoyu": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "pasta_tuna_tomato_spaghetti": {
        "name": "mc:pasta_tuna_tomato_spaghetti",
        "result": "mc:pasta_tuna_tomato_spaghetti",
        "requiredLevel": 134,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:tuna_fillet": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 336.6,
        "baseXp": 224.4
    },
    "pasta_tuna_tomato_penne": {
        "name": "mc:pasta_tuna_tomato_penne",
        "result": "mc:pasta_tuna_tomato_penne",
        "requiredLevel": 134,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:penne": 1,
            "mc:tuna_fillet": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 336.6,
        "baseXp": 224.4
    },
    "pasta_spinach_bacon_spaghetti": {
        "name": "mc:pasta_spinach_bacon_spaghetti",
        "result": "mc:pasta_spinach_bacon_spaghetti",
        "requiredLevel": 155,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:spinach_chopped": 1,
            "mc:bacon": 1,
            "mc:garlic": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "pasta_spinach_bacon_penne": {
        "name": "mc:pasta_spinach_bacon_penne",
        "result": "mc:pasta_spinach_bacon_penne",
        "requiredLevel": 155,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:penne": 1,
            "mc:spinach_chopped": 1,
            "mc:bacon": 1,
            "mc:garlic": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "pasta_spinach_bacon_linguine": {
        "name": "mc:pasta_spinach_bacon_linguine",
        "result": "mc:pasta_spinach_bacon_linguine",
        "requiredLevel": 155,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:linguine": 1,
            "mc:spinach_chopped": 1,
            "mc:bacon": 1,
            "mc:garlic": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "pasta_cheese_mac_macaroni": {
        "name": "mc:pasta_cheese_mac_macaroni",
        "result": "mc:pasta_cheese_mac_macaroni",
        "requiredLevel": 78,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:macaroni": 1,
            "mc:cheese": 2,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 202.2,
        "baseXp": 134.8
    },
    "pasta_primavera_spaghetti": {
        "name": "mc:pasta_primavera_spaghetti",
        "result": "mc:pasta_primavera_spaghetti",
        "requiredLevel": 173,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:asparagus_cut": 1,
            "mc:broccoli_florets": 1,
            "mc:zucchini_slice": 1,
            "mc:green_peas": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 430.2,
        "baseXp": 286.8
    },
    "pasta_primavera_penne": {
        "name": "mc:pasta_primavera_penne",
        "result": "mc:pasta_primavera_penne",
        "requiredLevel": 173,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:penne": 1,
            "mc:asparagus_cut": 1,
            "mc:broccoli_florets": 1,
            "mc:zucchini_slice": 1,
            "mc:green_peas": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 430.2,
        "baseXp": 286.8
    },
    "pasta_primavera_linguine": {
        "name": "mc:pasta_primavera_linguine",
        "result": "mc:pasta_primavera_linguine",
        "requiredLevel": 173,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:linguine": 1,
            "mc:asparagus_cut": 1,
            "mc:broccoli_florets": 1,
            "mc:zucchini_slice": 1,
            "mc:green_peas": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 430.2,
        "baseXp": 286.8
    },
    "pasta_primavera_fettuccine": {
        "name": "mc:pasta_primavera_fettuccine",
        "result": "mc:pasta_primavera_fettuccine",
        "requiredLevel": 173,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:fettuccine": 1,
            "mc:asparagus_cut": 1,
            "mc:broccoli_florets": 1,
            "mc:zucchini_slice": 1,
            "mc:green_peas": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 430.2,
        "baseXp": 286.8
    },
    "pasta_shrimp_tomato_cream_spaghetti": {
        "name": "mc:pasta_shrimp_tomato_cream_spaghetti",
        "result": "mc:pasta_shrimp_tomato_cream_spaghetti",
        "requiredLevel": 134,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:peeled_shrimp": 1,
            "mc:tomato_sauce": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 336.6,
        "baseXp": 224.4
    },
    "pasta_shrimp_tomato_cream_penne": {
        "name": "mc:pasta_shrimp_tomato_cream_penne",
        "result": "mc:pasta_shrimp_tomato_cream_penne",
        "requiredLevel": 134,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:penne": 1,
            "mc:peeled_shrimp": 1,
            "mc:tomato_sauce": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 336.6,
        "baseXp": 224.4
    },
    "pasta_shrimp_tomato_cream_fettuccine": {
        "name": "mc:pasta_shrimp_tomato_cream_fettuccine",
        "result": "mc:pasta_shrimp_tomato_cream_fettuccine",
        "requiredLevel": 134,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fettuccine": 1,
            "mc:peeled_shrimp": 1,
            "mc:tomato_sauce": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 336.6,
        "baseXp": 224.4
    },
    "pasta_shrimp_tomato_cream_linguine": {
        "name": "mc:pasta_shrimp_tomato_cream_linguine",
        "result": "mc:pasta_shrimp_tomato_cream_linguine",
        "requiredLevel": 134,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:linguine": 1,
            "mc:peeled_shrimp": 1,
            "mc:tomato_sauce": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 336.6,
        "baseXp": 224.4
    },
    "peperoncino": {
        "name": "mc:peperoncino",
        "result": "mc:peperoncino",
        "requiredLevel": 134,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:garlic": 1,
            "mc:chili_pepper": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 336.6,
        "baseXp": 224.4
    },
    "vongole": {
        "name": "mc:vongole",
        "result": "mc:vongole",
        "requiredLevel": 175,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:clam_meat": 1,
            "mc:white_wine": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1,
            "mc:chili_pepper": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "pescatore": {
        "name": "mc:pescatore",
        "result": "mc:pescatore",
        "requiredLevel": 203,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:peeled_shrimp": 1,
            "mc:squid_rings": 1,
            "mc:clam_meat": 1,
            "mc:tomato_sauce": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:white_wine": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 502.2,
        "baseXp": 334.8
    },
    "arrabbiata": {
        "name": "mc:arrabbiata",
        "result": "mc:arrabbiata",
        "requiredLevel": 144,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:penne": 1,
            "mc:tomato_sauce": 1,
            "mc:chili_pepper": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parmesan": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "genovese": {
        "name": "mc:genovese",
        "result": "mc:genovese",
        "requiredLevel": 177,
        "needHeat": [
            90,
            120
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:pesto": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "minecraft:potato": 1,
            "mc:green_beans": 1,
            "mc:parmesan": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "mentaiko_pasta": {
        "name": "mc:mentaiko_pasta",
        "result": "mc:mentaiko_pasta",
        "requiredLevel": 194,
        "needHeat": [
            90,
            120
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:mentaiko": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:nori": 1,
            "mc:shiso_leaf": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 480.6,
        "baseXp": 320.4
    },
    "wafu_mushroom_pasta": {
        "name": "mc:wafu_mushroom_pasta",
        "result": "mc:wafu_mushroom_pasta",
        "requiredLevel": 165,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:shimeji": 1,
            "mc:shiitake": 1,
            "mc:butter": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:nori": 1,
            "mc:bacon": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "cream_salmon_pasta": {
        "name": "mc:cream_salmon_pasta",
        "result": "mc:cream_salmon_pasta",
        "requiredLevel": 161,
        "needHeat": [
            90,
            120
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:salmon_fillet": 1,
            "mc:fresh_cream": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:spinach_chopped": 1,
            "mc:parmesan": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 401.4,
        "baseXp": 267.6
    },
    "amatriciana": {
        "name": "mc:amatriciana",
        "result": "mc:amatriciana",
        "requiredLevel": 152,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:bacon": 1,
            "mc:tomato_sauce": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parmesan": 1,
            "mc:chili_pepper": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "puttanesca": {
        "name": "mc:puttanesca",
        "result": "mc:puttanesca",
        "requiredLevel": 275,
        "needHeat": [
            110,
            150
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:tomato_sauce": 1,
            "mc:ovlive": 1,
            "mc:pickles": 1,
            "mc:anchovy_fillet": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 675.0,
        "baseXp": 450.0
    },
    "cacio_e_pepe": {
        "name": "mc:cacio_e_pepe",
        "result": "mc:cacio_e_pepe",
        "requiredLevel": 102,
        "needHeat": [
            90,
            120
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:spaghetti_noodle": 1,
            "mc:parmesan": 2,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 259.8,
        "baseXp": 173.2
    },
    "penne_gorgonzola": {
        "name": "mc:penne_gorgonzola",
        "result": "mc:penne_gorgonzola",
        "requiredLevel": 195,
        "needHeat": [
            90,
            120
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:penne": 1,
            "mc:blue_cheese_dip": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:chopped_walnuts": 1,
            "mc:pepper": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 483.0,
        "baseXp": 322.0
    },
    "keema_curry": {
        "name": "mc:keema_curry",
        "result": {
            "id": "mc:keema_curry",
            "count": 2
        },
        "requiredLevel": 221,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:mixed_minced": 1,
            "mc:onion_mizin": 1,
            "mc:curry_powder": 1,
            "mc:tomato_cut": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:green_peas": 1,
            "minecraft:egg": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 545.4,
        "baseXp": 363.6
    },
    "dry_curry": {
        "name": "mc:dry_curry",
        "result": "mc:dry_curry",
        "requiredLevel": 220,
        "needHeat": [
            130,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:mixed_minced": 1,
            "mc:curry_powder": 1,
            "mc:onion_mizin": 1,
            "mc:carrot_mizin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:raisin": 1,
            "minecraft:egg": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 543.0,
        "baseXp": 362.0
    },
    "gyoza_yaki_shrimp": {
        "name": "mc:gyoza_yaki_shrimp",
        "result": {
            "id": "mc:gyoza_yaki_shrimp",
            "count": 2
        },
        "requiredLevel": 181,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:food_oil": 1,
            "mc:peeled_shrimp": 1,
            "mc:bamboo_shoot": 1,
            "mc:green_onion": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 449.4,
        "baseXp": 299.6
    },
    "gyoza_yaki_shiso": {
        "name": "mc:gyoza_yaki_shiso",
        "result": {
            "id": "mc:gyoza_yaki_shiso",
            "count": 2
        },
        "requiredLevel": 121,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:food_oil": 1,
            "mc:pork_minced": 1,
            "mc:shiso_leaf": 2,
            "mc:grated_ginger": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 305.4,
        "baseXp": 203.6
    },
    "gyoza_yaki_cheese": {
        "name": "mc:gyoza_yaki_cheese",
        "result": {
            "id": "mc:gyoza_yaki_cheese",
            "count": 2
        },
        "requiredLevel": 121,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:food_oil": 1,
            "mc:pork_minced": 1,
            "mc:cheese": 1,
            "mc:cabbage_chopped": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 305.4,
        "baseXp": 203.6
    },
    "gyoza_yaki_kimchi": {
        "name": "mc:gyoza_yaki_kimchi",
        "result": {
            "id": "mc:gyoza_yaki_kimchi",
            "count": 2
        },
        "requiredLevel": 181,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:food_oil": 1,
            "mc:pork_minced": 1,
            "mc:kimchi": 1,
            "mc:tofu": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 449.4,
        "baseXp": 299.6
    },
    "gyoza_yaki_chicken": {
        "name": "mc:gyoza_yaki_chicken",
        "result": {
            "id": "mc:gyoza_yaki_chicken",
            "count": 2
        },
        "requiredLevel": 181,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:food_oil": 1,
            "mc:chicken_minced": 1,
            "mc:cabbage_chopped": 1,
            "mc:grated_ginger": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 449.4,
        "baseXp": 299.6
    },
    "gyoza_yaki_veg": {
        "name": "mc:gyoza_yaki_veg",
        "result": {
            "id": "mc:gyoza_yaki_veg",
            "count": 2
        },
        "requiredLevel": 201,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:food_oil": 1,
            "mc:cabbage_chopped": 1,
            "mc:nira": 1,
            "mc:shiitake": 1,
            "mc:harusame": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "gyoza_yaki_beef": {
        "name": "mc:gyoza_yaki_beef",
        "result": {
            "id": "mc:gyoza_yaki_beef",
            "count": 2
        },
        "requiredLevel": 121,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:food_oil": 1,
            "mc:beef_minced_meat": 1,
            "mc:onion_mizin": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 305.4,
        "baseXp": 203.6
    },
    "mapo_tofu_sichuan": {
        "name": "mc:mapo_tofu_sichuan",
        "result": {
            "id": "mc:mapo_tofu_sichuan",
            "count": 2
        },
        "requiredLevel": 244,
        "needHeat": [
            135,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:tofu": 1,
            "mc:pork_minced": 1,
            "mc:doubanjiang": 1,
            "mc:chili_oil": 1,
            "mc:sansho_powder": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:leek_chopped": 1,
            "mc:garlic": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 600.6,
        "baseXp": 400.4
    },
    "chinjao_rosu": {
        "name": "mc:chinjao_rosu",
        "result": {
            "id": "mc:chinjao_rosu",
            "count": 2
        },
        "requiredLevel": 208,
        "needHeat": [
            135,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:bell_pepper_slice": 2,
            "mc:bamboo_shoot": 1,
            "mc:oyster_sauce": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 514.2,
        "baseXp": 342.8
    },
    "kung_pao_chicken": {
        "name": "mc:kung_pao_chicken",
        "result": {
            "id": "mc:kung_pao_chicken",
            "count": 2
        },
        "requiredLevel": 262,
        "needHeat": [
            135,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:peanut": 1,
            "mc:chili_pepper": 2,
            "mc:sansho_powder": 1,
            "mc:syoyu": 1,
            "mc:rice_vinegar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:leek_chopped": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 643.8,
        "baseXp": 429.2
    },
    "egg_tomato_stirfry": {
        "name": "mc:egg_tomato_stirfry",
        "result": {
            "id": "mc:egg_tomato_stirfry",
            "count": 2
        },
        "requiredLevel": 60,
        "needHeat": [
            135,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:egg": 2,
            "mc:tomato_cut": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 159.0,
        "baseXp": 106.0
    },
    "kikurage_egg": {
        "name": "mc:kikurage_egg",
        "result": {
            "id": "mc:kikurage_egg",
            "count": 2
        },
        "requiredLevel": 113,
        "needHeat": [
            135,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:egg": 2,
            "mc:shiitake": 1,
            "mc:pork_thin_slices": 1,
            "mc:oyster_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:nira": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "happosai": {
        "name": "mc:happosai",
        "result": {
            "id": "mc:happosai",
            "count": 2
        },
        "requiredLevel": 210,
        "needHeat": [
            135,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:napa_cabbage_chopped": 1,
            "mc:peeled_shrimp": 1,
            "mc:pork_thin_slices": 1,
            "mc:squid_rings": 1,
            "mc:shiitake": 1,
            "mc:chicken_stock": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:boiled_egg": 1,
            "mc:snow_peas": 1,
            "minecraft:carrot": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 519.0,
        "baseXp": 346.0
    },
    "beef_broccoli": {
        "name": "mc:beef_broccoli",
        "result": {
            "id": "mc:beef_broccoli",
            "count": 2
        },
        "requiredLevel": 152,
        "needHeat": [
            135,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:broccoli_florets": 1,
            "mc:oyster_sauce": 1,
            "mc:garlic": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "dry_fried_green_beans": {
        "name": "mc:dry_fried_green_beans",
        "result": {
            "id": "mc:dry_fried_green_beans",
            "count": 2
        },
        "requiredLevel": 120,
        "needHeat": [
            135,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:green_beans": 2,
            "mc:pork_minced": 1,
            "mc:chili_pepper": 1,
            "mc:syoyu": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:sansho_powder": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "yuxiang_eggplant": {
        "name": "mc:yuxiang_eggplant",
        "result": {
            "id": "mc:yuxiang_eggplant",
            "count": 2
        },
        "requiredLevel": 256,
        "needHeat": [
            135,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:eggplant_slice": 2,
            "mc:pork_minced": 1,
            "mc:doubanjiang": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:leek_chopped": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 629.4,
        "baseXp": 419.6
    },
    "di_san_xian": {
        "name": "mc:di_san_xian",
        "result": {
            "id": "mc:di_san_xian",
            "count": 2
        },
        "requiredLevel": 131,
        "needHeat": [
            135,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:eggplant_slice": 1,
            "minecraft:potato": 1,
            "mc:bell_pepper_slice": 1,
            "mc:syoyu": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:garlic": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 329.4,
        "baseXp": 219.6
    },
    "turnip_cake": {
        "name": "mc:turnip_cake",
        "result": {
            "id": "mc:turnip_cake",
            "count": 3
        },
        "requiredLevel": 104,
        "needHeat": [
            135,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:daikon": 1,
            "mc:joshinko": 1,
            "mc:shiitake": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:oyster_sauce": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 264.6,
        "baseXp": 176.4
    },
    "gomoku_ankake_yakisoba": {
        "name": "mc:gomoku_ankake_yakisoba",
        "result": "mc:gomoku_ankake_yakisoba",
        "requiredLevel": 214,
        "needHeat": [
            135,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:noodle": 1,
            "mc:food_oil": 1,
            "mc:napa_cabbage_chopped": 1,
            "mc:peeled_shrimp": 1,
            "mc:pork_thin_slices": 1,
            "mc:chicken_stock": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:boiled_egg": 1,
            "mc:shiitake": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 528.6,
        "baseXp": 352.4
    },
    "chow_mein": {
        "name": "mc:chow_mein",
        "result": "mc:chow_mein",
        "requiredLevel": 160,
        "needHeat": [
            135,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:bean_sprouts": 1,
            "mc:pork_thin_slices": 1,
            "mc:syoyu": 1,
            "mc:oyster_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 399.0,
        "baseXp": 266.0
    },
    "gomoku_chahan": {
        "name": "mc:gomoku_chahan",
        "result": "mc:gomoku_chahan",
        "requiredLevel": 264,
        "needHeat": [
            135,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "minecraft:egg": 1,
            "mc:chashu": 1,
            "mc:kamaboko": 1,
            "mc:green_onion": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:green_peas": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 648.6,
        "baseXp": 432.4
    },
    "crab_fried_rice": {
        "name": "mc:crab_fried_rice",
        "result": "mc:crab_fried_rice",
        "requiredLevel": 161,
        "needHeat": [
            135,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "minecraft:egg": 1,
            "mc:crab_meat": 1,
            "mc:green_onion": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 401.4,
        "baseXp": 267.6
    },
    "tenshindon": {
        "name": "mc:tenshindon",
        "result": "mc:tenshindon",
        "requiredLevel": 175,
        "needHeat": [
            135,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "minecraft:egg": 2,
            "mc:crab_meat": 1,
            "mc:chicken_stock": 1,
            "mc:potato_starch": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_peas": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "chukadon": {
        "name": "mc:chukadon",
        "result": "mc:chukadon",
        "requiredLevel": 203,
        "needHeat": [
            135,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:napa_cabbage_chopped": 1,
            "mc:peeled_shrimp": 1,
            "mc:pork_thin_slices": 1,
            "mc:chicken_stock": 1,
            "mc:potato_starch": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:boiled_egg": 1,
            "minecraft:carrot": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 502.2,
        "baseXp": 334.8
    },
    "bibimbap": {
        "name": "mc:bibimbap",
        "result": "mc:bibimbap",
        "requiredLevel": 234,
        "needHeat": [
            100,
            140
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:beef_minced_meat": 1,
            "mc:spinach_chopped": 1,
            "mc:bean_sprouts": 1,
            "mc:carrot_julienne": 1,
            "mc:gochujang": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "minecraft:egg": 1,
            "mc:sesame_oil": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 576.6,
        "baseXp": 384.4
    },
    "bulgogi": {
        "name": "mc:bulgogi",
        "result": {
            "id": "mc:bulgogi",
            "count": 2
        },
        "requiredLevel": 231,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:onion_slice": 1,
            "mc:syoyu": 1,
            "mc:pear": 1,
            "mc:garlic": 1,
            "mc:sesame_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "minecraft:carrot": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "japchae": {
        "name": "mc:japchae",
        "result": {
            "id": "mc:japchae",
            "count": 2
        },
        "requiredLevel": 220,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:harusame": 1,
            "mc:beef_thin_slices": 1,
            "mc:spinach_chopped": 1,
            "mc:carrot_julienne": 1,
            "mc:shiitake": 1,
            "mc:syoyu": 1,
            "mc:sesame_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "minecraft:egg": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 543.0,
        "baseXp": 362.0
    },
    "jjajangmyeon": {
        "name": "mc:jjajangmyeon",
        "result": "mc:jjajangmyeon",
        "requiredLevel": 250,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:chunjang": 1,
            "mc:pork_thin_slices": 1,
            "mc:onion_slice": 1,
            "minecraft:potato": 1,
            "mc:potato_starch": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cucumber": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 615.0,
        "baseXp": 410.0
    },
    "kimchi_fried_rice": {
        "name": "mc:kimchi_fried_rice",
        "result": "mc:kimchi_fried_rice",
        "requiredLevel": 213,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:kimchi": 1,
            "mc:pork_thin_slices": 1,
            "mc:sesame_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "minecraft:egg": 1,
            "mc:nori": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 526.2,
        "baseXp": 350.8
    },
    "haemul_pajeon": {
        "name": "mc:haemul_pajeon",
        "result": {
            "id": "mc:haemul_pajeon",
            "count": 2
        },
        "requiredLevel": 179,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "mc:green_onion": 2,
            "mc:squid_rings": 1,
            "mc:peeled_shrimp": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:syoyu": 1,
            "mc:rice_vinegar": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 444.6,
        "baseXp": 296.4
    },
    "kimchi_jeon": {
        "name": "mc:kimchi_jeon",
        "result": {
            "id": "mc:kimchi_jeon",
            "count": 2
        },
        "requiredLevel": 169,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:flour": 1,
            "mc:kimchi": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:pork_minced": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 420.6,
        "baseXp": 280.4
    },
    "gamjajeon": {
        "name": "mc:gamjajeon",
        "result": {
            "id": "mc:gamjajeon",
            "count": 2
        },
        "requiredLevel": 43,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:potato": 2,
            "mc:salt": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:chili_pepper": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 118.2,
        "baseXp": 78.8
    },
    "jeyuk_bokkeum": {
        "name": "mc:jeyuk_bokkeum",
        "result": {
            "id": "mc:jeyuk_bokkeum",
            "count": 2
        },
        "requiredLevel": 221,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_thin_slices": 2,
            "mc:gochujang": 1,
            "mc:onion_slice": 1,
            "mc:garlic": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:lettuce_leaf": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 545.4,
        "baseXp": 363.6
    },
    "ojingeo_bokkeum": {
        "name": "mc:ojingeo_bokkeum",
        "result": {
            "id": "mc:ojingeo_bokkeum",
            "count": 2
        },
        "requiredLevel": 209,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:squid_rings": 2,
            "mc:gochujang": 1,
            "mc:onion_slice": 1,
            "mc:cabbage_chopped": 1,
            "minecraft:carrot": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 516.6,
        "baseXp": 344.4
    },
    "hotteok": {
        "name": "mc:hotteok",
        "result": {
            "id": "mc:hotteok",
            "count": 3
        },
        "requiredLevel": 112,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:brown_sugar": 1,
            "mc:cinnamon_powder": 1,
            "mc:peanut": 1,
            "mc:food_oil": 1,
            "minecraft:paper": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 283.8,
        "baseXp": 189.2
    },
    "dubu_jorim": {
        "name": "mc:dubu_jorim",
        "result": {
            "id": "mc:dubu_jorim",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tofu": 1,
            "mc:syoyu": 1,
            "mc:chili_powder": 1,
            "mc:garlic": 1,
            "mc:green_onion": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "gyeran_mari": {
        "name": "mc:gyeran_mari",
        "result": {
            "id": "mc:gyeran_mari",
            "count": 2
        },
        "requiredLevel": 47,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:egg": 3,
            "mc:carrot_mizin": 1,
            "mc:green_onion": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:tomato_catsup": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 127.8,
        "baseXp": 85.2
    },
    "pad_thai": {
        "name": "mc:pad_thai",
        "result": "mc:pad_thai",
        "requiredLevel": 231,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:rice_noodle": 1,
            "mc:peeled_shrimp": 1,
            "mc:bean_sprouts": 1,
            "minecraft:egg": 1,
            "mc:fish_sauce": 1,
            "mc:peanut": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lime": 1,
            "mc:nira": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "pad_kra_pao": {
        "name": "mc:pad_kra_pao",
        "result": "mc:pad_kra_pao",
        "requiredLevel": 231,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:chicken_minced": 1,
            "mc:basil": 1,
            "mc:fish_sauce": 1,
            "mc:oyster_sauce": 1,
            "mc:chili_pepper": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "minecraft:egg": 1,
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "larb_gai": {
        "name": "mc:larb_gai",
        "result": {
            "id": "mc:larb_gai",
            "count": 2
        },
        "requiredLevel": 202,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_minced": 1,
            "mc:fish_sauce": 1,
            "mc:lime": 1,
            "mc:mint": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cilantro": 1,
            "mc:chili_powder": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 499.8,
        "baseXp": 333.2
    },
    "thai_fried_rice": {
        "name": "mc:thai_fried_rice",
        "result": "mc:thai_fried_rice",
        "requiredLevel": 175,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:peeled_shrimp": 1,
            "minecraft:egg": 1,
            "mc:fish_sauce": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lime": 1,
            "mc:cucumber_slice": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "banh_xeo": {
        "name": "mc:banh_xeo",
        "result": {
            "id": "mc:banh_xeo",
            "count": 2
        },
        "requiredLevel": 160,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:joshinko": 1,
            "mc:turmeric_powder": 1,
            "mc:coconut_milk": 1,
            "mc:peeled_shrimp": 1,
            "mc:pork_thin_slices": 1,
            "mc:bean_sprouts": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 399.0,
        "baseXp": 266.0
    },
    "nasi_goreng": {
        "name": "mc:nasi_goreng",
        "result": "mc:nasi_goreng",
        "requiredLevel": 231,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:kecap_manis": 1,
            "mc:chicken_thigh": 1,
            "minecraft:egg": 1,
            "mc:chili_pepper": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cucumber_slice": 1,
            "mc:prawn_crackers": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "mie_goreng": {
        "name": "mc:mie_goreng",
        "result": "mc:mie_goreng",
        "requiredLevel": 213,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:kecap_manis": 1,
            "mc:cabbage_chopped": 1,
            "mc:chicken_thigh": 1,
            "minecraft:egg": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 526.2,
        "baseXp": 350.8
    },
    "chili_crab_sg": {
        "name": "mc:chili_crab_sg",
        "result": "mc:chili_crab_sg",
        "requiredLevel": 186,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:crab": 1,
            "mc:tomato_catsup": 1,
            "mc:sambal": 1,
            "minecraft:egg": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:francepan": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "aloo_gobi": {
        "name": "mc:aloo_gobi",
        "result": {
            "id": "mc:aloo_gobi",
            "count": 2
        },
        "requiredLevel": 130,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:cauliflower": 1,
            "mc:turmeric_powder": 1,
            "mc:cumin": 1,
            "mc:tomato_cut": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cilantro": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 327.0,
        "baseXp": 218.0
    },
    "masala_dosa": {
        "name": "mc:masala_dosa",
        "result": "mc:masala_dosa",
        "requiredLevel": 161,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:joshinko": 1,
            "mc:lentils": 1,
            "minecraft:potato": 1,
            "mc:turmeric_powder": 1,
            "mc:mustard_seed": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:coconut_chutney": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 401.4,
        "baseXp": 267.6
    },
    "chapati": {
        "name": "mc:chapati",
        "result": {
            "id": "mc:chapati",
            "count": 3
        },
        "requiredLevel": 32,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:flour": 1,
            "mc:salt": 1,
            "mc:water_cup": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 91.8,
        "baseXp": 61.2
    },
    "galette": {
        "name": "mc:galette",
        "result": "mc:galette",
        "requiredLevel": 121,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:buckwheat_flour": 1,
            "minecraft:egg": 1,
            "mc:ham": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 305.4,
        "baseXp": 203.6
    },
    "saltimbocca": {
        "name": "mc:saltimbocca",
        "result": {
            "id": "mc:saltimbocca",
            "count": 2
        },
        "requiredLevel": 162,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:ham": 1,
            "mc:sage": 1,
            "mc:butter": 1,
            "mc:white_wine": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 403.8,
        "baseXp": 269.2
    },
    "cotoletta": {
        "name": "mc:cotoletta",
        "result": "mc:cotoletta",
        "requiredLevel": 216,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 533.4,
        "baseXp": 355.6
    },
    "paella": {
        "name": "mc:paella",
        "result": {
            "id": "mc:paella",
            "count": 3
        },
        "requiredLevel": 218,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:peeled_shrimp": 1,
            "mc:mussel": 1,
            "mc:squid_rings": 1,
            "mc:chicken_thigh": 1,
            "mc:tomato_cut": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:bell_pepper_slice": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 538.2,
        "baseXp": 358.8
    },
    "tortilla_espanola": {
        "name": "mc:tortilla_espanola",
        "result": {
            "id": "mc:tortilla_espanola",
            "count": 3
        },
        "requiredLevel": 123,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:egg": 3,
            "minecraft:potato": 1,
            "mc:onion_slice": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 310.2,
        "baseXp": 206.8
    },
    "schnitzel": {
        "name": "mc:schnitzel",
        "result": "mc:schnitzel",
        "requiredLevel": 217,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 535.8,
        "baseXp": 357.2
    },
    "german_potato": {
        "name": "mc:german_potato",
        "result": {
            "id": "mc:german_potato",
            "count": 2
        },
        "requiredLevel": 112,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 2,
            "mc:bacon": 1,
            "mc:onion_slice": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 283.8,
        "baseXp": 189.2
    },
    "beef_stroganoff": {
        "name": "mc:beef_stroganoff",
        "result": {
            "id": "mc:beef_stroganoff",
            "count": 2
        },
        "requiredLevel": 220,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:mushroom_slice": 1,
            "mc:onion_slice": 1,
            "mc:sour_cream": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cooked_rice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 543.0,
        "baseXp": 362.0
    },
    "blini": {
        "name": "mc:blini",
        "result": {
            "id": "mc:blini",
            "count": 2
        },
        "requiredLevel": 52,
        "needHeat": [
            140,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:sour_cream": 1,
            "mc:salmon_roe": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 139.8,
        "baseXp": 93.2
    },
    "shakshuka": {
        "name": "mc:shakshuka",
        "result": "mc:shakshuka",
        "requiredLevel": 162,
        "needHeat": [
            120,
            150
        ],
        "baseActions": 13,
        "ingredients": {
            "minecraft:egg": 2,
            "mc:tomato_sauce": 1,
            "mc:bell_pepper_slice": 1,
            "mc:onion_slice": 1,
            "mc:cumin": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cilantro": 1,
            "mc:pita": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 403.8,
        "baseXp": 269.2
    },
    "quesadilla": {
        "name": "mc:quesadilla",
        "result": {
            "id": "mc:quesadilla",
            "count": 2
        },
        "requiredLevel": 184,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tortilla": 1,
            "mc:cheese": 2,
            "mc:chicken_thigh": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:salsa": 1,
            "mc:sour_cream": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "lomo_saltado": {
        "name": "mc:lomo_saltado",
        "result": {
            "id": "mc:lomo_saltado",
            "count": 2
        },
        "requiredLevel": 179,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:onion_slice": 1,
            "mc:tomato_cut": 1,
            "mc:syoyu": 1,
            "mc:fried_potato": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cooked_rice": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 444.6,
        "baseXp": 296.4
    },
    "loco_moco": {
        "name": "mc:loco_moco",
        "result": "mc:loco_moco",
        "requiredLevel": 242,
        "needHeat": [
            130,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:hamburger_patty": 1,
            "minecraft:egg": 1,
            "mc:gravy": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 595.8,
        "baseXp": 397.2
    },
    "garlic_shrimp": {
        "name": "mc:garlic_shrimp",
        "result": "mc:garlic_shrimp",
        "requiredLevel": 171,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:peeled_shrimp": 2,
            "mc:garlic": 2,
            "mc:butter": 1,
            "mc:cooked_rice": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon": 1,
            "mc:parsley": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 425.4,
        "baseXp": 283.6
    },
    "cn2_yuxiang": {
        "name": "mc:cn2_yuxiang",
        "result": "mc:cn2_yuxiang",
        "requiredLevel": 201,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_thin_slices": 1,
            "mc:doubanjiang": 1,
            "mc:bamboo_shoot": 1,
            "minecraft:carrot": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "cn2_cashew_chicken": {
        "name": "mc:cn2_cashew_chicken",
        "result": "mc:cn2_cashew_chicken",
        "requiredLevel": 144,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:almond": 1,
            "mc:bell_pepper_slice": 1,
            "mc:oyster_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "cn2_gong_bao_shrimp": {
        "name": "mc:cn2_gong_bao_shrimp",
        "result": "mc:cn2_gong_bao_shrimp",
        "requiredLevel": 144,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:peeled_shrimp": 2,
            "mc:mayonnaise": 1,
            "mc:chopped_walnuts": 1,
            "mc:condensed_milk": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "cn2_dry_beans": {
        "name": "mc:cn2_dry_beans",
        "result": "mc:cn2_dry_beans",
        "requiredLevel": 120,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:green_beans": 2,
            "mc:pork_minced": 1,
            "mc:chili_powder": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "cn2_twice_tofu": {
        "name": "mc:cn2_twice_tofu",
        "result": "mc:cn2_twice_tofu",
        "requiredLevel": 233,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:atsuage": 1,
            "mc:pork_thin_slices": 1,
            "mc:doubanjiang": 1,
            "mc:bell_pepper_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 574.2,
        "baseXp": 382.8
    },
    "cn2_liangpi": {
        "name": "mc:cn2_liangpi",
        "result": "mc:cn2_liangpi",
        "requiredLevel": 251,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:cucumber": 1,
            "mc:chili_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 617.4,
        "baseXp": 411.6
    },
    "cn2_jianbing": {
        "name": "mc:cn2_jianbing",
        "result": "mc:cn2_jianbing",
        "requiredLevel": 212,
        "needHeat": [
            150,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "mc:green_onion": 1,
            "mc:tianmianjiang": 1,
            "mc:prawn_crackers": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 523.8,
        "baseXp": 349.2
    },
    "kr3_jeyuk": {
        "name": "mc:kr3_jeyuk",
        "result": "mc:kr3_jeyuk",
        "requiredLevel": 182,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_thin_slices": 1,
            "mc:gochujang": 1,
            "mc:onion_slice": 1,
            "mc:green_onion": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 451.8,
        "baseXp": 301.2
    },
    "kr3_ojingeo": {
        "name": "mc:kr3_ojingeo",
        "result": "mc:kr3_ojingeo",
        "requiredLevel": 182,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:squid_rings": 1,
            "mc:gochujang": 1,
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 451.8,
        "baseXp": 301.2
    },
    "kr3_bindaetteok": {
        "name": "mc:kr3_bindaetteok",
        "result": "mc:kr3_bindaetteok",
        "requiredLevel": 182,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lentils": 1,
            "mc:kimchi": 1,
            "mc:pork_minced": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 451.8,
        "baseXp": 301.2
    },
    "kr3_tteokbokki_cheese": {
        "name": "mc:kr3_tteokbokki_cheese",
        "result": "mc:kr3_tteokbokki_cheese",
        "requiredLevel": 182,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:rice_cake": 1,
            "mc:gochujang": 1,
            "mc:cheese": 1,
            "mc:fish_paste": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 451.8,
        "baseXp": 301.2
    },
    "kr3_rabokki": {
        "name": "mc:kr3_rabokki",
        "result": "mc:kr3_rabokki",
        "requiredLevel": 182,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:rice_cake": 1,
            "mc:noodle": 1,
            "mc:gochujang": 1,
            "minecraft:egg": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 451.8,
        "baseXp": 301.2
    },
    "kr3_bungeoppang": {
        "name": "mc:kr3_bungeoppang",
        "result": "mc:kr3_bungeoppang",
        "requiredLevel": 205,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:koshian": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "sea2_pad_see_ew": {
        "name": "mc:sea2_pad_see_ew",
        "result": "mc:sea2_pad_see_ew",
        "requiredLevel": 214,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:rice_noodle": 1,
            "mc:kecap_manis": 1,
            "mc:broccoli_florets": 1,
            "minecraft:egg": 1,
            "mc:chicken_thigh": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 528.6,
        "baseXp": 352.4
    },
    "sea2_mango_sticky": {
        "name": "mc:sea2_mango_sticky",
        "result": "mc:sea2_mango_sticky",
        "requiredLevel": 145,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_glutinous_rice": 1,
            "mc:mango": 1,
            "mc:coconut_milk": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 363.0,
        "baseXp": 242.0
    },
    "sea2_char_kway_teow": {
        "name": "mc:sea2_char_kway_teow",
        "result": "mc:sea2_char_kway_teow",
        "requiredLevel": 214,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:rice_noodle": 1,
            "mc:peeled_shrimp": 1,
            "mc:sausage": 1,
            "mc:bean_sprouts": 1,
            "mc:kecap_manis": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 528.6,
        "baseXp": 352.4
    },
    "sea2_kaya_toast": {
        "name": "mc:sea2_kaya_toast",
        "result": "mc:sea2_kaya_toast",
        "requiredLevel": 145,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:coconut_milk": 1,
            "minecraft:egg": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 363.0,
        "baseXp": 242.0
    },
    "me2_baba_ganoush": {
        "name": "mc:me2_baba_ganoush",
        "result": "mc:me2_baba_ganoush",
        "requiredLevel": 182,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:eggplant_slice": 2,
            "mc:sesame_paste": 1,
            "mc:lemon": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 451.8,
        "baseXp": 301.2
    },
    "me2_lahmacun": {
        "name": "mc:me2_lahmacun",
        "result": "mc:me2_lahmacun",
        "requiredLevel": 121,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:lamb": 1,
            "mc:tomato": 1,
            "mc:parsley": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 305.4,
        "baseXp": 203.6
    },
    "me2_mansaf": {
        "name": "mc:me2_mansaf",
        "result": "mc:me2_mansaf",
        "requiredLevel": 121,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lamb": 1,
            "mc:yogurt": 1,
            "mc:rice_polished": 1,
            "mc:almond": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 305.4,
        "baseXp": 203.6
    },
    "me2_kabsa": {
        "name": "mc:me2_kabsa",
        "result": "mc:me2_kabsa",
        "requiredLevel": 144,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:rice_polished": 1,
            "mc:tomato": 1,
            "mc:cardamom": 1,
            "mc:raisin": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "latam2_burrito_bean": {
        "name": "mc:latam2_burrito_bean",
        "result": "mc:latam2_burrito_bean",
        "requiredLevel": 208,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tortilla": 1,
            "mc:lentils": 1,
            "mc:cheese": 1,
            "mc:cooked_rice": 1,
            "mc:salsa": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 514.2,
        "baseXp": 342.8
    },
    "latam2_chilaquiles": {
        "name": "mc:latam2_chilaquiles",
        "result": "mc:latam2_chilaquiles",
        "requiredLevel": 229,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tortilla_chips": 1,
            "mc:salsa": 1,
            "minecraft:egg": 1,
            "mc:sour_cream": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 564.6,
        "baseXp": 376.4
    },
    "latam2_elote": {
        "name": "mc:latam2_elote",
        "result": "mc:latam2_elote",
        "requiredLevel": 132,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:mayonnaise": 1,
            "mc:cheese": 1,
            "mc:chili_powder": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "latam2_aji_de_gallina": {
        "name": "mc:latam2_aji_de_gallina",
        "result": "mc:latam2_aji_de_gallina",
        "requiredLevel": 153,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:chili_powder": 1,
            "minecraft:milk_bucket": 1,
            "mc:chopped_walnuts": 1,
            "mc:cooked_rice": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 382.2,
        "baseXp": 254.8
    },
    "latam2_asado": {
        "name": "mc:latam2_asado",
        "result": "mc:latam2_asado",
        "requiredLevel": 178,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:beef_short_rib": 1,
            "mc:sausage": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 442.2,
        "baseXp": 294.8
    },
    "latam2_ropa_vieja": {
        "name": "mc:latam2_ropa_vieja",
        "result": "mc:latam2_ropa_vieja",
        "requiredLevel": 132,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:tomato_sauce": 1,
            "mc:bell_pepper_slice": 1,
            "mc:cooked_rice": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "latam2_jerk_chicken": {
        "name": "mc:latam2_jerk_chicken",
        "result": "mc:latam2_jerk_chicken",
        "requiredLevel": 153,
        "needHeat": [
            140,
            165
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:chili_powder": 1,
            "mc:cinnamon_powder": 1,
            "mc:lime": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 382.2,
        "baseXp": 254.8
    },
    "popcorn_salt": {
        "name": "mc:popcorn_salt",
        "result": {
            "id": "mc:popcorn_salt",
            "count": 3
        },
        "requiredLevel": 28,
        "needHeat": [
            160,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 82.2,
        "baseXp": 54.8
    },
    "popcorn_butter_shoyu": {
        "name": "mc:popcorn_butter_shoyu",
        "result": {
            "id": "mc:popcorn_butter_shoyu",
            "count": 3
        },
        "requiredLevel": 35,
        "needHeat": [
            160,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:food_oil": 1,
            "mc:butter": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 99.0,
        "baseXp": 66.0
    },
    "popcorn_caramel": {
        "name": "mc:popcorn_caramel",
        "result": {
            "id": "mc:popcorn_caramel",
            "count": 3
        },
        "requiredLevel": 107,
        "needHeat": [
            160,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:food_oil": 1,
            "mc:caramel_sauce": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 271.8,
        "baseXp": 181.2
    },
    "popcorn_cheese": {
        "name": "mc:popcorn_cheese",
        "result": {
            "id": "mc:popcorn_cheese",
            "count": 3
        },
        "requiredLevel": 28,
        "needHeat": [
            160,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:food_oil": 1,
            "mc:cheese": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 82.2,
        "baseXp": 54.8
    },
    "popcorn_curry": {
        "name": "mc:popcorn_curry",
        "result": {
            "id": "mc:popcorn_curry",
            "count": 3
        },
        "requiredLevel": 107,
        "needHeat": [
            160,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:food_oil": 1,
            "mc:curry_powder": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 271.8,
        "baseXp": 181.2
    },
    "popcorn_nori_shio": {
        "name": "mc:popcorn_nori_shio",
        "result": {
            "id": "mc:popcorn_nori_shio",
            "count": 3
        },
        "requiredLevel": 75,
        "needHeat": [
            160,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:food_oil": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 195.0,
        "baseXp": 130.0
    },
    "popcorn_chili": {
        "name": "mc:popcorn_chili",
        "result": {
            "id": "mc:popcorn_chili",
            "count": 3
        },
        "requiredLevel": 57,
        "needHeat": [
            160,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:food_oil": 1,
            "mc:chili_powder": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 151.8,
        "baseXp": 101.2
    },
    "popcorn_honey_butter": {
        "name": "mc:popcorn_honey_butter",
        "result": {
            "id": "mc:popcorn_honey_butter",
            "count": 3
        },
        "requiredLevel": 35,
        "needHeat": [
            160,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:food_oil": 1,
            "minecraft:honey_bottle": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 99.0,
        "baseXp": 66.0
    },
    "popcorn_matcha": {
        "name": "mc:popcorn_matcha",
        "result": {
            "id": "mc:popcorn_matcha",
            "count": 3
        },
        "requiredLevel": 75,
        "needHeat": [
            160,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:food_oil": 1,
            "mc:matcha": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 195.0,
        "baseXp": 130.0
    },
    "popcorn_choco": {
        "name": "mc:popcorn_choco",
        "result": {
            "id": "mc:popcorn_choco",
            "count": 3
        },
        "requiredLevel": 57,
        "needHeat": [
            160,
            165
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:food_oil": 1,
            "mc:cocoa_paste": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 151.8,
        "baseXp": 101.2
    },
    "popcorn_cinnamon": {
        "name": "mc:popcorn_cinnamon",
        "result": {
            "id": "mc:popcorn_cinnamon",
            "count": 3
        },
        "requiredLevel": 75,
        "needHeat": [
            160,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:food_oil": 1,
            "mc:cinnamon_powder": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 195.0,
        "baseXp": 130.0
    },
    "nuts_salt": {
        "name": "mc:nuts_salt",
        "result": {
            "id": "mc:nuts_salt",
            "count": 3
        },
        "requiredLevel": 34,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:almond": 1,
            "mc:walnut": 1,
            "mc:peanut": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "nuts_caramel": {
        "name": "mc:nuts_caramel",
        "result": {
            "id": "mc:nuts_caramel",
            "count": 3
        },
        "requiredLevel": 126,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:almond": 1,
            "mc:walnut": 1,
            "mc:peanut": 1,
            "mc:caramel_sauce": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 317.4,
        "baseXp": 211.6
    },
    "nuts_wasabi": {
        "name": "mc:nuts_wasabi",
        "result": {
            "id": "mc:nuts_wasabi",
            "count": 3
        },
        "requiredLevel": 91,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:almond": 1,
            "mc:walnut": 1,
            "mc:peanut": 1,
            "mc:grated_wasabi": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "nuts_chili": {
        "name": "mc:nuts_chili",
        "result": {
            "id": "mc:nuts_chili",
            "count": 3
        },
        "requiredLevel": 75,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:almond": 1,
            "mc:walnut": 1,
            "mc:peanut": 1,
            "mc:chili_powder": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 195.0,
        "baseXp": 130.0
    },
    "nuts_honey_butter": {
        "name": "mc:nuts_honey_butter",
        "result": {
            "id": "mc:nuts_honey_butter",
            "count": 3
        },
        "requiredLevel": 44,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:almond": 1,
            "mc:walnut": 1,
            "mc:peanut": 1,
            "minecraft:honey_bottle": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 120.6,
        "baseXp": 80.4
    },
    "nuts_choco": {
        "name": "mc:nuts_choco",
        "result": {
            "id": "mc:nuts_choco",
            "count": 3
        },
        "requiredLevel": 75,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:almond": 1,
            "mc:walnut": 1,
            "mc:peanut": 1,
            "mc:cocoa_paste": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 195.0,
        "baseXp": 130.0
    },
    "nuts_cinnamon": {
        "name": "mc:nuts_cinnamon",
        "result": {
            "id": "mc:nuts_cinnamon",
            "count": 3
        },
        "requiredLevel": 91,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:almond": 1,
            "mc:walnut": 1,
            "mc:peanut": 1,
            "mc:cinnamon_powder": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "nuts_smoked": {
        "name": "mc:nuts_smoked",
        "result": {
            "id": "mc:nuts_smoked",
            "count": 3
        },
        "requiredLevel": 44,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:almond": 1,
            "mc:walnut": 1,
            "mc:peanut": 1,
            "minecraft:charcoal": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 120.6,
        "baseXp": 80.4
    },
    "nuts_soy": {
        "name": "mc:nuts_soy",
        "result": {
            "id": "mc:nuts_soy",
            "count": 3
        },
        "requiredLevel": 35,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:almond": 1,
            "mc:walnut": 1,
            "mc:peanut": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 99.0,
        "baseXp": 66.0
    }
    // Food catalog end
};
