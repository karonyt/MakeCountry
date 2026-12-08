export const FermentationMachineRecipes = {
    // 紅茶 3: 揉んだ葉を寝かせて発酵(酸化)させ、赤褐色にする
    "oxidized_tea_leaves": {
        name: "mc:oxidized_tea_leaves",
        result: "mc:oxidized_tea_leaves",
        requiredLevel: 5,
        ingredients: { "mc:rolled_withered_tea_leaves": 1 },
    },
    // 黒茶 1: 渥堆。蒸して揉んだ葉に水を打って積み、微生物で発酵させる(後発酵)
    "piled_tea_leaves": {
        name: "mc:piled_tea_leaves",
        result: [{ id: "mc:piled_tea_leaves", count: 1 }, { id: "mc:cup", count: 1 }],
        requiredLevel: 10,
        ingredients: { "mc:rolled_tea_leaves": 1, "mc:water_cup": 1 },
    },
    "butter": {
        name: "mc:butter",
        result: [{ id: "mc:butter", count: 1 }, { id: "minecraft:bucket", count: 1 }],
        requiredLevel: 3,
        ingredients: { "mc:salt": 1, "minecraft:milk_bucket": 1 },
    },
    "bacon": {
        name: "mc:bacon",
        result: { id: "mc:bacon", count: 2 },
        requiredLevel: 100,
        ingredients: { "mc:pork_boned_rib": 1, "mc:salt": 1, "mc:pepper": 1, "mc:basil": 1, "minecraft:sugar": 1, "mc:garlic_mizin": 1 },
    },
    "miso": {
        name: "mc:miso",
        result: { id: "mc:miso", count: 2 },
        requiredLevel: 100,
        ingredients: { "mc:salt": 1, "mc:yeast": 1, "mc:soybeans": 1 },
    },
    "syoyu": {
        name: "mc:syoyu",
        result: "mc:syoyu",
        requiredLevel: 100,
        ingredients: { "mc:salt": 1, "mc:yeast": 1, "mc:soybeans": 1, "minecraft:wheat": 1 },
    },
    "yeast": {
        name: "mc:yeast",
        result: [{ id: "mc:yeast", count: 2 }, { id: "minecraft:glass_bottle", count: 1 }],
        requiredLevel: 4,
        ingredients: { "minecraft:potion": 1, "minecraft:wheat": 2 },
    },
    "canned_soda": {
        name: "mc:canned_soda",
        result: "mc:canned_soda",
        requiredLevel: 100,
        ingredients: { "minecraft:potion": 1, "minecraft:sugar": 1, "mc:can": 1 },
    },
    "vinegar": {
        name: "mc:vinegar",
        result: [{ id: "mc:vinegar", count: 1 }, { id: "minecraft:bone_meal", count: 1 }],
        requiredLevel: 100,
        ingredients: { "minecraft:potion": 1, "mc:rice": 1, "mc:yeast": 1 },
    },
    // Food catalog start
    "ham": {
        "name": "mc:ham",
        "result": {
            "id": "mc:ham",
            "count": 3
        },
        "requiredLevel": 68,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:salt": 1
        }
    },
    "yogurt": {
        "name": "mc:yogurt",
        "result": "mc:yogurt",
        "requiredLevel": 61,
        "ingredients": {
            "mc:milk": 1
        }
    },
    "cream_cheese": {
        "name": "mc:cream_cheese",
        "result": "mc:cream_cheese",
        "requiredLevel": 71,
        "ingredients": {
            "mc:fresh_cream": 1,
            "mc:salt": 1
        }
    },
    "parmesan": {
        "name": "mc:parmesan",
        "result": "mc:parmesan",
        "requiredLevel": 104,
        "ingredients": {
            "mc:cheese": 2,
            "mc:salt": 1
        }
    },
    "natto": {
        "name": "mc:natto",
        "result": "mc:natto",
        "requiredLevel": 74,
        "ingredients": {
            "mc:soybeans": 2
        }
    },
    "bean_sprouts": {
        "name": "mc:bean_sprouts",
        "result": [
            {
                "id": "mc:bean_sprouts",
                "count": 3
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 87,
        "ingredients": {
            "mc:bean_sprout_seed": 1,
            "mc:water_cup": 1
        }
    },
    "katsuobushi": {
        "name": "mc:katsuobushi",
        "result": {
            "id": "mc:katsuobushi",
            "count": 2
        },
        "requiredLevel": 76,
        "ingredients": {
            "mc:skipjack_fillet": 2
        }
    },
    "mentaiko": {
        "name": "mc:mentaiko",
        "result": "mc:mentaiko",
        "requiredLevel": 78,
        "ingredients": {
            "mc:pollock": 1,
            "mc:chili_powder": 1,
            "mc:salt": 1
        }
    },
    "tarako": {
        "name": "mc:tarako",
        "result": "mc:tarako",
        "requiredLevel": 68,
        "ingredients": {
            "mc:pollock": 1,
            "mc:salt": 1
        }
    },
    "shiitake": {
        "name": "mc:shiitake",
        "result": {
            "id": "mc:shiitake",
            "count": 3
        },
        "requiredLevel": 75,
        "ingredients": {
            "minecraft:brown_mushroom": 2,
            "minecraft:oak_log": 1
        }
    },
    "shimeji": {
        "name": "mc:shimeji",
        "result": {
            "id": "mc:shimeji",
            "count": 3
        },
        "requiredLevel": 96,
        "ingredients": {
            "minecraft:brown_mushroom": 2,
            "minecraft:birch_log": 1
        }
    },
    "enoki": {
        "name": "mc:enoki",
        "result": {
            "id": "mc:enoki",
            "count": 3
        },
        "requiredLevel": 106,
        "ingredients": {
            "minecraft:brown_mushroom": 2,
            "mc:rice_bran": 1
        }
    },
    "umeboshi": {
        "name": "mc:umeboshi",
        "result": {
            "id": "mc:umeboshi",
            "count": 3
        },
        "requiredLevel": 73,
        "ingredients": {
            "mc:ume": 3,
            "mc:salt": 1,
            "mc:shiso": 1
        }
    },
    "mirin": {
        "name": "mc:mirin",
        "result": {
            "id": "mc:mirin",
            "count": 2
        },
        "requiredLevel": 68,
        "ingredients": {
            "mc:glutinous_rice": 2,
            "mc:sake": 1
        }
    },
    "cooking_sake": {
        "name": "mc:cooking_sake",
        "result": {
            "id": "mc:cooking_sake",
            "count": 3
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:rice": 2,
            "mc:yeast": 1,
            "mc:salt": 1
        }
    },
    "rice_vinegar": {
        "name": "mc:rice_vinegar",
        "result": {
            "id": "mc:rice_vinegar",
            "count": 2
        },
        "requiredLevel": 55,
        "ingredients": {
            "mc:sake": 1
        }
    },
    "doubanjiang": {
        "name": "mc:doubanjiang",
        "result": {
            "id": "mc:doubanjiang",
            "count": 2
        },
        "requiredLevel": 135,
        "ingredients": {
            "mc:soybeans": 1,
            "mc:chili_pepper": 2,
            "mc:salt": 1
        }
    },
    "tianmianjiang": {
        "name": "mc:tianmianjiang",
        "result": {
            "id": "mc:tianmianjiang",
            "count": 2
        },
        "requiredLevel": 135,
        "ingredients": {
            "mc:flour": 1,
            "mc:soybeans": 1,
            "minecraft:sugar": 1
        }
    },
    "gochujang": {
        "name": "mc:gochujang",
        "result": {
            "id": "mc:gochujang",
            "count": 2
        },
        "requiredLevel": 108,
        "ingredients": {
            "mc:glutinous_rice": 1,
            "mc:chili_powder": 2,
            "mc:soybeans": 1
        }
    },
    "fish_sauce": {
        "name": "mc:fish_sauce",
        "result": {
            "id": "mc:fish_sauce",
            "count": 2
        },
        "requiredLevel": 104,
        "ingredients": {
            "mc:anchovy": 2,
            "mc:salt": 2
        }
    },
    "kimchi": {
        "name": "mc:kimchi",
        "result": {
            "id": "mc:kimchi",
            "count": 3
        },
        "requiredLevel": 97,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:chili_powder": 1,
            "mc:garlic": 1,
            "mc:salt": 1
        }
    },
    "sauerkraut": {
        "name": "mc:sauerkraut",
        "result": {
            "id": "mc:sauerkraut",
            "count": 3
        },
        "requiredLevel": 104,
        "ingredients": {
            "mc:cabbage": 1,
            "mc:salt": 1
        }
    },
    "pickled_ginger": {
        "name": "mc:pickled_ginger",
        "result": {
            "id": "mc:pickled_ginger",
            "count": 3
        },
        "requiredLevel": 158,
        "ingredients": {
            "mc:ginger": 1,
            "mc:sweet_vinegar": 1
        }
    },
    "takuan": {
        "name": "mc:takuan",
        "result": {
            "id": "mc:takuan",
            "count": 4
        },
        "requiredLevel": 97,
        "ingredients": {
            "mc:daikon": 1,
            "mc:rice_bran": 1,
            "mc:salt": 1
        }
    },
    "fukujinzuke": {
        "name": "mc:fukujinzuke",
        "result": {
            "id": "mc:fukujinzuke",
            "count": 4
        },
        "requiredLevel": 167,
        "ingredients": {
            "mc:daikon": 1,
            "mc:eggplant": 1,
            "mc:lotus_root": 1,
            "mc:syoyu": 1
        }
    },
    "pickles": {
        "name": "mc:pickles",
        "result": {
            "id": "mc:pickles",
            "count": 4
        },
        "requiredLevel": 143,
        "ingredients": {
            "mc:cucumber": 2,
            "mc:rice_vinegar": 1,
            "mc:salt": 1
        }
    },
    "koji": {
        "name": "mc:koji",
        "result": {
            "id": "mc:koji",
            "count": 2
        },
        "requiredLevel": 53,
        "ingredients": {
            "mc:rice_polished": 2,
            "minecraft:brown_mushroom": 1
        }
    },
    "corned_beef": {
        "name": "mc:corned_beef",
        "result": {
            "id": "mc:corned_beef",
            "count": 3
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:salt": 2
        }
    },
    "blue_cheese_dip": {
        "name": "mc:blue_cheese_dip",
        "result": {
            "id": "mc:blue_cheese_dip",
            "count": 3
        },
        "requiredLevel": 153,
        "ingredients": {
            "mc:cheese": 1,
            "mc:yogurt": 1,
            "mc:mayonnaise": 1
        }
    },
    "sour_cream": {
        "name": "mc:sour_cream",
        "result": {
            "id": "mc:sour_cream",
            "count": 2
        },
        "requiredLevel": 121,
        "ingredients": {
            "mc:fresh_cream": 2,
            "mc:lemon_juice": 1
        }
    },
    "sake_lees": {
        "name": "mc:sake_lees",
        "result": {
            "id": "mc:sake_lees",
            "count": 3
        },
        "requiredLevel": 112,
        "ingredients": {
            "mc:rice_polished": 2,
            "mc:koji": 1
        }
    },
    "anchovy_fillet": {
        "name": "mc:anchovy_fillet",
        "result": {
            "id": "mc:anchovy_fillet",
            "count": 3
        },
        "requiredLevel": 120,
        "ingredients": {
            "mc:anchovy": 2,
            "mc:salt": 1,
            "mc:ovlive_oil": 1
        }
    },
    "salami": {
        "name": "mc:salami",
        "result": {
            "id": "mc:salami",
            "count": 4
        },
        "requiredLevel": 165,
        "ingredients": {
            "mc:pork_minced": 2,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:garlic": 1
        }
    },
    "raisin": {
        "name": "mc:raisin",
        "result": {
            "id": "mc:raisin",
            "count": 2
        },
        "requiredLevel": 69,
        "ingredients": {
            "mc:grape": 3
        }
    },
    "century_egg": {
        "name": "mc:century_egg",
        "result": {
            "id": "mc:century_egg",
            "count": 2
        },
        "requiredLevel": 94,
        "ingredients": {
            "minecraft:egg": 2,
            "mc:salt": 1,
            "minecraft:charcoal": 1
        }
    },
    "kurage": {
        "name": "mc:kurage",
        "result": {
            "id": "mc:kurage",
            "count": 3
        },
        "requiredLevel": 104,
        "ingredients": {
            "mc:jellyfish": 1,
            "mc:salt": 1
        }
    },
    "chunjang": {
        "name": "mc:chunjang",
        "result": {
            "id": "mc:chunjang",
            "count": 3
        },
        "requiredLevel": 205,
        "ingredients": {
            "mc:soybeans": 2,
            "mc:flour": 1,
            "mc:salt": 1,
            "mc:caramel_sauce": 1
        }
    },
    "shochu": {
        "name": "mc:shochu",
        "result": {
            "id": "mc:shochu",
            "count": 2
        },
        "requiredLevel": 63,
        "ingredients": {
            "mc:sweet_potato": 2,
            "mc:koji": 1,
            "mc:water_cup": 1
        }
    },
    "nozawana_pickle": {
        "name": "mc:nozawana_pickle",
        "result": {
            "id": "mc:nozawana_pickle",
            "count": 3
        },
        "requiredLevel": 78,
        "ingredients": {
            "mc:mustard_seed": 1,
            "mc:komatsuna": 2,
            "mc:salt": 1,
            "mc:chili_pepper": 1
        }
    },
    "kyuri_asazuke": {
        "name": "mc:kyuri_asazuke",
        "result": {
            "id": "mc:kyuri_asazuke",
            "count": 3
        },
        "requiredLevel": 96,
        "ingredients": {
            "mc:cucumber": 1,
            "mc:salt": 1,
            "mc:kombu": 1,
            "mc:plate": 1
        }
    },
    "shiokara": {
        "name": "mc:shiokara",
        "result": {
            "id": "mc:shiokara",
            "count": 3
        },
        "requiredLevel": 102,
        "ingredients": {
            "mc:squid_rings": 1,
            "mc:liver": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "toso": {
        "name": "mc:toso",
        "result": "mc:toso",
        "requiredLevel": 109,
        "ingredients": {
            "mc:sake": 1,
            "mc:cinnamon_powder": 1,
            "mc:sansho_powder": 1,
            "mc:cup": 1
        }
    },
    "soda": {
        "name": "mc:soda",
        "result": {
            "id": "mc:soda",
            "count": 2
        },
        "requiredLevel": 53,
        "ingredients": {
            "minecraft:water_bucket": 1,
            "minecraft:sugar": 1,
            "mc:yeast": 1,
            "mc:cup": 1
        }
    },
    "beer": {
        "name": "mc:beer",
        "result": {
            "id": "mc:beer",
            "count": 3
        },
        "requiredLevel": 44,
        "ingredients": {
            "mc:barley": 3,
            "mc:hops": 1,
            "mc:yeast": 1,
            "minecraft:water_bucket": 1,
            "mc:cup": 1
        }
    },
    "canned_beer": {
        "name": "mc:canned_beer",
        "result": {
            "id": "mc:canned_beer",
            "count": 3
        },
        "requiredLevel": 44,
        "ingredients": {
            "mc:barley": 3,
            "mc:hops": 1,
            "mc:yeast": 1,
            "minecraft:water_bucket": 1,
            "mc:can": 1
        }
    },
    "red_wine": {
        "name": "mc:red_wine",
        "result": {
            "id": "mc:red_wine",
            "count": 3
        },
        "requiredLevel": 67,
        "ingredients": {
            "mc:grape": 4,
            "mc:yeast": 1,
            "mc:cup": 1
        }
    },
    "white_wine": {
        "name": "mc:white_wine",
        "result": {
            "id": "mc:white_wine",
            "count": 3
        },
        "requiredLevel": 61,
        "ingredients": {
            "mc:grape": 4,
            "mc:yeast": 1,
            "mc:cup": 1
        }
    },
    "sake": {
        "name": "mc:sake",
        "result": {
            "id": "mc:sake",
            "count": 3
        },
        "requiredLevel": 54,
        "ingredients": {
            "mc:rice_polished": 3,
            "mc:koji": 1,
            "minecraft:water_bucket": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "whiskey": {
        "name": "mc:whiskey",
        "result": {
            "id": "mc:whiskey",
            "count": 2
        },
        "requiredLevel": 61,
        "ingredients": {
            "mc:barley": 4,
            "mc:yeast": 1,
            "minecraft:oak_log": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "vodka": {
        "name": "mc:vodka",
        "result": {
            "id": "mc:vodka",
            "count": 2
        },
        "requiredLevel": 59,
        "ingredients": {
            "minecraft:potato": 4,
            "mc:yeast": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "absinthe": {
        "name": "mc:absinthe",
        "result": {
            "id": "mc:absinthe",
            "count": 2
        },
        "requiredLevel": 93,
        "ingredients": {
            "mc:vodka": 1,
            "mc:wormwood": 1,
            "mc:star_anise": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "tai_zuke": {
        "name": "mc:tai_zuke",
        "result": "mc:tai_zuke",
        "requiredLevel": 222,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:tai": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        }
    },
    "buri_zuke": {
        "name": "mc:buri_zuke",
        "result": "mc:buri_zuke",
        "requiredLevel": 222,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:buri": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        }
    },
    "tuna_zuke": {
        "name": "mc:tuna_zuke",
        "result": "mc:tuna_zuke",
        "requiredLevel": 222,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:tuna": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        }
    },
    "skipjack_tuna_zuke": {
        "name": "mc:skipjack_tuna_zuke",
        "result": "mc:skipjack_tuna_zuke",
        "requiredLevel": 222,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:skipjack_tuna": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        }
    },
    "mackerel_shime": {
        "name": "mc:mackerel_shime",
        "result": {
            "id": "mc:mackerel_shime",
            "count": 2
        },
        "requiredLevel": 156,
        "ingredients": {
            "mc:mackerel": 1,
            "mc:salt": 1,
            "mc:rice_vinegar": 1,
            "mc:plate": 1
        }
    },
    "mackerel_mirin_boshi": {
        "name": "mc:mackerel_mirin_boshi",
        "result": "mc:mackerel_mirin_boshi",
        "requiredLevel": 164,
        "ingredients": {
            "mc:mackerel": 1,
            "mc:mirin": 1,
            "mc:syoyu": 1,
            "mc:roasted_sesame": 1,
            "mc:plate": 1
        }
    },
    "horse_mackerel_himono": {
        "name": "mc:horse_mackerel_himono",
        "result": "mc:horse_mackerel_himono",
        "requiredLevel": 92,
        "ingredients": {
            "mc:horse_mackerel": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "horse_mackerel_mirin_boshi": {
        "name": "mc:horse_mackerel_mirin_boshi",
        "result": "mc:horse_mackerel_mirin_boshi",
        "requiredLevel": 164,
        "ingredients": {
            "mc:horse_mackerel": 1,
            "mc:mirin": 1,
            "mc:syoyu": 1,
            "mc:roasted_sesame": 1,
            "mc:plate": 1
        }
    },
    "saury_mirin_boshi": {
        "name": "mc:saury_mirin_boshi",
        "result": "mc:saury_mirin_boshi",
        "requiredLevel": 164,
        "ingredients": {
            "mc:saury": 1,
            "mc:mirin": 1,
            "mc:syoyu": 1,
            "mc:roasted_sesame": 1,
            "mc:plate": 1
        }
    },
    "sardine_mirin_boshi": {
        "name": "mc:sardine_mirin_boshi",
        "result": "mc:sardine_mirin_boshi",
        "requiredLevel": 164,
        "ingredients": {
            "mc:sardine": 1,
            "mc:mirin": 1,
            "mc:syoyu": 1,
            "mc:roasted_sesame": 1,
            "mc:plate": 1
        }
    },
    "amberjack_zuke": {
        "name": "mc:amberjack_zuke",
        "result": "mc:amberjack_zuke",
        "requiredLevel": 222,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:amberjack": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        }
    },
    "yellowtail_amberjack_zuke": {
        "name": "mc:yellowtail_amberjack_zuke",
        "result": "mc:yellowtail_amberjack_zuke",
        "requiredLevel": 222,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:yellowtail_amberjack": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        }
    },
    "ayu_himono": {
        "name": "mc:ayu_himono",
        "result": "mc:ayu_himono",
        "requiredLevel": 92,
        "ingredients": {
            "mc:ayu": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "cherry_salmon_zuke": {
        "name": "mc:cherry_salmon_zuke",
        "result": "mc:cherry_salmon_zuke",
        "requiredLevel": 222,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:cherry_salmon": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        }
    },
    "herring_shime": {
        "name": "mc:herring_shime",
        "result": {
            "id": "mc:herring_shime",
            "count": 2
        },
        "requiredLevel": 156,
        "ingredients": {
            "mc:herring": 1,
            "mc:salt": 1,
            "mc:rice_vinegar": 1,
            "mc:plate": 1
        }
    },
    "herring_himono": {
        "name": "mc:herring_himono",
        "result": "mc:herring_himono",
        "requiredLevel": 92,
        "ingredients": {
            "mc:herring": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "filefish_mirin_boshi": {
        "name": "mc:filefish_mirin_boshi",
        "result": "mc:filefish_mirin_boshi",
        "requiredLevel": 164,
        "ingredients": {
            "mc:filefish": 1,
            "mc:mirin": 1,
            "mc:syoyu": 1,
            "mc:roasted_sesame": 1,
            "mc:plate": 1
        }
    },
    "barracuda_himono": {
        "name": "mc:barracuda_himono",
        "result": "mc:barracuda_himono",
        "requiredLevel": 92,
        "ingredients": {
            "mc:barracuda": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "veg_cabbage_asazuke": {
        "name": "mc:veg_cabbage_asazuke",
        "result": {
            "id": "mc:veg_cabbage_asazuke",
            "count": 3
        },
        "requiredLevel": 99,
        "ingredients": {
            "mc:cabbage": 1,
            "mc:salt": 1,
            "mc:kombu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_cabbage_pickles": {
        "name": "mc:veg_cabbage_pickles",
        "result": {
            "id": "mc:veg_cabbage_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "mc:cabbage": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_napa_asazuke": {
        "name": "mc:veg_napa_asazuke",
        "result": {
            "id": "mc:veg_napa_asazuke",
            "count": 3
        },
        "requiredLevel": 99,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:salt": 1,
            "mc:kombu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_napa_kimchi": {
        "name": "mc:veg_napa_kimchi",
        "result": {
            "id": "mc:veg_napa_kimchi",
            "count": 3
        },
        "requiredLevel": 112,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:chili_powder": 1,
            "mc:fish_sauce": 1,
            "mc:garlic": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_onion_pickles": {
        "name": "mc:veg_onion_pickles",
        "result": {
            "id": "mc:veg_onion_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "mc:onion": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_tomato_pickles": {
        "name": "mc:veg_tomato_pickles",
        "result": {
            "id": "mc:veg_tomato_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "mc:tomato": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_carrot_pickles": {
        "name": "mc:veg_carrot_pickles",
        "result": {
            "id": "mc:veg_carrot_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "minecraft:carrot": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_carrot_pickled_miso": {
        "name": "mc:veg_carrot_pickled_miso",
        "result": {
            "id": "mc:veg_carrot_pickled_miso",
            "count": 3
        },
        "requiredLevel": 109,
        "ingredients": {
            "minecraft:carrot": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_daikon_asazuke": {
        "name": "mc:veg_daikon_asazuke",
        "result": {
            "id": "mc:veg_daikon_asazuke",
            "count": 3
        },
        "requiredLevel": 99,
        "ingredients": {
            "mc:daikon": 1,
            "mc:salt": 1,
            "mc:kombu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_daikon_nukazuke": {
        "name": "mc:veg_daikon_nukazuke",
        "result": {
            "id": "mc:veg_daikon_nukazuke",
            "count": 3
        },
        "requiredLevel": 88,
        "ingredients": {
            "mc:daikon": 1,
            "mc:rice_bran": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_daikon_kimchi": {
        "name": "mc:veg_daikon_kimchi",
        "result": {
            "id": "mc:veg_daikon_kimchi",
            "count": 3
        },
        "requiredLevel": 112,
        "ingredients": {
            "mc:daikon": 1,
            "mc:chili_powder": 1,
            "mc:fish_sauce": 1,
            "mc:garlic": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_daikon_pickles": {
        "name": "mc:veg_daikon_pickles",
        "result": {
            "id": "mc:veg_daikon_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "mc:daikon": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_daikon_pickled_miso": {
        "name": "mc:veg_daikon_pickled_miso",
        "result": {
            "id": "mc:veg_daikon_pickled_miso",
            "count": 3
        },
        "requiredLevel": 109,
        "ingredients": {
            "mc:daikon": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_eggplant_nukazuke": {
        "name": "mc:veg_eggplant_nukazuke",
        "result": {
            "id": "mc:veg_eggplant_nukazuke",
            "count": 3
        },
        "requiredLevel": 88,
        "ingredients": {
            "mc:eggplant": 1,
            "mc:rice_bran": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_eggplant_asazuke": {
        "name": "mc:veg_eggplant_asazuke",
        "result": {
            "id": "mc:veg_eggplant_asazuke",
            "count": 3
        },
        "requiredLevel": 99,
        "ingredients": {
            "mc:eggplant": 1,
            "mc:salt": 1,
            "mc:kombu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_eggplant_pickled_miso": {
        "name": "mc:veg_eggplant_pickled_miso",
        "result": {
            "id": "mc:veg_eggplant_pickled_miso",
            "count": 3
        },
        "requiredLevel": 109,
        "ingredients": {
            "mc:eggplant": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_cucumber_nukazuke": {
        "name": "mc:veg_cucumber_nukazuke",
        "result": {
            "id": "mc:veg_cucumber_nukazuke",
            "count": 3
        },
        "requiredLevel": 88,
        "ingredients": {
            "mc:cucumber": 1,
            "mc:rice_bran": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_cucumber_pickles": {
        "name": "mc:veg_cucumber_pickles",
        "result": {
            "id": "mc:veg_cucumber_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "mc:cucumber": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_cucumber_kimchi": {
        "name": "mc:veg_cucumber_kimchi",
        "result": {
            "id": "mc:veg_cucumber_kimchi",
            "count": 3
        },
        "requiredLevel": 112,
        "ingredients": {
            "mc:cucumber": 1,
            "mc:chili_powder": 1,
            "mc:fish_sauce": 1,
            "mc:garlic": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_cucumber_pickled_miso": {
        "name": "mc:veg_cucumber_pickled_miso",
        "result": {
            "id": "mc:veg_cucumber_pickled_miso",
            "count": 3
        },
        "requiredLevel": 109,
        "ingredients": {
            "mc:cucumber": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_burdock_pickles": {
        "name": "mc:veg_burdock_pickles",
        "result": {
            "id": "mc:veg_burdock_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "mc:burdock": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_burdock_pickled_miso": {
        "name": "mc:veg_burdock_pickled_miso",
        "result": {
            "id": "mc:veg_burdock_pickled_miso",
            "count": 3
        },
        "requiredLevel": 109,
        "ingredients": {
            "mc:burdock": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_lotus_pickles": {
        "name": "mc:veg_lotus_pickles",
        "result": {
            "id": "mc:veg_lotus_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "mc:lotus_root": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_zucchini_pickles": {
        "name": "mc:veg_zucchini_pickles",
        "result": {
            "id": "mc:veg_zucchini_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "mc:zucchini": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_cauliflower_pickles": {
        "name": "mc:veg_cauliflower_pickles",
        "result": {
            "id": "mc:veg_cauliflower_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "mc:cauliflower": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_mizuna_asazuke": {
        "name": "mc:veg_mizuna_asazuke",
        "result": {
            "id": "mc:veg_mizuna_asazuke",
            "count": 3
        },
        "requiredLevel": 99,
        "ingredients": {
            "mc:mizuna": 1,
            "mc:salt": 1,
            "mc:kombu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_nira_kimchi": {
        "name": "mc:veg_nira_kimchi",
        "result": {
            "id": "mc:veg_nira_kimchi",
            "count": 3
        },
        "requiredLevel": 106,
        "ingredients": {
            "mc:nira": 1,
            "mc:chili_powder": 1,
            "mc:fish_sauce": 1,
            "mc:garlic": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_okra_pickles": {
        "name": "mc:veg_okra_pickles",
        "result": {
            "id": "mc:veg_okra_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "mc:okra": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_paprika_pickles": {
        "name": "mc:veg_paprika_pickles",
        "result": {
            "id": "mc:veg_paprika_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "mc:paprika": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_bitter_melon_asazuke": {
        "name": "mc:veg_bitter_melon_asazuke",
        "result": {
            "id": "mc:veg_bitter_melon_asazuke",
            "count": 3
        },
        "requiredLevel": 99,
        "ingredients": {
            "mc:bitter_melon": 1,
            "mc:salt": 1,
            "mc:kombu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_turnip_asazuke": {
        "name": "mc:veg_turnip_asazuke",
        "result": {
            "id": "mc:veg_turnip_asazuke",
            "count": 3
        },
        "requiredLevel": 99,
        "ingredients": {
            "mc:turnip": 1,
            "mc:salt": 1,
            "mc:kombu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_turnip_pickles": {
        "name": "mc:veg_turnip_pickles",
        "result": {
            "id": "mc:veg_turnip_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "mc:turnip": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_nagaimo_asazuke": {
        "name": "mc:veg_nagaimo_asazuke",
        "result": {
            "id": "mc:veg_nagaimo_asazuke",
            "count": 3
        },
        "requiredLevel": 99,
        "ingredients": {
            "mc:nagaimo": 1,
            "mc:salt": 1,
            "mc:kombu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_celery_asazuke": {
        "name": "mc:veg_celery_asazuke",
        "result": {
            "id": "mc:veg_celery_asazuke",
            "count": 3
        },
        "requiredLevel": 99,
        "ingredients": {
            "mc:celery": 1,
            "mc:salt": 1,
            "mc:kombu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_celery_pickles": {
        "name": "mc:veg_celery_pickles",
        "result": {
            "id": "mc:veg_celery_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "mc:celery": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_shimeji_pickles": {
        "name": "mc:veg_shimeji_pickles",
        "result": {
            "id": "mc:veg_shimeji_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "mc:shimeji": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_mushroom_pickles": {
        "name": "mc:veg_mushroom_pickles",
        "result": {
            "id": "mc:veg_mushroom_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "minecraft:brown_mushroom": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_garlic_pickles": {
        "name": "mc:veg_garlic_pickles",
        "result": {
            "id": "mc:veg_garlic_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "mc:garlic": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_garlic_pickled_miso": {
        "name": "mc:veg_garlic_pickled_miso",
        "result": {
            "id": "mc:veg_garlic_pickled_miso",
            "count": 3
        },
        "requiredLevel": 109,
        "ingredients": {
            "mc:garlic": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_beet_pickles": {
        "name": "mc:veg_beet_pickles",
        "result": {
            "id": "mc:veg_beet_pickles",
            "count": 3
        },
        "requiredLevel": 139,
        "ingredients": {
            "minecraft:beetroot": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_avocado_asazuke": {
        "name": "mc:veg_avocado_asazuke",
        "result": {
            "id": "mc:veg_avocado_asazuke",
            "count": 3
        },
        "requiredLevel": 99,
        "ingredients": {
            "mc:avocado": 1,
            "mc:salt": 1,
            "mc:kombu": 1,
            "minecraft:bowl": 1
        }
    },
    "fruit_strawberry_liqueur": {
        "name": "mc:fruit_strawberry_liqueur",
        "result": {
            "id": "mc:fruit_strawberry_liqueur",
            "count": 2
        },
        "requiredLevel": 109,
        "ingredients": {
            "mc:straw_berry": 2,
            "mc:shochu": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "fruit_strawberry_dried": {
        "name": "mc:fruit_strawberry_dried",
        "result": {
            "id": "mc:fruit_strawberry_dried",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "mc:straw_berry": 3,
            "mc:plate": 1
        }
    },
    "fruit_mikan_dried": {
        "name": "mc:fruit_mikan_dried",
        "result": {
            "id": "mc:fruit_mikan_dried",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "mc:mikan": 3,
            "mc:plate": 1
        }
    },
    "fruit_mikan_liqueur": {
        "name": "mc:fruit_mikan_liqueur",
        "result": {
            "id": "mc:fruit_mikan_liqueur",
            "count": 2
        },
        "requiredLevel": 109,
        "ingredients": {
            "mc:mikan": 2,
            "mc:shochu": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "fruit_pineapple_dried": {
        "name": "mc:fruit_pineapple_dried",
        "result": {
            "id": "mc:fruit_pineapple_dried",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "mc:pineapple": 3,
            "mc:plate": 1
        }
    },
    "fruit_apple_dried": {
        "name": "mc:fruit_apple_dried",
        "result": {
            "id": "mc:fruit_apple_dried",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "minecraft:apple": 3,
            "mc:plate": 1
        }
    },
    "fruit_apple_liqueur": {
        "name": "mc:fruit_apple_liqueur",
        "result": {
            "id": "mc:fruit_apple_liqueur",
            "count": 2
        },
        "requiredLevel": 109,
        "ingredients": {
            "minecraft:apple": 2,
            "mc:shochu": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "fruit_melon_liqueur": {
        "name": "mc:fruit_melon_liqueur",
        "result": {
            "id": "mc:fruit_melon_liqueur",
            "count": 2
        },
        "requiredLevel": 109,
        "ingredients": {
            "minecraft:melon_slice": 2,
            "mc:shochu": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "fruit_lemon_liqueur": {
        "name": "mc:fruit_lemon_liqueur",
        "result": {
            "id": "mc:fruit_lemon_liqueur",
            "count": 2
        },
        "requiredLevel": 109,
        "ingredients": {
            "mc:lemon": 2,
            "mc:shochu": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "fruit_lemon_dried": {
        "name": "mc:fruit_lemon_dried",
        "result": {
            "id": "mc:fruit_lemon_dried",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "mc:lemon": 3,
            "mc:plate": 1
        }
    },
    "fruit_lime_liqueur": {
        "name": "mc:fruit_lime_liqueur",
        "result": {
            "id": "mc:fruit_lime_liqueur",
            "count": 2
        },
        "requiredLevel": 109,
        "ingredients": {
            "mc:lime": 2,
            "mc:shochu": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "fruit_yuzu_liqueur": {
        "name": "mc:fruit_yuzu_liqueur",
        "result": {
            "id": "mc:fruit_yuzu_liqueur",
            "count": 2
        },
        "requiredLevel": 109,
        "ingredients": {
            "mc:yuzu": 2,
            "mc:shochu": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "fruit_ume_liqueur": {
        "name": "mc:fruit_ume_liqueur",
        "result": {
            "id": "mc:fruit_ume_liqueur",
            "count": 2
        },
        "requiredLevel": 81,
        "ingredients": {
            "mc:ume": 2,
            "mc:shochu": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "fruit_ume_dried": {
        "name": "mc:fruit_ume_dried",
        "result": {
            "id": "mc:fruit_ume_dried",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "mc:ume": 3,
            "mc:plate": 1
        }
    },
    "fruit_peach_liqueur": {
        "name": "mc:fruit_peach_liqueur",
        "result": {
            "id": "mc:fruit_peach_liqueur",
            "count": 2
        },
        "requiredLevel": 81,
        "ingredients": {
            "mc:peach": 2,
            "mc:shochu": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "fruit_grape_dried": {
        "name": "mc:fruit_grape_dried",
        "result": {
            "id": "mc:fruit_grape_dried",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "mc:grape": 3,
            "mc:plate": 1
        }
    },
    "fruit_grape_liqueur": {
        "name": "mc:fruit_grape_liqueur",
        "result": {
            "id": "mc:fruit_grape_liqueur",
            "count": 2
        },
        "requiredLevel": 109,
        "ingredients": {
            "mc:grape": 2,
            "mc:shochu": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "fruit_banana_dried": {
        "name": "mc:fruit_banana_dried",
        "result": {
            "id": "mc:fruit_banana_dried",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "mc:banana": 3,
            "mc:plate": 1
        }
    },
    "fruit_coconut_dried": {
        "name": "mc:fruit_coconut_dried",
        "result": {
            "id": "mc:fruit_coconut_dried",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "mc:coconut": 3,
            "mc:plate": 1
        }
    },
    "fruit_mango_dried": {
        "name": "mc:fruit_mango_dried",
        "result": {
            "id": "mc:fruit_mango_dried",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "mc:mango": 3,
            "mc:plate": 1
        }
    },
    "fruit_mango_liqueur": {
        "name": "mc:fruit_mango_liqueur",
        "result": {
            "id": "mc:fruit_mango_liqueur",
            "count": 2
        },
        "requiredLevel": 109,
        "ingredients": {
            "mc:mango": 2,
            "mc:shochu": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "fruit_kiwi_dried": {
        "name": "mc:fruit_kiwi_dried",
        "result": {
            "id": "mc:fruit_kiwi_dried",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "mc:kiwi": 3,
            "mc:plate": 1
        }
    },
    "fruit_cherry_liqueur": {
        "name": "mc:fruit_cherry_liqueur",
        "result": {
            "id": "mc:fruit_cherry_liqueur",
            "count": 2
        },
        "requiredLevel": 109,
        "ingredients": {
            "mc:cherry": 2,
            "mc:shochu": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "fruit_cherry_dried": {
        "name": "mc:fruit_cherry_dried",
        "result": {
            "id": "mc:fruit_cherry_dried",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "mc:cherry": 3,
            "mc:plate": 1
        }
    },
    "fruit_blueberry_dried": {
        "name": "mc:fruit_blueberry_dried",
        "result": {
            "id": "mc:fruit_blueberry_dried",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "mc:blueberry": 3,
            "mc:plate": 1
        }
    },
    "fruit_blueberry_liqueur": {
        "name": "mc:fruit_blueberry_liqueur",
        "result": {
            "id": "mc:fruit_blueberry_liqueur",
            "count": 2
        },
        "requiredLevel": 63,
        "ingredients": {
            "mc:blueberry": 2,
            "mc:shochu": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "fruit_persimmon_dried": {
        "name": "mc:fruit_persimmon_dried",
        "result": {
            "id": "mc:fruit_persimmon_dried",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "mc:persimmon": 3,
            "mc:plate": 1
        }
    },
    "fruit_pear_dried": {
        "name": "mc:fruit_pear_dried",
        "result": {
            "id": "mc:fruit_pear_dried",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "mc:pear": 3,
            "mc:plate": 1
        }
    },
    "fruit_pear_liqueur": {
        "name": "mc:fruit_pear_liqueur",
        "result": {
            "id": "mc:fruit_pear_liqueur",
            "count": 2
        },
        "requiredLevel": 109,
        "ingredients": {
            "mc:pear": 2,
            "mc:shochu": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "fruit_chestnut_dried": {
        "name": "mc:fruit_chestnut_dried",
        "result": {
            "id": "mc:fruit_chestnut_dried",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "mc:chestnut": 3,
            "mc:plate": 1
        }
    },
    "fruit_raspberry_liqueur": {
        "name": "mc:fruit_raspberry_liqueur",
        "result": {
            "id": "mc:fruit_raspberry_liqueur",
            "count": 2
        },
        "requiredLevel": 109,
        "ingredients": {
            "mc:raspberry": 2,
            "mc:shochu": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "fruit_papaya_dried": {
        "name": "mc:fruit_papaya_dried",
        "result": {
            "id": "mc:fruit_papaya_dried",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "mc:papaya": 3,
            "mc:plate": 1
        }
    },
    "fruit_sweet_berry_liqueur": {
        "name": "mc:fruit_sweet_berry_liqueur",
        "result": {
            "id": "mc:fruit_sweet_berry_liqueur",
            "count": 2
        },
        "requiredLevel": 109,
        "ingredients": {
            "minecraft:sweet_berries": 2,
            "mc:shochu": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "meat_beef_leg_jerky": {
        "name": "mc:meat_beef_leg_jerky",
        "result": {
            "id": "mc:meat_beef_leg_jerky",
            "count": 3
        },
        "requiredLevel": 94,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:syoyu": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        }
    },
    "meat_chicken_breast_jerky": {
        "name": "mc:meat_chicken_breast_jerky",
        "result": {
            "id": "mc:meat_chicken_breast_jerky",
            "count": 3
        },
        "requiredLevel": 104,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:syoyu": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        }
    },
    "meat_egg_pickled_egg": {
        "name": "mc:meat_egg_pickled_egg",
        "result": {
            "id": "mc:meat_egg_pickled_egg",
            "count": 2
        },
        "requiredLevel": 117,
        "ingredients": {
            "mc:boiled_egg": 2,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:bowl": 1
        }
    },
    "kkakdugi": {
        "name": "mc:kkakdugi",
        "result": {
            "id": "mc:kkakdugi",
            "count": 3
        },
        "requiredLevel": 140,
        "ingredients": {
            "mc:daikon": 1,
            "mc:chili_powder": 1,
            "mc:fish_sauce": 1,
            "mc:garlic": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        }
    },
    "oi_sobagi": {
        "name": "mc:oi_sobagi",
        "result": {
            "id": "mc:oi_sobagi",
            "count": 3
        },
        "requiredLevel": 134,
        "ingredients": {
            "mc:cucumber": 2,
            "mc:chili_powder": 1,
            "mc:nira": 1,
            "mc:fish_sauce": 1,
            "mc:garlic": 1,
            "minecraft:bowl": 1
        }
    },
    "w3_gravlax": {
        "name": "mc:w3_gravlax",
        "result": {
            "id": "mc:w3_gravlax",
            "count": 2
        },
        "requiredLevel": 156,
        "ingredients": {
            "mc:salmon_fillet": 1,
            "mc:salt": 1,
            "minecraft:sugar": 1,
            "mc:mint": 1,
            "mc:plate": 1
        }
    },
    "cold_brew": {
        "name": "mc:cold_brew",
        "result": "mc:cold_brew",
        "requiredLevel": 61,
        "ingredients": {
            "mc:roasted_coffee_beans": 2,
            "mc:water_cup": 1,
            "mc:cup": 1
        }
    },
    "amazake": {
        "name": "mc:amazake",
        "result": {
            "id": "mc:amazake",
            "count": 2
        },
        "requiredLevel": 112,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:koji": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        }
    },
    "yogurt_drink": {
        "name": "mc:yogurt_drink",
        "result": {
            "id": "mc:yogurt_drink",
            "count": 2
        },
        "requiredLevel": 96,
        "ingredients": {
            "mc:yogurt": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "calpis": {
        "name": "mc:calpis",
        "result": {
            "id": "mc:calpis",
            "count": 2
        },
        "requiredLevel": 88,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:soda": 1,
            "mc:cup": 1
        }
    },
    "sikhye": {
        "name": "mc:sikhye",
        "result": {
            "id": "mc:sikhye",
            "count": 2
        },
        "requiredLevel": 104,
        "ingredients": {
            "mc:cooked_rice": 1,
            "minecraft:wheat": 1,
            "minecraft:sugar": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        }
    },
    "lager": {
        "name": "mc:lager",
        "result": {
            "id": "mc:lager",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "minecraft:wheat": 2,
            "mc:hops": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        }
    },
    "pale_ale": {
        "name": "mc:pale_ale",
        "result": {
            "id": "mc:pale_ale",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "minecraft:wheat": 2,
            "mc:hops": 2,
            "mc:water_cup": 1,
            "mc:cup": 1
        }
    },
    "ipa": {
        "name": "mc:ipa",
        "result": {
            "id": "mc:ipa",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "minecraft:wheat": 2,
            "mc:hops": 3,
            "mc:water_cup": 1,
            "mc:cup": 1
        }
    },
    "stout": {
        "name": "mc:stout",
        "result": {
            "id": "mc:stout",
            "count": 2
        },
        "requiredLevel": 106,
        "ingredients": {
            "minecraft:wheat": 2,
            "mc:hops": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        }
    },
    "weizen": {
        "name": "mc:weizen",
        "result": {
            "id": "mc:weizen",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "minecraft:wheat": 3,
            "mc:hops": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        }
    },
    "fruit_beer": {
        "name": "mc:fruit_beer",
        "result": {
            "id": "mc:fruit_beer",
            "count": 2
        },
        "requiredLevel": 95,
        "ingredients": {
            "minecraft:wheat": 2,
            "mc:hops": 1,
            "mc:raspberry": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        }
    },
    "rose_wine": {
        "name": "mc:rose_wine",
        "result": {
            "id": "mc:rose_wine",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "mc:grape": 3,
            "mc:cup": 1
        }
    },
    "sparkling_wine": {
        "name": "mc:sparkling_wine",
        "result": {
            "id": "mc:sparkling_wine",
            "count": 2
        },
        "requiredLevel": 44,
        "ingredients": {
            "mc:grape": 3,
            "minecraft:sugar": 1,
            "mc:cup": 1
        }
    },
    "sangria": {
        "name": "mc:sangria",
        "result": {
            "id": "mc:sangria",
            "count": 2
        },
        "requiredLevel": 115,
        "ingredients": {
            "mc:red_wine": 1,
            "mc:apple_slice": 1,
            "mc:mikan": 1,
            "minecraft:sugar": 1,
            "mc:cup": 1
        }
    },
    "cider_drink": {
        "name": "mc:cider_drink",
        "result": {
            "id": "mc:cider_drink",
            "count": 2
        },
        "requiredLevel": 42,
        "ingredients": {
            "minecraft:apple": 3,
            "mc:cup": 1
        }
    },
    "mead": {
        "name": "mc:mead",
        "result": {
            "id": "mc:mead",
            "count": 2
        },
        "requiredLevel": 59,
        "ingredients": {
            "minecraft:honey_bottle": 2,
            "mc:water_cup": 1,
            "mc:cup": 1
        }
    },
    "makgeolli": {
        "name": "mc:makgeolli",
        "result": {
            "id": "mc:makgeolli",
            "count": 2
        },
        "requiredLevel": 98,
        "ingredients": {
            "mc:rice_polished": 2,
            "mc:koji": 1,
            "mc:water_cup": 1,
            "minecraft:bowl": 1
        }
    },
    "nigori_sake": {
        "name": "mc:nigori_sake",
        "result": {
            "id": "mc:nigori_sake",
            "count": 2
        },
        "requiredLevel": 80,
        "ingredients": {
            "mc:rice_polished": 2,
            "mc:koji": 1,
            "mc:cup": 1
        }
    },
    "awamori": {
        "name": "mc:awamori",
        "result": {
            "id": "mc:awamori",
            "count": 2
        },
        "requiredLevel": 98,
        "ingredients": {
            "mc:rice_polished": 2,
            "mc:koji": 1,
            "mc:water_cup": 1,
            "mc:cup": 1
        }
    },
    "rum": {
        "name": "mc:rum",
        "result": {
            "id": "mc:rum",
            "count": 2
        },
        "requiredLevel": 69,
        "ingredients": {
            "mc:brown_sugar": 3,
            "mc:water_cup": 1,
            "mc:cup": 1
        }
    },
    "gin": {
        "name": "mc:gin",
        "result": {
            "id": "mc:gin",
            "count": 2
        },
        "requiredLevel": 61,
        "ingredients": {
            "minecraft:wheat": 2,
            "mc:lemon": 1,
            "mc:star_anise": 1,
            "mc:cup": 1
        }
    },
    "tequila": {
        "name": "mc:tequila",
        "result": {
            "id": "mc:tequila",
            "count": 2
        },
        "requiredLevel": 59,
        "ingredients": {
            "minecraft:cactus": 2,
            "mc:water_cup": 1,
            "mc:cup": 1
        }
    },
    "coffee_liqueur": {
        "name": "mc:coffee_liqueur",
        "result": {
            "id": "mc:coffee_liqueur",
            "count": 2
        },
        "requiredLevel": 81,
        "ingredients": {
            "mc:roasted_coffee_beans": 2,
            "mc:rum": 1,
            "minecraft:sugar": 1,
            "minecraft:glass_bottle": 1
        }
    },
    "fwine_peach": {
        "name": "mc:fwine_peach",
        "result": "mc:fwine_peach",
        "requiredLevel": 77,
        "ingredients": {
            "minecraft:sugar": 1,
            "mc:yeast": 1,
            "mc:peach": 1,
            "mc:cup": 1
        }
    },
    "fwine_apple": {
        "name": "mc:fwine_apple",
        "result": "mc:fwine_apple",
        "requiredLevel": 77,
        "ingredients": {
            "minecraft:sugar": 1,
            "mc:yeast": 1,
            "minecraft:apple": 1,
            "mc:cup": 1
        }
    },
    "fwine_blueberry": {
        "name": "mc:fwine_blueberry",
        "result": "mc:fwine_blueberry",
        "requiredLevel": 77,
        "ingredients": {
            "minecraft:sugar": 1,
            "mc:yeast": 1,
            "mc:blueberry": 1,
            "mc:cup": 1
        }
    },
    "fwine_cherry": {
        "name": "mc:fwine_cherry",
        "result": "mc:fwine_cherry",
        "requiredLevel": 77,
        "ingredients": {
            "minecraft:sugar": 1,
            "mc:yeast": 1,
            "mc:cherry": 1,
            "mc:cup": 1
        }
    },
    "fwine_pear": {
        "name": "mc:fwine_pear",
        "result": "mc:fwine_pear",
        "requiredLevel": 77,
        "ingredients": {
            "minecraft:sugar": 1,
            "mc:yeast": 1,
            "mc:pear": 1,
            "mc:cup": 1
        }
    },
    "fwine_raspberry": {
        "name": "mc:fwine_raspberry",
        "result": "mc:fwine_raspberry",
        "requiredLevel": 77,
        "ingredients": {
            "minecraft:sugar": 1,
            "mc:yeast": 1,
            "mc:raspberry": 1,
            "mc:cup": 1
        }
    }
    // Food catalog end
};
