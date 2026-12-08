export const FryStewRecipes = {
    /* ===== 初級レシピ (Lv 1-10) ===== */
    "fried_potato": {
        name: "minecraft:baked_potato",
        requiredLevel: 1,
        needTemp: [160, 180],
        baseActions: 8,
        ingredients: {
            "minecraft:potato": 3,
            "mc:food_oil": 2,
        },
        coatings: {
            "mc:flour": 2
        },
        maxCoatings: 1,
        result: "minecraft:baked_potato",
        baseMoney: 0.5,
        baseXp: 10
    },
    // Food catalog start
    "aburaage": {
        "name": "mc:aburaage",
        "result": {
            "id": "mc:aburaage",
            "count": 2
        },
        "requiredLevel": 113,
        "needTemp": [
            110,
            130
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:tofu": 1,
            "mc:food_oil": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 286.2,
        "baseXp": 190.8
    },
    "atsuage": {
        "name": "mc:atsuage",
        "result": "mc:atsuage",
        "requiredLevel": 89,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:tofu": 1,
            "mc:food_oil": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 228.6,
        "baseXp": 152.4
    },
    "satsuma_age": {
        "name": "mc:satsuma_age",
        "result": {
            "id": "mc:satsuma_age",
            "count": 2
        },
        "requiredLevel": 188,
        "needTemp": [
            160,
            175
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:fish_paste": 1,
            "mc:food_oil": 1,
            "mc:carrot_mizin": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 466.2,
        "baseXp": 310.8
    },
    "tortilla_chips": {
        "name": "mc:tortilla_chips",
        "result": {
            "id": "mc:tortilla_chips",
            "count": 3
        },
        "requiredLevel": 109,
        "needTemp": [
            170,
            185
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:corn_tortilla": 1,
            "mc:food_oil": 1,
            "mc:salt": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 276.6,
        "baseXp": 184.4
    },
    "prawn_crackers": {
        "name": "mc:prawn_crackers",
        "result": {
            "id": "mc:prawn_crackers",
            "count": 4
        },
        "requiredLevel": 176,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:peeled_shrimp": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 437.4,
        "baseXp": 291.6
    },
    "karaage": {
        "name": "mc:karaage",
        "result": {
            "id": "mc:karaage",
            "count": 3
        },
        "requiredLevel": 152,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:potato_starch": 1,
            "mc:syoyu": 1,
            "mc:grated_ginger": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:garlic_mizin": 1,
            "mc:lemon": 1
        },
        "maxCoatings": 2,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "tebasaki": {
        "name": "mc:tebasaki",
        "result": {
            "id": "mc:tebasaki",
            "count": 2
        },
        "requiredLevel": 185,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_wing": 2,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:roasted_sesame": 1,
            "mc:pepper": 1
        },
        "maxCoatings": 2,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "chicken_nanban": {
        "name": "mc:chicken_nanban",
        "result": {
            "id": "mc:chicken_nanban",
            "count": 2
        },
        "requiredLevel": 168,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:egg_beaten": 1,
            "mc:flour": 1,
            "mc:food_oil": 1,
            "mc:sweet_vinegar": 1,
            "mc:tartar_sauce": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 1,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "tonkatsu": {
        "name": "mc:tonkatsu",
        "result": {
            "id": "mc:tonkatsu",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1,
            "mc:cabbage_shredded": 1,
            "mc:karashi": 1
        },
        "maxCoatings": 3,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "hirekatsu": {
        "name": "mc:hirekatsu",
        "result": {
            "id": "mc:hirekatsu",
            "count": 2
        },
        "requiredLevel": 168,
        "needTemp": [
            165,
            175
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_sasami": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1,
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 2,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "menchi_katsu": {
        "name": "mc:menchi_katsu",
        "result": {
            "id": "mc:menchi_katsu",
            "count": 2
        },
        "requiredLevel": 116,
        "needTemp": [
            165,
            175
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:mixed_minced": 1,
            "mc:onion_mizin": 1,
            "mc:breadcrumbs": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1,
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 2,
        "baseMoney": 293.4,
        "baseXp": 195.6
    },
    "croquette": {
        "name": "mc:croquette",
        "result": {
            "id": "mc:croquette",
            "count": 3
        },
        "requiredLevel": 168,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:mashed_potato": 1,
            "mc:beef_minced_meat": 1,
            "mc:onion_mizin": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1,
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 2,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "kabocha_korokke": {
        "name": "mc:kabocha_korokke",
        "result": {
            "id": "mc:kabocha_korokke",
            "count": 3
        },
        "requiredLevel": 182,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pumpkin_dice": 2,
            "mc:butter": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 1,
        "baseMoney": 451.8,
        "baseXp": 301.2
    },
    "cream_korokke": {
        "name": "mc:cream_korokke",
        "result": {
            "id": "mc:cream_korokke",
            "count": 3
        },
        "requiredLevel": 211,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:bechamel": 1,
            "mc:crab_meat": 1,
            "mc:breadcrumbs": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 1,
        "baseMoney": 521.4,
        "baseXp": 347.6
    },
    "ebi_mayo": {
        "name": "mc:ebi_mayo",
        "result": {
            "id": "mc:ebi_mayo",
            "count": 2
        },
        "requiredLevel": 209,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:peeled_shrimp": 2,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:mayonnaise": 1,
            "mc:condensed_milk": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lettuce_leaf": 1
        },
        "maxCoatings": 1,
        "baseMoney": 516.6,
        "baseXp": 344.4
    },
    "ebi_fry": {
        "name": "mc:ebi_fry",
        "result": {
            "id": "mc:ebi_fry",
            "count": 2
        },
        "requiredLevel": 168,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:shrimp": 2,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:cabbage_shredded": 1,
            "mc:lemon": 1
        },
        "maxCoatings": 3,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "aji_fry": {
        "name": "mc:aji_fry",
        "result": {
            "id": "mc:aji_fry",
            "count": 2
        },
        "requiredLevel": 168,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:horse_mackerel": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1,
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 2,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "kaki_fry": {
        "name": "mc:kaki_fry",
        "result": {
            "id": "mc:kaki_fry",
            "count": 2
        },
        "requiredLevel": 197,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:oyster": 3,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:lemon": 1
        },
        "maxCoatings": 2,
        "baseMoney": 487.8,
        "baseXp": 325.2
    },
    "aji_nanbanzuke": {
        "name": "mc:aji_nanbanzuke",
        "result": {
            "id": "mc:aji_nanbanzuke",
            "count": 2
        },
        "requiredLevel": 244,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:horse_mackerel": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:sweet_vinegar": 1,
            "mc:onion_slice": 1,
            "mc:carrot_julienne": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:chili_pepper": 1
        },
        "maxCoatings": 1,
        "baseMoney": 600.6,
        "baseXp": 400.4
    },
    "agedashi_tofu": {
        "name": "mc:agedashi_tofu",
        "result": {
            "id": "mc:agedashi_tofu",
            "count": 2
        },
        "requiredLevel": 199,
        "needTemp": [
            170,
            185
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tofu": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "coatings": {
            "mc:daikon_grated": 1,
            "mc:green_onion": 1
        },
        "maxCoatings": 2,
        "baseMoney": 492.6,
        "baseXp": 328.4
    },
    "nankotsu": {
        "name": "mc:nankotsu",
        "result": {
            "id": "mc:nankotsu",
            "count": 2
        },
        "requiredLevel": 152,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:chicken": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1
        },
        "maxCoatings": 1,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "kushikatsu": {
        "name": "mc:kushikatsu",
        "result": {
            "id": "mc:kushikatsu",
            "count": 2
        },
        "requiredLevel": 250,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:onion": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "minecraft:stick": 2
        },
        "coatings": {
            "mc:worcestershire_sauce": 1,
            "mc:cabbage": 1
        },
        "maxCoatings": 2,
        "baseMoney": 615.0,
        "baseXp": 410.0
    },
    "oita_toriten": {
        "name": "mc:oita_toriten",
        "result": {
            "id": "mc:oita_toriten",
            "count": 2
        },
        "requiredLevel": 212,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:ponzu": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:karashi": 1
        },
        "maxCoatings": 1,
        "baseMoney": 523.8,
        "baseXp": 349.2
    },
    "sata_andagi": {
        "name": "mc:sata_andagi",
        "result": {
            "id": "mc:sata_andagi",
            "count": 4
        },
        "requiredLevel": 146,
        "needTemp": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "mc:brown_sugar": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "karashi_renkon": {
        "name": "mc:karashi_renkon",
        "result": {
            "id": "mc:karashi_renkon",
            "count": 3
        },
        "requiredLevel": 186,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:lotus_root": 1,
            "mc:karashi": 1,
            "mc:miso": 1,
            "mc:flour": 1,
            "mc:turmeric_powder": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "miso_katsu": {
        "name": "mc:miso_katsu",
        "result": "mc:miso_katsu",
        "requiredLevel": 168,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:sweet_miso": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 1,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "tebasaki_nagoya": {
        "name": "mc:tebasaki_nagoya",
        "result": {
            "id": "mc:tebasaki_nagoya",
            "count": 2
        },
        "requiredLevel": 223,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_wing": 2,
            "mc:food_oil": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:roasted_sesame": 1
        },
        "maxCoatings": 1,
        "baseMoney": 550.2,
        "baseXp": 366.8
    },
    "zangi": {
        "name": "mc:zangi",
        "result": {
            "id": "mc:zangi",
            "count": 2
        },
        "requiredLevel": 156,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:syoyu": 1,
            "mc:garlic": 1,
            "mc:grated_ginger": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1
        },
        "maxCoatings": 1,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "doughnut": {
        "name": "mc:doughnut",
        "result": {
            "id": "mc:doughnut",
            "count": 3
        },
        "requiredLevel": 108,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:doughnut_dough": 1,
            "mc:food_oil": 1
        },
        "coatings": {
            "minecraft:sugar": 1,
            "mc:chocolate_ganache": 1
        },
        "maxCoatings": 2,
        "baseMoney": 274.2,
        "baseXp": 182.8
    },
    "fried_potato_dish": {
        "name": "mc:fried_potato",
        "result": {
            "id": "mc:fried_potato",
            "count": 2
        },
        "requiredLevel": 122,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 9,
        "ingredients": {
            "minecraft:potato": 2,
            "mc:food_oil": 1,
            "mc:salt": 1
        },
        "coatings": {
            "mc:tomato_catsup": 1
        },
        "maxCoatings": 1,
        "baseMoney": 307.8,
        "baseXp": 205.2
    },
    "lotus_root_tempura": {
        "name": "mc:lotus_root_tempura",
        "result": {
            "id": "mc:lotus_root_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lotus_root_slice": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "shrimp_tempra": {
        "name": "mc:shrimp_tempra",
        "result": {
            "id": "mc:shrimp_tempra",
            "count": 2
        },
        "requiredLevel": 87,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:peeled_shrimp": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1
        },
        "maxCoatings": 1,
        "baseMoney": 223.8,
        "baseXp": 149.2
    },
    "squid_tempra": {
        "name": "mc:squid_tempra",
        "result": {
            "id": "mc:squid_tempra",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:squid_rings": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:lemon": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "sesame_dango": {
        "name": "mc:sesame_dango",
        "result": {
            "id": "mc:sesame_dango",
            "count": 3
        },
        "requiredLevel": 152,
        "needTemp": [
            150,
            170
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shiratamako": 1,
            "mc:koshian": 1,
            "mc:roasted_sesame": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "minecraft:sugar": 1
        },
        "maxCoatings": 1,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "fish_burger": {
        "name": "mc:fish_burger",
        "result": "mc:fish_burger",
        "requiredLevel": 240,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:buns": 1,
            "mc:white_fish_fillet": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:tartar_sauce": 1,
            "minecraft:paper": 1
        },
        "coatings": {
            "mc:cheese": 1
        },
        "maxCoatings": 1,
        "baseMoney": 591.0,
        "baseXp": 394.0
    },
    "fried_chicken_burger": {
        "name": "mc:fried_chicken_burger",
        "result": "mc:fried_chicken_burger",
        "requiredLevel": 261,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:buns": 1,
            "mc:fried_chicken_fillet": 1,
            "mc:food_oil": 1,
            "mc:lettuce_leaf": 1,
            "mc:mayonnaise": 1,
            "minecraft:paper": 1
        },
        "coatings": {
            "mc:pepper": 1
        },
        "maxCoatings": 1,
        "baseMoney": 641.4,
        "baseXp": 427.6
    },
    "ebikatsu_burger": {
        "name": "mc:ebikatsu_burger",
        "result": "mc:ebikatsu_burger",
        "requiredLevel": 256,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:buns": 1,
            "mc:peeled_shrimp": 2,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:cabbage_shredded": 1,
            "minecraft:paper": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:okonomi_sauce": 1
        },
        "maxCoatings": 2,
        "baseMoney": 629.4,
        "baseXp": 419.6
    },
    "corn_dog": {
        "name": "mc:corn_dog",
        "result": "mc:corn_dog",
        "requiredLevel": 218,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sausage": 1,
            "mc:cornmeal": 1,
            "minecraft:egg": 1,
            "mc:food_oil": 1,
            "minecraft:stick": 2
        },
        "coatings": {
            "mc:tomato_catsup": 1,
            "mc:karashi": 1
        },
        "maxCoatings": 2,
        "baseMoney": 538.2,
        "baseXp": 358.8
    },
    "southern_fried_chicken": {
        "name": "mc:southern_fried_chicken",
        "result": {
            "id": "mc:southern_fried_chicken",
            "count": 2
        },
        "requiredLevel": 222,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:chicken": 1,
            "mc:flour": 1,
            "minecraft:milk_bucket": 1,
            "mc:food_oil": 1,
            "mc:pepper": 1
        },
        "coatings": {
            "mc:chili_powder": 1,
            "mc:garlic_mizin": 1
        },
        "maxCoatings": 2,
        "baseMoney": 547.8,
        "baseXp": 365.2
    },
    "buffalo_wings": {
        "name": "mc:buffalo_wings",
        "result": {
            "id": "mc:buffalo_wings",
            "count": 2
        },
        "requiredLevel": 228,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_wing": 2,
            "mc:food_oil": 1,
            "mc:chili_oil": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:celery": 1,
            "mc:blue_cheese_dip": 1
        },
        "maxCoatings": 2,
        "baseMoney": 562.2,
        "baseXp": 374.8
    },
    "onion_rings": {
        "name": "mc:onion_rings",
        "result": {
            "id": "mc:onion_rings",
            "count": 2
        },
        "requiredLevel": 193,
        "needTemp": [
            170,
            185
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:onion": 1,
            "mc:flour": 1,
            "minecraft:egg": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1
        },
        "coatings": {
            "mc:tomato_catsup": 1
        },
        "maxCoatings": 1,
        "baseMoney": 478.2,
        "baseXp": 318.8
    },
    "tai_tempura": {
        "name": "mc:tai_tempura",
        "result": {
            "id": "mc:tai_tempura",
            "count": 2
        },
        "requiredLevel": 156,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tai": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "tai_karaage": {
        "name": "mc:tai_karaage",
        "result": {
            "id": "mc:tai_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tai": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "buri_fry": {
        "name": "mc:buri_fry",
        "result": {
            "id": "mc:buri_fry",
            "count": 2
        },
        "requiredLevel": 227,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:buri": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 2,
        "baseMoney": 559.8,
        "baseXp": 373.2
    },
    "mackerel_nanbanzuke": {
        "name": "mc:mackerel_nanbanzuke",
        "result": {
            "id": "mc:mackerel_nanbanzuke",
            "count": 2
        },
        "requiredLevel": 220,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:mackerel": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:sweet_vinegar": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:carrot_julienne": 1,
            "mc:chili_pepper": 1
        },
        "maxCoatings": 2,
        "baseMoney": 543.0,
        "baseXp": 362.0
    },
    "mackerel_karaage": {
        "name": "mc:mackerel_karaage",
        "result": {
            "id": "mc:mackerel_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mackerel": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "mackerel_escabeche": {
        "name": "mc:mackerel_escabeche",
        "result": {
            "id": "mc:mackerel_escabeche",
            "count": 2
        },
        "requiredLevel": 234,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:mackerel": 1,
            "mc:flour": 1,
            "mc:food_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:onion_slice": 1,
            "mc:carrot_julienne": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:bell_pepper_slice": 1
        },
        "maxCoatings": 1,
        "baseMoney": 576.6,
        "baseXp": 384.4
    },
    "horse_mackerel_karaage": {
        "name": "mc:horse_mackerel_karaage",
        "result": {
            "id": "mc:horse_mackerel_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:horse_mackerel": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "horse_mackerel_fishcake": {
        "name": "mc:horse_mackerel_fishcake",
        "result": {
            "id": "mc:horse_mackerel_fishcake",
            "count": 3
        },
        "requiredLevel": 161,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:horse_mackerel": 1,
            "mc:potato_starch": 1,
            "minecraft:carrot": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:grated_ginger": 1
        },
        "maxCoatings": 1,
        "baseMoney": 401.4,
        "baseXp": 267.6
    },
    "horse_mackerel_escabeche": {
        "name": "mc:horse_mackerel_escabeche",
        "result": {
            "id": "mc:horse_mackerel_escabeche",
            "count": 2
        },
        "requiredLevel": 234,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:horse_mackerel": 1,
            "mc:flour": 1,
            "mc:food_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:onion_slice": 1,
            "mc:carrot_julienne": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:bell_pepper_slice": 1
        },
        "maxCoatings": 1,
        "baseMoney": 576.6,
        "baseXp": 384.4
    },
    "sardine_karaage": {
        "name": "mc:sardine_karaage",
        "result": {
            "id": "mc:sardine_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sardine": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "sardine_fry": {
        "name": "mc:sardine_fry",
        "result": {
            "id": "mc:sardine_fry",
            "count": 2
        },
        "requiredLevel": 227,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:sardine": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 2,
        "baseMoney": 559.8,
        "baseXp": 373.2
    },
    "sardine_escabeche": {
        "name": "mc:sardine_escabeche",
        "result": {
            "id": "mc:sardine_escabeche",
            "count": 2
        },
        "requiredLevel": 234,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:sardine": 1,
            "mc:flour": 1,
            "mc:food_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:onion_slice": 1,
            "mc:carrot_julienne": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:bell_pepper_slice": 1
        },
        "maxCoatings": 1,
        "baseMoney": 576.6,
        "baseXp": 384.4
    },
    "sardine_fishcake": {
        "name": "mc:sardine_fishcake",
        "result": {
            "id": "mc:sardine_fishcake",
            "count": 3
        },
        "requiredLevel": 161,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sardine": 1,
            "mc:potato_starch": 1,
            "minecraft:carrot": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:grated_ginger": 1
        },
        "maxCoatings": 1,
        "baseMoney": 401.4,
        "baseXp": 267.6
    },
    "atka_mackerel_fry": {
        "name": "mc:atka_mackerel_fry",
        "result": {
            "id": "mc:atka_mackerel_fry",
            "count": 2
        },
        "requiredLevel": 227,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:atka_mackerel": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 2,
        "baseMoney": 559.8,
        "baseXp": 373.2
    },
    "hairtail_karaage": {
        "name": "mc:hairtail_karaage",
        "result": {
            "id": "mc:hairtail_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:hairtail": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "hairtail_tempura": {
        "name": "mc:hairtail_tempura",
        "result": {
            "id": "mc:hairtail_tempura",
            "count": 2
        },
        "requiredLevel": 156,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:hairtail": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "flounder_karaage": {
        "name": "mc:flounder_karaage",
        "result": {
            "id": "mc:flounder_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flounder": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "flounder_tempura": {
        "name": "mc:flounder_tempura",
        "result": {
            "id": "mc:flounder_tempura",
            "count": 2
        },
        "requiredLevel": 156,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flounder": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "sea_bass_karaage": {
        "name": "mc:sea_bass_karaage",
        "result": {
            "id": "mc:sea_bass_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sea_bass": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "sea_bass_tempura": {
        "name": "mc:sea_bass_tempura",
        "result": {
            "id": "mc:sea_bass_tempura",
            "count": 2
        },
        "requiredLevel": 156,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sea_bass": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "sea_bass_fry": {
        "name": "mc:sea_bass_fry",
        "result": {
            "id": "mc:sea_bass_fry",
            "count": 2
        },
        "requiredLevel": 227,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:sea_bass": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 2,
        "baseMoney": 559.8,
        "baseXp": 373.2
    },
    "sea_bass_fish_tacos": {
        "name": "mc:sea_bass_fish_tacos",
        "result": {
            "id": "mc:sea_bass_fish_tacos",
            "count": 2
        },
        "requiredLevel": 233,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:sea_bass": 1,
            "mc:corn_tortilla": 1,
            "mc:cabbage_shredded": 1,
            "mc:flour": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salsa": 1,
            "mc:lime": 1,
            "mc:sour_cream": 1
        },
        "maxCoatings": 3,
        "baseMoney": 574.2,
        "baseXp": 382.8
    },
    "rockfish_karaage": {
        "name": "mc:rockfish_karaage",
        "result": {
            "id": "mc:rockfish_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:rockfish": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "scorpionfish_karaage": {
        "name": "mc:scorpionfish_karaage",
        "result": {
            "id": "mc:scorpionfish_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:scorpionfish": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "conger_eel_tempura": {
        "name": "mc:conger_eel_tempura",
        "result": {
            "id": "mc:conger_eel_tempura",
            "count": 2
        },
        "requiredLevel": 156,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:conger_eel": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "conger_eel_kakiage_don": {
        "name": "mc:conger_eel_kakiage_don",
        "result": "mc:conger_eel_kakiage_don",
        "requiredLevel": 265,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:conger_eel": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 651.0,
        "baseXp": 434.0
    },
    "ayu_tempura": {
        "name": "mc:ayu_tempura",
        "result": {
            "id": "mc:ayu_tempura",
            "count": 2
        },
        "requiredLevel": 156,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:ayu": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "yamame_trout_karaage": {
        "name": "mc:yamame_trout_karaage",
        "result": {
            "id": "mc:yamame_trout_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:yamame_trout": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "rainbow_trout_fry": {
        "name": "mc:rainbow_trout_fry",
        "result": {
            "id": "mc:rainbow_trout_fry",
            "count": 2
        },
        "requiredLevel": 227,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:rainbow_trout": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 2,
        "baseMoney": 559.8,
        "baseXp": 373.2
    },
    "cherry_salmon_fry": {
        "name": "mc:cherry_salmon_fry",
        "result": {
            "id": "mc:cherry_salmon_fry",
            "count": 2
        },
        "requiredLevel": 227,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cherry_salmon": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 2,
        "baseMoney": 559.8,
        "baseXp": 373.2
    },
    "pollock_fry": {
        "name": "mc:pollock_fry",
        "result": {
            "id": "mc:pollock_fry",
            "count": 2
        },
        "requiredLevel": 227,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pollock": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 2,
        "baseMoney": 559.8,
        "baseXp": 373.2
    },
    "pollock_fish_and_chips": {
        "name": "mc:pollock_fish_and_chips",
        "result": "mc:pollock_fish_and_chips",
        "requiredLevel": 244,
        "needTemp": [
            170,
            185
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pollock": 1,
            "mc:flour": 1,
            "mc:beer": 1,
            "minecraft:potato": 2,
            "mc:food_oil": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:lemon": 1
        },
        "maxCoatings": 2,
        "baseMoney": 600.6,
        "baseXp": 400.4
    },
    "pollock_fishcake": {
        "name": "mc:pollock_fishcake",
        "result": {
            "id": "mc:pollock_fishcake",
            "count": 3
        },
        "requiredLevel": 161,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pollock": 1,
            "mc:potato_starch": 1,
            "minecraft:carrot": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:grated_ginger": 1
        },
        "maxCoatings": 1,
        "baseMoney": 401.4,
        "baseXp": 267.6
    },
    "pollock_karaage": {
        "name": "mc:pollock_karaage",
        "result": {
            "id": "mc:pollock_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pollock": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "pollock_fish_tacos": {
        "name": "mc:pollock_fish_tacos",
        "result": {
            "id": "mc:pollock_fish_tacos",
            "count": 2
        },
        "requiredLevel": 233,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pollock": 1,
            "mc:corn_tortilla": 1,
            "mc:cabbage_shredded": 1,
            "mc:flour": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salsa": 1,
            "mc:lime": 1,
            "mc:sour_cream": 1
        },
        "maxCoatings": 3,
        "baseMoney": 574.2,
        "baseXp": 382.8
    },
    "herring_escabeche": {
        "name": "mc:herring_escabeche",
        "result": {
            "id": "mc:herring_escabeche",
            "count": 2
        },
        "requiredLevel": 234,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:herring": 1,
            "mc:flour": 1,
            "mc:food_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:onion_slice": 1,
            "mc:carrot_julienne": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:bell_pepper_slice": 1
        },
        "maxCoatings": 1,
        "baseMoney": 576.6,
        "baseXp": 384.4
    },
    "anchovy_karaage": {
        "name": "mc:anchovy_karaage",
        "result": {
            "id": "mc:anchovy_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:anchovy": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "anchovy_escabeche": {
        "name": "mc:anchovy_escabeche",
        "result": {
            "id": "mc:anchovy_escabeche",
            "count": 2
        },
        "requiredLevel": 234,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:anchovy": 1,
            "mc:flour": 1,
            "mc:food_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:onion_slice": 1,
            "mc:carrot_julienne": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:bell_pepper_slice": 1
        },
        "maxCoatings": 1,
        "baseMoney": 576.6,
        "baseXp": 384.4
    },
    "anchovy_tempura": {
        "name": "mc:anchovy_tempura",
        "result": {
            "id": "mc:anchovy_tempura",
            "count": 2
        },
        "requiredLevel": 156,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:anchovy": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "capelin_fry": {
        "name": "mc:capelin_fry",
        "result": {
            "id": "mc:capelin_fry",
            "count": 2
        },
        "requiredLevel": 227,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:capelin": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 2,
        "baseMoney": 559.8,
        "baseXp": 373.2
    },
    "capelin_nanbanzuke": {
        "name": "mc:capelin_nanbanzuke",
        "result": {
            "id": "mc:capelin_nanbanzuke",
            "count": 2
        },
        "requiredLevel": 220,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:capelin": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:sweet_vinegar": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:carrot_julienne": 1,
            "mc:chili_pepper": 1
        },
        "maxCoatings": 2,
        "baseMoney": 543.0,
        "baseXp": 362.0
    },
    "capelin_tempura": {
        "name": "mc:capelin_tempura",
        "result": {
            "id": "mc:capelin_tempura",
            "count": 2
        },
        "requiredLevel": 156,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:capelin": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "filefish_karaage": {
        "name": "mc:filefish_karaage",
        "result": {
            "id": "mc:filefish_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:filefish": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "halfbeak_tempura": {
        "name": "mc:halfbeak_tempura",
        "result": {
            "id": "mc:halfbeak_tempura",
            "count": 2
        },
        "requiredLevel": 156,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:halfbeak": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "anglerfish_karaage": {
        "name": "mc:anglerfish_karaage",
        "result": {
            "id": "mc:anglerfish_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:anglerfish": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "blowfish_karaage": {
        "name": "mc:blowfish_karaage",
        "result": {
            "id": "mc:blowfish_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:blowfish": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "octopus_karaage": {
        "name": "mc:octopus_karaage",
        "result": {
            "id": "mc:octopus_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:octopus": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "octopus_tempura": {
        "name": "mc:octopus_tempura",
        "result": {
            "id": "mc:octopus_tempura",
            "count": 2
        },
        "requiredLevel": 156,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:octopus": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "shrimp_kakiage": {
        "name": "mc:shrimp_kakiage",
        "result": {
            "id": "mc:shrimp_kakiage",
            "count": 2
        },
        "requiredLevel": 176,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:shrimp": 1,
            "mc:onion_slice": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:mitsuba": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 437.4,
        "baseXp": 291.6
    },
    "shrimp_fish_tacos": {
        "name": "mc:shrimp_fish_tacos",
        "result": {
            "id": "mc:shrimp_fish_tacos",
            "count": 2
        },
        "requiredLevel": 233,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:shrimp": 1,
            "mc:corn_tortilla": 1,
            "mc:cabbage_shredded": 1,
            "mc:flour": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salsa": 1,
            "mc:lime": 1,
            "mc:sour_cream": 1
        },
        "maxCoatings": 3,
        "baseMoney": 574.2,
        "baseXp": 382.8
    },
    "shrimp_kakiage_don": {
        "name": "mc:shrimp_kakiage_don",
        "result": "mc:shrimp_kakiage_don",
        "requiredLevel": 265,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:shrimp": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 651.0,
        "baseXp": 434.0
    },
    "shrimp_karaage": {
        "name": "mc:shrimp_karaage",
        "result": {
            "id": "mc:shrimp_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shrimp": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "scallop_fried_oyster": {
        "name": "mc:scallop_fried_oyster",
        "result": {
            "id": "mc:scallop_fried_oyster",
            "count": 2
        },
        "requiredLevel": 227,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:scallop": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:lemon": 1
        },
        "maxCoatings": 2,
        "baseMoney": 559.8,
        "baseXp": 373.2
    },
    "scallop_kakiage_don": {
        "name": "mc:scallop_kakiage_don",
        "result": "mc:scallop_kakiage_don",
        "requiredLevel": 265,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:scallop": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 651.0,
        "baseXp": 434.0
    },
    "mantis_shrimp_tempura": {
        "name": "mc:mantis_shrimp_tempura",
        "result": {
            "id": "mc:mantis_shrimp_tempura",
            "count": 2
        },
        "requiredLevel": 156,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mantis_shrimp": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "swordfish_fry": {
        "name": "mc:swordfish_fry",
        "result": {
            "id": "mc:swordfish_fry",
            "count": 2
        },
        "requiredLevel": 227,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:swordfish": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 2,
        "baseMoney": 559.8,
        "baseXp": 373.2
    },
    "mahi_mahi_fry": {
        "name": "mc:mahi_mahi_fry",
        "result": {
            "id": "mc:mahi_mahi_fry",
            "count": 2
        },
        "requiredLevel": 227,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:mahi_mahi": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 2,
        "baseMoney": 559.8,
        "baseXp": 373.2
    },
    "mahi_mahi_fish_tacos": {
        "name": "mc:mahi_mahi_fish_tacos",
        "result": {
            "id": "mc:mahi_mahi_fish_tacos",
            "count": 2
        },
        "requiredLevel": 233,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:mahi_mahi": 1,
            "mc:corn_tortilla": 1,
            "mc:cabbage_shredded": 1,
            "mc:flour": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salsa": 1,
            "mc:lime": 1,
            "mc:sour_cream": 1
        },
        "maxCoatings": 3,
        "baseMoney": 574.2,
        "baseXp": 382.8
    },
    "snapper_fish_tacos": {
        "name": "mc:snapper_fish_tacos",
        "result": {
            "id": "mc:snapper_fish_tacos",
            "count": 2
        },
        "requiredLevel": 233,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:snapper": 1,
            "mc:corn_tortilla": 1,
            "mc:cabbage_shredded": 1,
            "mc:flour": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salsa": 1,
            "mc:lime": 1,
            "mc:sour_cream": 1
        },
        "maxCoatings": 3,
        "baseMoney": 574.2,
        "baseXp": 382.8
    },
    "catfish_fry": {
        "name": "mc:catfish_fry",
        "result": {
            "id": "mc:catfish_fry",
            "count": 2
        },
        "requiredLevel": 227,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:catfish": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 2,
        "baseMoney": 559.8,
        "baseXp": 373.2
    },
    "catfish_tempura": {
        "name": "mc:catfish_tempura",
        "result": {
            "id": "mc:catfish_tempura",
            "count": 2
        },
        "requiredLevel": 156,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:catfish": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "catfish_karaage": {
        "name": "mc:catfish_karaage",
        "result": {
            "id": "mc:catfish_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:catfish": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "tilapia_fry": {
        "name": "mc:tilapia_fry",
        "result": {
            "id": "mc:tilapia_fry",
            "count": 2
        },
        "requiredLevel": 227,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:tilapia": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 2,
        "baseMoney": 559.8,
        "baseXp": 373.2
    },
    "tilapia_fish_tacos": {
        "name": "mc:tilapia_fish_tacos",
        "result": {
            "id": "mc:tilapia_fish_tacos",
            "count": 2
        },
        "requiredLevel": 233,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:tilapia": 1,
            "mc:corn_tortilla": 1,
            "mc:cabbage_shredded": 1,
            "mc:flour": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salsa": 1,
            "mc:lime": 1,
            "mc:sour_cream": 1
        },
        "maxCoatings": 3,
        "baseMoney": 574.2,
        "baseXp": 382.8
    },
    "tilapia_karaage": {
        "name": "mc:tilapia_karaage",
        "result": {
            "id": "mc:tilapia_karaage",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tilapia": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:salt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "halibut_fish_and_chips": {
        "name": "mc:halibut_fish_and_chips",
        "result": "mc:halibut_fish_and_chips",
        "requiredLevel": 244,
        "needTemp": [
            170,
            185
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:halibut": 1,
            "mc:flour": 1,
            "mc:beer": 1,
            "minecraft:potato": 2,
            "mc:food_oil": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:lemon": 1
        },
        "maxCoatings": 2,
        "baseMoney": 600.6,
        "baseXp": 400.4
    },
    "haddock_fish_and_chips": {
        "name": "mc:haddock_fish_and_chips",
        "result": "mc:haddock_fish_and_chips",
        "requiredLevel": 244,
        "needTemp": [
            170,
            185
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:haddock": 1,
            "mc:flour": 1,
            "mc:beer": 1,
            "minecraft:potato": 2,
            "mc:food_oil": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:lemon": 1
        },
        "maxCoatings": 2,
        "baseMoney": 600.6,
        "baseXp": 400.4
    },
    "haddock_fishcake": {
        "name": "mc:haddock_fishcake",
        "result": {
            "id": "mc:haddock_fishcake",
            "count": 3
        },
        "requiredLevel": 161,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:haddock": 1,
            "mc:potato_starch": 1,
            "minecraft:carrot": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:grated_ginger": 1
        },
        "maxCoatings": 1,
        "baseMoney": 401.4,
        "baseXp": 267.6
    },
    "haddock_fry": {
        "name": "mc:haddock_fry",
        "result": {
            "id": "mc:haddock_fry",
            "count": 2
        },
        "requiredLevel": 227,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:haddock": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 2,
        "baseMoney": 559.8,
        "baseXp": 373.2
    },
    "barracuda_tempura": {
        "name": "mc:barracuda_tempura",
        "result": {
            "id": "mc:barracuda_tempura",
            "count": 2
        },
        "requiredLevel": 156,
        "needTemp": [
            170,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:barracuda": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "veg_onion_kakiage": {
        "name": "mc:veg_onion_kakiage",
        "result": {
            "id": "mc:veg_onion_kakiage",
            "count": 2
        },
        "requiredLevel": 152,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:onion": 1,
            "mc:onion_slice": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1
        },
        "maxCoatings": 1,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "veg_onion_fry": {
        "name": "mc:veg_onion_fry",
        "result": {
            "id": "mc:veg_onion_fry",
            "count": 2
        },
        "requiredLevel": 183,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:onion": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "veg_onion_nanbanzuke": {
        "name": "mc:veg_onion_nanbanzuke",
        "result": {
            "id": "mc:veg_onion_nanbanzuke",
            "count": 2
        },
        "requiredLevel": 186,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:onion": 1,
            "mc:sweet_vinegar": 1,
            "mc:onion_slice": 1,
            "mc:chili_pepper": 1,
            "mc:food_oil": 1,
            "minecraft:bowl": 1
        },
        "coatings": {
            "minecraft:carrot": 1
        },
        "maxCoatings": 1,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "veg_potato_fry": {
        "name": "mc:veg_potato_fry",
        "result": {
            "id": "mc:veg_potato_fry",
            "count": 2
        },
        "requiredLevel": 183,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "veg_potato_karaage": {
        "name": "mc:veg_potato_karaage",
        "result": {
            "id": "mc:veg_potato_karaage",
            "count": 2
        },
        "requiredLevel": 152,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1
        },
        "maxCoatings": 1,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "veg_potato_chips": {
        "name": "mc:veg_potato_chips",
        "result": {
            "id": "mc:veg_potato_chips",
            "count": 3
        },
        "requiredLevel": 90,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 231.0,
        "baseXp": 154.0
    },
    "veg_carrot_kakiage": {
        "name": "mc:veg_carrot_kakiage",
        "result": {
            "id": "mc:veg_carrot_kakiage",
            "count": 2
        },
        "requiredLevel": 152,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1
        },
        "maxCoatings": 1,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "veg_eggplant_agebitashi": {
        "name": "mc:veg_eggplant_agebitashi",
        "result": {
            "id": "mc:veg_eggplant_agebitashi",
            "count": 2
        },
        "requiredLevel": 152,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:eggplant": 1,
            "mc:food_oil": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "coatings": {
            "mc:grated_ginger": 1,
            "mc:green_onion": 1
        },
        "maxCoatings": 2,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "veg_eggplant_tempura": {
        "name": "mc:veg_eggplant_tempura",
        "result": {
            "id": "mc:veg_eggplant_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:eggplant": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_eggplant_frit": {
        "name": "mc:veg_eggplant_frit",
        "result": {
            "id": "mc:veg_eggplant_frit",
            "count": 2
        },
        "requiredLevel": 172,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:eggplant": 1,
            "mc:flour": 1,
            "mc:soda": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1
        },
        "maxCoatings": 1,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "veg_eggplant_nanbanzuke": {
        "name": "mc:veg_eggplant_nanbanzuke",
        "result": {
            "id": "mc:veg_eggplant_nanbanzuke",
            "count": 2
        },
        "requiredLevel": 186,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:eggplant": 1,
            "mc:sweet_vinegar": 1,
            "mc:onion_slice": 1,
            "mc:chili_pepper": 1,
            "mc:food_oil": 1,
            "minecraft:bowl": 1
        },
        "coatings": {
            "minecraft:carrot": 1
        },
        "maxCoatings": 1,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "veg_pumpkin_tempura": {
        "name": "mc:veg_pumpkin_tempura",
        "result": {
            "id": "mc:veg_pumpkin_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:pumpkin": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_pumpkin_fry": {
        "name": "mc:veg_pumpkin_fry",
        "result": {
            "id": "mc:veg_pumpkin_fry",
            "count": 2
        },
        "requiredLevel": 183,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:pumpkin": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "veg_pumpkin_frit": {
        "name": "mc:veg_pumpkin_frit",
        "result": {
            "id": "mc:veg_pumpkin_frit",
            "count": 2
        },
        "requiredLevel": 172,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:pumpkin": 1,
            "mc:flour": 1,
            "mc:soda": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1
        },
        "maxCoatings": 1,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "veg_pumpkin_chips": {
        "name": "mc:veg_pumpkin_chips",
        "result": {
            "id": "mc:veg_pumpkin_chips",
            "count": 3
        },
        "requiredLevel": 90,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:pumpkin": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 231.0,
        "baseXp": 154.0
    },
    "veg_corn_kakiage": {
        "name": "mc:veg_corn_kakiage",
        "result": {
            "id": "mc:veg_corn_kakiage",
            "count": 2
        },
        "requiredLevel": 152,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:onion_slice": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1
        },
        "maxCoatings": 1,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "veg_corn_tempura": {
        "name": "mc:veg_corn_tempura",
        "result": {
            "id": "mc:veg_corn_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_bell_pepper_agebitashi": {
        "name": "mc:veg_bell_pepper_agebitashi",
        "result": {
            "id": "mc:veg_bell_pepper_agebitashi",
            "count": 2
        },
        "requiredLevel": 152,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bell_pepper": 1,
            "mc:food_oil": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "coatings": {
            "mc:grated_ginger": 1,
            "mc:green_onion": 1
        },
        "maxCoatings": 2,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "veg_bell_pepper_tempura": {
        "name": "mc:veg_bell_pepper_tempura",
        "result": {
            "id": "mc:veg_bell_pepper_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bell_pepper": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_leek_tempura": {
        "name": "mc:veg_leek_tempura",
        "result": {
            "id": "mc:veg_leek_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:leek": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_burdock_tempura": {
        "name": "mc:veg_burdock_tempura",
        "result": {
            "id": "mc:veg_burdock_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:burdock": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_burdock_karaage": {
        "name": "mc:veg_burdock_karaage",
        "result": {
            "id": "mc:veg_burdock_karaage",
            "count": 2
        },
        "requiredLevel": 152,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:burdock": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1
        },
        "maxCoatings": 1,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "veg_burdock_chips": {
        "name": "mc:veg_burdock_chips",
        "result": {
            "id": "mc:veg_burdock_chips",
            "count": 3
        },
        "requiredLevel": 90,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:burdock": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 231.0,
        "baseXp": 154.0
    },
    "veg_lotus_karaage": {
        "name": "mc:veg_lotus_karaage",
        "result": {
            "id": "mc:veg_lotus_karaage",
            "count": 2
        },
        "requiredLevel": 152,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lotus_root": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1
        },
        "maxCoatings": 1,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "veg_lotus_chips": {
        "name": "mc:veg_lotus_chips",
        "result": {
            "id": "mc:veg_lotus_chips",
            "count": 3
        },
        "requiredLevel": 90,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:lotus_root": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 231.0,
        "baseXp": 154.0
    },
    "veg_asparagus_tempura": {
        "name": "mc:veg_asparagus_tempura",
        "result": {
            "id": "mc:veg_asparagus_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:asparagus": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_asparagus_fry": {
        "name": "mc:veg_asparagus_fry",
        "result": {
            "id": "mc:veg_asparagus_fry",
            "count": 2
        },
        "requiredLevel": 183,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:asparagus": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "veg_asparagus_frit": {
        "name": "mc:veg_asparagus_frit",
        "result": {
            "id": "mc:veg_asparagus_frit",
            "count": 2
        },
        "requiredLevel": 172,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:asparagus": 1,
            "mc:flour": 1,
            "mc:soda": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1
        },
        "maxCoatings": 1,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "veg_zucchini_tempura": {
        "name": "mc:veg_zucchini_tempura",
        "result": {
            "id": "mc:veg_zucchini_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:zucchini": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_zucchini_frit": {
        "name": "mc:veg_zucchini_frit",
        "result": {
            "id": "mc:veg_zucchini_frit",
            "count": 2
        },
        "requiredLevel": 172,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:zucchini": 1,
            "mc:flour": 1,
            "mc:soda": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1
        },
        "maxCoatings": 1,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "veg_zucchini_nanbanzuke": {
        "name": "mc:veg_zucchini_nanbanzuke",
        "result": {
            "id": "mc:veg_zucchini_nanbanzuke",
            "count": 2
        },
        "requiredLevel": 186,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:zucchini": 1,
            "mc:sweet_vinegar": 1,
            "mc:onion_slice": 1,
            "mc:chili_pepper": 1,
            "mc:food_oil": 1,
            "minecraft:bowl": 1
        },
        "coatings": {
            "minecraft:carrot": 1
        },
        "maxCoatings": 1,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "veg_broccoli_tempura": {
        "name": "mc:veg_broccoli_tempura",
        "result": {
            "id": "mc:veg_broccoli_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:broccoli": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_broccoli_frit": {
        "name": "mc:veg_broccoli_frit",
        "result": {
            "id": "mc:veg_broccoli_frit",
            "count": 2
        },
        "requiredLevel": 172,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:broccoli": 1,
            "mc:flour": 1,
            "mc:soda": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1
        },
        "maxCoatings": 1,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "veg_cauliflower_fry": {
        "name": "mc:veg_cauliflower_fry",
        "result": {
            "id": "mc:veg_cauliflower_fry",
            "count": 2
        },
        "requiredLevel": 183,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cauliflower": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "veg_cauliflower_karaage": {
        "name": "mc:veg_cauliflower_karaage",
        "result": {
            "id": "mc:veg_cauliflower_karaage",
            "count": 2
        },
        "requiredLevel": 152,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cauliflower": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1
        },
        "maxCoatings": 1,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "veg_cauliflower_frit": {
        "name": "mc:veg_cauliflower_frit",
        "result": {
            "id": "mc:veg_cauliflower_frit",
            "count": 2
        },
        "requiredLevel": 172,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cauliflower": 1,
            "mc:flour": 1,
            "mc:soda": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1
        },
        "maxCoatings": 1,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "veg_shungiku_tempura": {
        "name": "mc:veg_shungiku_tempura",
        "result": {
            "id": "mc:veg_shungiku_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shungiku": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_okra_tempura": {
        "name": "mc:veg_okra_tempura",
        "result": {
            "id": "mc:veg_okra_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:okra": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_green_beans_tempura": {
        "name": "mc:veg_green_beans_tempura",
        "result": {
            "id": "mc:veg_green_beans_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:green_beans": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_paprika_nanbanzuke": {
        "name": "mc:veg_paprika_nanbanzuke",
        "result": {
            "id": "mc:veg_paprika_nanbanzuke",
            "count": 2
        },
        "requiredLevel": 186,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:paprika": 1,
            "mc:sweet_vinegar": 1,
            "mc:onion_slice": 1,
            "mc:chili_pepper": 1,
            "mc:food_oil": 1,
            "minecraft:bowl": 1
        },
        "coatings": {
            "minecraft:carrot": 1
        },
        "maxCoatings": 1,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "veg_bitter_melon_tempura": {
        "name": "mc:veg_bitter_melon_tempura",
        "result": {
            "id": "mc:veg_bitter_melon_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bitter_melon": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_bitter_melon_karaage": {
        "name": "mc:veg_bitter_melon_karaage",
        "result": {
            "id": "mc:veg_bitter_melon_karaage",
            "count": 2
        },
        "requiredLevel": 152,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bitter_melon": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1
        },
        "maxCoatings": 1,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "veg_sweet_potato_tempura": {
        "name": "mc:veg_sweet_potato_tempura",
        "result": {
            "id": "mc:veg_sweet_potato_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sweet_potato": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_sweet_potato_fry": {
        "name": "mc:veg_sweet_potato_fry",
        "result": {
            "id": "mc:veg_sweet_potato_fry",
            "count": 2
        },
        "requiredLevel": 183,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sweet_potato": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "veg_sweet_potato_chips": {
        "name": "mc:veg_sweet_potato_chips",
        "result": {
            "id": "mc:veg_sweet_potato_chips",
            "count": 3
        },
        "requiredLevel": 90,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sweet_potato": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 231.0,
        "baseXp": 154.0
    },
    "veg_taro_karaage": {
        "name": "mc:veg_taro_karaage",
        "result": {
            "id": "mc:veg_taro_karaage",
            "count": 2
        },
        "requiredLevel": 152,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:taro": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1
        },
        "maxCoatings": 1,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "veg_nagaimo_tempura": {
        "name": "mc:veg_nagaimo_tempura",
        "result": {
            "id": "mc:veg_nagaimo_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:nagaimo": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_nagaimo_karaage": {
        "name": "mc:veg_nagaimo_karaage",
        "result": {
            "id": "mc:veg_nagaimo_karaage",
            "count": 2
        },
        "requiredLevel": 152,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:nagaimo": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1
        },
        "maxCoatings": 1,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "veg_shiitake_tempura": {
        "name": "mc:veg_shiitake_tempura",
        "result": {
            "id": "mc:veg_shiitake_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shiitake": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_shiitake_fry": {
        "name": "mc:veg_shiitake_fry",
        "result": {
            "id": "mc:veg_shiitake_fry",
            "count": 2
        },
        "requiredLevel": 183,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:shiitake": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "veg_shimeji_tempura": {
        "name": "mc:veg_shimeji_tempura",
        "result": {
            "id": "mc:veg_shimeji_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shimeji": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_enoki_tempura": {
        "name": "mc:veg_enoki_tempura",
        "result": {
            "id": "mc:veg_enoki_tempura",
            "count": 2
        },
        "requiredLevel": 150,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:enoki": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "veg_mushroom_fry": {
        "name": "mc:veg_mushroom_fry",
        "result": {
            "id": "mc:veg_mushroom_fry",
            "count": 2
        },
        "requiredLevel": 183,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:brown_mushroom": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "veg_mushroom_frit": {
        "name": "mc:veg_mushroom_frit",
        "result": {
            "id": "mc:veg_mushroom_frit",
            "count": 2
        },
        "requiredLevel": 172,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:brown_mushroom": 1,
            "mc:flour": 1,
            "mc:soda": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1
        },
        "maxCoatings": 1,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "veg_garlic_tempura": {
        "name": "mc:veg_garlic_tempura",
        "result": {
            "id": "mc:veg_garlic_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:garlic": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_garlic_karaage": {
        "name": "mc:veg_garlic_karaage",
        "result": {
            "id": "mc:veg_garlic_karaage",
            "count": 2
        },
        "requiredLevel": 152,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:garlic": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1
        },
        "maxCoatings": 1,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "veg_garlic_chips": {
        "name": "mc:veg_garlic_chips",
        "result": {
            "id": "mc:veg_garlic_chips",
            "count": 3
        },
        "requiredLevel": 90,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:garlic": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 231.0,
        "baseXp": 154.0
    },
    "veg_beet_chips": {
        "name": "mc:veg_beet_chips",
        "result": {
            "id": "mc:veg_beet_chips",
            "count": 3
        },
        "requiredLevel": 90,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:beetroot": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 231.0,
        "baseXp": 154.0
    },
    "veg_edamame_kakiage": {
        "name": "mc:veg_edamame_kakiage",
        "result": {
            "id": "mc:veg_edamame_kakiage",
            "count": 2
        },
        "requiredLevel": 152,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:green_soybeans": 1,
            "mc:onion_slice": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1
        },
        "maxCoatings": 1,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "veg_bamboo_tempura": {
        "name": "mc:veg_bamboo_tempura",
        "result": {
            "id": "mc:veg_bamboo_tempura",
            "count": 2
        },
        "requiredLevel": 150,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bamboo_shoot": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "veg_bamboo_karaage": {
        "name": "mc:veg_bamboo_karaage",
        "result": {
            "id": "mc:veg_bamboo_karaage",
            "count": 2
        },
        "requiredLevel": 163,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bamboo_shoot": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1
        },
        "maxCoatings": 1,
        "baseMoney": 406.2,
        "baseXp": 270.8
    },
    "veg_avocado_tempura": {
        "name": "mc:veg_avocado_tempura",
        "result": {
            "id": "mc:veg_avocado_tempura",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:avocado": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:salt": 1,
            "mc:mentsuyu": 1
        },
        "maxCoatings": 2,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "veg_avocado_fry": {
        "name": "mc:veg_avocado_fry",
        "result": {
            "id": "mc:veg_avocado_fry",
            "count": 2
        },
        "requiredLevel": 183,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:avocado": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 1,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "meat_beef_loin_katsu": {
        "name": "mc:meat_beef_loin_katsu",
        "result": "mc:meat_beef_loin_katsu",
        "requiredLevel": 237,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:beef_loin": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:cabbage_shredded": 1,
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 2,
        "baseMoney": 583.8,
        "baseXp": 389.2
    },
    "meat_beef_loin_kushikatsu": {
        "name": "mc:meat_beef_loin_kushikatsu",
        "result": {
            "id": "mc:meat_beef_loin_kushikatsu",
            "count": 2
        },
        "requiredLevel": 223,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_loin": 1,
            "minecraft:stick": 2,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 1,
        "baseMoney": 550.2,
        "baseXp": 366.8
    },
    "meat_pork_loin_katsu": {
        "name": "mc:meat_pork_loin_katsu",
        "result": "mc:meat_pork_loin_katsu",
        "requiredLevel": 237,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:cabbage_shredded": 1,
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 2,
        "baseMoney": 583.8,
        "baseXp": 389.2
    },
    "meat_pork_loin_sweet_sour": {
        "name": "mc:meat_pork_loin_sweet_sour",
        "result": {
            "id": "mc:meat_pork_loin_sweet_sour",
            "count": 2
        },
        "requiredLevel": 249,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:sweet_vinegar": 1,
            "mc:tomato_catsup": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:bell_pepper": 1,
            "mc:onion_slice": 1
        },
        "maxCoatings": 2,
        "baseMoney": 612.6,
        "baseXp": 408.4
    },
    "meat_pork_loin_kushikatsu": {
        "name": "mc:meat_pork_loin_kushikatsu",
        "result": {
            "id": "mc:meat_pork_loin_kushikatsu",
            "count": 2
        },
        "requiredLevel": 223,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_loin": 1,
            "minecraft:stick": 2,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 1,
        "baseMoney": 550.2,
        "baseXp": 366.8
    },
    "meat_pork_loin_nanban": {
        "name": "mc:meat_pork_loin_nanban",
        "result": "mc:meat_pork_loin_nanban",
        "requiredLevel": 273,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:sweet_vinegar": 1,
            "mc:tartar_sauce": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 1,
        "baseMoney": 670.2,
        "baseXp": 446.8
    },
    "meat_pork_rib_sweet_sour": {
        "name": "mc:meat_pork_rib_sweet_sour",
        "result": {
            "id": "mc:meat_pork_rib_sweet_sour",
            "count": 2
        },
        "requiredLevel": 249,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:sweet_vinegar": 1,
            "mc:tomato_catsup": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:bell_pepper": 1,
            "mc:onion_slice": 1
        },
        "maxCoatings": 2,
        "baseMoney": 612.6,
        "baseXp": 408.4
    },
    "meat_pork_shoulder_katsu": {
        "name": "mc:meat_pork_shoulder_katsu",
        "result": "mc:meat_pork_shoulder_katsu",
        "requiredLevel": 237,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:cabbage_shredded": 1,
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 2,
        "baseMoney": 583.8,
        "baseXp": 389.2
    },
    "meat_pork_shoulder_karaage": {
        "name": "mc:meat_pork_shoulder_karaage",
        "result": {
            "id": "mc:meat_pork_shoulder_karaage",
            "count": 2
        },
        "requiredLevel": 215,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "mc:potato_starch": 1,
            "mc:syoyu": 1,
            "mc:grated_ginger": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:mayonnaise": 1
        },
        "maxCoatings": 2,
        "baseMoney": 531.0,
        "baseXp": 354.0
    },
    "meat_chicken_thigh_karaage": {
        "name": "mc:meat_chicken_thigh_karaage",
        "result": {
            "id": "mc:meat_chicken_thigh_karaage",
            "count": 2
        },
        "requiredLevel": 215,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:potato_starch": 1,
            "mc:syoyu": 1,
            "mc:grated_ginger": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:mayonnaise": 1
        },
        "maxCoatings": 2,
        "baseMoney": 531.0,
        "baseXp": 354.0
    },
    "meat_chicken_thigh_nanban": {
        "name": "mc:meat_chicken_thigh_nanban",
        "result": "mc:meat_chicken_thigh_nanban",
        "requiredLevel": 273,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:sweet_vinegar": 1,
            "mc:tartar_sauce": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 1,
        "baseMoney": 670.2,
        "baseXp": 446.8
    },
    "meat_chicken_thigh_katsu": {
        "name": "mc:meat_chicken_thigh_katsu",
        "result": "mc:meat_chicken_thigh_katsu",
        "requiredLevel": 237,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:cabbage_shredded": 1,
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 2,
        "baseMoney": 583.8,
        "baseXp": 389.2
    },
    "meat_chicken_thigh_sweet_sour": {
        "name": "mc:meat_chicken_thigh_sweet_sour",
        "result": {
            "id": "mc:meat_chicken_thigh_sweet_sour",
            "count": 2
        },
        "requiredLevel": 249,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:sweet_vinegar": 1,
            "mc:tomato_catsup": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:bell_pepper": 1,
            "mc:onion_slice": 1
        },
        "maxCoatings": 2,
        "baseMoney": 612.6,
        "baseXp": 408.4
    },
    "meat_chicken_breast_katsu": {
        "name": "mc:meat_chicken_breast_katsu",
        "result": "mc:meat_chicken_breast_katsu",
        "requiredLevel": 237,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:cabbage_shredded": 1,
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 2,
        "baseMoney": 583.8,
        "baseXp": 389.2
    },
    "meat_chicken_breast_nanban": {
        "name": "mc:meat_chicken_breast_nanban",
        "result": "mc:meat_chicken_breast_nanban",
        "requiredLevel": 273,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:sweet_vinegar": 1,
            "mc:tartar_sauce": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 1,
        "baseMoney": 670.2,
        "baseXp": 446.8
    },
    "meat_chicken_breast_karaage": {
        "name": "mc:meat_chicken_breast_karaage",
        "result": {
            "id": "mc:meat_chicken_breast_karaage",
            "count": 2
        },
        "requiredLevel": 215,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:potato_starch": 1,
            "mc:syoyu": 1,
            "mc:grated_ginger": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:mayonnaise": 1
        },
        "maxCoatings": 2,
        "baseMoney": 531.0,
        "baseXp": 354.0
    },
    "meat_chicken_breast_sweet_sour": {
        "name": "mc:meat_chicken_breast_sweet_sour",
        "result": {
            "id": "mc:meat_chicken_breast_sweet_sour",
            "count": 2
        },
        "requiredLevel": 249,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:sweet_vinegar": 1,
            "mc:tomato_catsup": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:bell_pepper": 1,
            "mc:onion_slice": 1
        },
        "maxCoatings": 2,
        "baseMoney": 612.6,
        "baseXp": 408.4
    },
    "meat_chicken_breast_kushikatsu": {
        "name": "mc:meat_chicken_breast_kushikatsu",
        "result": {
            "id": "mc:meat_chicken_breast_kushikatsu",
            "count": 2
        },
        "requiredLevel": 223,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_breast": 1,
            "minecraft:stick": 2,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 1,
        "baseMoney": 550.2,
        "baseXp": 366.8
    },
    "meat_chicken_wing_karaage": {
        "name": "mc:meat_chicken_wing_karaage",
        "result": {
            "id": "mc:meat_chicken_wing_karaage",
            "count": 2
        },
        "requiredLevel": 215,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_wing": 1,
            "mc:potato_starch": 1,
            "mc:syoyu": 1,
            "mc:grated_ginger": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:mayonnaise": 1
        },
        "maxCoatings": 2,
        "baseMoney": 531.0,
        "baseXp": 354.0
    },
    "meat_liver_karaage": {
        "name": "mc:meat_liver_karaage",
        "result": {
            "id": "mc:meat_liver_karaage",
            "count": 2
        },
        "requiredLevel": 215,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:liver": 1,
            "mc:potato_starch": 1,
            "mc:syoyu": 1,
            "mc:grated_ginger": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:mayonnaise": 1
        },
        "maxCoatings": 2,
        "baseMoney": 531.0,
        "baseXp": 354.0
    },
    "meat_rabbit_karaage": {
        "name": "mc:meat_rabbit_karaage",
        "result": {
            "id": "mc:meat_rabbit_karaage",
            "count": 2
        },
        "requiredLevel": 215,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "minecraft:rabbit": 1,
            "mc:potato_starch": 1,
            "mc:syoyu": 1,
            "mc:grated_ginger": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:mayonnaise": 1
        },
        "maxCoatings": 2,
        "baseMoney": 531.0,
        "baseXp": 354.0
    },
    "meat_sausage_kushikatsu": {
        "name": "mc:meat_sausage_kushikatsu",
        "result": {
            "id": "mc:meat_sausage_kushikatsu",
            "count": 2
        },
        "requiredLevel": 223,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sausage": 1,
            "minecraft:stick": 2,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 1,
        "baseMoney": 550.2,
        "baseXp": 366.8
    },
    "meat_ham_katsu": {
        "name": "mc:meat_ham_katsu",
        "result": "mc:meat_ham_katsu",
        "requiredLevel": 237,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:ham": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:cabbage_shredded": 1,
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 2,
        "baseMoney": 583.8,
        "baseXp": 389.2
    },
    "meat_tofu_karaage": {
        "name": "mc:meat_tofu_karaage",
        "result": {
            "id": "mc:meat_tofu_karaage",
            "count": 2
        },
        "requiredLevel": 227,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:tofu": 1,
            "mc:potato_starch": 1,
            "mc:syoyu": 1,
            "mc:grated_ginger": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1,
            "mc:mayonnaise": 1
        },
        "maxCoatings": 2,
        "baseMoney": 559.8,
        "baseXp": 373.2
    },
    "meat_tofu_katsu": {
        "name": "mc:meat_tofu_katsu",
        "result": "mc:meat_tofu_katsu",
        "requiredLevel": 237,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:tofu": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:cabbage_shredded": 1,
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 2,
        "baseMoney": 583.8,
        "baseXp": 389.2
    },
    "meat_atsuage_agedashi": {
        "name": "mc:meat_atsuage_agedashi",
        "result": {
            "id": "mc:meat_atsuage_agedashi",
            "count": 2
        },
        "requiredLevel": 181,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:atsuage": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "coatings": {
            "mc:daikon_grated": 1,
            "mc:green_onion": 1
        },
        "maxCoatings": 2,
        "baseMoney": 449.4,
        "baseXp": 299.6
    },
    "sw_donut_plain": {
        "name": "mc:sw_donut_plain",
        "result": {
            "id": "mc:sw_donut_plain",
            "count": 3
        },
        "requiredLevel": 177,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_donut_choco": {
        "name": "mc:sw_donut_choco",
        "result": {
            "id": "mc:sw_donut_choco",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_matcha": {
        "name": "mc:sw_donut_matcha",
        "result": {
            "id": "mc:sw_donut_matcha",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_cinnamon": {
        "name": "mc:sw_donut_cinnamon",
        "result": {
            "id": "mc:sw_donut_cinnamon",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:cinnamon_powder": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_honey": {
        "name": "mc:sw_donut_honey",
        "result": {
            "id": "mc:sw_donut_honey",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "minecraft:honey_bottle": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_kinako": {
        "name": "mc:sw_donut_kinako",
        "result": {
            "id": "mc:sw_donut_kinako",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:kinako": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_white_choco": {
        "name": "mc:sw_donut_white_choco",
        "result": {
            "id": "mc:sw_donut_white_choco",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:cocoa_butter": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_caramel": {
        "name": "mc:sw_donut_caramel",
        "result": {
            "id": "mc:sw_donut_caramel",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_black_sesame": {
        "name": "mc:sw_donut_black_sesame",
        "result": {
            "id": "mc:sw_donut_black_sesame",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_brown_sugar": {
        "name": "mc:sw_donut_brown_sugar",
        "result": {
            "id": "mc:sw_donut_brown_sugar",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_coconut": {
        "name": "mc:sw_donut_coconut",
        "result": {
            "id": "mc:sw_donut_coconut",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:coconut": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_cheese": {
        "name": "mc:sw_donut_cheese",
        "result": {
            "id": "mc:sw_donut_cheese",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_anko": {
        "name": "mc:sw_donut_anko",
        "result": {
            "id": "mc:sw_donut_anko",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:koshian": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_hojicha": {
        "name": "mc:sw_donut_hojicha",
        "result": {
            "id": "mc:sw_donut_hojicha",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_coffee": {
        "name": "mc:sw_donut_coffee",
        "result": {
            "id": "mc:sw_donut_coffee",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_earl_grey": {
        "name": "mc:sw_donut_earl_grey",
        "result": {
            "id": "mc:sw_donut_earl_grey",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_sweet_potato": {
        "name": "mc:sw_donut_sweet_potato",
        "result": {
            "id": "mc:sw_donut_sweet_potato",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_pumpkin": {
        "name": "mc:sw_donut_pumpkin",
        "result": {
            "id": "mc:sw_donut_pumpkin",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:pumpkin_dice": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_chestnut": {
        "name": "mc:sw_donut_chestnut",
        "result": {
            "id": "mc:sw_donut_chestnut",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_mint": {
        "name": "mc:sw_donut_mint",
        "result": {
            "id": "mc:sw_donut_mint",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:mint": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_donut_salt": {
        "name": "mc:sw_donut_salt",
        "result": {
            "id": "mc:sw_donut_salt",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_karinto_plain": {
        "name": "mc:sw_karinto_plain",
        "result": {
            "id": "mc:sw_karinto_plain",
            "count": 4
        },
        "requiredLevel": 90,
        "needTemp": [
            160,
            175
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 231.0,
        "baseXp": 154.0
    },
    "sw_karinto_brown_sugar": {
        "name": "mc:sw_karinto_brown_sugar",
        "result": {
            "id": "mc:sw_karinto_brown_sugar",
            "count": 4
        },
        "requiredLevel": 120,
        "needTemp": [
            160,
            175
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "sw_karinto_black_sesame": {
        "name": "mc:sw_karinto_black_sesame",
        "result": {
            "id": "mc:sw_karinto_black_sesame",
            "count": 4
        },
        "requiredLevel": 131,
        "needTemp": [
            160,
            175
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 329.4,
        "baseXp": 219.6
    },
    "sw_karinto_matcha": {
        "name": "mc:sw_karinto_matcha",
        "result": {
            "id": "mc:sw_karinto_matcha",
            "count": 4
        },
        "requiredLevel": 120,
        "needTemp": [
            160,
            175
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "sw_karinto_kinako": {
        "name": "mc:sw_karinto_kinako",
        "result": {
            "id": "mc:sw_karinto_kinako",
            "count": 4
        },
        "requiredLevel": 120,
        "needTemp": [
            160,
            175
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:kinako": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "sw_karinto_sweet_potato": {
        "name": "mc:sw_karinto_sweet_potato",
        "result": {
            "id": "mc:sw_karinto_sweet_potato",
            "count": 4
        },
        "requiredLevel": 120,
        "needTemp": [
            160,
            175
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "sw_karinto_cinnamon": {
        "name": "mc:sw_karinto_cinnamon",
        "result": {
            "id": "mc:sw_karinto_cinnamon",
            "count": 4
        },
        "requiredLevel": 120,
        "needTemp": [
            160,
            175
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:cinnamon_powder": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "sw_karinto_peanut": {
        "name": "mc:sw_karinto_peanut",
        "result": {
            "id": "mc:sw_karinto_peanut",
            "count": 4
        },
        "requiredLevel": 120,
        "needTemp": [
            160,
            175
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:peanut_butter": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "sw_karinto_miso": {
        "name": "mc:sw_karinto_miso",
        "result": {
            "id": "mc:sw_karinto_miso",
            "count": 4
        },
        "requiredLevel": 142,
        "needTemp": [
            160,
            175
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:sweet_miso": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 355.8,
        "baseXp": 237.2
    },
    "sw_karinto_salt": {
        "name": "mc:sw_karinto_salt",
        "result": {
            "id": "mc:sw_karinto_salt",
            "count": 4
        },
        "requiredLevel": 109,
        "needTemp": [
            160,
            175
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 276.6,
        "baseXp": 184.4
    },
    "sw_karinto_coffee": {
        "name": "mc:sw_karinto_coffee",
        "result": {
            "id": "mc:sw_karinto_coffee",
            "count": 4
        },
        "requiredLevel": 120,
        "needTemp": [
            160,
            175
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "sw_karinto_hojicha": {
        "name": "mc:sw_karinto_hojicha",
        "result": {
            "id": "mc:sw_karinto_hojicha",
            "count": 4
        },
        "requiredLevel": 109,
        "needTemp": [
            160,
            175
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 276.6,
        "baseXp": 184.4
    },
    "sw_karinto_earl_grey": {
        "name": "mc:sw_karinto_earl_grey",
        "result": {
            "id": "mc:sw_karinto_earl_grey",
            "count": 4
        },
        "requiredLevel": 109,
        "needTemp": [
            160,
            175
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 276.6,
        "baseXp": 184.4
    },
    "yogashi_beignet": {
        "name": "mc:yogashi_beignet",
        "result": {
            "id": "mc:yogashi_beignet",
            "count": 2
        },
        "requiredLevel": 135,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:yeast": 1,
            "mc:food_oil": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 339.0,
        "baseXp": 226.0
    },
    "yogashi_funnel_cake": {
        "name": "mc:yogashi_funnel_cake",
        "result": {
            "id": "mc:yogashi_funnel_cake",
            "count": 2
        },
        "requiredLevel": 149,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:food_oil": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 372.6,
        "baseXp": 248.4
    },
    "gyoza_age_shrimp": {
        "name": "mc:gyoza_age_shrimp",
        "result": {
            "id": "mc:gyoza_age_shrimp",
            "count": 2
        },
        "requiredLevel": 196,
        "needTemp": [
            160,
            180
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
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "gyoza_age_shiso": {
        "name": "mc:gyoza_age_shiso",
        "result": {
            "id": "mc:gyoza_age_shiso",
            "count": 2
        },
        "requiredLevel": 184,
        "needTemp": [
            160,
            180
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
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "gyoza_age_cheese": {
        "name": "mc:gyoza_age_cheese",
        "result": {
            "id": "mc:gyoza_age_cheese",
            "count": 2
        },
        "requiredLevel": 184,
        "needTemp": [
            160,
            180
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
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "gyoza_age_kimchi": {
        "name": "mc:gyoza_age_kimchi",
        "result": {
            "id": "mc:gyoza_age_kimchi",
            "count": 2
        },
        "requiredLevel": 196,
        "needTemp": [
            160,
            180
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
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "gyoza_age_chicken": {
        "name": "mc:gyoza_age_chicken",
        "result": {
            "id": "mc:gyoza_age_chicken",
            "count": 2
        },
        "requiredLevel": 196,
        "needTemp": [
            160,
            180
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
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "gyoza_age_veg": {
        "name": "mc:gyoza_age_veg",
        "result": {
            "id": "mc:gyoza_age_veg",
            "count": 2
        },
        "requiredLevel": 216,
        "needTemp": [
            160,
            180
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
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 533.4,
        "baseXp": 355.6
    },
    "gyoza_age_beef": {
        "name": "mc:gyoza_age_beef",
        "result": {
            "id": "mc:gyoza_age_beef",
            "count": 2
        },
        "requiredLevel": 184,
        "needTemp": [
            160,
            180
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
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "yurinchi": {
        "name": "mc:yurinchi",
        "result": {
            "id": "mc:yurinchi",
            "count": 2
        },
        "requiredLevel": 168,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:leek_chopped": 1,
            "mc:syoyu": 1,
            "mc:rice_vinegar": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lettuce_leaf": 1,
            "mc:grated_ginger": 1
        },
        "maxCoatings": 2,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "sweet_sour_pork": {
        "name": "mc:sweet_sour_pork",
        "result": {
            "id": "mc:sweet_sour_pork",
            "count": 2
        },
        "requiredLevel": 168,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:sweet_vinegar": 1,
            "mc:tomato_catsup": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:bell_pepper_slice": 1,
            "mc:pineapple_cut": 1,
            "minecraft:carrot": 1
        },
        "maxCoatings": 3,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "sesame_chicken": {
        "name": "mc:sesame_chicken",
        "result": {
            "id": "mc:sesame_chicken",
            "count": 2
        },
        "requiredLevel": 233,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "minecraft:honey_bottle": 1,
            "mc:roasted_sesame": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 574.2,
        "baseXp": 382.8
    },
    "salt_pepper_squid": {
        "name": "mc:salt_pepper_squid",
        "result": {
            "id": "mc:salt_pepper_squid",
            "count": 2
        },
        "requiredLevel": 206,
        "needTemp": [
            170,
            185
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:squid_rings": 2,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:chili_pepper": 1,
            "mc:garlic": 1
        },
        "maxCoatings": 2,
        "baseMoney": 509.4,
        "baseXp": 339.6
    },
    "age_gyoza": {
        "name": "mc:age_gyoza",
        "result": {
            "id": "mc:age_gyoza",
            "count": 2
        },
        "requiredLevel": 164,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:pork_minced": 1,
            "mc:cabbage_chopped": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "harumaki": {
        "name": "mc:harumaki",
        "result": {
            "id": "mc:harumaki",
            "count": 2
        },
        "requiredLevel": 223,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:spring_roll_wrapper": 1,
            "mc:pork_thin_slices": 1,
            "mc:harusame": 1,
            "mc:shiitake": 1,
            "mc:bamboo_shoot": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:karashi": 1
        },
        "maxCoatings": 1,
        "baseMoney": 550.2,
        "baseXp": 366.8
    },
    "yangnyeom_chicken": {
        "name": "mc:yangnyeom_chicken",
        "result": {
            "id": "mc:yangnyeom_chicken",
            "count": 2
        },
        "requiredLevel": 267,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "minecraft:chicken": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:gochujang": 1,
            "minecraft:honey_bottle": 1,
            "mc:garlic": 1
        },
        "coatings": {
            "mc:roasted_sesame": 1,
            "mc:peanut": 1
        },
        "maxCoatings": 2,
        "baseMoney": 655.8,
        "baseXp": 437.2
    },
    "huraideu_chicken": {
        "name": "mc:huraideu_chicken",
        "result": {
            "id": "mc:huraideu_chicken",
            "count": 2
        },
        "requiredLevel": 218,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:chicken": 1,
            "mc:potato_starch": 1,
            "mc:flour": 1,
            "mc:food_oil": 1,
            "mc:salt": 1
        },
        "coatings": {
            "mc:takuan": 1
        },
        "maxCoatings": 1,
        "baseMoney": 538.2,
        "baseXp": 358.8
    },
    "korean_corn_dog": {
        "name": "mc:korean_corn_dog",
        "result": "mc:korean_corn_dog",
        "requiredLevel": 248,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:mozzarella": 1,
            "mc:sausage": 1,
            "mc:flour": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "minecraft:stick": 2
        },
        "coatings": {
            "minecraft:sugar": 1,
            "mc:tomato_catsup": 1
        },
        "maxCoatings": 2,
        "baseMoney": 610.2,
        "baseXp": 406.8
    },
    "lumpia": {
        "name": "mc:lumpia",
        "result": {
            "id": "mc:lumpia",
            "count": 2
        },
        "requiredLevel": 190,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spring_roll_wrapper": 1,
            "mc:pork_minced": 1,
            "minecraft:carrot": 1,
            "mc:onion_mizin": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:sweet_vinegar": 1
        },
        "maxCoatings": 1,
        "baseMoney": 471.0,
        "baseXp": 314.0
    },
    "samosa": {
        "name": "mc:samosa",
        "result": {
            "id": "mc:samosa",
            "count": 3
        },
        "requiredLevel": 176,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:potato": 1,
            "mc:green_peas": 1,
            "mc:cumin": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:mint": 1,
            "mc:yogurt": 1
        },
        "maxCoatings": 2,
        "baseMoney": 437.4,
        "baseXp": 291.6
    },
    "pakora": {
        "name": "mc:pakora",
        "result": {
            "id": "mc:pakora",
            "count": 3
        },
        "requiredLevel": 166,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chickpea_flour": 1,
            "mc:onion_slice": 1,
            "mc:spinach": 1,
            "mc:chili_powder": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "gulab_jamun": {
        "name": "mc:gulab_jamun",
        "result": {
            "id": "mc:gulab_jamun",
            "count": 3
        },
        "requiredLevel": 146,
        "needTemp": [
            150,
            165
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:condensed_milk": 1,
            "mc:flour": 1,
            "mc:food_oil": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "arancini": {
        "name": "mc:arancini",
        "result": {
            "id": "mc:arancini",
            "count": 3
        },
        "requiredLevel": 196,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:mozzarella": 1,
            "mc:meatsauce": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "patatas_bravas": {
        "name": "mc:patatas_bravas",
        "result": {
            "id": "mc:patatas_bravas",
            "count": 2
        },
        "requiredLevel": 161,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 2,
            "mc:food_oil": 1,
            "mc:tomato_sauce": 1,
            "mc:chili_powder": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:mayonnaise": 1
        },
        "maxCoatings": 1,
        "baseMoney": 401.4,
        "baseXp": 267.6
    },
    "churros": {
        "name": "mc:churros",
        "result": {
            "id": "mc:churros",
            "count": 3
        },
        "requiredLevel": 172,
        "needTemp": [
            175,
            190
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:water_cup": 1,
            "mc:food_oil": 1,
            "minecraft:sugar": 1,
            "mc:cinnamon_powder": 1,
            "minecraft:paper": 1
        },
        "coatings": {
            "mc:chocolate_ganache": 1
        },
        "maxCoatings": 1,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "bacalhau": {
        "name": "mc:bacalhau",
        "result": {
            "id": "mc:bacalhau",
            "count": 3
        },
        "requiredLevel": 190,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cod_fillet": 1,
            "mc:salt": 1,
            "minecraft:potato": 1,
            "minecraft:egg": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:parsley": 1
        },
        "maxCoatings": 1,
        "baseMoney": 471.0,
        "baseXp": 314.0
    },
    "pirozhki": {
        "name": "mc:pirozhki",
        "result": {
            "id": "mc:pirozhki",
            "count": 3
        },
        "requiredLevel": 196,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:mixed_minced": 1,
            "mc:harusame": 1,
            "mc:onion_mizin": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "fish_and_chips_cod": {
        "name": "mc:fish_and_chips_cod",
        "result": "mc:fish_and_chips_cod",
        "requiredLevel": 244,
        "needTemp": [
            170,
            185
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cod_fillet": 1,
            "mc:flour": 1,
            "mc:beer": 1,
            "minecraft:potato": 2,
            "mc:food_oil": 1
        },
        "coatings": {
            "mc:tartar_sauce": 1,
            "mc:lemon": 1
        },
        "maxCoatings": 2,
        "baseMoney": 600.6,
        "baseXp": 400.4
    },
    "scotch_egg": {
        "name": "mc:scotch_egg",
        "result": {
            "id": "mc:scotch_egg",
            "count": 2
        },
        "requiredLevel": 185,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:boiled_egg": 1,
            "mc:mixed_minced": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "falafel": {
        "name": "mc:falafel",
        "result": {
            "id": "mc:falafel",
            "count": 3
        },
        "requiredLevel": 179,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chickpeas": 2,
            "mc:parsley": 1,
            "mc:cumin": 1,
            "mc:garlic": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:sesame_paste": 1
        },
        "maxCoatings": 1,
        "baseMoney": 444.6,
        "baseXp": 296.4
    },
    "chiles_rellenos": {
        "name": "mc:chiles_rellenos",
        "result": {
            "id": "mc:chiles_rellenos",
            "count": 2
        },
        "requiredLevel": 212,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:bell_pepper": 1,
            "mc:cheese": 1,
            "minecraft:egg": 1,
            "mc:flour": 1,
            "mc:food_oil": 1,
            "mc:tomato_sauce": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 523.8,
        "baseXp": 349.2
    },
    "malasada": {
        "name": "mc:malasada",
        "result": {
            "id": "mc:malasada",
            "count": 3
        },
        "requiredLevel": 155,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "cn2_scallion_pancake": {
        "name": "mc:cn2_scallion_pancake",
        "result": "mc:cn2_scallion_pancake",
        "requiredLevel": 169,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:flour": 1,
            "mc:green_onion": 2,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 420.6,
        "baseXp": 280.4
    },
    "cn2_youtiao": {
        "name": "mc:cn2_youtiao",
        "result": "mc:cn2_youtiao",
        "requiredLevel": 192,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:flour": 1,
            "mc:baking_powder": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 475.8,
        "baseXp": 317.2
    },
    "kr3_dakgangjeong": {
        "name": "mc:kr3_dakgangjeong",
        "result": "mc:kr3_dakgangjeong",
        "requiredLevel": 223,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "mc:peanut": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 550.2,
        "baseXp": 366.8
    },
    "in2_chole_bhature": {
        "name": "mc:in2_chole_bhature",
        "result": "mc:in2_chole_bhature",
        "requiredLevel": 201,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chickpeas": 2,
            "mc:flour": 1,
            "mc:food_oil": 1,
            "mc:garam_masala": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "in2_pani_puri": {
        "name": "mc:in2_pani_puri",
        "result": "mc:in2_pani_puri",
        "requiredLevel": 210,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:potato": 1,
            "mc:tamarind": 1,
            "mc:mint": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 519.0,
        "baseXp": 346.0
    },
    "eu2_cannoli": {
        "name": "mc:eu2_cannoli",
        "result": "mc:eu2_cannoli",
        "requiredLevel": 203,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:ricotta": 1,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 502.2,
        "baseXp": 334.8
    },
    "w3_kushiage_mix": {
        "name": "mc:w3_kushiage_mix",
        "result": {
            "id": "mc:w3_kushiage_mix",
            "count": 2
        },
        "requiredLevel": 271,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:peeled_shrimp": 1,
            "mc:onion_slice": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "minecraft:stick": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:tonkatsu_sauce": 1
        },
        "maxCoatings": 1,
        "baseMoney": 665.4,
        "baseXp": 443.6
    },
    "w3_chikuwa_isobe": {
        "name": "mc:w3_chikuwa_isobe",
        "result": {
            "id": "mc:w3_chikuwa_isobe",
            "count": 2
        },
        "requiredLevel": 169,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chikuwa": 1,
            "mc:tempura_batter": 1,
            "mc:nori": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 420.6,
        "baseXp": 280.4
    },
    "w3_kaki_fry_don": {
        "name": "mc:w3_kaki_fry_don",
        "result": "mc:w3_kaki_fry_don",
        "requiredLevel": 259,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:oyster": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:tartar_sauce": 1,
            "minecraft:bowl": 1
        },
        "coatings": {
            "mc:cabbage_shredded": 1
        },
        "maxCoatings": 1,
        "baseMoney": 636.6,
        "baseXp": 424.4
    },
    "w3_tangcu_liji": {
        "name": "mc:w3_tangcu_liji",
        "result": {
            "id": "mc:w3_tangcu_liji",
            "count": 2
        },
        "requiredLevel": 257,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:tomato_catsup": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 631.8,
        "baseXp": 421.2
    },
    "w3_gimmari": {
        "name": "mc:w3_gimmari",
        "result": {
            "id": "mc:w3_gimmari",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:nori": 1,
            "mc:harusame": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "w3_moo_krob": {
        "name": "mc:w3_moo_krob",
        "result": {
            "id": "mc:w3_moo_krob",
            "count": 2
        },
        "requiredLevel": 215,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "mc:salt": 1,
            "mc:food_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 531.0,
        "baseXp": 354.0
    },
    "w3_cha_gio": {
        "name": "mc:w3_cha_gio",
        "result": {
            "id": "mc:w3_cha_gio",
            "count": 2
        },
        "requiredLevel": 202,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:rice_paper": 1,
            "mc:pork_minced": 1,
            "mc:harusame": 1,
            "minecraft:carrot": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:fish_sauce": 1
        },
        "maxCoatings": 1,
        "baseMoney": 499.8,
        "baseXp": 333.2
    },
    "w3_lechon_kawali": {
        "name": "mc:w3_lechon_kawali",
        "result": {
            "id": "mc:w3_lechon_kawali",
            "count": 2
        },
        "requiredLevel": 175,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "mc:salt": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:rice_vinegar": 1
        },
        "maxCoatings": 1,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "w3_vada": {
        "name": "mc:w3_vada",
        "result": {
            "id": "mc:w3_vada",
            "count": 3
        },
        "requiredLevel": 130,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:lentils": 1,
            "mc:cumin": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:coconut_chutney": 1
        },
        "maxCoatings": 1,
        "baseMoney": 327.0,
        "baseXp": 218.0
    },
    "w3_jalebi": {
        "name": "mc:w3_jalebi",
        "result": {
            "id": "mc:w3_jalebi",
            "count": 2
        },
        "requiredLevel": 137,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:yogurt": 1,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 343.8,
        "baseXp": 229.2
    },
    "w3_croquetas": {
        "name": "mc:w3_croquetas",
        "result": {
            "id": "mc:w3_croquetas",
            "count": 3
        },
        "requiredLevel": 187,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:bechamel": 1,
            "mc:ham": 1,
            "mc:breadcrumbs": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "w3_chicken_fried_steak": {
        "name": "mc:w3_chicken_fried_steak",
        "result": "mc:w3_chicken_fried_steak",
        "requiredLevel": 262,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_loin": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:gravy": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 643.8,
        "baseXp": 429.2
    },
    "w3_po_boy": {
        "name": "mc:w3_po_boy",
        "result": "mc:w3_po_boy",
        "requiredLevel": 264,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:francepan": 1,
            "mc:peeled_shrimp": 1,
            "mc:breadcrumbs": 1,
            "mc:lettuce_leaf": 1,
            "mc:tomato": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 648.6,
        "baseXp": 432.4
    },
    "w3_chicken_waffles": {
        "name": "mc:w3_chicken_waffles",
        "result": "mc:w3_chicken_waffles",
        "requiredLevel": 275,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:flour": 1,
            "mc:food_oil": 1,
            "mc:pancake_batter": 1,
            "mc:maple_syrup": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 675.0,
        "baseXp": 450.0
    },
    "w3_poutine": {
        "name": "mc:w3_poutine",
        "result": "mc:w3_poutine",
        "requiredLevel": 213,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 2,
            "mc:food_oil": 1,
            "mc:cheese": 1,
            "mc:gravy": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 526.2,
        "baseXp": 350.8
    },
    "w3_coxinha": {
        "name": "mc:w3_coxinha",
        "result": {
            "id": "mc:w3_coxinha",
            "count": 3
        },
        "requiredLevel": 196,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:chicken_breast": 1,
            "mc:cream_cheese": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "w3_milanesa": {
        "name": "mc:w3_milanesa",
        "result": "mc:w3_milanesa",
        "requiredLevel": 238,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_loin": 1,
            "mc:breadcrumbs": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {
            "mc:lemon": 1
        },
        "maxCoatings": 1,
        "baseMoney": 586.2,
        "baseXp": 390.8
    },
    "w3_mofongo": {
        "name": "mc:w3_mofongo",
        "result": "mc:w3_mofongo",
        "requiredLevel": 180,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:banana": 2,
            "mc:garlic": 1,
            "mc:bacon": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 447.0,
        "baseXp": 298.0
    },
    "w3_tostones": {
        "name": "mc:w3_tostones",
        "result": {
            "id": "mc:w3_tostones",
            "count": 2
        },
        "requiredLevel": 107,
        "needTemp": [
            165,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:banana": 1,
            "mc:salt": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 271.8,
        "baseXp": 181.2
    },
    "chips_salt": {
        "name": "mc:chips_salt",
        "result": {
            "id": "mc:chips_salt",
            "count": 3
        },
        "requiredLevel": 99,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:food_oil": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 252.6,
        "baseXp": 168.4
    },
    "chips_cheese": {
        "name": "mc:chips_cheese",
        "result": {
            "id": "mc:chips_cheese",
            "count": 3
        },
        "requiredLevel": 99,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:food_oil": 1,
            "mc:cheese": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 252.6,
        "baseXp": 168.4
    },
    "chips_curry": {
        "name": "mc:chips_curry",
        "result": {
            "id": "mc:chips_curry",
            "count": 3
        },
        "requiredLevel": 120,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:food_oil": 1,
            "mc:curry_powder": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "chips_consomme": {
        "name": "mc:chips_consomme",
        "result": {
            "id": "mc:chips_consomme",
            "count": 3
        },
        "requiredLevel": 109,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:food_oil": 1,
            "mc:consomme": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 276.6,
        "baseXp": 184.4
    },
    "chips_nori_shio": {
        "name": "mc:chips_nori_shio",
        "result": {
            "id": "mc:chips_nori_shio",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:food_oil": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "chips_bbq": {
        "name": "mc:chips_bbq",
        "result": {
            "id": "mc:chips_bbq",
            "count": 3
        },
        "requiredLevel": 131,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:food_oil": 1,
            "mc:bbq_sauce": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 329.4,
        "baseXp": 219.6
    },
    "chips_sour_onion": {
        "name": "mc:chips_sour_onion",
        "result": {
            "id": "mc:chips_sour_onion",
            "count": 3
        },
        "requiredLevel": 139,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:food_oil": 1,
            "mc:sour_cream": 1,
            "mc:onion": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 348.6,
        "baseXp": 232.4
    },
    "chips_wasabi": {
        "name": "mc:chips_wasabi",
        "result": {
            "id": "mc:chips_wasabi",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:food_oil": 1,
            "mc:grated_wasabi": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "chips_ume": {
        "name": "mc:chips_ume",
        "result": {
            "id": "mc:chips_ume",
            "count": 3
        },
        "requiredLevel": 109,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:food_oil": 1,
            "mc:umeboshi": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 276.6,
        "baseXp": 184.4
    },
    "chips_chili": {
        "name": "mc:chips_chili",
        "result": {
            "id": "mc:chips_chili",
            "count": 3
        },
        "requiredLevel": 109,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:food_oil": 1,
            "mc:chili_powder": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 276.6,
        "baseXp": 184.4
    },
    "chips_honey_butter": {
        "name": "mc:chips_honey_butter",
        "result": {
            "id": "mc:chips_honey_butter",
            "count": 3
        },
        "requiredLevel": 117,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:food_oil": 1,
            "minecraft:honey_bottle": 1,
            "mc:butter": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 295.8,
        "baseXp": 197.2
    },
    "chips_shrimp": {
        "name": "mc:chips_shrimp",
        "result": {
            "id": "mc:chips_shrimp",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:food_oil": 1,
            "mc:peeled_shrimp": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "okaki_soy": {
        "name": "mc:okaki_soy",
        "result": {
            "id": "mc:okaki_soy",
            "count": 3
        },
        "requiredLevel": 109,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:cooked_glutinous_rice": 1,
            "mc:food_oil": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 276.6,
        "baseXp": 184.4
    },
    "okaki_shrimp": {
        "name": "mc:okaki_shrimp",
        "result": {
            "id": "mc:okaki_shrimp",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_glutinous_rice": 1,
            "mc:food_oil": 1,
            "mc:peeled_shrimp": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "okaki_zarame": {
        "name": "mc:okaki_zarame",
        "result": {
            "id": "mc:okaki_zarame",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_glutinous_rice": 1,
            "mc:food_oil": 1,
            "minecraft:sugar": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "okaki_sesame": {
        "name": "mc:okaki_sesame",
        "result": {
            "id": "mc:okaki_sesame",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_glutinous_rice": 1,
            "mc:food_oil": 1,
            "mc:roasted_sesame": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "okaki_aonori": {
        "name": "mc:okaki_aonori",
        "result": {
            "id": "mc:okaki_aonori",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_glutinous_rice": 1,
            "mc:food_oil": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "okaki_mayo": {
        "name": "mc:okaki_mayo",
        "result": {
            "id": "mc:okaki_mayo",
            "count": 3
        },
        "requiredLevel": 109,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:cooked_glutinous_rice": 1,
            "mc:food_oil": 1,
            "mc:mayonnaise": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 276.6,
        "baseXp": 184.4
    },
    "okaki_karashi": {
        "name": "mc:okaki_karashi",
        "result": {
            "id": "mc:okaki_karashi",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_glutinous_rice": 1,
            "mc:food_oil": 1,
            "mc:karashi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    }
    // Food catalog end
};
