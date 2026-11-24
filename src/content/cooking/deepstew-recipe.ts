export const DeepStewRecipes = {
    "premium_beef_stew": {
        name: "minecraft:mushroom_stew",
        result: "minecraft:mushroom_stew",
        ingredients: {
            "mc:beef_loin": 8,
            "minecraft:potato": 6,
            "minecraft:carrot": 6,
            "minecraft:brown_mushroom": 4,
            "mc:onion": 4
        },
        seasonings: {
            "minecraft:sugar": 3,
            "mc:salt": 4,
            "mc:pepper": 3,
            //"kurokku:bay_leaf": 2
        },
        maxSeasonings: 6,
        needHeat: [180, 240],
        baseActions: 20,
        requiredLevel: 1,
        baseMoney: 18,
        baseXp: 35
    },
    // Food catalog start
    "worcestershire_sauce": {
        "name": "mc:worcestershire_sauce",
        "result": {
            "id": "mc:worcestershire_sauce",
            "count": 3
        },
        "requiredLevel": 32,
        "needHeat": [
            90,
            120
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tomato": 1,
            "mc:onion": 1,
            "mc:vinegar": 1,
            "minecraft:sugar": 1,
            "mc:pepper": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 91.8,
        "baseXp": 61.2
    },
    "oyster_sauce": {
        "name": "mc:oyster_sauce",
        "result": {
            "id": "mc:oyster_sauce",
            "count": 2
        },
        "requiredLevel": 22,
        "needHeat": [
            90,
            120
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:oyster": 2,
            "mc:syoyu": 1,
            "minecraft:sugar": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 67.8,
        "baseXp": 45.2
    },
    "chicken_stock": {
        "name": "mc:chicken_stock",
        "result": [
            {
                "id": "mc:chicken_stock",
                "count": 2
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 27,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:chicken": 1,
            "minecraft:bone": 1,
            "mc:leek": 1,
            "mc:water_cup": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 79.8,
        "baseXp": 53.2
    },
    "consomme": {
        "name": "mc:consomme",
        "result": [
            {
                "id": "mc:consomme",
                "count": 2
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 33,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:onion": 1,
            "minecraft:carrot": 1,
            "mc:celery": 1,
            "mc:water_cup": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 94.2,
        "baseXp": 62.8
    },
    "pork_bone_broth": {
        "name": "mc:pork_bone_broth",
        "result": [
            {
                "id": "mc:pork_bone_broth",
                "count": 2
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 27,
        "needHeat": [
            110,
            130
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:bone": 2,
            "mc:pork_boned_rib": 1,
            "mc:garlic": 1,
            "mc:water_cup": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 79.8,
        "baseXp": 53.2
    },
    "soup_stock": {
        "name": "mc:soup_stock",
        "result": [
            {
                "id": "mc:soup_stock",
                "count": 2
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 34,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:bone": 1,
            "minecraft:carrot": 1,
            "mc:onion": 1,
            "mc:celery": 1,
            "mc:water_cup": 2
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 96.6,
        "baseXp": 64.4
    },
    "demi_glace_sauce": {
        "name": "mc:demi_glace_sauce",
        "result": {
            "id": "mc:demi_glace_sauce",
            "count": 3
        },
        "requiredLevel": 57,
        "needHeat": [
            100,
            130
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:tomato_sauce": 1,
            "mc:red_wine": 1,
            "mc:consomme": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 151.8,
        "baseXp": 101.2
    },
    "ramen_soup": {
        "name": "mc:ramen_soup",
        "result": {
            "id": "mc:ramen_soup",
            "count": 2
        },
        "requiredLevel": 45,
        "needHeat": [
            100,
            120
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:chicken_stock": 1,
            "mc:pork_bone_broth": 1,
            "mc:syoyu": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 123.0,
        "baseXp": 82.0
    },
    "kakuni": {
        "name": "mc:kakuni",
        "result": {
            "id": "mc:kakuni",
            "count": 2
        },
        "requiredLevel": 184,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_boned_rib": 2,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "mc:cooking_sake": 1,
            "mc:ginger": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:boiled_egg": 1,
            "mc:karashi": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "gyusuji_nikomi": {
        "name": "mc:gyusuji_nikomi",
        "result": {
            "id": "mc:gyusuji_nikomi",
            "count": 2
        },
        "requiredLevel": 263,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:beef_leg": 2,
            "mc:konnyaku": 1,
            "mc:daikon": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:shichimi": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 646.2,
        "baseXp": 430.8
    },
    "motsuni": {
        "name": "mc:motsuni",
        "result": {
            "id": "mc:motsuni",
            "count": 2
        },
        "requiredLevel": 184,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:liver": 1,
            "mc:konnyaku": 1,
            "mc:daikon": 1,
            "mc:burdock": 1,
            "mc:miso": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:shichimi": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "mizutaki": {
        "name": "mc:mizutaki",
        "result": {
            "id": "mc:mizutaki",
            "count": 3
        },
        "requiredLevel": 278,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:chicken_thigh": 2,
            "mc:chicken_stock": 1,
            "mc:napa_cabbage_chopped": 1,
            "mc:tofu": 1,
            "mc:ponzu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:leek": 1,
            "mc:mizuna": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 682.2,
        "baseXp": 454.8
    },
    "oden": {
        "name": "mc:oden",
        "result": {
            "id": "mc:oden",
            "count": 3
        },
        "requiredLevel": 254,
        "needHeat": [
            85,
            100
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:daikon": 1,
            "mc:boiled_egg": 1,
            "mc:konnyaku": 1,
            "mc:chikuwa": 1,
            "mc:satsuma_age": 1,
            "mc:awase_dashi": 2,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:karashi": 1,
            "mc:kombu": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 624.6,
        "baseXp": 416.4
    },
    "okinawa_soba": {
        "name": "mc:okinawa_soba",
        "result": "mc:okinawa_soba",
        "requiredLevel": 252,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:pork_boned_rib": 1,
            "mc:katsuobushi": 1,
            "mc:pork_bone_broth": 1,
            "mc:kamaboko": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:pickled_ginger": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 619.8,
        "baseXp": 413.2
    },
    "hippari_udon": {
        "name": "mc:hippari_udon",
        "result": "mc:hippari_udon",
        "requiredLevel": 270,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:natto": 1,
            "mc:mentsuyu": 1,
            "minecraft:egg": 1,
            "mc:green_onion": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 663.0,
        "baseXp": 442.0
    },
    "kishimen": {
        "name": "mc:kishimen",
        "result": "mc:kishimen",
        "requiredLevel": 270,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:katsuobushi": 1,
            "mc:komatsuna": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:kamaboko": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 663.0,
        "baseXp": 442.0
    },
    "kasu_udon": {
        "name": "mc:kasu_udon",
        "result": "mc:kasu_udon",
        "requiredLevel": 276,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:beef_leg": 1,
            "mc:food_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 677.4,
        "baseXp": 451.6
    },
    "hiroshima_tsukemen": {
        "name": "mc:hiroshima_tsukemen",
        "result": "mc:hiroshima_tsukemen",
        "requiredLevel": 263,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:chili_oil": 1,
            "mc:syoyu": 1,
            "mc:cabbage_chopped": 1,
            "mc:chashu": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 646.2,
        "baseXp": 430.8
    },
    "sanuki_bukkake": {
        "name": "mc:sanuki_bukkake",
        "result": "mc:sanuki_bukkake",
        "requiredLevel": 273,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:daikon_grated": 1,
            "mc:grated_ginger": 1,
            "mc:lemon": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 670.2,
        "baseXp": 446.8
    },
    "nagasaki_champon": {
        "name": "mc:nagasaki_champon",
        "result": "mc:nagasaki_champon",
        "requiredLevel": 262,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:noodle": 1,
            "mc:pork_bone_broth": 1,
            "mc:chicken_stock": 1,
            "mc:cabbage_chopped": 1,
            "mc:squid_rings": 1,
            "mc:kamaboko": 1,
            "mc:bean_sprouts": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 643.8,
        "baseXp": 429.2
    },
    "hakata_mentai_ramen": {
        "name": "mc:hakata_mentai_ramen",
        "result": "mc:hakata_mentai_ramen",
        "requiredLevel": 280,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 2,
            "mc:pork_bone_broth": 1,
            "mc:chashu": 1,
            "mc:pickled_ginger": 1,
            "mc:green_onion": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 687.0,
        "baseXp": 458.0
    },
    "soup_curry_hokkaido": {
        "name": "mc:soup_curry_hokkaido",
        "result": {
            "id": "mc:soup_curry_hokkaido",
            "count": 2
        },
        "requiredLevel": 243,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:chicken_stock": 1,
            "mc:curry_powder": 1,
            "minecraft:potato": 1,
            "mc:pumpkin_dice": 1,
            "minecraft:carrot": 1,
            "mc:broccoli_florets": 1,
            "mc:sweet_corn": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 598.2,
        "baseXp": 398.8
    },
    "wanko": {
        "name": "mc:wanko",
        "result": "mc:wanko",
        "requiredLevel": 278,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soba_noodle": 2,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:nori": 1,
            "mc:salmon_roe": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 682.2,
        "baseXp": 454.8
    },
    "toshikoshi_soba": {
        "name": "mc:toshikoshi_soba",
        "result": "mc:toshikoshi_soba",
        "requiredLevel": 271,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:shrimp_tempra": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 665.4,
        "baseXp": 443.6
    },
    "kitsune_udon": {
        "name": "mc:kitsune_udon",
        "result": "mc:kitsune_udon",
        "requiredLevel": 272,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:aburaage": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:kamaboko": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 667.8,
        "baseXp": 445.2
    },
    "tempura_udon": {
        "name": "mc:tempura_udon",
        "result": "mc:tempura_udon",
        "requiredLevel": 276,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:shrimp_tempra": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:kamaboko": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 677.4,
        "baseXp": 451.6
    },
    "curry_udon": {
        "name": "mc:curry_udon",
        "result": "mc:curry_udon",
        "requiredLevel": 248,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:curry_roux": 1,
            "mc:awase_dashi": 1,
            "mc:pork_thin_slices": 1,
            "mc:onion_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:potato_starch": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 610.2,
        "baseXp": 406.8
    },
    "zaru_soba": {
        "name": "mc:zaru_soba",
        "result": "mc:zaru_soba",
        "requiredLevel": 266,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:nori": 1,
            "mc:grated_wasabi": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 653.4,
        "baseXp": 435.6
    },
    "syoyu_ramen": {
        "name": "mc:syoyu_ramen",
        "result": "mc:syoyu_ramen",
        "requiredLevel": 269,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:chicken_stock": 1,
            "mc:syoyu": 1,
            "mc:chashu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:boiled_egg": 1,
            "mc:bamboo_shoot": 1,
            "mc:green_onion": 1,
            "mc:nori": 1
        },
        "maxSeasonings": 4,
        "baseMoney": 660.6,
        "baseXp": 440.4
    },
    "miso_ramen": {
        "name": "mc:miso_ramen",
        "result": "mc:miso_ramen",
        "requiredLevel": 213,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:pork_bone_broth": 1,
            "mc:miso": 1,
            "mc:bean_sprouts": 1,
            "mc:pork_minced": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:sweet_corn": 1,
            "mc:butter": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 526.2,
        "baseXp": 350.8
    },
    "salt_ramen": {
        "name": "mc:salt_ramen",
        "result": "mc:salt_ramen",
        "requiredLevel": 268,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:chicken_stock": 1,
            "mc:salt": 1,
            "mc:chashu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:boiled_egg": 1,
            "mc:bamboo_shoot": 1,
            "mc:green_onion": 1,
            "mc:wakame": 1
        },
        "maxSeasonings": 4,
        "baseMoney": 658.2,
        "baseXp": 438.8
    },
    "boiled_egg": {
        "name": "mc:boiled_egg",
        "result": "mc:boiled_egg",
        "requiredLevel": 27,
        "needHeat": [
            80,
            100
        ],
        "baseActions": 7,
        "ingredients": {
            "minecraft:egg": 1
        },
        "seasonings": {
            "mc:salt": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 79.8,
        "baseXp": 53.2
    },
    "pot_roast": {
        "name": "mc:pot_roast",
        "result": {
            "id": "mc:pot_roast",
            "count": 3
        },
        "requiredLevel": 213,
        "needHeat": [
            120,
            160
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:beef_leg": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:onion_slice": 1,
            "mc:consomme": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:red_wine": 1,
            "mc:celery": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 526.2,
        "baseXp": 350.8
    },
    "eggs_benedict": {
        "name": "mc:eggs_benedict",
        "result": "mc:eggs_benedict",
        "requiredLevel": 214,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:circle_bread": 1,
            "mc:ham": 1,
            "minecraft:egg": 2,
            "mc:hollandaise_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parsley": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 528.6,
        "baseXp": 352.4
    },
    "crab_boiled": {
        "name": "mc:crab_boiled",
        "result": "mc:crab_boiled",
        "requiredLevel": 50,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crab": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon_juice": 1,
            "mc:butter": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 135.0,
        "baseXp": 90.0
    },
    "lobster_boiled": {
        "name": "mc:lobster_boiled",
        "result": "mc:lobster_boiled",
        "requiredLevel": 51,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:lobster": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon_juice": 1,
            "mc:butter": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 137.4,
        "baseXp": 91.6
    },
    "mantis_shrimp_boiled": {
        "name": "mc:mantis_shrimp_boiled",
        "result": "mc:mantis_shrimp_boiled",
        "requiredLevel": 51,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:mantis_shrimp": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon_juice": 1,
            "mc:butter": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 137.4,
        "baseXp": 91.6
    },
    "crayfish_boiled": {
        "name": "mc:crayfish_boiled",
        "result": "mc:crayfish_boiled",
        "requiredLevel": 50,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:crayfish": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:lemon_juice": 1,
            "mc:butter": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 135.0,
        "baseXp": 90.0
    },
    "veg_carrot_gomaae": {
        "name": "mc:veg_carrot_gomaae",
        "result": {
            "id": "mc:veg_carrot_gomaae",
            "count": 2
        },
        "requiredLevel": 97,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:carrot": 1,
            "mc:roasted_sesame": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 247.8,
        "baseXp": 165.2
    },
    "veg_carrot_namul": {
        "name": "mc:veg_carrot_namul",
        "result": {
            "id": "mc:veg_carrot_namul",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:carrot": 1,
            "mc:sesame_oil": 1,
            "mc:garlic": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "veg_cucumber_namul": {
        "name": "mc:veg_cucumber_namul",
        "result": {
            "id": "mc:veg_cucumber_namul",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cucumber": 1,
            "mc:sesame_oil": 1,
            "mc:garlic": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "veg_corn_yudeta": {
        "name": "mc:veg_corn_yudeta",
        "result": {
            "id": "mc:veg_corn_yudeta",
            "count": 2
        },
        "requiredLevel": 31,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "veg_bell_pepper_namul": {
        "name": "mc:veg_bell_pepper_namul",
        "result": {
            "id": "mc:veg_bell_pepper_namul",
            "count": 2
        },
        "requiredLevel": 167,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bell_pepper": 1,
            "mc:sesame_oil": 1,
            "mc:garlic": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 415.8,
        "baseXp": 277.2
    },
    "veg_lettuce_namul": {
        "name": "mc:veg_lettuce_namul",
        "result": {
            "id": "mc:veg_lettuce_namul",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lettuce": 1,
            "mc:sesame_oil": 1,
            "mc:garlic": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "veg_asparagus_gomaae": {
        "name": "mc:veg_asparagus_gomaae",
        "result": {
            "id": "mc:veg_asparagus_gomaae",
            "count": 2
        },
        "requiredLevel": 97,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:asparagus": 1,
            "mc:roasted_sesame": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 247.8,
        "baseXp": 165.2
    },
    "veg_asparagus_ohitashi": {
        "name": "mc:veg_asparagus_ohitashi",
        "result": {
            "id": "mc:veg_asparagus_ohitashi",
            "count": 2
        },
        "requiredLevel": 247,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:asparagus": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:katsuobushi": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 607.8,
        "baseXp": 405.2
    },
    "veg_asparagus_yudeta": {
        "name": "mc:veg_asparagus_yudeta",
        "result": {
            "id": "mc:veg_asparagus_yudeta",
            "count": 2
        },
        "requiredLevel": 31,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:asparagus": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "veg_broccoli_yudeta": {
        "name": "mc:veg_broccoli_yudeta",
        "result": {
            "id": "mc:veg_broccoli_yudeta",
            "count": 2
        },
        "requiredLevel": 31,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:broccoli": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "veg_broccoli_gomaae": {
        "name": "mc:veg_broccoli_gomaae",
        "result": {
            "id": "mc:veg_broccoli_gomaae",
            "count": 2
        },
        "requiredLevel": 97,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:broccoli": 1,
            "mc:roasted_sesame": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 247.8,
        "baseXp": 165.2
    },
    "veg_broccoli_namul": {
        "name": "mc:veg_broccoli_namul",
        "result": {
            "id": "mc:veg_broccoli_namul",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:broccoli": 1,
            "mc:sesame_oil": 1,
            "mc:garlic": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "veg_cauliflower_yudeta": {
        "name": "mc:veg_cauliflower_yudeta",
        "result": {
            "id": "mc:veg_cauliflower_yudeta",
            "count": 2
        },
        "requiredLevel": 31,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cauliflower": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "veg_komatsuna_gomaae": {
        "name": "mc:veg_komatsuna_gomaae",
        "result": {
            "id": "mc:veg_komatsuna_gomaae",
            "count": 2
        },
        "requiredLevel": 97,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:komatsuna": 1,
            "mc:roasted_sesame": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 247.8,
        "baseXp": 165.2
    },
    "veg_komatsuna_namul": {
        "name": "mc:veg_komatsuna_namul",
        "result": {
            "id": "mc:veg_komatsuna_namul",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:komatsuna": 1,
            "mc:sesame_oil": 1,
            "mc:garlic": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "veg_mizuna_namul": {
        "name": "mc:veg_mizuna_namul",
        "result": {
            "id": "mc:veg_mizuna_namul",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mizuna": 1,
            "mc:sesame_oil": 1,
            "mc:garlic": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "veg_shungiku_gomaae": {
        "name": "mc:veg_shungiku_gomaae",
        "result": {
            "id": "mc:veg_shungiku_gomaae",
            "count": 2
        },
        "requiredLevel": 97,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shungiku": 1,
            "mc:roasted_sesame": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 247.8,
        "baseXp": 165.2
    },
    "veg_shungiku_ohitashi": {
        "name": "mc:veg_shungiku_ohitashi",
        "result": {
            "id": "mc:veg_shungiku_ohitashi",
            "count": 2
        },
        "requiredLevel": 248,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:shungiku": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:katsuobushi": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 610.2,
        "baseXp": 406.8
    },
    "veg_shungiku_namul": {
        "name": "mc:veg_shungiku_namul",
        "result": {
            "id": "mc:veg_shungiku_namul",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shungiku": 1,
            "mc:sesame_oil": 1,
            "mc:garlic": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "veg_nira_ohitashi": {
        "name": "mc:veg_nira_ohitashi",
        "result": {
            "id": "mc:veg_nira_ohitashi",
            "count": 2
        },
        "requiredLevel": 247,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:nira": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:katsuobushi": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 607.8,
        "baseXp": 405.2
    },
    "veg_nira_namul": {
        "name": "mc:veg_nira_namul",
        "result": {
            "id": "mc:veg_nira_namul",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:nira": 1,
            "mc:sesame_oil": 1,
            "mc:garlic": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "veg_okra_gomaae": {
        "name": "mc:veg_okra_gomaae",
        "result": {
            "id": "mc:veg_okra_gomaae",
            "count": 2
        },
        "requiredLevel": 97,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:okra": 1,
            "mc:roasted_sesame": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 247.8,
        "baseXp": 165.2
    },
    "veg_okra_ohitashi": {
        "name": "mc:veg_okra_ohitashi",
        "result": {
            "id": "mc:veg_okra_ohitashi",
            "count": 2
        },
        "requiredLevel": 247,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:okra": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:katsuobushi": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 607.8,
        "baseXp": 405.2
    },
    "veg_okra_yudeta": {
        "name": "mc:veg_okra_yudeta",
        "result": {
            "id": "mc:veg_okra_yudeta",
            "count": 2
        },
        "requiredLevel": 32,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:okra": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 91.8,
        "baseXp": 61.2
    },
    "veg_snow_peas_gomaae": {
        "name": "mc:veg_snow_peas_gomaae",
        "result": {
            "id": "mc:veg_snow_peas_gomaae",
            "count": 2
        },
        "requiredLevel": 97,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:snow_peas": 1,
            "mc:roasted_sesame": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 247.8,
        "baseXp": 165.2
    },
    "veg_snow_peas_yudeta": {
        "name": "mc:veg_snow_peas_yudeta",
        "result": {
            "id": "mc:veg_snow_peas_yudeta",
            "count": 2
        },
        "requiredLevel": 32,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:snow_peas": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 91.8,
        "baseXp": 61.2
    },
    "veg_green_beans_yudeta": {
        "name": "mc:veg_green_beans_yudeta",
        "result": {
            "id": "mc:veg_green_beans_yudeta",
            "count": 2
        },
        "requiredLevel": 31,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:green_beans": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "veg_paprika_namul": {
        "name": "mc:veg_paprika_namul",
        "result": {
            "id": "mc:veg_paprika_namul",
            "count": 2
        },
        "requiredLevel": 168,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:paprika": 1,
            "mc:sesame_oil": 1,
            "mc:garlic": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "veg_bitter_melon_gomaae": {
        "name": "mc:veg_bitter_melon_gomaae",
        "result": {
            "id": "mc:veg_bitter_melon_gomaae",
            "count": 2
        },
        "requiredLevel": 97,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bitter_melon": 1,
            "mc:roasted_sesame": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 247.8,
        "baseXp": 165.2
    },
    "veg_bean_sprouts_ohitashi": {
        "name": "mc:veg_bean_sprouts_ohitashi",
        "result": {
            "id": "mc:veg_bean_sprouts_ohitashi",
            "count": 2
        },
        "requiredLevel": 247,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:bean_sprouts": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:katsuobushi": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 607.8,
        "baseXp": 405.2
    },
    "veg_edamame_yudeta": {
        "name": "mc:veg_edamame_yudeta",
        "result": {
            "id": "mc:veg_edamame_yudeta",
            "count": 2
        },
        "requiredLevel": 31,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:green_soybeans": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 89.4,
        "baseXp": 59.6
    },
    "meat_beef_thin_shabu": {
        "name": "mc:meat_beef_thin_shabu",
        "result": {
            "id": "mc:meat_beef_thin_shabu",
            "count": 2
        },
        "requiredLevel": 278,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:kombu": 1,
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:ponzu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:goma_dare": 1,
            "mc:enoki": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 682.2,
        "baseXp": 454.8
    },
    "meat_beef_loin_shabu": {
        "name": "mc:meat_beef_loin_shabu",
        "result": {
            "id": "mc:meat_beef_loin_shabu",
            "count": 2
        },
        "requiredLevel": 278,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:beef_loin": 1,
            "mc:kombu": 1,
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:ponzu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:goma_dare": 1,
            "mc:enoki": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 682.2,
        "baseXp": 454.8
    },
    "meat_pork_thin_shabu": {
        "name": "mc:meat_pork_thin_shabu",
        "result": {
            "id": "mc:meat_pork_thin_shabu",
            "count": 2
        },
        "requiredLevel": 278,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_thin_slices": 1,
            "mc:kombu": 1,
            "mc:napa_cabbage": 1,
            "mc:tofu": 1,
            "mc:ponzu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:goma_dare": 1,
            "mc:enoki": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 682.2,
        "baseXp": 454.8
    },
    "ramen_chashumen": {
        "name": "mc:ramen_chashumen",
        "result": "mc:ramen_chashumen",
        "requiredLevel": 266,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:ramen_soup": 1,
            "mc:chashu": 2,
            "mc:syoyu": 1,
            "mc:green_onion": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 653.4,
        "baseXp": 435.6
    },
    "ramen_negi": {
        "name": "mc:ramen_negi",
        "result": "mc:ramen_negi",
        "requiredLevel": 249,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:ramen_soup": 1,
            "mc:green_onion": 2,
            "mc:syoyu": 1,
            "mc:chili_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 612.6,
        "baseXp": 408.4
    },
    "ramen_ajitama": {
        "name": "mc:ramen_ajitama",
        "result": "mc:ramen_ajitama",
        "requiredLevel": 266,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:ramen_soup": 1,
            "mc:boiled_egg": 1,
            "mc:syoyu": 1,
            "mc:chashu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 653.4,
        "baseXp": 435.6
    },
    "ramen_wantan": {
        "name": "mc:ramen_wantan",
        "result": "mc:ramen_wantan",
        "requiredLevel": 231,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:ramen_soup": 1,
            "mc:gyoza_wrapper": 1,
            "mc:pork_minced": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "ramen_chicken_paitan": {
        "name": "mc:ramen_chicken_paitan",
        "result": "mc:ramen_chicken_paitan",
        "requiredLevel": 230,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:ramen_soup": 1,
            "mc:chicken_stock": 1,
            "minecraft:chicken": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 567.0,
        "baseXp": 378.0
    },
    "ramen_niboshi": {
        "name": "mc:ramen_niboshi",
        "result": "mc:ramen_niboshi",
        "requiredLevel": 266,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:ramen_soup": 1,
            "mc:niboshi": 1,
            "mc:syoyu": 1,
            "mc:chashu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 653.4,
        "baseXp": 435.6
    },
    "ramen_gyokai_tonkotsu": {
        "name": "mc:ramen_gyokai_tonkotsu",
        "result": "mc:ramen_gyokai_tonkotsu",
        "requiredLevel": 266,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:ramen_soup": 1,
            "mc:pork_bone_broth": 1,
            "mc:katsuobushi": 1,
            "mc:chashu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 653.4,
        "baseXp": 435.6
    },
    "ramen_karamiso": {
        "name": "mc:ramen_karamiso",
        "result": "mc:ramen_karamiso",
        "requiredLevel": 254,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:ramen_soup": 1,
            "mc:miso": 1,
            "mc:chili_oil": 1,
            "mc:bean_sprouts": 1,
            "mc:pork_minced": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 624.6,
        "baseXp": 416.4
    },
    "ramen_tanmen": {
        "name": "mc:ramen_tanmen",
        "result": "mc:ramen_tanmen",
        "requiredLevel": 235,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:ramen_soup": 1,
            "mc:cabbage_chopped": 1,
            "mc:bean_sprouts": 1,
            "minecraft:carrot": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 579.0,
        "baseXp": 386.0
    },
    "ramen_sanmamen": {
        "name": "mc:ramen_sanmamen",
        "result": "mc:ramen_sanmamen",
        "requiredLevel": 235,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:ramen_soup": 1,
            "mc:bean_sprouts": 1,
            "mc:pork_thin_slices": 1,
            "mc:potato_starch": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 579.0,
        "baseXp": 386.0
    },
    "ramen_kotteri_garlic": {
        "name": "mc:ramen_kotteri_garlic",
        "result": "mc:ramen_kotteri_garlic",
        "requiredLevel": 266,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:ramen_soup": 1,
            "mc:garlic": 1,
            "mc:pork_bone_broth": 1,
            "mc:chashu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 653.4,
        "baseXp": 435.6
    },
    "ramen_yuzu_shio": {
        "name": "mc:ramen_yuzu_shio",
        "result": "mc:ramen_yuzu_shio",
        "requiredLevel": 266,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:ramen_soup": 1,
            "mc:yuzu_peel": 1,
            "mc:salt": 1,
            "mc:chashu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 653.4,
        "baseXp": 435.6
    },
    "ramen_corn_butter": {
        "name": "mc:ramen_corn_butter",
        "result": "mc:ramen_corn_butter",
        "requiredLevel": 231,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:ramen_soup": 1,
            "mc:sweet_corn": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "ramen_mabo": {
        "name": "mc:ramen_mabo",
        "result": "mc:ramen_mabo",
        "requiredLevel": 235,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:ramen_soup": 1,
            "mc:tofu": 1,
            "mc:doubanjiang": 1,
            "mc:pork_minced": 1,
            "mc:potato_starch": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 579.0,
        "baseXp": 386.0
    },
    "ramen_kimchi": {
        "name": "mc:ramen_kimchi",
        "result": "mc:ramen_kimchi",
        "requiredLevel": 220,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:noodle": 1,
            "mc:ramen_soup": 1,
            "mc:kimchi": 1,
            "mc:pork_thin_slices": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 543.0,
        "baseXp": 362.0
    },
    "ramen_jiro": {
        "name": "mc:ramen_jiro",
        "result": "mc:ramen_jiro",
        "requiredLevel": 274,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:noodle": 1,
            "mc:ramen_soup": 1,
            "mc:pork_bone_broth": 1,
            "mc:bean_sprouts": 2,
            "mc:cabbage_chopped": 1,
            "mc:chashu": 1,
            "mc:garlic": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 672.6,
        "baseXp": 448.4
    },
    "udon_tanuki": {
        "name": "mc:udon_tanuki",
        "result": "mc:udon_tanuki",
        "requiredLevel": 277,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:green_onion": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 679.8,
        "baseXp": 453.2
    },
    "udon_wakame": {
        "name": "mc:udon_wakame",
        "result": "mc:udon_wakame",
        "requiredLevel": 273,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:wakame": 1,
            "mc:green_onion": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 670.2,
        "baseXp": 446.8
    },
    "udon_tororo": {
        "name": "mc:udon_tororo",
        "result": "mc:udon_tororo",
        "requiredLevel": 273,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:grated_nagaimo": 1,
            "mc:nori": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 670.2,
        "baseXp": 446.8
    },
    "udon_sansai": {
        "name": "mc:udon_sansai",
        "result": "mc:udon_sansai",
        "requiredLevel": 273,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:bamboo_shoot": 1,
            "mc:shiitake": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 670.2,
        "baseXp": 446.8
    },
    "udon_kamatama": {
        "name": "mc:udon_kamatama",
        "result": "mc:udon_kamatama",
        "requiredLevel": 273,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "minecraft:egg": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 670.2,
        "baseXp": 446.8
    },
    "udon_chikara": {
        "name": "mc:udon_chikara",
        "result": "mc:udon_chikara",
        "requiredLevel": 273,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:mochi_dough": 1,
            "mc:green_onion": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 670.2,
        "baseXp": 446.8
    },
    "udon_karaage": {
        "name": "mc:udon_karaage",
        "result": "mc:udon_karaage",
        "requiredLevel": 277,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:chicken_thigh": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 679.8,
        "baseXp": 453.2
    },
    "udon_kakiage": {
        "name": "mc:udon_kakiage",
        "result": "mc:udon_kakiage",
        "requiredLevel": 279,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 684.6,
        "baseXp": 456.4
    },
    "udon_nabeyaki": {
        "name": "mc:udon_nabeyaki",
        "result": "mc:udon_nabeyaki",
        "requiredLevel": 279,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:shrimp_tempra": 1,
            "minecraft:egg": 1,
            "mc:kamaboko": 1,
            "mc:shiitake": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 684.6,
        "baseXp": 456.4
    },
    "udon_miso_nikomi": {
        "name": "mc:udon_miso_nikomi",
        "result": "mc:udon_miso_nikomi",
        "requiredLevel": 279,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:miso": 1,
            "minecraft:egg": 1,
            "mc:chicken_thigh": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 684.6,
        "baseXp": 456.4
    },
    "udon_ankake": {
        "name": "mc:udon_ankake",
        "result": "mc:udon_ankake",
        "requiredLevel": 273,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:potato_starch": 1,
            "mc:grated_ginger": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 670.2,
        "baseXp": 446.8
    },
    "udon_bukkake": {
        "name": "mc:udon_bukkake",
        "result": "mc:udon_bukkake",
        "requiredLevel": 273,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:daikon_grated": 1,
            "mc:lemon": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 670.2,
        "baseXp": 446.8
    },
    "soba_kake": {
        "name": "mc:soba_kake",
        "result": "mc:soba_kake",
        "requiredLevel": 267,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:green_onion": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 655.8,
        "baseXp": 437.2
    },
    "soba_tanuki": {
        "name": "mc:soba_tanuki",
        "result": "mc:soba_tanuki",
        "requiredLevel": 275,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:green_onion": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 675.0,
        "baseXp": 450.0
    },
    "soba_tsukimi": {
        "name": "mc:soba_tsukimi",
        "result": "mc:soba_tsukimi",
        "requiredLevel": 271,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "minecraft:egg": 1,
            "mc:green_onion": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 665.4,
        "baseXp": 443.6
    },
    "soba_tororo": {
        "name": "mc:soba_tororo",
        "result": "mc:soba_tororo",
        "requiredLevel": 271,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:grated_nagaimo": 1,
            "mc:nori": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 665.4,
        "baseXp": 443.6
    },
    "soba_sansai": {
        "name": "mc:soba_sansai",
        "result": "mc:soba_sansai",
        "requiredLevel": 271,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:bamboo_shoot": 1,
            "mc:shiitake": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 665.4,
        "baseXp": 443.6
    },
    "soba_niku": {
        "name": "mc:soba_niku",
        "result": "mc:soba_niku",
        "requiredLevel": 271,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:beef_thin_slices": 1,
            "mc:onion_slice": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 665.4,
        "baseXp": 443.6
    },
    "soba_kakiage": {
        "name": "mc:soba_kakiage",
        "result": "mc:soba_kakiage",
        "requiredLevel": 278,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 682.2,
        "baseXp": 454.8
    },
    "soba_wakame": {
        "name": "mc:soba_wakame",
        "result": "mc:soba_wakame",
        "requiredLevel": 267,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:wakame": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 655.8,
        "baseXp": 437.2
    },
    "soba_curry": {
        "name": "mc:soba_curry",
        "result": "mc:soba_curry",
        "requiredLevel": 275,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:curry_roux": 1,
            "mc:leek": 1,
            "mc:pork_thin_slices": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 675.0,
        "baseXp": 450.0
    },
    "soba_morisoba": {
        "name": "mc:soba_morisoba",
        "result": "mc:soba_morisoba",
        "requiredLevel": 271,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:green_onion": 1,
            "mc:grated_wasabi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 665.4,
        "baseXp": 443.6
    },
    "soba_tensaru": {
        "name": "mc:soba_tensaru",
        "result": "mc:soba_tensaru",
        "requiredLevel": 271,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:shrimp_tempra": 1,
            "mc:grated_wasabi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 665.4,
        "baseXp": 443.6
    },
    "tonkotsu_ramen": {
        "name": "mc:tonkotsu_ramen",
        "result": "mc:tonkotsu_ramen",
        "requiredLevel": 269,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:pork_bone_broth": 1,
            "mc:chashu": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:pickled_ginger": 1,
            "mc:green_onion": 1,
            "mc:bamboo_shoot": 1,
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 4,
        "baseMoney": 660.6,
        "baseXp": 440.4
    },
    "iekei_ramen": {
        "name": "mc:iekei_ramen",
        "result": "mc:iekei_ramen",
        "requiredLevel": 273,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:pork_bone_broth": 1,
            "mc:syoyu": 1,
            "mc:chashu": 1,
            "mc:spinach_chopped": 1,
            "mc:nori": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:boiled_egg": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 670.2,
        "baseXp": 446.8
    },
    "tantanmen": {
        "name": "mc:tantanmen",
        "result": "mc:tantanmen",
        "requiredLevel": 261,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:noodle": 1,
            "mc:chicken_stock": 1,
            "mc:sesame_paste": 1,
            "mc:pork_minced": 1,
            "mc:chili_oil": 1,
            "mc:bok_choy": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:sansho_powder": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 641.4,
        "baseXp": 427.6
    },
    "hiyashi_chuka": {
        "name": "mc:hiyashi_chuka",
        "result": "mc:hiyashi_chuka",
        "requiredLevel": 279,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:noodle": 1,
            "mc:ham": 1,
            "mc:cucumber": 1,
            "mc:egg_beaten": 1,
            "mc:tomato_slice": 1,
            "mc:sweet_vinegar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:karashi": 1,
            "mc:pickled_ginger": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 684.6,
        "baseXp": 456.4
    },
    "tsukemen": {
        "name": "mc:tsukemen",
        "result": "mc:tsukemen",
        "requiredLevel": 272,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 2,
            "mc:pork_bone_broth": 1,
            "mc:katsuobushi": 1,
            "mc:syoyu": 1,
            "mc:chashu": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:bamboo_shoot": 1,
            "mc:boiled_egg": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 667.8,
        "baseXp": 445.2
    },
    "abura_soba": {
        "name": "mc:abura_soba",
        "result": "mc:abura_soba",
        "requiredLevel": 268,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:syoyu": 1,
            "mc:sesame_oil": 1,
            "mc:chashu": 1,
            "mc:green_onion": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:chili_oil": 1,
            "mc:rice_vinegar": 1,
            "minecraft:egg": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 658.2,
        "baseXp": 438.8
    },
    "wonton_men": {
        "name": "mc:wonton_men",
        "result": "mc:wonton_men",
        "requiredLevel": 186,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:chicken_stock": 1,
            "mc:gyoza_wrapper": 1,
            "mc:pork_minced": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:bok_choy": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "champon": {
        "name": "mc:champon",
        "result": "mc:champon",
        "requiredLevel": 216,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:noodle": 1,
            "mc:pork_bone_broth": 1,
            "mc:cabbage_chopped": 1,
            "mc:pork_thin_slices": 1,
            "mc:squid_rings": 1,
            "mc:peeled_shrimp": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:kamaboko": 1,
            "mc:bean_sprouts": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 533.4,
        "baseXp": 355.6
    },
    "sapporo_butter_corn": {
        "name": "mc:sapporo_butter_corn",
        "result": "mc:sapporo_butter_corn",
        "requiredLevel": 209,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:pork_bone_broth": 1,
            "mc:miso": 1,
            "mc:butter": 1,
            "mc:sweet_corn": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:bean_sprouts": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 516.6,
        "baseXp": 344.4
    },
    "hiyashi_tanuki": {
        "name": "mc:hiyashi_tanuki",
        "result": "mc:hiyashi_tanuki",
        "requiredLevel": 274,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cucumber_slice": 1,
            "mc:green_onion": 1,
            "mc:grated_wasabi": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 672.6,
        "baseXp": 448.4
    },
    "kake_udon": {
        "name": "mc:kake_udon",
        "result": "mc:kake_udon",
        "requiredLevel": 262,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 643.8,
        "baseXp": 429.2
    },
    "tsukimi_udon": {
        "name": "mc:tsukimi_udon",
        "result": "mc:tsukimi_udon",
        "requiredLevel": 271,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "minecraft:egg": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 665.4,
        "baseXp": 443.6
    },
    "niku_udon": {
        "name": "mc:niku_udon",
        "result": "mc:niku_udon",
        "requiredLevel": 278,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:beef_thin_slices": 1,
            "mc:onion_slice": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:shichimi": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 682.2,
        "baseXp": 454.8
    },
    "kamaage_udon": {
        "name": "mc:kamaage_udon",
        "result": "mc:kamaage_udon",
        "requiredLevel": 263,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:grated_ginger": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 646.2,
        "baseXp": 430.8
    },
    "zaru_udon": {
        "name": "mc:zaru_udon",
        "result": "mc:zaru_udon",
        "requiredLevel": 262,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:grated_ginger": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 643.8,
        "baseXp": 429.2
    },
    "kitsune_soba": {
        "name": "mc:kitsune_soba",
        "result": "mc:kitsune_soba",
        "requiredLevel": 267,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:aburaage": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 655.8,
        "baseXp": 437.2
    },
    "tempura_soba": {
        "name": "mc:tempura_soba",
        "result": "mc:tempura_soba",
        "requiredLevel": 273,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:shrimp_tempra": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 670.2,
        "baseXp": 446.8
    },
    "kamo_nanban": {
        "name": "mc:kamo_nanban",
        "result": "mc:kamo_nanban",
        "requiredLevel": 277,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:soba_noodle": 1,
            "minecraft:chicken": 1,
            "mc:leek": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:shichimi": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 679.8,
        "baseXp": 453.2
    },
    "nishin_soba": {
        "name": "mc:nishin_soba",
        "result": "mc:nishin_soba",
        "requiredLevel": 276,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:herring": 1,
            "mc:syoyu": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 677.4,
        "baseXp": 451.6
    },
    "oroshi_soba": {
        "name": "mc:oroshi_soba",
        "result": "mc:oroshi_soba",
        "requiredLevel": 265,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:daikon_grated": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:katsuobushi": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 651.0,
        "baseXp": 434.0
    },
    "somen": {
        "name": "mc:somen",
        "result": "mc:somen",
        "requiredLevel": 261,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:somen_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:grated_ginger": 1,
            "mc:myoga": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 641.4,
        "baseXp": 427.6
    },
    "nyumen": {
        "name": "mc:nyumen",
        "result": "mc:nyumen",
        "requiredLevel": 263,
        "needHeat": [
            90,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:somen_noodle": 1,
            "mc:awase_dashi": 1,
            "mc:mentsuyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:mitsuba": 1,
            "mc:kamaboko": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 646.2,
        "baseXp": 430.8
    },
    "ravioli": {
        "name": "mc:ravioli",
        "result": {
            "id": "mc:ravioli",
            "count": 2
        },
        "requiredLevel": 231,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "mc:ricotta": 1,
            "mc:spinach_chopped": 1,
            "mc:tomato_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parmesan": 1,
            "mc:basil": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "gnocchi": {
        "name": "mc:gnocchi",
        "result": {
            "id": "mc:gnocchi",
            "count": 2
        },
        "requiredLevel": 90,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 2,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:parmesan": 1,
            "mc:sage": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 231.0,
        "baseXp": 154.0
    },
    "soup_curry": {
        "name": "mc:soup_curry",
        "result": {
            "id": "mc:soup_curry",
            "count": 2
        },
        "requiredLevel": 246,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:chicken_wing": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:eggplant": 1,
            "mc:chicken_stock": 1,
            "mc:curry_powder": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:bell_pepper": 1,
            "mc:boiled_egg": 1,
            "mc:okra": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 605.4,
        "baseXp": 403.6
    },
    "ramen2_shoyu_chashu": {
        "name": "mc:ramen2_shoyu_chashu",
        "result": "mc:ramen2_shoyu_chashu",
        "requiredLevel": 263,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:noodle": 1,
            "mc:chashu": 2,
            "mc:chicken_stock": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 646.2,
        "baseXp": 430.8
    },
    "ramen2_shoyu_negi": {
        "name": "mc:ramen2_shoyu_negi",
        "result": "mc:ramen2_shoyu_negi",
        "requiredLevel": 252,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:green_onion": 2,
            "mc:chili_oil": 1,
            "mc:chicken_stock": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 619.8,
        "baseXp": 413.2
    },
    "ramen2_shoyu_ajitama": {
        "name": "mc:ramen2_shoyu_ajitama",
        "result": "mc:ramen2_shoyu_ajitama",
        "requiredLevel": 185,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:noodle": 1,
            "mc:boiled_egg": 1,
            "mc:syoyu": 2,
            "mc:chicken_stock": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "ramen2_shoyu_butter_corn": {
        "name": "mc:ramen2_shoyu_butter_corn",
        "result": "mc:ramen2_shoyu_butter_corn",
        "requiredLevel": 202,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:butter": 1,
            "mc:sweet_corn": 1,
            "mc:chicken_stock": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 499.8,
        "baseXp": 333.2
    },
    "ramen2_shoyu_moyashi": {
        "name": "mc:ramen2_shoyu_moyashi",
        "result": "mc:ramen2_shoyu_moyashi",
        "requiredLevel": 185,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:noodle": 1,
            "mc:bean_sprouts": 2,
            "mc:chicken_stock": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "ramen2_shoyu_wonton": {
        "name": "mc:ramen2_shoyu_wonton",
        "result": "mc:ramen2_shoyu_wonton",
        "requiredLevel": 202,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:gyoza_wrapper": 1,
            "mc:pork_minced": 1,
            "mc:chicken_stock": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 499.8,
        "baseXp": 333.2
    },
    "ramen2_shoyu_menma": {
        "name": "mc:ramen2_shoyu_menma",
        "result": "mc:ramen2_shoyu_menma",
        "requiredLevel": 224,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:noodle": 1,
            "mc:bamboo_shoot": 2,
            "mc:syoyu": 2,
            "mc:chicken_stock": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 552.6,
        "baseXp": 368.4
    },
    "ramen2_shoyu_nori": {
        "name": "mc:ramen2_shoyu_nori",
        "result": "mc:ramen2_shoyu_nori",
        "requiredLevel": 185,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:noodle": 1,
            "mc:nori": 2,
            "mc:chicken_stock": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "ramen2_shoyu_yasai": {
        "name": "mc:ramen2_shoyu_yasai",
        "result": "mc:ramen2_shoyu_yasai",
        "requiredLevel": 221,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:noodle": 1,
            "mc:cabbage_chopped": 1,
            "mc:bean_sprouts": 1,
            "minecraft:carrot": 1,
            "mc:nira": 1,
            "mc:chicken_stock": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 545.4,
        "baseXp": 363.6
    },
    "ramen2_shio_chashu": {
        "name": "mc:ramen2_shio_chashu",
        "result": "mc:ramen2_shio_chashu",
        "requiredLevel": 263,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:noodle": 1,
            "mc:chashu": 2,
            "mc:chicken_stock": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 646.2,
        "baseXp": 430.8
    },
    "ramen2_shio_negi": {
        "name": "mc:ramen2_shio_negi",
        "result": "mc:ramen2_shio_negi",
        "requiredLevel": 252,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:green_onion": 2,
            "mc:chili_oil": 1,
            "mc:chicken_stock": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 619.8,
        "baseXp": 413.2
    },
    "ramen2_shio_ajitama": {
        "name": "mc:ramen2_shio_ajitama",
        "result": "mc:ramen2_shio_ajitama",
        "requiredLevel": 202,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:boiled_egg": 1,
            "mc:syoyu": 1,
            "mc:chicken_stock": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 499.8,
        "baseXp": 333.2
    },
    "ramen2_shio_butter_corn": {
        "name": "mc:ramen2_shio_butter_corn",
        "result": "mc:ramen2_shio_butter_corn",
        "requiredLevel": 202,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:butter": 1,
            "mc:sweet_corn": 1,
            "mc:chicken_stock": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 499.8,
        "baseXp": 333.2
    },
    "ramen2_shio_moyashi": {
        "name": "mc:ramen2_shio_moyashi",
        "result": "mc:ramen2_shio_moyashi",
        "requiredLevel": 185,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:noodle": 1,
            "mc:bean_sprouts": 2,
            "mc:chicken_stock": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "ramen2_shio_wonton": {
        "name": "mc:ramen2_shio_wonton",
        "result": "mc:ramen2_shio_wonton",
        "requiredLevel": 202,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:gyoza_wrapper": 1,
            "mc:pork_minced": 1,
            "mc:chicken_stock": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 499.8,
        "baseXp": 333.2
    },
    "ramen2_shio_menma": {
        "name": "mc:ramen2_shio_menma",
        "result": "mc:ramen2_shio_menma",
        "requiredLevel": 233,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:bamboo_shoot": 2,
            "mc:syoyu": 1,
            "mc:chicken_stock": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 574.2,
        "baseXp": 382.8
    },
    "ramen2_shio_nori": {
        "name": "mc:ramen2_shio_nori",
        "result": "mc:ramen2_shio_nori",
        "requiredLevel": 185,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:noodle": 1,
            "mc:nori": 2,
            "mc:chicken_stock": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "ramen2_shio_yasai": {
        "name": "mc:ramen2_shio_yasai",
        "result": "mc:ramen2_shio_yasai",
        "requiredLevel": 221,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:noodle": 1,
            "mc:cabbage_chopped": 1,
            "mc:bean_sprouts": 1,
            "minecraft:carrot": 1,
            "mc:nira": 1,
            "mc:chicken_stock": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 545.4,
        "baseXp": 363.6
    },
    "ramen2_miso_chashu": {
        "name": "mc:ramen2_miso_chashu",
        "result": "mc:ramen2_miso_chashu",
        "requiredLevel": 263,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:noodle": 1,
            "mc:chashu": 2,
            "mc:pork_bone_broth": 1,
            "mc:miso": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 646.2,
        "baseXp": 430.8
    },
    "ramen2_miso_negi": {
        "name": "mc:ramen2_miso_negi",
        "result": "mc:ramen2_miso_negi",
        "requiredLevel": 252,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:green_onion": 2,
            "mc:chili_oil": 1,
            "mc:pork_bone_broth": 1,
            "mc:miso": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 619.8,
        "baseXp": 413.2
    },
    "ramen2_miso_ajitama": {
        "name": "mc:ramen2_miso_ajitama",
        "result": "mc:ramen2_miso_ajitama",
        "requiredLevel": 202,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:boiled_egg": 1,
            "mc:syoyu": 1,
            "mc:pork_bone_broth": 1,
            "mc:miso": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 499.8,
        "baseXp": 333.2
    },
    "ramen2_miso_moyashi": {
        "name": "mc:ramen2_miso_moyashi",
        "result": "mc:ramen2_miso_moyashi",
        "requiredLevel": 185,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:noodle": 1,
            "mc:bean_sprouts": 2,
            "mc:pork_bone_broth": 1,
            "mc:miso": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "ramen2_miso_wonton": {
        "name": "mc:ramen2_miso_wonton",
        "result": "mc:ramen2_miso_wonton",
        "requiredLevel": 202,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:gyoza_wrapper": 1,
            "mc:pork_minced": 1,
            "mc:pork_bone_broth": 1,
            "mc:miso": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 499.8,
        "baseXp": 333.2
    },
    "ramen2_miso_menma": {
        "name": "mc:ramen2_miso_menma",
        "result": "mc:ramen2_miso_menma",
        "requiredLevel": 233,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:bamboo_shoot": 2,
            "mc:syoyu": 1,
            "mc:pork_bone_broth": 1,
            "mc:miso": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 574.2,
        "baseXp": 382.8
    },
    "ramen2_miso_yasai": {
        "name": "mc:ramen2_miso_yasai",
        "result": "mc:ramen2_miso_yasai",
        "requiredLevel": 221,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:noodle": 1,
            "mc:cabbage_chopped": 1,
            "mc:bean_sprouts": 1,
            "minecraft:carrot": 1,
            "mc:nira": 1,
            "mc:pork_bone_broth": 1,
            "mc:miso": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 545.4,
        "baseXp": 363.6
    },
    "ramen2_tonkotsu_chashu": {
        "name": "mc:ramen2_tonkotsu_chashu",
        "result": "mc:ramen2_tonkotsu_chashu",
        "requiredLevel": 260,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:noodle": 1,
            "mc:chashu": 2,
            "mc:pork_bone_broth": 2,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 639.0,
        "baseXp": 426.0
    },
    "ramen2_tonkotsu_negi": {
        "name": "mc:ramen2_tonkotsu_negi",
        "result": "mc:ramen2_tonkotsu_negi",
        "requiredLevel": 246,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:noodle": 1,
            "mc:green_onion": 2,
            "mc:chili_oil": 1,
            "mc:pork_bone_broth": 2,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 605.4,
        "baseXp": 403.6
    },
    "ramen2_tonkotsu_ajitama": {
        "name": "mc:ramen2_tonkotsu_ajitama",
        "result": "mc:ramen2_tonkotsu_ajitama",
        "requiredLevel": 185,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:noodle": 1,
            "mc:boiled_egg": 1,
            "mc:syoyu": 1,
            "mc:pork_bone_broth": 2,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "ramen2_tonkotsu_moyashi": {
        "name": "mc:ramen2_tonkotsu_moyashi",
        "result": "mc:ramen2_tonkotsu_moyashi",
        "requiredLevel": 170,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:noodle": 1,
            "mc:bean_sprouts": 2,
            "mc:pork_bone_broth": 2,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "ramen2_tonkotsu_wonton": {
        "name": "mc:ramen2_tonkotsu_wonton",
        "result": "mc:ramen2_tonkotsu_wonton",
        "requiredLevel": 185,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:noodle": 1,
            "mc:gyoza_wrapper": 1,
            "mc:pork_minced": 1,
            "mc:pork_bone_broth": 2,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "ramen2_tonkotsu_menma": {
        "name": "mc:ramen2_tonkotsu_menma",
        "result": "mc:ramen2_tonkotsu_menma",
        "requiredLevel": 224,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:noodle": 1,
            "mc:bamboo_shoot": 2,
            "mc:syoyu": 1,
            "mc:pork_bone_broth": 2,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 552.6,
        "baseXp": 368.4
    },
    "ramen2_tonkotsu_nori": {
        "name": "mc:ramen2_tonkotsu_nori",
        "result": "mc:ramen2_tonkotsu_nori",
        "requiredLevel": 170,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:noodle": 1,
            "mc:nori": 2,
            "mc:pork_bone_broth": 2,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "ramen2_tonkotsu_yasai": {
        "name": "mc:ramen2_tonkotsu_yasai",
        "result": "mc:ramen2_tonkotsu_yasai",
        "requiredLevel": 213,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:cabbage_chopped": 1,
            "mc:bean_sprouts": 1,
            "minecraft:carrot": 1,
            "mc:nira": 1,
            "mc:pork_bone_broth": 2,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 526.2,
        "baseXp": 350.8
    },
    "ramen2_tantan_chashu": {
        "name": "mc:ramen2_tantan_chashu",
        "result": "mc:ramen2_tantan_chashu",
        "requiredLevel": 267,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:chashu": 2,
            "mc:chicken_stock": 1,
            "mc:sesame_paste": 1,
            "mc:chili_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 655.8,
        "baseXp": 437.2
    },
    "ramen2_tantan_negi": {
        "name": "mc:ramen2_tantan_negi",
        "result": "mc:ramen2_tantan_negi",
        "requiredLevel": 252,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:green_onion": 2,
            "mc:chili_oil": 2,
            "mc:chicken_stock": 1,
            "mc:sesame_paste": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 619.8,
        "baseXp": 413.2
    },
    "ramen2_tantan_ajitama": {
        "name": "mc:ramen2_tantan_ajitama",
        "result": "mc:ramen2_tantan_ajitama",
        "requiredLevel": 259,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:boiled_egg": 1,
            "mc:syoyu": 1,
            "mc:chicken_stock": 1,
            "mc:sesame_paste": 1,
            "mc:chili_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 636.6,
        "baseXp": 424.4
    },
    "ramen2_tantan_moyashi": {
        "name": "mc:ramen2_tantan_moyashi",
        "result": "mc:ramen2_tantan_moyashi",
        "requiredLevel": 252,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:bean_sprouts": 2,
            "mc:chicken_stock": 1,
            "mc:sesame_paste": 1,
            "mc:chili_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 619.8,
        "baseXp": 413.2
    },
    "ramen2_tantan_menma": {
        "name": "mc:ramen2_tantan_menma",
        "result": "mc:ramen2_tantan_menma",
        "requiredLevel": 260,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:bamboo_shoot": 2,
            "mc:syoyu": 1,
            "mc:chicken_stock": 1,
            "mc:sesame_paste": 1,
            "mc:chili_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 639.0,
        "baseXp": 426.0
    },
    "ramen2_tantan_yasai": {
        "name": "mc:ramen2_tantan_yasai",
        "result": "mc:ramen2_tantan_yasai",
        "requiredLevel": 267,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:noodle": 1,
            "mc:cabbage_chopped": 1,
            "mc:bean_sprouts": 1,
            "minecraft:carrot": 1,
            "mc:nira": 1,
            "mc:chicken_stock": 1,
            "mc:sesame_paste": 1,
            "mc:chili_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 655.8,
        "baseXp": 437.2
    },
    "udon_hot_kamo": {
        "name": "mc:udon_hot_kamo",
        "result": "mc:udon_hot_kamo",
        "requiredLevel": 275,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "minecraft:chicken": 1,
            "mc:leek": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 675.0,
        "baseXp": 450.0
    },
    "udon_hot_nameko": {
        "name": "mc:udon_hot_nameko",
        "result": "mc:udon_hot_nameko",
        "requiredLevel": 275,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:mushroom_slice": 1,
            "mc:daikon_grated": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 675.0,
        "baseXp": 450.0
    },
    "udon_cold_kitsune": {
        "name": "mc:udon_cold_kitsune",
        "result": "mc:udon_cold_kitsune",
        "requiredLevel": 278,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:aburaage": 1,
            "minecraft:sugar": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 682.2,
        "baseXp": 454.8
    },
    "udon_cold_tanuki": {
        "name": "mc:udon_cold_tanuki",
        "result": "mc:udon_cold_tanuki",
        "requiredLevel": 275,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 675.0,
        "baseXp": 450.0
    },
    "udon_cold_tsukimi": {
        "name": "mc:udon_cold_tsukimi",
        "result": "mc:udon_cold_tsukimi",
        "requiredLevel": 272,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "minecraft:egg": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 667.8,
        "baseXp": 445.2
    },
    "udon_cold_tororo": {
        "name": "mc:udon_cold_tororo",
        "result": "mc:udon_cold_tororo",
        "requiredLevel": 272,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:grated_nagaimo": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 667.8,
        "baseXp": 445.2
    },
    "udon_cold_ebiten": {
        "name": "mc:udon_cold_ebiten",
        "result": "mc:udon_cold_ebiten",
        "requiredLevel": 272,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:shrimp_tempra": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 667.8,
        "baseXp": 445.2
    },
    "udon_cold_niku": {
        "name": "mc:udon_cold_niku",
        "result": "mc:udon_cold_niku",
        "requiredLevel": 278,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:beef_thin_slices": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 682.2,
        "baseXp": 454.8
    },
    "udon_cold_wakame": {
        "name": "mc:udon_cold_wakame",
        "result": "mc:udon_cold_wakame",
        "requiredLevel": 272,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:wakame": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 667.8,
        "baseXp": 445.2
    },
    "udon_cold_sansai": {
        "name": "mc:udon_cold_sansai",
        "result": "mc:udon_cold_sansai",
        "requiredLevel": 275,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:shiitake": 1,
            "mc:bamboo_shoot": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 675.0,
        "baseXp": 450.0
    },
    "udon_cold_nameko": {
        "name": "mc:udon_cold_nameko",
        "result": "mc:udon_cold_nameko",
        "requiredLevel": 275,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:mushroom_slice": 1,
            "mc:daikon_grated": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 675.0,
        "baseXp": 450.0
    },
    "udon_cold_oroshi": {
        "name": "mc:udon_cold_oroshi",
        "result": "mc:udon_cold_oroshi",
        "requiredLevel": 275,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:daikon_grated": 1,
            "mc:lemon": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 675.0,
        "baseXp": 450.0
    },
    "udon_cold_kakiage": {
        "name": "mc:udon_cold_kakiage",
        "result": "mc:udon_cold_kakiage",
        "requiredLevel": 280,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 687.0,
        "baseXp": 458.0
    },
    "soba_hot_nameko": {
        "name": "mc:soba_hot_nameko",
        "result": "mc:soba_hot_nameko",
        "requiredLevel": 275,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:mushroom_slice": 1,
            "mc:daikon_grated": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 675.0,
        "baseXp": 450.0
    },
    "soba_hot_curry": {
        "name": "mc:soba_hot_curry",
        "result": "mc:soba_hot_curry",
        "requiredLevel": 278,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:curry_roux": 1,
            "mc:onion_slice": 1,
            "mc:pork_thin_slices": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 682.2,
        "baseXp": 454.8
    },
    "soba_hot_chikara": {
        "name": "mc:soba_hot_chikara",
        "result": "mc:soba_hot_chikara",
        "requiredLevel": 271,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:mochi_dough": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 665.4,
        "baseXp": 443.6
    },
    "soba_cold_kitsune": {
        "name": "mc:soba_cold_kitsune",
        "result": "mc:soba_cold_kitsune",
        "requiredLevel": 277,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:aburaage": 1,
            "minecraft:sugar": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 679.8,
        "baseXp": 453.2
    },
    "soba_cold_tsukimi": {
        "name": "mc:soba_cold_tsukimi",
        "result": "mc:soba_cold_tsukimi",
        "requiredLevel": 270,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "minecraft:egg": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 663.0,
        "baseXp": 442.0
    },
    "soba_cold_tororo": {
        "name": "mc:soba_cold_tororo",
        "result": "mc:soba_cold_tororo",
        "requiredLevel": 270,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:grated_nagaimo": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 663.0,
        "baseXp": 442.0
    },
    "soba_cold_ebiten": {
        "name": "mc:soba_cold_ebiten",
        "result": "mc:soba_cold_ebiten",
        "requiredLevel": 270,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:shrimp_tempra": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 663.0,
        "baseXp": 442.0
    },
    "soba_cold_niku": {
        "name": "mc:soba_cold_niku",
        "result": "mc:soba_cold_niku",
        "requiredLevel": 278,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:beef_thin_slices": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 682.2,
        "baseXp": 454.8
    },
    "soba_cold_wakame": {
        "name": "mc:soba_cold_wakame",
        "result": "mc:soba_cold_wakame",
        "requiredLevel": 270,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:wakame": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 663.0,
        "baseXp": 442.0
    },
    "soba_cold_sansai": {
        "name": "mc:soba_cold_sansai",
        "result": "mc:soba_cold_sansai",
        "requiredLevel": 274,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:shiitake": 1,
            "mc:bamboo_shoot": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 672.6,
        "baseXp": 448.4
    },
    "soba_cold_nameko": {
        "name": "mc:soba_cold_nameko",
        "result": "mc:soba_cold_nameko",
        "requiredLevel": 274,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:mushroom_slice": 1,
            "mc:daikon_grated": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 672.6,
        "baseXp": 448.4
    },
    "soba_cold_oroshi": {
        "name": "mc:soba_cold_oroshi",
        "result": "mc:soba_cold_oroshi",
        "requiredLevel": 274,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:daikon_grated": 1,
            "mc:lemon": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 672.6,
        "baseXp": 448.4
    },
    "soba_cold_kakiage": {
        "name": "mc:soba_cold_kakiage",
        "result": "mc:soba_cold_kakiage",
        "requiredLevel": 280,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:soba_noodle": 1,
            "mc:mentsuyu": 1,
            "mc:awase_dashi": 1,
            "mc:onion_slice": 1,
            "minecraft:carrot": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 687.0,
        "baseXp": 458.0
    },
    "gyoza_sui_shrimp": {
        "name": "mc:gyoza_sui_shrimp",
        "result": {
            "id": "mc:gyoza_sui_shrimp",
            "count": 2
        },
        "requiredLevel": 204,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:water_cup": 1,
            "mc:peeled_shrimp": 1,
            "mc:bamboo_shoot": 1,
            "mc:green_onion": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 504.6,
        "baseXp": 336.4
    },
    "gyoza_sui_shiso": {
        "name": "mc:gyoza_sui_shiso",
        "result": {
            "id": "mc:gyoza_sui_shiso",
            "count": 2
        },
        "requiredLevel": 149,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:water_cup": 1,
            "mc:pork_minced": 1,
            "mc:shiso_leaf": 2,
            "mc:grated_ginger": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 372.6,
        "baseXp": 248.4
    },
    "gyoza_sui_cheese": {
        "name": "mc:gyoza_sui_cheese",
        "result": {
            "id": "mc:gyoza_sui_cheese",
            "count": 2
        },
        "requiredLevel": 149,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:water_cup": 1,
            "mc:pork_minced": 1,
            "mc:cheese": 1,
            "mc:cabbage_chopped": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 372.6,
        "baseXp": 248.4
    },
    "gyoza_sui_kimchi": {
        "name": "mc:gyoza_sui_kimchi",
        "result": {
            "id": "mc:gyoza_sui_kimchi",
            "count": 2
        },
        "requiredLevel": 204,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:water_cup": 1,
            "mc:pork_minced": 1,
            "mc:kimchi": 1,
            "mc:tofu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 504.6,
        "baseXp": 336.4
    },
    "gyoza_sui_chicken": {
        "name": "mc:gyoza_sui_chicken",
        "result": {
            "id": "mc:gyoza_sui_chicken",
            "count": 2
        },
        "requiredLevel": 204,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:water_cup": 1,
            "mc:chicken_minced": 1,
            "mc:cabbage_chopped": 1,
            "mc:grated_ginger": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 504.6,
        "baseXp": 336.4
    },
    "gyoza_sui_veg": {
        "name": "mc:gyoza_sui_veg",
        "result": {
            "id": "mc:gyoza_sui_veg",
            "count": 2
        },
        "requiredLevel": 214,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:water_cup": 1,
            "mc:cabbage_chopped": 1,
            "mc:nira": 1,
            "mc:shiitake": 1,
            "mc:harusame": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 528.6,
        "baseXp": 352.4
    },
    "gyoza_sui_beef": {
        "name": "mc:gyoza_sui_beef",
        "result": {
            "id": "mc:gyoza_sui_beef",
            "count": 2
        },
        "requiredLevel": 149,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:water_cup": 1,
            "mc:beef_minced_meat": 1,
            "mc:onion_mizin": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 372.6,
        "baseXp": 248.4
    },
    "suigyoza": {
        "name": "mc:suigyoza",
        "result": {
            "id": "mc:suigyoza",
            "count": 2
        },
        "requiredLevel": 151,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:pork_minced": 1,
            "mc:napa_cabbage_chopped": 1,
            "mc:nira": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:chicken_stock": 1,
            "mc:green_onion": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 377.4,
        "baseXp": 251.6
    },
    "dandan_dry": {
        "name": "mc:dandan_dry",
        "result": "mc:dandan_dry",
        "requiredLevel": 251,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:pork_minced": 1,
            "mc:sesame_paste": 1,
            "mc:chili_oil": 1,
            "mc:sansho_powder": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:bok_choy": 1,
            "mc:peanut": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 617.4,
        "baseXp": 411.6
    },
    "zhajiangmian": {
        "name": "mc:zhajiangmian",
        "result": "mc:zhajiangmian",
        "requiredLevel": 179,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:noodle": 1,
            "mc:pork_minced": 1,
            "mc:tianmianjiang": 1,
            "mc:cucumber": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:leek_chopped": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 444.6,
        "baseXp": 296.4
    },
    "lanzhou_beef_noodle": {
        "name": "mc:lanzhou_beef_noodle",
        "result": "mc:lanzhou_beef_noodle",
        "requiredLevel": 252,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:noodle": 1,
            "mc:beef_leg": 1,
            "mc:daikon": 1,
            "mc:chili_oil": 1,
            "mc:cilantro": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 619.8,
        "baseXp": 413.2
    },
    "taiwan_beef_noodle": {
        "name": "mc:taiwan_beef_noodle",
        "result": "mc:taiwan_beef_noodle",
        "requiredLevel": 214,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:beef_leg": 1,
            "mc:doubanjiang": 1,
            "mc:star_anise": 1,
            "mc:bok_choy": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 528.6,
        "baseXp": 352.4
    },
    "hainan_chicken_rice": {
        "name": "mc:hainan_chicken_rice",
        "result": "mc:hainan_chicken_rice",
        "requiredLevel": 201,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:rice_polished": 1,
            "minecraft:chicken": 1,
            "mc:grated_ginger": 1,
            "mc:chicken_stock": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cucumber_slice": 1,
            "mc:chili_oil": 1,
            "mc:cilantro": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "wonton_soup": {
        "name": "mc:wonton_soup",
        "result": {
            "id": "mc:wonton_soup",
            "count": 2
        },
        "requiredLevel": 120,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:gyoza_wrapper": 1,
            "mc:pork_minced": 1,
            "mc:chicken_stock": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:green_onion": 1,
            "mc:nori": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 303.0,
        "baseXp": 202.0
    },
    "saliva_chicken": {
        "name": "mc:saliva_chicken",
        "result": {
            "id": "mc:saliva_chicken",
            "count": 2
        },
        "requiredLevel": 262,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "minecraft:chicken": 1,
            "mc:chili_oil": 1,
            "mc:sansho_powder": 1,
            "mc:syoyu": 1,
            "mc:rice_vinegar": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:peanut": 1,
            "mc:cilantro": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 643.8,
        "baseXp": 429.2
    },
    "seolleongtang": {
        "name": "mc:seolleongtang",
        "result": {
            "id": "mc:seolleongtang",
            "count": 2
        },
        "requiredLevel": 104,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:beef": 1,
            "minecraft:bone": 2,
            "mc:green_onion": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:noodle": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 264.6,
        "baseXp": 176.4
    },
    "galbitang": {
        "name": "mc:galbitang",
        "result": {
            "id": "mc:galbitang",
            "count": 2
        },
        "requiredLevel": 177,
        "needHeat": [
            95,
            120
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_short_rib": 1,
            "mc:daikon": 1,
            "mc:green_onion": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:harusame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "naengmyeon": {
        "name": "mc:naengmyeon",
        "result": "mc:naengmyeon",
        "requiredLevel": 268,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:buckwheat_flour": 1,
            "mc:potato_starch": 1,
            "minecraft:beef": 1,
            "mc:cucumber": 1,
            "mc:pear": 1,
            "mc:rice_vinegar": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:boiled_egg": 1,
            "mc:karashi": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 658.2,
        "baseXp": 438.8
    },
    "bibim_naengmyeon": {
        "name": "mc:bibim_naengmyeon",
        "result": "mc:bibim_naengmyeon",
        "requiredLevel": 222,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:buckwheat_flour": 1,
            "mc:potato_starch": 1,
            "mc:gochujang": 1,
            "mc:cucumber": 1,
            "mc:pear": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:boiled_egg": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 547.8,
        "baseXp": 365.2
    },
    "jjamppong": {
        "name": "mc:jjamppong",
        "result": "mc:jjamppong",
        "requiredLevel": 259,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:noodle": 1,
            "mc:chili_oil": 1,
            "mc:squid_rings": 1,
            "mc:clam_meat": 1,
            "mc:cabbage_chopped": 1,
            "mc:chicken_stock": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:peeled_shrimp": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 636.6,
        "baseXp": 424.4
    },
    "bossam": {
        "name": "mc:bossam",
        "result": {
            "id": "mc:bossam",
            "count": 2
        },
        "requiredLevel": 222,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:napa_cabbage": 1,
            "mc:kimchi": 1,
            "mc:miso": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:garlic": 1,
            "mc:chili_pepper": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 547.8,
        "baseXp": 365.2
    },
    "kongnamul_muchim": {
        "name": "mc:kongnamul_muchim",
        "result": {
            "id": "mc:kongnamul_muchim",
            "count": 2
        },
        "requiredLevel": 165,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:bean_sprouts": 1,
            "mc:sesame_oil": 1,
            "mc:garlic": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:roasted_sesame": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "khao_man_gai": {
        "name": "mc:khao_man_gai",
        "result": "mc:khao_man_gai",
        "requiredLevel": 212,
        "needHeat": [
            85,
            95
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:rice_polished": 1,
            "minecraft:chicken": 1,
            "mc:garlic": 1,
            "mc:grated_ginger": 1,
            "mc:chicken_stock": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:cucumber_slice": 1,
            "mc:cilantro": 1,
            "mc:doubanjiang": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 523.8,
        "baseXp": 349.2
    },
    "pho_bo": {
        "name": "mc:pho_bo",
        "result": "mc:pho_bo",
        "requiredLevel": 243,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:rice_noodle": 1,
            "mc:beef_thin_slices": 1,
            "minecraft:bone": 1,
            "mc:star_anise": 1,
            "mc:cinnamon_powder": 1,
            "mc:fish_sauce": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:bean_sprouts": 1,
            "mc:cilantro": 1,
            "mc:lime": 1
        },
        "maxSeasonings": 3,
        "baseMoney": 598.2,
        "baseXp": 398.8
    },
    "pho_ga": {
        "name": "mc:pho_ga",
        "result": "mc:pho_ga",
        "requiredLevel": 230,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:rice_noodle": 1,
            "mc:chicken_breast": 1,
            "mc:chicken_stock": 1,
            "mc:fish_sauce": 1,
            "mc:grated_ginger": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:cilantro": 1,
            "mc:lime": 1
        },
        "maxSeasonings": 2,
        "baseMoney": 567.0,
        "baseXp": 378.0
    },
    "gado_gado": {
        "name": "mc:gado_gado",
        "result": {
            "id": "mc:gado_gado",
            "count": 2
        },
        "requiredLevel": 219,
        "needHeat": [
            90,
            100
        ],
        "baseActions": 13,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:green_beans": 1,
            "mc:bean_sprouts": 1,
            "mc:tofu": 1,
            "mc:boiled_egg": 1,
            "mc:hoisin_peanut_sauce": 1,
            "mc:plate": 1
        },
        "seasonings": {
            "mc:prawn_crackers": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 540.6,
        "baseXp": 360.4
    },
    "pelmeni": {
        "name": "mc:pelmeni",
        "result": {
            "id": "mc:pelmeni",
            "count": 2
        },
        "requiredLevel": 188,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:flour": 1,
            "mc:mixed_minced": 1,
            "mc:onion_mizin": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {
            "mc:sour_cream": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 466.2,
        "baseXp": 310.8
    },
    "pierogi": {
        "name": "mc:pierogi",
        "result": {
            "id": "mc:pierogi",
            "count": 2
        },
        "requiredLevel": 160,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:potato": 1,
            "mc:cheese": 1,
            "mc:onion_slice": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 399.0,
        "baseXp": 266.0
    },
    "sea2_bun_bo_hue": {
        "name": "mc:sea2_bun_bo_hue",
        "result": "mc:sea2_bun_bo_hue",
        "requiredLevel": 242,
        "needHeat": [
            95,
            110
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:rice_noodle": 1,
            "mc:beef_leg": 1,
            "mc:lemongrass": 1,
            "mc:chili_oil": 1,
            "minecraft:bowl": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 595.8,
        "baseXp": 397.2
    },
    "espresso": {
        "name": "mc:espresso",
        "result": "mc:espresso",
        "requiredLevel": 47,
        "needHeat": [
            90,
            96
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:roasted_coffee_beans": 2,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 127.8,
        "baseXp": 85.2
    },
    "americano": {
        "name": "mc:americano",
        "result": "mc:americano",
        "requiredLevel": 47,
        "needHeat": [
            90,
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
        "baseMoney": 127.8,
        "baseXp": 85.2
    },
    "cafe_latte": {
        "name": "mc:cafe_latte",
        "result": "mc:cafe_latte",
        "requiredLevel": 61,
        "needHeat": [
            90,
            96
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
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "cappuccino": {
        "name": "mc:cappuccino",
        "result": "mc:cappuccino",
        "requiredLevel": 61,
        "needHeat": [
            90,
            96
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "minecraft:milk_bucket": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "mc:cinnamon_powder": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 161.4,
        "baseXp": 107.6
    },
    "cafe_mocha": {
        "name": "mc:cafe_mocha",
        "result": "mc:cafe_mocha",
        "requiredLevel": 100,
        "needHeat": [
            90,
            96
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "minecraft:milk_bucket": 1,
            "mc:cocoa_powder": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "mc:whipped_cream": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 255.0,
        "baseXp": 170.0
    },
    "caramel_macchiato": {
        "name": "mc:caramel_macchiato",
        "result": "mc:caramel_macchiato",
        "requiredLevel": 145,
        "needHeat": [
            90,
            96
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "minecraft:milk_bucket": 1,
            "mc:caramel_sauce": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "mc:vanilla": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 363.0,
        "baseXp": 242.0
    },
    "soy_latte": {
        "name": "mc:soy_latte",
        "result": "mc:soy_latte",
        "requiredLevel": 56,
        "needHeat": [
            90,
            96
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:roasted_coffee_beans": 1,
            "mc:soy_milk": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 149.4,
        "baseXp": 99.6
    },
    "mugicha": {
        "name": "mc:mugicha",
        "result": {
            "id": "mc:mugicha",
            "count": 2
        },
        "requiredLevel": 25,
        "needHeat": [
            95,
            105
        ],
        "baseActions": 9,
        "ingredients": {
            "minecraft:wheat": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 75.0,
        "baseXp": 50.0
    },
    "atsukan": {
        "name": "mc:atsukan",
        "result": "mc:atsukan",
        "requiredLevel": 152,
        "needHeat": [
            80,
            85
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:sake": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 379.8,
        "baseXp": 253.2
    },
    "hire_zake": {
        "name": "mc:hire_zake",
        "result": "mc:hire_zake",
        "requiredLevel": 171,
        "needHeat": [
            80,
            85
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:sake": 1,
            "mc:blowfish": 1,
            "mc:cup": 1
        },
        "seasonings": {},
        "maxSeasonings": 0,
        "baseMoney": 425.4,
        "baseXp": 283.6
    },
    "oyuwari": {
        "name": "mc:oyuwari",
        "result": "mc:oyuwari",
        "requiredLevel": 180,
        "needHeat": [
            80,
            85
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:shochu": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        },
        "seasonings": {
            "mc:umeboshi": 1
        },
        "maxSeasonings": 1,
        "baseMoney": 447.0,
        "baseXp": 298.0
    }
    // Food catalog end
};
