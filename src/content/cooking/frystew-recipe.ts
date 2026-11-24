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
        "requiredLevel": 74,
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
        "baseMoney": 192.6,
        "baseXp": 128.4
    },
    "atsuage": {
        "name": "mc:atsuage",
        "result": "mc:atsuage",
        "requiredLevel": 74,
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
        "baseMoney": 192.6,
        "baseXp": 128.4
    },
    "satsuma_age": {
        "name": "mc:satsuma_age",
        "result": {
            "id": "mc:satsuma_age",
            "count": 2
        },
        "requiredLevel": 84,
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
        "baseMoney": 216.6,
        "baseXp": 144.4
    },
    "tortilla_chips": {
        "name": "mc:tortilla_chips",
        "result": {
            "id": "mc:tortilla_chips",
            "count": 3
        },
        "requiredLevel": 84,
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
        "baseMoney": 216.6,
        "baseXp": 144.4
    },
    "prawn_crackers": {
        "name": "mc:prawn_crackers",
        "result": {
            "id": "mc:prawn_crackers",
            "count": 4
        },
        "requiredLevel": 45,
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
        "baseMoney": 123.0,
        "baseXp": 82.0
    },
    "karaage": {
        "name": "mc:karaage",
        "result": {
            "id": "mc:karaage",
            "count": 3
        },
        "requiredLevel": 182,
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
        "baseMoney": 451.8,
        "baseXp": 301.2
    },
    "tebasaki": {
        "name": "mc:tebasaki",
        "result": {
            "id": "mc:tebasaki",
            "count": 2
        },
        "requiredLevel": 160,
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
        "baseMoney": 399.0,
        "baseXp": 266.0
    },
    "chicken_nanban": {
        "name": "mc:chicken_nanban",
        "result": {
            "id": "mc:chicken_nanban",
            "count": 2
        },
        "requiredLevel": 275,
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
        "baseMoney": 675.0,
        "baseXp": 450.0
    },
    "tonkatsu": {
        "name": "mc:tonkatsu",
        "result": {
            "id": "mc:tonkatsu",
            "count": 2
        },
        "requiredLevel": 222,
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
        "baseMoney": 547.8,
        "baseXp": 365.2
    },
    "hirekatsu": {
        "name": "mc:hirekatsu",
        "result": {
            "id": "mc:hirekatsu",
            "count": 2
        },
        "requiredLevel": 223,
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
        "baseMoney": 550.2,
        "baseXp": 366.8
    },
    "menchi_katsu": {
        "name": "mc:menchi_katsu",
        "result": {
            "id": "mc:menchi_katsu",
            "count": 2
        },
        "requiredLevel": 187,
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
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "croquette": {
        "name": "mc:croquette",
        "result": {
            "id": "mc:croquette",
            "count": 3
        },
        "requiredLevel": 219,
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
        "baseMoney": 540.6,
        "baseXp": 360.4
    },
    "kabocha_korokke": {
        "name": "mc:kabocha_korokke",
        "result": {
            "id": "mc:kabocha_korokke",
            "count": 3
        },
        "requiredLevel": 199,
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
        "baseMoney": 492.6,
        "baseXp": 328.4
    },
    "cream_korokke": {
        "name": "mc:cream_korokke",
        "result": {
            "id": "mc:cream_korokke",
            "count": 3
        },
        "requiredLevel": 214,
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
        "baseMoney": 528.6,
        "baseXp": 352.4
    },
    "ebi_mayo": {
        "name": "mc:ebi_mayo",
        "result": {
            "id": "mc:ebi_mayo",
            "count": 2
        },
        "requiredLevel": 176,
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
        "baseMoney": 437.4,
        "baseXp": 291.6
    },
    "ebi_fry": {
        "name": "mc:ebi_fry",
        "result": {
            "id": "mc:ebi_fry",
            "count": 2
        },
        "requiredLevel": 224,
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
        "baseMoney": 552.6,
        "baseXp": 368.4
    },
    "aji_fry": {
        "name": "mc:aji_fry",
        "result": {
            "id": "mc:aji_fry",
            "count": 2
        },
        "requiredLevel": 222,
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
        "baseMoney": 547.8,
        "baseXp": 365.2
    },
    "kaki_fry": {
        "name": "mc:kaki_fry",
        "result": {
            "id": "mc:kaki_fry",
            "count": 2
        },
        "requiredLevel": 223,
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
        "baseMoney": 550.2,
        "baseXp": 366.8
    },
    "aji_nanbanzuke": {
        "name": "mc:aji_nanbanzuke",
        "result": {
            "id": "mc:aji_nanbanzuke",
            "count": 2
        },
        "requiredLevel": 276,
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
        "baseMoney": 677.4,
        "baseXp": 451.6
    },
    "agedashi_tofu": {
        "name": "mc:agedashi_tofu",
        "result": {
            "id": "mc:agedashi_tofu",
            "count": 2
        },
        "requiredLevel": 267,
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
        "baseMoney": 655.8,
        "baseXp": 437.2
    },
    "nankotsu": {
        "name": "mc:nankotsu",
        "result": {
            "id": "mc:nankotsu",
            "count": 2
        },
        "requiredLevel": 115,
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
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "kushikatsu": {
        "name": "mc:kushikatsu",
        "result": {
            "id": "mc:kushikatsu",
            "count": 2
        },
        "requiredLevel": 233,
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
        "baseMoney": 574.2,
        "baseXp": 382.8
    },
    "oita_toriten": {
        "name": "mc:oita_toriten",
        "result": {
            "id": "mc:oita_toriten",
            "count": 2
        },
        "requiredLevel": 270,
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
        "baseMoney": 663.0,
        "baseXp": 442.0
    },
    "sata_andagi": {
        "name": "mc:sata_andagi",
        "result": {
            "id": "mc:sata_andagi",
            "count": 4
        },
        "requiredLevel": 108,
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
        "baseMoney": 274.2,
        "baseXp": 182.8
    },
    "karashi_renkon": {
        "name": "mc:karashi_renkon",
        "result": {
            "id": "mc:karashi_renkon",
            "count": 3
        },
        "requiredLevel": 150,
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
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "miso_katsu": {
        "name": "mc:miso_katsu",
        "result": "mc:miso_katsu",
        "requiredLevel": 275,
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
        "baseMoney": 675.0,
        "baseXp": 450.0
    },
    "tebasaki_nagoya": {
        "name": "mc:tebasaki_nagoya",
        "result": {
            "id": "mc:tebasaki_nagoya",
            "count": 2
        },
        "requiredLevel": 260,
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
        "baseMoney": 639.0,
        "baseXp": 426.0
    },
    "zangi": {
        "name": "mc:zangi",
        "result": {
            "id": "mc:zangi",
            "count": 2
        },
        "requiredLevel": 185,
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
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "doughnut": {
        "name": "mc:doughnut",
        "result": {
            "id": "mc:doughnut",
            "count": 3
        },
        "requiredLevel": 47,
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
        "baseMoney": 127.8,
        "baseXp": 85.2
    },
    "fried_potato_dish": {
        "name": "mc:fried_potato",
        "result": {
            "id": "mc:fried_potato",
            "count": 2
        },
        "requiredLevel": 51,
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
        "baseMoney": 137.4,
        "baseXp": 91.6
    },
    "lotus_root_tempura": {
        "name": "mc:lotus_root_tempura",
        "result": {
            "id": "mc:lotus_root_tempura",
            "count": 2
        },
        "requiredLevel": 107,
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
        "baseMoney": 271.8,
        "baseXp": 181.2
    },
    "shrimp_tempra": {
        "name": "mc:shrimp_tempra",
        "result": {
            "id": "mc:shrimp_tempra",
            "count": 2
        },
        "requiredLevel": 108,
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
        "baseMoney": 274.2,
        "baseXp": 182.8
    },
    "squid_tempra": {
        "name": "mc:squid_tempra",
        "result": {
            "id": "mc:squid_tempra",
            "count": 2
        },
        "requiredLevel": 108,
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
        "baseMoney": 274.2,
        "baseXp": 182.8
    },
    "sesame_dango": {
        "name": "mc:sesame_dango",
        "result": {
            "id": "mc:sesame_dango",
            "count": 3
        },
        "requiredLevel": 116,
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
        "baseMoney": 293.4,
        "baseXp": 195.6
    },
    "fish_burger": {
        "name": "mc:fish_burger",
        "result": "mc:fish_burger",
        "requiredLevel": 229,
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
        "baseMoney": 564.6,
        "baseXp": 376.4
    },
    "fried_chicken_burger": {
        "name": "mc:fried_chicken_burger",
        "result": "mc:fried_chicken_burger",
        "requiredLevel": 251,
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
        "baseMoney": 617.4,
        "baseXp": 411.6
    },
    "ebikatsu_burger": {
        "name": "mc:ebikatsu_burger",
        "result": "mc:ebikatsu_burger",
        "requiredLevel": 235,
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
        "baseMoney": 579.0,
        "baseXp": 386.0
    },
    "corn_dog": {
        "name": "mc:corn_dog",
        "result": "mc:corn_dog",
        "requiredLevel": 219,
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
        "baseMoney": 540.6,
        "baseXp": 360.4
    },
    "southern_fried_chicken": {
        "name": "mc:southern_fried_chicken",
        "result": {
            "id": "mc:southern_fried_chicken",
            "count": 2
        },
        "requiredLevel": 145,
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
        "baseMoney": 363.0,
        "baseXp": 242.0
    },
    "buffalo_wings": {
        "name": "mc:buffalo_wings",
        "result": {
            "id": "mc:buffalo_wings",
            "count": 2
        },
        "requiredLevel": 243,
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
        "baseMoney": 598.2,
        "baseXp": 398.8
    },
    "onion_rings": {
        "name": "mc:onion_rings",
        "result": {
            "id": "mc:onion_rings",
            "count": 2
        },
        "requiredLevel": 205,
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
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "tai_tempura": {
        "name": "mc:tai_tempura",
        "result": {
            "id": "mc:tai_tempura",
            "count": 2
        },
        "requiredLevel": 129,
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
        "baseMoney": 324.6,
        "baseXp": 216.4
    },
    "mackerel_nanbanzuke": {
        "name": "mc:mackerel_nanbanzuke",
        "result": {
            "id": "mc:mackerel_nanbanzuke",
            "count": 2
        },
        "requiredLevel": 272,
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
        "baseMoney": 667.8,
        "baseXp": 445.2
    },
    "mackerel_karaage": {
        "name": "mc:mackerel_karaage",
        "result": {
            "id": "mc:mackerel_karaage",
            "count": 2
        },
        "requiredLevel": 138,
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
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "horse_mackerel_karaage": {
        "name": "mc:horse_mackerel_karaage",
        "result": {
            "id": "mc:horse_mackerel_karaage",
            "count": 2
        },
        "requiredLevel": 138,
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
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "sardine_karaage": {
        "name": "mc:sardine_karaage",
        "result": {
            "id": "mc:sardine_karaage",
            "count": 2
        },
        "requiredLevel": 139,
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
        "baseMoney": 348.6,
        "baseXp": 232.4
    },
    "sardine_fry": {
        "name": "mc:sardine_fry",
        "result": {
            "id": "mc:sardine_fry",
            "count": 2
        },
        "requiredLevel": 224,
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
        "baseMoney": 552.6,
        "baseXp": 368.4
    },
    "sardine_escabeche": {
        "name": "mc:sardine_escabeche",
        "result": {
            "id": "mc:sardine_escabeche",
            "count": 2
        },
        "requiredLevel": 262,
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
        "baseMoney": 643.8,
        "baseXp": 429.2
    },
    "atka_mackerel_fry": {
        "name": "mc:atka_mackerel_fry",
        "result": {
            "id": "mc:atka_mackerel_fry",
            "count": 2
        },
        "requiredLevel": 222,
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
        "baseMoney": 547.8,
        "baseXp": 365.2
    },
    "hairtail_karaage": {
        "name": "mc:hairtail_karaage",
        "result": {
            "id": "mc:hairtail_karaage",
            "count": 2
        },
        "requiredLevel": 138,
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
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "hairtail_tempura": {
        "name": "mc:hairtail_tempura",
        "result": {
            "id": "mc:hairtail_tempura",
            "count": 2
        },
        "requiredLevel": 126,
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
        "baseMoney": 317.4,
        "baseXp": 211.6
    },
    "flounder_karaage": {
        "name": "mc:flounder_karaage",
        "result": {
            "id": "mc:flounder_karaage",
            "count": 2
        },
        "requiredLevel": 137,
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
        "baseMoney": 343.8,
        "baseXp": 229.2
    },
    "rockfish_karaage": {
        "name": "mc:rockfish_karaage",
        "result": {
            "id": "mc:rockfish_karaage",
            "count": 2
        },
        "requiredLevel": 138,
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
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "scorpionfish_karaage": {
        "name": "mc:scorpionfish_karaage",
        "result": {
            "id": "mc:scorpionfish_karaage",
            "count": 2
        },
        "requiredLevel": 139,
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
        "baseMoney": 348.6,
        "baseXp": 232.4
    },
    "conger_eel_tempura": {
        "name": "mc:conger_eel_tempura",
        "result": {
            "id": "mc:conger_eel_tempura",
            "count": 2
        },
        "requiredLevel": 126,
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
        "baseMoney": 317.4,
        "baseXp": 211.6
    },
    "ayu_tempura": {
        "name": "mc:ayu_tempura",
        "result": {
            "id": "mc:ayu_tempura",
            "count": 2
        },
        "requiredLevel": 125,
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
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "yamame_trout_karaage": {
        "name": "mc:yamame_trout_karaage",
        "result": {
            "id": "mc:yamame_trout_karaage",
            "count": 2
        },
        "requiredLevel": 144,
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
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "rainbow_trout_fry": {
        "name": "mc:rainbow_trout_fry",
        "result": {
            "id": "mc:rainbow_trout_fry",
            "count": 2
        },
        "requiredLevel": 224,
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
        "baseMoney": 552.6,
        "baseXp": 368.4
    },
    "pollock_fry": {
        "name": "mc:pollock_fry",
        "result": {
            "id": "mc:pollock_fry",
            "count": 2
        },
        "requiredLevel": 224,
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
        "baseMoney": 552.6,
        "baseXp": 368.4
    },
    "pollock_fish_and_chips": {
        "name": "mc:pollock_fish_and_chips",
        "result": "mc:pollock_fish_and_chips",
        "requiredLevel": 209,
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
        "baseMoney": 516.6,
        "baseXp": 344.4
    },
    "anchovy_karaage": {
        "name": "mc:anchovy_karaage",
        "result": {
            "id": "mc:anchovy_karaage",
            "count": 2
        },
        "requiredLevel": 136,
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
        "baseMoney": 341.4,
        "baseXp": 227.6
    },
    "anchovy_escabeche": {
        "name": "mc:anchovy_escabeche",
        "result": {
            "id": "mc:anchovy_escabeche",
            "count": 2
        },
        "requiredLevel": 262,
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
        "baseMoney": 643.8,
        "baseXp": 429.2
    },
    "anchovy_tempura": {
        "name": "mc:anchovy_tempura",
        "result": {
            "id": "mc:anchovy_tempura",
            "count": 2
        },
        "requiredLevel": 125,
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
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "capelin_fry": {
        "name": "mc:capelin_fry",
        "result": {
            "id": "mc:capelin_fry",
            "count": 2
        },
        "requiredLevel": 222,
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
        "baseMoney": 547.8,
        "baseXp": 365.2
    },
    "capelin_nanbanzuke": {
        "name": "mc:capelin_nanbanzuke",
        "result": {
            "id": "mc:capelin_nanbanzuke",
            "count": 2
        },
        "requiredLevel": 272,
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
        "baseMoney": 667.8,
        "baseXp": 445.2
    },
    "capelin_tempura": {
        "name": "mc:capelin_tempura",
        "result": {
            "id": "mc:capelin_tempura",
            "count": 2
        },
        "requiredLevel": 125,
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
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "filefish_karaage": {
        "name": "mc:filefish_karaage",
        "result": {
            "id": "mc:filefish_karaage",
            "count": 2
        },
        "requiredLevel": 137,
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
        "baseMoney": 343.8,
        "baseXp": 229.2
    },
    "halfbeak_tempura": {
        "name": "mc:halfbeak_tempura",
        "result": {
            "id": "mc:halfbeak_tempura",
            "count": 2
        },
        "requiredLevel": 126,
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
        "baseMoney": 317.4,
        "baseXp": 211.6
    },
    "anglerfish_karaage": {
        "name": "mc:anglerfish_karaage",
        "result": {
            "id": "mc:anglerfish_karaage",
            "count": 2
        },
        "requiredLevel": 136,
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
        "baseMoney": 341.4,
        "baseXp": 227.6
    },
    "blowfish_karaage": {
        "name": "mc:blowfish_karaage",
        "result": {
            "id": "mc:blowfish_karaage",
            "count": 2
        },
        "requiredLevel": 136,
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
        "baseMoney": 341.4,
        "baseXp": 227.6
    },
    "octopus_karaage": {
        "name": "mc:octopus_karaage",
        "result": {
            "id": "mc:octopus_karaage",
            "count": 2
        },
        "requiredLevel": 138,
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
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "shrimp_kakiage": {
        "name": "mc:shrimp_kakiage",
        "result": {
            "id": "mc:shrimp_kakiage",
            "count": 2
        },
        "requiredLevel": 150,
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
        "baseMoney": 375.0,
        "baseXp": 250.0
    },
    "shrimp_fish_tacos": {
        "name": "mc:shrimp_fish_tacos",
        "result": {
            "id": "mc:shrimp_fish_tacos",
            "count": 2
        },
        "requiredLevel": 231,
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
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "scallop_fried_oyster": {
        "name": "mc:scallop_fried_oyster",
        "result": {
            "id": "mc:scallop_fried_oyster",
            "count": 2
        },
        "requiredLevel": 225,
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
        "baseMoney": 555.0,
        "baseXp": 370.0
    },
    "mantis_shrimp_tempura": {
        "name": "mc:mantis_shrimp_tempura",
        "result": {
            "id": "mc:mantis_shrimp_tempura",
            "count": 2
        },
        "requiredLevel": 126,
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
        "baseMoney": 317.4,
        "baseXp": 211.6
    },
    "swordfish_fry": {
        "name": "mc:swordfish_fry",
        "result": {
            "id": "mc:swordfish_fry",
            "count": 2
        },
        "requiredLevel": 225,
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
        "baseMoney": 555.0,
        "baseXp": 370.0
    },
    "mahi_mahi_fry": {
        "name": "mc:mahi_mahi_fry",
        "result": {
            "id": "mc:mahi_mahi_fry",
            "count": 2
        },
        "requiredLevel": 223,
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
        "baseMoney": 550.2,
        "baseXp": 366.8
    },
    "mahi_mahi_fish_tacos": {
        "name": "mc:mahi_mahi_fish_tacos",
        "result": {
            "id": "mc:mahi_mahi_fish_tacos",
            "count": 2
        },
        "requiredLevel": 229,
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
        "baseMoney": 564.6,
        "baseXp": 376.4
    },
    "catfish_fry": {
        "name": "mc:catfish_fry",
        "result": {
            "id": "mc:catfish_fry",
            "count": 2
        },
        "requiredLevel": 223,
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
        "baseMoney": 550.2,
        "baseXp": 366.8
    },
    "catfish_tempura": {
        "name": "mc:catfish_tempura",
        "result": {
            "id": "mc:catfish_tempura",
            "count": 2
        },
        "requiredLevel": 125,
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
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "tilapia_fry": {
        "name": "mc:tilapia_fry",
        "result": {
            "id": "mc:tilapia_fry",
            "count": 2
        },
        "requiredLevel": 226,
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
        "baseMoney": 557.4,
        "baseXp": 371.6
    },
    "tilapia_fish_tacos": {
        "name": "mc:tilapia_fish_tacos",
        "result": {
            "id": "mc:tilapia_fish_tacos",
            "count": 2
        },
        "requiredLevel": 231,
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
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "halibut_fish_and_chips": {
        "name": "mc:halibut_fish_and_chips",
        "result": "mc:halibut_fish_and_chips",
        "requiredLevel": 208,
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
        "baseMoney": 514.2,
        "baseXp": 342.8
    },
    "haddock_fish_and_chips": {
        "name": "mc:haddock_fish_and_chips",
        "result": "mc:haddock_fish_and_chips",
        "requiredLevel": 208,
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
        "baseMoney": 514.2,
        "baseXp": 342.8
    },
    "barracuda_tempura": {
        "name": "mc:barracuda_tempura",
        "result": {
            "id": "mc:barracuda_tempura",
            "count": 2
        },
        "requiredLevel": 125,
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
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "veg_onion_kakiage": {
        "name": "mc:veg_onion_kakiage",
        "result": {
            "id": "mc:veg_onion_kakiage",
            "count": 2
        },
        "requiredLevel": 119,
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
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "veg_onion_fry": {
        "name": "mc:veg_onion_fry",
        "result": {
            "id": "mc:veg_onion_fry",
            "count": 2
        },
        "requiredLevel": 201,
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
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "veg_potato_fry": {
        "name": "mc:veg_potato_fry",
        "result": {
            "id": "mc:veg_potato_fry",
            "count": 2
        },
        "requiredLevel": 201,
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
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "veg_potato_karaage": {
        "name": "mc:veg_potato_karaage",
        "result": {
            "id": "mc:veg_potato_karaage",
            "count": 2
        },
        "requiredLevel": 119,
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
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "veg_carrot_kakiage": {
        "name": "mc:veg_carrot_kakiage",
        "result": {
            "id": "mc:veg_carrot_kakiage",
            "count": 2
        },
        "requiredLevel": 119,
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
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "veg_eggplant_agebitashi": {
        "name": "mc:veg_eggplant_agebitashi",
        "result": {
            "id": "mc:veg_eggplant_agebitashi",
            "count": 2
        },
        "requiredLevel": 260,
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
        "baseMoney": 639.0,
        "baseXp": 426.0
    },
    "veg_eggplant_tempura": {
        "name": "mc:veg_eggplant_tempura",
        "result": {
            "id": "mc:veg_eggplant_tempura",
            "count": 2
        },
        "requiredLevel": 110,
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
        "baseMoney": 279.0,
        "baseXp": 186.0
    },
    "veg_pumpkin_tempura": {
        "name": "mc:veg_pumpkin_tempura",
        "result": {
            "id": "mc:veg_pumpkin_tempura",
            "count": 2
        },
        "requiredLevel": 110,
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
        "baseMoney": 279.0,
        "baseXp": 186.0
    },
    "veg_pumpkin_fry": {
        "name": "mc:veg_pumpkin_fry",
        "result": {
            "id": "mc:veg_pumpkin_fry",
            "count": 2
        },
        "requiredLevel": 201,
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
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "veg_corn_kakiage": {
        "name": "mc:veg_corn_kakiage",
        "result": {
            "id": "mc:veg_corn_kakiage",
            "count": 2
        },
        "requiredLevel": 119,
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
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "veg_corn_tempura": {
        "name": "mc:veg_corn_tempura",
        "result": {
            "id": "mc:veg_corn_tempura",
            "count": 2
        },
        "requiredLevel": 110,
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
        "baseMoney": 279.0,
        "baseXp": 186.0
    },
    "veg_bell_pepper_agebitashi": {
        "name": "mc:veg_bell_pepper_agebitashi",
        "result": {
            "id": "mc:veg_bell_pepper_agebitashi",
            "count": 2
        },
        "requiredLevel": 260,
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
        "baseMoney": 639.0,
        "baseXp": 426.0
    },
    "veg_bell_pepper_tempura": {
        "name": "mc:veg_bell_pepper_tempura",
        "result": {
            "id": "mc:veg_bell_pepper_tempura",
            "count": 2
        },
        "requiredLevel": 110,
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
        "baseMoney": 279.0,
        "baseXp": 186.0
    },
    "veg_leek_tempura": {
        "name": "mc:veg_leek_tempura",
        "result": {
            "id": "mc:veg_leek_tempura",
            "count": 2
        },
        "requiredLevel": 110,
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
        "baseMoney": 279.0,
        "baseXp": 186.0
    },
    "veg_burdock_tempura": {
        "name": "mc:veg_burdock_tempura",
        "result": {
            "id": "mc:veg_burdock_tempura",
            "count": 2
        },
        "requiredLevel": 110,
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
        "baseMoney": 279.0,
        "baseXp": 186.0
    },
    "veg_burdock_karaage": {
        "name": "mc:veg_burdock_karaage",
        "result": {
            "id": "mc:veg_burdock_karaage",
            "count": 2
        },
        "requiredLevel": 119,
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
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "veg_lotus_karaage": {
        "name": "mc:veg_lotus_karaage",
        "result": {
            "id": "mc:veg_lotus_karaage",
            "count": 2
        },
        "requiredLevel": 119,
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
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "veg_asparagus_tempura": {
        "name": "mc:veg_asparagus_tempura",
        "result": {
            "id": "mc:veg_asparagus_tempura",
            "count": 2
        },
        "requiredLevel": 109,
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
        "baseMoney": 276.6,
        "baseXp": 184.4
    },
    "veg_asparagus_fry": {
        "name": "mc:veg_asparagus_fry",
        "result": {
            "id": "mc:veg_asparagus_fry",
            "count": 2
        },
        "requiredLevel": 200,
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
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "veg_zucchini_tempura": {
        "name": "mc:veg_zucchini_tempura",
        "result": {
            "id": "mc:veg_zucchini_tempura",
            "count": 2
        },
        "requiredLevel": 111,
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
        "baseMoney": 281.4,
        "baseXp": 187.6
    },
    "veg_broccoli_tempura": {
        "name": "mc:veg_broccoli_tempura",
        "result": {
            "id": "mc:veg_broccoli_tempura",
            "count": 2
        },
        "requiredLevel": 110,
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
        "baseMoney": 279.0,
        "baseXp": 186.0
    },
    "veg_cauliflower_fry": {
        "name": "mc:veg_cauliflower_fry",
        "result": {
            "id": "mc:veg_cauliflower_fry",
            "count": 2
        },
        "requiredLevel": 200,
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
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "veg_cauliflower_karaage": {
        "name": "mc:veg_cauliflower_karaage",
        "result": {
            "id": "mc:veg_cauliflower_karaage",
            "count": 2
        },
        "requiredLevel": 119,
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
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "veg_shungiku_tempura": {
        "name": "mc:veg_shungiku_tempura",
        "result": {
            "id": "mc:veg_shungiku_tempura",
            "count": 2
        },
        "requiredLevel": 111,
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
        "baseMoney": 281.4,
        "baseXp": 187.6
    },
    "veg_okra_tempura": {
        "name": "mc:veg_okra_tempura",
        "result": {
            "id": "mc:veg_okra_tempura",
            "count": 2
        },
        "requiredLevel": 110,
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
        "baseMoney": 279.0,
        "baseXp": 186.0
    },
    "veg_green_beans_tempura": {
        "name": "mc:veg_green_beans_tempura",
        "result": {
            "id": "mc:veg_green_beans_tempura",
            "count": 2
        },
        "requiredLevel": 110,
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
        "baseMoney": 279.0,
        "baseXp": 186.0
    },
    "veg_bitter_melon_tempura": {
        "name": "mc:veg_bitter_melon_tempura",
        "result": {
            "id": "mc:veg_bitter_melon_tempura",
            "count": 2
        },
        "requiredLevel": 110,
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
        "baseMoney": 279.0,
        "baseXp": 186.0
    },
    "veg_bitter_melon_karaage": {
        "name": "mc:veg_bitter_melon_karaage",
        "result": {
            "id": "mc:veg_bitter_melon_karaage",
            "count": 2
        },
        "requiredLevel": 119,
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
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "veg_sweet_potato_tempura": {
        "name": "mc:veg_sweet_potato_tempura",
        "result": {
            "id": "mc:veg_sweet_potato_tempura",
            "count": 2
        },
        "requiredLevel": 111,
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
        "baseMoney": 281.4,
        "baseXp": 187.6
    },
    "veg_sweet_potato_fry": {
        "name": "mc:veg_sweet_potato_fry",
        "result": {
            "id": "mc:veg_sweet_potato_fry",
            "count": 2
        },
        "requiredLevel": 201,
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
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "veg_taro_karaage": {
        "name": "mc:veg_taro_karaage",
        "result": {
            "id": "mc:veg_taro_karaage",
            "count": 2
        },
        "requiredLevel": 119,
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
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "veg_nagaimo_tempura": {
        "name": "mc:veg_nagaimo_tempura",
        "result": {
            "id": "mc:veg_nagaimo_tempura",
            "count": 2
        },
        "requiredLevel": 110,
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
        "baseMoney": 279.0,
        "baseXp": 186.0
    },
    "veg_nagaimo_karaage": {
        "name": "mc:veg_nagaimo_karaage",
        "result": {
            "id": "mc:veg_nagaimo_karaage",
            "count": 2
        },
        "requiredLevel": 119,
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
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "veg_shiitake_tempura": {
        "name": "mc:veg_shiitake_tempura",
        "result": {
            "id": "mc:veg_shiitake_tempura",
            "count": 2
        },
        "requiredLevel": 111,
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
        "baseMoney": 281.4,
        "baseXp": 187.6
    },
    "veg_shiitake_fry": {
        "name": "mc:veg_shiitake_fry",
        "result": {
            "id": "mc:veg_shiitake_fry",
            "count": 2
        },
        "requiredLevel": 201,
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
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "veg_shimeji_tempura": {
        "name": "mc:veg_shimeji_tempura",
        "result": {
            "id": "mc:veg_shimeji_tempura",
            "count": 2
        },
        "requiredLevel": 111,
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
        "baseMoney": 281.4,
        "baseXp": 187.6
    },
    "veg_enoki_tempura": {
        "name": "mc:veg_enoki_tempura",
        "result": {
            "id": "mc:veg_enoki_tempura",
            "count": 2
        },
        "requiredLevel": 175,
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
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "veg_mushroom_fry": {
        "name": "mc:veg_mushroom_fry",
        "result": {
            "id": "mc:veg_mushroom_fry",
            "count": 2
        },
        "requiredLevel": 200,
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
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "veg_garlic_tempura": {
        "name": "mc:veg_garlic_tempura",
        "result": {
            "id": "mc:veg_garlic_tempura",
            "count": 2
        },
        "requiredLevel": 110,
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
        "baseMoney": 279.0,
        "baseXp": 186.0
    },
    "veg_garlic_karaage": {
        "name": "mc:veg_garlic_karaage",
        "result": {
            "id": "mc:veg_garlic_karaage",
            "count": 2
        },
        "requiredLevel": 119,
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
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "veg_edamame_kakiage": {
        "name": "mc:veg_edamame_kakiage",
        "result": {
            "id": "mc:veg_edamame_kakiage",
            "count": 2
        },
        "requiredLevel": 119,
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
        "baseMoney": 300.6,
        "baseXp": 200.4
    },
    "veg_bamboo_tempura": {
        "name": "mc:veg_bamboo_tempura",
        "result": {
            "id": "mc:veg_bamboo_tempura",
            "count": 2
        },
        "requiredLevel": 175,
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
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "veg_bamboo_karaage": {
        "name": "mc:veg_bamboo_karaage",
        "result": {
            "id": "mc:veg_bamboo_karaage",
            "count": 2
        },
        "requiredLevel": 181,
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
        "baseMoney": 449.4,
        "baseXp": 299.6
    },
    "veg_avocado_tempura": {
        "name": "mc:veg_avocado_tempura",
        "result": {
            "id": "mc:veg_avocado_tempura",
            "count": 2
        },
        "requiredLevel": 109,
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
        "baseMoney": 276.6,
        "baseXp": 184.4
    },
    "veg_avocado_fry": {
        "name": "mc:veg_avocado_fry",
        "result": {
            "id": "mc:veg_avocado_fry",
            "count": 2
        },
        "requiredLevel": 200,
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
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "meat_beef_loin_katsu": {
        "name": "mc:meat_beef_loin_katsu",
        "result": "mc:meat_beef_loin_katsu",
        "requiredLevel": 229,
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
        "baseMoney": 564.6,
        "baseXp": 376.4
    },
    "meat_pork_loin_katsu": {
        "name": "mc:meat_pork_loin_katsu",
        "result": "mc:meat_pork_loin_katsu",
        "requiredLevel": 230,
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
        "baseMoney": 567.0,
        "baseXp": 378.0
    },
    "meat_pork_shoulder_katsu": {
        "name": "mc:meat_pork_shoulder_katsu",
        "result": "mc:meat_pork_shoulder_katsu",
        "requiredLevel": 230,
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
        "baseMoney": 567.0,
        "baseXp": 378.0
    },
    "meat_chicken_thigh_karaage": {
        "name": "mc:meat_chicken_thigh_karaage",
        "result": {
            "id": "mc:meat_chicken_thigh_karaage",
            "count": 2
        },
        "requiredLevel": 183,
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
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "meat_chicken_thigh_nanban": {
        "name": "mc:meat_chicken_thigh_nanban",
        "result": "mc:meat_chicken_thigh_nanban",
        "requiredLevel": 279,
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
        "baseMoney": 684.6,
        "baseXp": 456.4
    },
    "meat_chicken_thigh_katsu": {
        "name": "mc:meat_chicken_thigh_katsu",
        "result": "mc:meat_chicken_thigh_katsu",
        "requiredLevel": 230,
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
        "baseMoney": 567.0,
        "baseXp": 378.0
    },
    "meat_chicken_breast_katsu": {
        "name": "mc:meat_chicken_breast_katsu",
        "result": "mc:meat_chicken_breast_katsu",
        "requiredLevel": 230,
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
        "baseMoney": 567.0,
        "baseXp": 378.0
    },
    "meat_chicken_breast_nanban": {
        "name": "mc:meat_chicken_breast_nanban",
        "result": "mc:meat_chicken_breast_nanban",
        "requiredLevel": 279,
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
        "baseMoney": 684.6,
        "baseXp": 456.4
    },
    "meat_chicken_breast_karaage": {
        "name": "mc:meat_chicken_breast_karaage",
        "result": {
            "id": "mc:meat_chicken_breast_karaage",
            "count": 2
        },
        "requiredLevel": 182,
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
        "baseMoney": 451.8,
        "baseXp": 301.2
    },
    "meat_chicken_wing_karaage": {
        "name": "mc:meat_chicken_wing_karaage",
        "result": {
            "id": "mc:meat_chicken_wing_karaage",
            "count": 2
        },
        "requiredLevel": 183,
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
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "meat_liver_karaage": {
        "name": "mc:meat_liver_karaage",
        "result": {
            "id": "mc:meat_liver_karaage",
            "count": 2
        },
        "requiredLevel": 183,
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
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "meat_rabbit_karaage": {
        "name": "mc:meat_rabbit_karaage",
        "result": {
            "id": "mc:meat_rabbit_karaage",
            "count": 2
        },
        "requiredLevel": 183,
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
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "meat_ham_katsu": {
        "name": "mc:meat_ham_katsu",
        "result": "mc:meat_ham_katsu",
        "requiredLevel": 230,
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
        "baseMoney": 567.0,
        "baseXp": 378.0
    },
    "meat_tofu_karaage": {
        "name": "mc:meat_tofu_karaage",
        "result": {
            "id": "mc:meat_tofu_karaage",
            "count": 2
        },
        "requiredLevel": 223,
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
        "baseMoney": 550.2,
        "baseXp": 366.8
    },
    "meat_tofu_katsu": {
        "name": "mc:meat_tofu_katsu",
        "result": "mc:meat_tofu_katsu",
        "requiredLevel": 230,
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
        "baseMoney": 567.0,
        "baseXp": 378.0
    },
    "meat_atsuage_agedashi": {
        "name": "mc:meat_atsuage_agedashi",
        "result": {
            "id": "mc:meat_atsuage_agedashi",
            "count": 2
        },
        "requiredLevel": 265,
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
        "baseMoney": 651.0,
        "baseXp": 434.0
    },
    "sw_donut_plain": {
        "name": "mc:sw_donut_plain",
        "result": {
            "id": "mc:sw_donut_plain",
            "count": 3
        },
        "requiredLevel": 188,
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
        "baseMoney": 466.2,
        "baseXp": 310.8
    },
    "sw_donut_choco": {
        "name": "mc:sw_donut_choco",
        "result": {
            "id": "mc:sw_donut_choco",
            "count": 3
        },
        "requiredLevel": 206,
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
        "baseMoney": 509.4,
        "baseXp": 339.6
    },
    "sw_donut_matcha": {
        "name": "mc:sw_donut_matcha",
        "result": {
            "id": "mc:sw_donut_matcha",
            "count": 3
        },
        "requiredLevel": 206,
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
        "baseMoney": 509.4,
        "baseXp": 339.6
    },
    "sw_donut_cinnamon": {
        "name": "mc:sw_donut_cinnamon",
        "result": {
            "id": "mc:sw_donut_cinnamon",
            "count": 3
        },
        "requiredLevel": 206,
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
        "baseMoney": 509.4,
        "baseXp": 339.6
    },
    "sw_donut_honey": {
        "name": "mc:sw_donut_honey",
        "result": {
            "id": "mc:sw_donut_honey",
            "count": 3
        },
        "requiredLevel": 206,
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
        "baseMoney": 509.4,
        "baseXp": 339.6
    },
    "sw_donut_kinako": {
        "name": "mc:sw_donut_kinako",
        "result": {
            "id": "mc:sw_donut_kinako",
            "count": 3
        },
        "requiredLevel": 206,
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
        "baseMoney": 509.4,
        "baseXp": 339.6
    },
    "sw_donut_white_choco": {
        "name": "mc:sw_donut_white_choco",
        "result": {
            "id": "mc:sw_donut_white_choco",
            "count": 3
        },
        "requiredLevel": 206,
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
        "baseMoney": 509.4,
        "baseXp": 339.6
    },
    "sw_donut_caramel": {
        "name": "mc:sw_donut_caramel",
        "result": {
            "id": "mc:sw_donut_caramel",
            "count": 3
        },
        "requiredLevel": 206,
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
        "baseMoney": 509.4,
        "baseXp": 339.6
    },
    "sw_donut_black_sesame": {
        "name": "mc:sw_donut_black_sesame",
        "result": {
            "id": "mc:sw_donut_black_sesame",
            "count": 3
        },
        "requiredLevel": 205,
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
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "sw_donut_brown_sugar": {
        "name": "mc:sw_donut_brown_sugar",
        "result": {
            "id": "mc:sw_donut_brown_sugar",
            "count": 3
        },
        "requiredLevel": 206,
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
        "baseMoney": 509.4,
        "baseXp": 339.6
    },
    "sw_donut_coconut": {
        "name": "mc:sw_donut_coconut",
        "result": {
            "id": "mc:sw_donut_coconut",
            "count": 3
        },
        "requiredLevel": 206,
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
        "baseMoney": 509.4,
        "baseXp": 339.6
    },
    "sw_donut_cheese": {
        "name": "mc:sw_donut_cheese",
        "result": {
            "id": "mc:sw_donut_cheese",
            "count": 3
        },
        "requiredLevel": 206,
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
        "baseMoney": 509.4,
        "baseXp": 339.6
    },
    "sw_donut_anko": {
        "name": "mc:sw_donut_anko",
        "result": {
            "id": "mc:sw_donut_anko",
            "count": 3
        },
        "requiredLevel": 205,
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
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "sw_donut_hojicha": {
        "name": "mc:sw_donut_hojicha",
        "result": {
            "id": "mc:sw_donut_hojicha",
            "count": 3
        },
        "requiredLevel": 206,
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
        "baseMoney": 509.4,
        "baseXp": 339.6
    },
    "sw_karinto_plain": {
        "name": "mc:sw_karinto_plain",
        "result": {
            "id": "mc:sw_karinto_plain",
            "count": 4
        },
        "requiredLevel": 34,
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
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "sw_karinto_brown_sugar": {
        "name": "mc:sw_karinto_brown_sugar",
        "result": {
            "id": "mc:sw_karinto_brown_sugar",
            "count": 4
        },
        "requiredLevel": 88,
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
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_karinto_black_sesame": {
        "name": "mc:sw_karinto_black_sesame",
        "result": {
            "id": "mc:sw_karinto_black_sesame",
            "count": 4
        },
        "requiredLevel": 147,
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
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_karinto_matcha": {
        "name": "mc:sw_karinto_matcha",
        "result": {
            "id": "mc:sw_karinto_matcha",
            "count": 4
        },
        "requiredLevel": 88,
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
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_karinto_kinako": {
        "name": "mc:sw_karinto_kinako",
        "result": {
            "id": "mc:sw_karinto_kinako",
            "count": 4
        },
        "requiredLevel": 88,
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
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_karinto_sweet_potato": {
        "name": "mc:sw_karinto_sweet_potato",
        "result": {
            "id": "mc:sw_karinto_sweet_potato",
            "count": 4
        },
        "requiredLevel": 88,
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
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_karinto_cinnamon": {
        "name": "mc:sw_karinto_cinnamon",
        "result": {
            "id": "mc:sw_karinto_cinnamon",
            "count": 4
        },
        "requiredLevel": 88,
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
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_karinto_peanut": {
        "name": "mc:sw_karinto_peanut",
        "result": {
            "id": "mc:sw_karinto_peanut",
            "count": 4
        },
        "requiredLevel": 88,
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
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "sw_karinto_miso": {
        "name": "mc:sw_karinto_miso",
        "result": {
            "id": "mc:sw_karinto_miso",
            "count": 4
        },
        "requiredLevel": 253,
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
        "baseMoney": 622.2,
        "baseXp": 414.8
    },
    "sw_karinto_salt": {
        "name": "mc:sw_karinto_salt",
        "result": {
            "id": "mc:sw_karinto_salt",
            "count": 4
        },
        "requiredLevel": 42,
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
        "baseMoney": 115.8,
        "baseXp": 77.2
    },
    "sw_karinto_coffee": {
        "name": "mc:sw_karinto_coffee",
        "result": {
            "id": "mc:sw_karinto_coffee",
            "count": 4
        },
        "requiredLevel": 88,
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
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "yogashi_beignet": {
        "name": "mc:yogashi_beignet",
        "result": {
            "id": "mc:yogashi_beignet",
            "count": 2
        },
        "requiredLevel": 60,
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
        "baseMoney": 159.0,
        "baseXp": 106.0
    },
    "yogashi_funnel_cake": {
        "name": "mc:yogashi_funnel_cake",
        "result": {
            "id": "mc:yogashi_funnel_cake",
            "count": 2
        },
        "requiredLevel": 210,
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
        "baseMoney": 519.0,
        "baseXp": 346.0
    },
    "gyoza_age_shrimp": {
        "name": "mc:gyoza_age_shrimp",
        "result": {
            "id": "mc:gyoza_age_shrimp",
            "count": 2
        },
        "requiredLevel": 204,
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
        "baseMoney": 504.6,
        "baseXp": 336.4
    },
    "gyoza_age_shiso": {
        "name": "mc:gyoza_age_shiso",
        "result": {
            "id": "mc:gyoza_age_shiso",
            "count": 2
        },
        "requiredLevel": 149,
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
        "baseMoney": 372.6,
        "baseXp": 248.4
    },
    "gyoza_age_cheese": {
        "name": "mc:gyoza_age_cheese",
        "result": {
            "id": "mc:gyoza_age_cheese",
            "count": 2
        },
        "requiredLevel": 149,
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
        "baseMoney": 372.6,
        "baseXp": 248.4
    },
    "gyoza_age_kimchi": {
        "name": "mc:gyoza_age_kimchi",
        "result": {
            "id": "mc:gyoza_age_kimchi",
            "count": 2
        },
        "requiredLevel": 204,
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
        "baseMoney": 504.6,
        "baseXp": 336.4
    },
    "gyoza_age_chicken": {
        "name": "mc:gyoza_age_chicken",
        "result": {
            "id": "mc:gyoza_age_chicken",
            "count": 2
        },
        "requiredLevel": 204,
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
        "baseMoney": 504.6,
        "baseXp": 336.4
    },
    "gyoza_age_veg": {
        "name": "mc:gyoza_age_veg",
        "result": {
            "id": "mc:gyoza_age_veg",
            "count": 2
        },
        "requiredLevel": 214,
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
        "baseMoney": 528.6,
        "baseXp": 352.4
    },
    "gyoza_age_beef": {
        "name": "mc:gyoza_age_beef",
        "result": {
            "id": "mc:gyoza_age_beef",
            "count": 2
        },
        "requiredLevel": 149,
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
        "baseMoney": 372.6,
        "baseXp": 248.4
    },
    "yurinchi": {
        "name": "mc:yurinchi",
        "result": {
            "id": "mc:yurinchi",
            "count": 2
        },
        "requiredLevel": 262,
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
        "baseMoney": 643.8,
        "baseXp": 429.2
    },
    "sweet_sour_pork": {
        "name": "mc:sweet_sour_pork",
        "result": {
            "id": "mc:sweet_sour_pork",
            "count": 2
        },
        "requiredLevel": 275,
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
        "baseMoney": 675.0,
        "baseXp": 450.0
    },
    "sesame_chicken": {
        "name": "mc:sesame_chicken",
        "result": {
            "id": "mc:sesame_chicken",
            "count": 2
        },
        "requiredLevel": 195,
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
        "baseMoney": 483.0,
        "baseXp": 322.0
    },
    "salt_pepper_squid": {
        "name": "mc:salt_pepper_squid",
        "result": {
            "id": "mc:salt_pepper_squid",
            "count": 2
        },
        "requiredLevel": 178,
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
        "baseMoney": 442.2,
        "baseXp": 294.8
    },
    "age_gyoza": {
        "name": "mc:age_gyoza",
        "result": {
            "id": "mc:age_gyoza",
            "count": 2
        },
        "requiredLevel": 125,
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
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "harumaki": {
        "name": "mc:harumaki",
        "result": {
            "id": "mc:harumaki",
            "count": 2
        },
        "requiredLevel": 219,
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
        "baseMoney": 540.6,
        "baseXp": 360.4
    },
    "yangnyeom_chicken": {
        "name": "mc:yangnyeom_chicken",
        "result": {
            "id": "mc:yangnyeom_chicken",
            "count": 2
        },
        "requiredLevel": 241,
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
        "baseMoney": 593.4,
        "baseXp": 395.6
    },
    "huraideu_chicken": {
        "name": "mc:huraideu_chicken",
        "result": {
            "id": "mc:huraideu_chicken",
            "count": 2
        },
        "requiredLevel": 181,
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
        "baseMoney": 449.4,
        "baseXp": 299.6
    },
    "korean_corn_dog": {
        "name": "mc:korean_corn_dog",
        "result": "mc:korean_corn_dog",
        "requiredLevel": 233,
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
        "baseMoney": 574.2,
        "baseXp": 382.8
    },
    "lumpia": {
        "name": "mc:lumpia",
        "result": {
            "id": "mc:lumpia",
            "count": 2
        },
        "requiredLevel": 160,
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
        "baseMoney": 399.0,
        "baseXp": 266.0
    },
    "samosa": {
        "name": "mc:samosa",
        "result": {
            "id": "mc:samosa",
            "count": 3
        },
        "requiredLevel": 99,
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
        "baseMoney": 252.6,
        "baseXp": 168.4
    },
    "pakora": {
        "name": "mc:pakora",
        "result": {
            "id": "mc:pakora",
            "count": 3
        },
        "requiredLevel": 126,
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
        "baseMoney": 317.4,
        "baseXp": 211.6
    },
    "gulab_jamun": {
        "name": "mc:gulab_jamun",
        "result": {
            "id": "mc:gulab_jamun",
            "count": 3
        },
        "requiredLevel": 107,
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
        "baseMoney": 271.8,
        "baseXp": 181.2
    },
    "arancini": {
        "name": "mc:arancini",
        "result": {
            "id": "mc:arancini",
            "count": 3
        },
        "requiredLevel": 203,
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
        "baseMoney": 502.2,
        "baseXp": 334.8
    },
    "patatas_bravas": {
        "name": "mc:patatas_bravas",
        "result": {
            "id": "mc:patatas_bravas",
            "count": 2
        },
        "requiredLevel": 126,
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
        "baseMoney": 317.4,
        "baseXp": 211.6
    },
    "churros": {
        "name": "mc:churros",
        "result": {
            "id": "mc:churros",
            "count": 3
        },
        "requiredLevel": 137,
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
        "baseMoney": 343.8,
        "baseXp": 229.2
    },
    "bacalhau": {
        "name": "mc:bacalhau",
        "result": {
            "id": "mc:bacalhau",
            "count": 3
        },
        "requiredLevel": 157,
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
        "baseMoney": 391.8,
        "baseXp": 261.2
    },
    "pirozhki": {
        "name": "mc:pirozhki",
        "result": {
            "id": "mc:pirozhki",
            "count": 3
        },
        "requiredLevel": 205,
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
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "fish_and_chips_cod": {
        "name": "mc:fish_and_chips_cod",
        "result": "mc:fish_and_chips_cod",
        "requiredLevel": 208,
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
        "baseMoney": 514.2,
        "baseXp": 342.8
    },
    "scotch_egg": {
        "name": "mc:scotch_egg",
        "result": {
            "id": "mc:scotch_egg",
            "count": 2
        },
        "requiredLevel": 199,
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
        "baseMoney": 492.6,
        "baseXp": 328.4
    },
    "falafel": {
        "name": "mc:falafel",
        "result": {
            "id": "mc:falafel",
            "count": 3
        },
        "requiredLevel": 98,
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
        "baseMoney": 250.2,
        "baseXp": 166.8
    },
    "chiles_rellenos": {
        "name": "mc:chiles_rellenos",
        "result": {
            "id": "mc:chiles_rellenos",
            "count": 2
        },
        "requiredLevel": 120,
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
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "malasada": {
        "name": "mc:malasada",
        "result": {
            "id": "mc:malasada",
            "count": 3
        },
        "requiredLevel": 75,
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
        "baseMoney": 195.0,
        "baseXp": 130.0
    },
    "dimsum_sesame_ball": {
        "name": "mc:dimsum_sesame_ball",
        "result": {
            "id": "mc:dimsum_sesame_ball",
            "count": 2
        },
        "requiredLevel": 115,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:shiratamako": 1,
            "mc:koshian": 1,
            "mc:roasted_sesame": 1,
            "mc:food_oil": 1
        },
        "coatings": {},
        "maxCoatings": 0,
        "baseMoney": 291.0,
        "baseXp": 194.0
    },
    "cn2_scallion_pancake": {
        "name": "mc:cn2_scallion_pancake",
        "result": "mc:cn2_scallion_pancake",
        "requiredLevel": 90,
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
        "baseMoney": 231.0,
        "baseXp": 154.0
    },
    "cn2_youtiao": {
        "name": "mc:cn2_youtiao",
        "result": "mc:cn2_youtiao",
        "requiredLevel": 203,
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
        "baseMoney": 502.2,
        "baseXp": 334.8
    },
    "kr3_dakgangjeong": {
        "name": "mc:kr3_dakgangjeong",
        "result": "mc:kr3_dakgangjeong",
        "requiredLevel": 182,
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
        "baseMoney": 451.8,
        "baseXp": 301.2
    },
    "in2_chole_bhature": {
        "name": "mc:in2_chole_bhature",
        "result": "mc:in2_chole_bhature",
        "requiredLevel": 169,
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
        "baseMoney": 420.6,
        "baseXp": 280.4
    },
    "in2_pani_puri": {
        "name": "mc:in2_pani_puri",
        "result": "mc:in2_pani_puri",
        "requiredLevel": 121,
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
        "baseMoney": 305.4,
        "baseXp": 203.6
    },
    "eu2_cannoli": {
        "name": "mc:eu2_cannoli",
        "result": "mc:eu2_cannoli",
        "requiredLevel": 211,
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
        "baseMoney": 521.4,
        "baseXp": 347.6
    },
    "chips_salt": {
        "name": "mc:chips_salt",
        "result": {
            "id": "mc:chips_salt",
            "count": 3
        },
        "requiredLevel": 37,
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
        "baseMoney": 103.8,
        "baseXp": 69.2
    },
    "chips_cheese": {
        "name": "mc:chips_cheese",
        "result": {
            "id": "mc:chips_cheese",
            "count": 3
        },
        "requiredLevel": 37,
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
        "baseMoney": 103.8,
        "baseXp": 69.2
    },
    "chips_curry": {
        "name": "mc:chips_curry",
        "result": {
            "id": "mc:chips_curry",
            "count": 3
        },
        "requiredLevel": 135,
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
        "baseMoney": 339.0,
        "baseXp": 226.0
    },
    "chips_consomme": {
        "name": "mc:chips_consomme",
        "result": {
            "id": "mc:chips_consomme",
            "count": 3
        },
        "requiredLevel": 82,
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
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "chips_nori_shio": {
        "name": "mc:chips_nori_shio",
        "result": {
            "id": "mc:chips_nori_shio",
            "count": 3
        },
        "requiredLevel": 94,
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
        "baseMoney": 240.6,
        "baseXp": 160.4
    },
    "chips_bbq": {
        "name": "mc:chips_bbq",
        "result": {
            "id": "mc:chips_bbq",
            "count": 3
        },
        "requiredLevel": 250,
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
        "baseMoney": 615.0,
        "baseXp": 410.0
    },
    "chips_sour_onion": {
        "name": "mc:chips_sour_onion",
        "result": {
            "id": "mc:chips_sour_onion",
            "count": 3
        },
        "requiredLevel": 156,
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
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "chips_wasabi": {
        "name": "mc:chips_wasabi",
        "result": {
            "id": "mc:chips_wasabi",
            "count": 3
        },
        "requiredLevel": 94,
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
        "baseMoney": 240.6,
        "baseXp": 160.4
    },
    "chips_ume": {
        "name": "mc:chips_ume",
        "result": {
            "id": "mc:chips_ume",
            "count": 3
        },
        "requiredLevel": 82,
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
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "chips_chili": {
        "name": "mc:chips_chili",
        "result": {
            "id": "mc:chips_chili",
            "count": 3
        },
        "requiredLevel": 81,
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
        "baseMoney": 209.4,
        "baseXp": 139.6
    },
    "chips_honey_butter": {
        "name": "mc:chips_honey_butter",
        "result": {
            "id": "mc:chips_honey_butter",
            "count": 3
        },
        "requiredLevel": 46,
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
        "baseMoney": 125.4,
        "baseXp": 83.6
    },
    "chips_shrimp": {
        "name": "mc:chips_shrimp",
        "result": {
            "id": "mc:chips_shrimp",
            "count": 3
        },
        "requiredLevel": 94,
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
        "baseMoney": 240.6,
        "baseXp": 160.4
    },
    "okaki_soy": {
        "name": "mc:okaki_soy",
        "result": {
            "id": "mc:okaki_soy",
            "count": 3
        },
        "requiredLevel": 82,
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
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "okaki_shrimp": {
        "name": "mc:okaki_shrimp",
        "result": {
            "id": "mc:okaki_shrimp",
            "count": 3
        },
        "requiredLevel": 95,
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
        "baseMoney": 243.0,
        "baseXp": 162.0
    },
    "okaki_zarame": {
        "name": "mc:okaki_zarame",
        "result": {
            "id": "mc:okaki_zarame",
            "count": 3
        },
        "requiredLevel": 95,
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
        "baseMoney": 243.0,
        "baseXp": 162.0
    },
    "okaki_sesame": {
        "name": "mc:okaki_sesame",
        "result": {
            "id": "mc:okaki_sesame",
            "count": 3
        },
        "requiredLevel": 95,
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
        "baseMoney": 243.0,
        "baseXp": 162.0
    },
    "okaki_aonori": {
        "name": "mc:okaki_aonori",
        "result": {
            "id": "mc:okaki_aonori",
            "count": 3
        },
        "requiredLevel": 95,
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
        "baseMoney": 243.0,
        "baseXp": 162.0
    },
    "okaki_mayo": {
        "name": "mc:okaki_mayo",
        "result": {
            "id": "mc:okaki_mayo",
            "count": 3
        },
        "requiredLevel": 82,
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
        "baseMoney": 211.8,
        "baseXp": 141.2
    },
    "okaki_karashi": {
        "name": "mc:okaki_karashi",
        "result": {
            "id": "mc:okaki_karashi",
            "count": 3
        },
        "requiredLevel": 95,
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
        "baseMoney": 243.0,
        "baseXp": 162.0
    }
    // Food catalog end
};
