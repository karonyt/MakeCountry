export const CuttingBoardRecipes = {
    // 製茶 3: 揉捻。熱を加えずに力を入れて揉み、葉の組織を崩して水分を均一にする
    "rolled_tea_leaves": {
        name: "mc:rolled_tea_leaves",
        result: "mc:rolled_tea_leaves",
        requiredLevel: 2,
        ingredients: { "mc:rough_rolled_tea_leaves": 1 },
    },
    // 紅茶 2: しおれた葉を揉んで組織を崩し、発酵(酸化)を進めやすくする
    "rolled_withered_tea_leaves": {
        name: "mc:rolled_withered_tea_leaves",
        result: "mc:rolled_withered_tea_leaves",
        requiredLevel: 4,
        ingredients: { "mc:withered_tea_leaves": 1 },
    },
    "buns": {
        name: "mc:buns",
        result: { id: "mc:buns", count: 2 },
        requiredLevel: 100,
        ingredients: { "mc:circle_bread": 1 },
    },
    "cheese_gyudon": {
        name: "mc:cheese_gyudon",
        result: "mc:cheese_gyudon",
        requiredLevel: 100,
        ingredients: { "mc:rice": 1, "mc:cheese_bucket": 1, "minecraft:beef": 1 },
    },
    "cheese": {
        name: "mc:cheese",
        result: [{ id: "mc:cheese", count: 3 }, { id: "minecraft:bucket", count: 1 }],
        requiredLevel: 100,
        ingredients: { "mc:cheese_bucket": 1 },
    },
    "chocolate_banana": {
        name: "mc:chocolate_banana",
        result: "mc:chocolate_banana",
        requiredLevel: 100,
        ingredients: { "mc:milk_chocolate": 1, "minecraft:dye": 1, "minecraft:stick": 1 },
    },
    "caprese": {
        name: "mc:caprese",
        result: "mc:caprese",
        requiredLevel: 100,
        ingredients: { "mc:basil": 1, "mc:tomato_slice": 1, "mc:ovlive_oil": 1, "mc:cheese": 1 },
    },
    "cut_raw_squid": {
        name: "mc:cut_raw_squid",
        result: "mc:cut_raw_squid",
        requiredLevel: 100,
        ingredients: { "mc:squid": 1 },
    },
    "gyudon_egg": {
        name: "mc:gyudon_egg",
        result: "mc:gyudon_egg",
        requiredLevel: 100,
        ingredients: { "mc:gyudon": 1, "minecraft:egg": 1 },
    },
    "gyudon": {
        name: "mc:gyudon",
        result: "mc:gyudon",
        requiredLevel: 100,
        ingredients: { "mc:cooked_rice": 1, "minecraft:beef": 1 },
    },
    "hamburger": {
        name: "mc:hamburger",
        result: "mc:hamburger",
        requiredLevel: 100,
        ingredients: { "mc:buns": 2, "mc:cheese_bucket": 1, "minecraft:cooked_beef": 1, "minecraft:beetroot": 1 },
    },
    "ikura_sushi": {
        name: "mc:ikura_sushi",
        result: "mc:ikura_sushi",
        requiredLevel: 100,
        ingredients: { "mc:cooked_rice_vinegared": 1, "minecraft:dried_kelp_block": 1, "minecraft:salmon": 1 },
    },
    "karaage_chahan": {
        name: "mc:karaage_chahan",
        result: "mc:karaage_chahan",
        requiredLevel: 100,
        ingredients: { "mc:cooked_rice": 1, "mc:karaage": 1, "minecraft:egg": 1, "mc:food_oil": 1 },
    },
    "karaagedon": {
        name: "mc:karaagedon",
        result: "mc:karaagedon",
        requiredLevel: 100,
        ingredients: { "mc:cooked_rice": 1, "mc:karaage": 1 },
    },
    "katsudon": {
        name: "mc:katsudon",
        result: "mc:katsudon",
        requiredLevel: 100,
        ingredients: { "mc:cooked_rice": 1, "minecraft:porkchop": 1, "mc:food_oil": 1, "minecraft:egg": 1 },
    },
    "beef_leg": {
        name: "mc:beef_leg",
        result: { id: "mc:beef_leg", count: 2 },
        requiredLevel: 18,
        ingredients: { "minecraft:beef": 1 },
    },
    "beef_loin": {
        name: "mc:beef_loin",
        result: { id: "mc:beef_loin", count: 2 },
        requiredLevel: 18,
        ingredients: { "minecraft:beef": 1 },
    },
    "pork_boned_rib": {
        name: "mc:pork_boned_rib",
        result: { id: "mc:pork_boned_rib", count: 2 },
        requiredLevel: 4,
        ingredients: { "minecraft:porkchop": 1 },
    },
    "pork_chop": {
        name: "mc:pork_chop",
        result: { id: "mc:pork_chop", count: 2 },
        requiredLevel: 6,
        ingredients: { "minecraft:porkchop": 1 },
    },
    "pork_loin": {
        name: "mc:pork_loin",
        result: { id: "mc:pork_loin", count: 2 },
        requiredLevel: 7,
        ingredients: { "minecraft:porkchop": 1 },
    },
    "pork_sasami": {
        name: "mc:pork_sasami",
        result: { id: "mc:pork_sasami", count: 2 },
        requiredLevel: 8,
        ingredients: { "minecraft:porkchop": 1 },
    },
    "pork_shoulder_loin": {
        name: "mc:pork_shoulder_loin",
        result: { id: "mc:pork_shoulder_loin", count: 2 },
        requiredLevel: 9,
        ingredients: { "minecraft:porkchop": 1 },
    },
    "carrot_mizin": {
        name: "mc:carrot_mizin",
        result: "mc:carrot_mizin",
        requiredLevel: 100,
        ingredients: { "minecraft:carrot": 1 },
    },
    "garlic_mizin": {
        name: "mc:garlic_mizin",
        result: "mc:garlic_mizin",
        requiredLevel: 100,
        ingredients: { "mc:garlic": 1 },
    },
    "potato_mizin": {
        name: "mc:potato_mizin",
        result: "mc:potato_mizin",
        requiredLevel: 100,
        ingredients: { "minecraft:potato": 1 },
    },
    "onion_mizin": {
        name: "mc:onion_mizin",
        result: "mc:onion_mizin",
        requiredLevel: 100,
        ingredients: { "mc:onion": 1 },
    },
    "pineapple_cut": {
        name: "mc:pineapple_cut",
        result: { id: "mc:pineapple_cut", count: 6 },
        requiredLevel: 100,
        ingredients: { "mc:pineapple": 1 },
    },
    "pizza_dough": {
        name: "mc:pizza_dough",
        result: "mc:pizza_dough",
        requiredLevel: 100,
        ingredients: { "mc:bread_material": 3 },
    },
    "salmon_sushi": {
        name: "mc:salmon_sushi",
        result: "mc:salmon_sushi",
        requiredLevel: 100,
        ingredients: { "mc:cooked_rice_vinegared": 1, "minecraft:salmon": 1 },
    },
    "shrimp_tempra_sushi": {
        name: "mc:shrimp_tempra_sushi",
        result: "mc:shrimp_tempra_sushi",
        requiredLevel: 100,
        ingredients: { "mc:shrimp_tempra": 1, "mc:cooked_rice_vinegared": 1 },
    },
    "tai_sushi": {
        name: "mc:tai_sushi",
        result: "mc:tai_sushi",
        requiredLevel: 100,
        ingredients: { "mc:cooked_rice_vinegared": 1, "mc:tai": 1 },
    },
    "tekka_sushi": {
        name: "mc:tekka_sushi",
        result: "mc:tekka_sushi",
        requiredLevel: 100,
        ingredients: { "mc:cooked_rice_vinegared": 1, "minecraft:dried_kelp_block": 1, "mc:tuna": 1 },
    },
    "toffee_apple": {
        name: "mc:toffee_apple",
        result: "mc:toffee_apple",
        requiredLevel: 100,
        ingredients: { "minecraft:apple": 1, "minecraft:stick": 1 },
    },
    "tomato_cut": {
        name: "mc:tomato_cut",
        result: { id: "mc:tomato_cut", count: 6 },
        requiredLevel: 3,
        ingredients: { "mc:tomato": 1 },
    },
    "tomato_slice": {
        name: "mc:tomato_slice",
        result: { id: "mc:tomato_slice", count: 3 },
        requiredLevel: 3,
        ingredients: { "mc:tomato": 1 },
    },
    "tuna_sushi": {
        name: "mc:tuna_sushi",
        result: "mc:tuna_sushi",
        requiredLevel: 100,
        ingredients: { "mc:cooked_rice_vinegared": 1, "mc:tuna": 1 },
    },
    // Generated food expansion start
    "fish_fillet_abalone": {
            "name": "mc:fish_fillet_abalone",
            "result": {
                    "id": "mc:fish_fillet_abalone",
                    "count": 2
            },
            "requiredLevel": 3,
            "ingredients": {
                    "mc:abalone": 1
            }
    },
    "fish_fillet_airsac_catfish": {
            "name": "mc:fish_fillet_airsac_catfish",
            "result": {
                    "id": "mc:fish_fillet_airsac_catfish",
                    "count": 2
            },
            "requiredLevel": 3,
            "ingredients": {
                    "mc:airsac_catfish": 1
            }
    },
    "fish_fillet_alfonsino": {
            "name": "mc:fish_fillet_alfonsino",
            "result": {
                    "id": "mc:fish_fillet_alfonsino",
                    "count": 2
            },
            "requiredLevel": 3,
            "ingredients": {
                    "mc:alfonsino": 1
            }
    },
    "fish_fillet_amberjack": {
            "name": "mc:fish_fillet_amberjack",
            "result": {
                    "id": "mc:fish_fillet_amberjack",
                    "count": 2
            },
            "requiredLevel": 3,
            "ingredients": {
                    "mc:amberjack": 1
            }
    },
    "fish_fillet_anemonefish": {
            "name": "mc:fish_fillet_anemonefish",
            "result": {
                    "id": "mc:fish_fillet_anemonefish",
                    "count": 2
            },
            "requiredLevel": 3,
            "ingredients": {
                    "mc:anemonefish": 1
            }
    },
    "fish_fillet_anglerfish": {
            "name": "mc:fish_fillet_anglerfish",
            "result": {
                    "id": "mc:fish_fillet_anglerfish",
                    "count": 2
            },
            "requiredLevel": 3,
            "ingredients": {
                    "mc:anglerfish": 1
            }
    },
    "fish_fillet_arapaima": {
            "name": "mc:fish_fillet_arapaima",
            "result": {
                    "id": "mc:fish_fillet_arapaima",
                    "count": 2
            },
            "requiredLevel": 3,
            "ingredients": {
                    "mc:arapaima": 1
            }
    },
    "fish_fillet_armored_searobin": {
            "name": "mc:fish_fillet_armored_searobin",
            "result": {
                    "id": "mc:fish_fillet_armored_searobin",
                    "count": 2
            },
            "requiredLevel": 3,
            "ingredients": {
                    "mc:armored_searobin": 1
            }
    },
    "fish_fillet_arowana": {
            "name": "mc:fish_fillet_arowana",
            "result": {
                    "id": "mc:fish_fillet_arowana",
                    "count": 2
            },
            "requiredLevel": 3,
            "ingredients": {
                    "mc:arowana": 1
            }
    },
    "homeprep_chicken_diced": {
            "name": "mc:homeprep_chicken_diced",
            "result": {
                    "id": "mc:homeprep_chicken_diced",
                    "count": 2
            },
            "requiredLevel": 3,
            "ingredients": {
                    "minecraft:chicken": 1
            }
    },
    "homeprep_mushroom_garnish": {
            "name": "mc:homeprep_mushroom_garnish",
            "result": {
                    "id": "mc:homeprep_mushroom_garnish",
                    "count": 3
            },
            "requiredLevel": 3,
            "ingredients": {
                    "minecraft:brown_mushroom": 2
            }
    },
    "homeprep_tortilla_garnish": {
            "name": "mc:homeprep_tortilla_garnish",
            "result": {
                    "id": "mc:homeprep_tortilla_garnish",
                    "count": 3
            },
            "requiredLevel": 3,
            "ingredients": {
                    "mc:tortilla_dough": 1
            }
    },
    "homeprep_udon_diced": {
            "name": "mc:homeprep_udon_diced",
            "result": {
                    "id": "mc:homeprep_udon_diced",
                    "count": 2
            },
            "requiredLevel": 3,
            "ingredients": {
                    "mc:udon_noodle": 1
            }
    },
    "homeprep_vinegared_rice_sliced": {
            "name": "mc:homeprep_vinegared_rice_sliced",
            "result": {
                    "id": "mc:homeprep_vinegared_rice_sliced",
                    "count": 2
            },
            "requiredLevel": 3,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1
            }
    },
    "fish_fillet_atka_mackerel": {
            "name": "mc:fish_fillet_atka_mackerel",
            "result": {
                    "id": "mc:fish_fillet_atka_mackerel",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:atka_mackerel": 1
            }
    },
    "fish_fillet_atlantic_salmon": {
            "name": "mc:fish_fillet_atlantic_salmon",
            "result": {
                    "id": "mc:fish_fillet_atlantic_salmon",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:atlantic_salmon": 1
            }
    },
    "fish_fillet_australasian_salmon": {
            "name": "mc:fish_fillet_australasian_salmon",
            "result": {
                    "id": "mc:fish_fillet_australasian_salmon",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:australasian_salmon": 1
            }
    },
    "fish_fillet_australian_prowfish": {
            "name": "mc:fish_fillet_australian_prowfish",
            "result": {
                    "id": "mc:fish_fillet_australian_prowfish",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:australian_prowfish": 1
            }
    },
    "fish_fillet_ballan_wrasse": {
            "name": "mc:fish_fillet_ballan_wrasse",
            "result": {
                    "id": "mc:fish_fillet_ballan_wrasse",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:ballan_wrasse": 1
            }
    },
    "fish_fillet_bangus": {
            "name": "mc:fish_fillet_bangus",
            "result": {
                    "id": "mc:fish_fillet_bangus",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:bangus": 1
            }
    },
    "fish_fillet_barbel": {
            "name": "mc:fish_fillet_barbel",
            "result": {
                    "id": "mc:fish_fillet_barbel",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:barbel": 1
            }
    },
    "fish_fillet_barfish": {
            "name": "mc:fish_fillet_barfish",
            "result": {
                    "id": "mc:fish_fillet_barfish",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:barfish": 1
            }
    },
    "fish_fillet_barred_danio": {
            "name": "mc:fish_fillet_barred_danio",
            "result": {
                    "id": "mc:fish_fillet_barred_danio",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:barred_danio": 1
            }
    },
    "fish_fillet_basslet": {
            "name": "mc:fish_fillet_basslet",
            "result": {
                    "id": "mc:fish_fillet_basslet",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:basslet": 1
            }
    },
    "fish_fillet_beaked_salmon": {
            "name": "mc:fish_fillet_beaked_salmon",
            "result": {
                    "id": "mc:fish_fillet_beaked_salmon",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:beaked_salmon": 1
            }
    },
    "fish_fillet_bengal_danio": {
            "name": "mc:fish_fillet_bengal_danio",
            "result": {
                    "id": "mc:fish_fillet_bengal_danio",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:bengal_danio": 1
            }
    },
    "fish_fillet_bigeye": {
            "name": "mc:fish_fillet_bigeye",
            "result": {
                    "id": "mc:fish_fillet_bigeye",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:bigeye": 1
            }
    },
    "fish_fillet_bigmouth_buffalo": {
            "name": "mc:fish_fillet_bigmouth_buffalo",
            "result": {
                    "id": "mc:fish_fillet_bigmouth_buffalo",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:bigmouth_buffalo": 1
            }
    },
    "fish_fillet_bitterling": {
            "name": "mc:fish_fillet_bitterling",
            "result": {
                    "id": "mc:fish_fillet_bitterling",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:bitterling": 1
            }
    },
    "fish_fillet_black_mackerel": {
            "name": "mc:fish_fillet_black_mackerel",
            "result": {
                    "id": "mc:fish_fillet_black_mackerel",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:black_mackerel": 1
            }
    },
    "fish_fillet_black_sea_bass": {
            "name": "mc:fish_fillet_black_sea_bass",
            "result": {
                    "id": "mc:fish_fillet_black_sea_bass",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:black_sea_bass": 1
            }
    },
    "fish_fillet_blackchin": {
            "name": "mc:fish_fillet_blackchin",
            "result": {
                    "id": "mc:fish_fillet_blackchin",
                    "count": 2
            },
            "requiredLevel": 4,
            "ingredients": {
                    "mc:blackchin": 1
            }
    },
    "fish_fillet_bleak": {
            "name": "mc:fish_fillet_bleak",
            "result": {
                    "id": "mc:fish_fillet_bleak",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:bleak": 1
            }
    },
    "fish_fillet_blobfish": {
            "name": "mc:fish_fillet_blobfish",
            "result": {
                    "id": "mc:fish_fillet_blobfish",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:blobfish": 1
            }
    },
    "fish_fillet_blue_eye_trevalla": {
            "name": "mc:fish_fillet_blue_eye_trevalla",
            "result": {
                    "id": "mc:fish_fillet_blue_eye_trevalla",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:blue_eye_trevalla": 1
            }
    },
    "fish_fillet_blue_triggerfish": {
            "name": "mc:fish_fillet_blue_triggerfish",
            "result": {
                    "id": "mc:fish_fillet_blue_triggerfish",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:blue_triggerfish": 1
            }
    },
    "fish_fillet_bluegill": {
            "name": "mc:fish_fillet_bluegill",
            "result": {
                    "id": "mc:fish_fillet_bluegill",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:bluegill": 1
            }
    },
    "fish_fillet_boarfish": {
            "name": "mc:fish_fillet_boarfish",
            "result": {
                    "id": "mc:fish_fillet_boarfish",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:boarfish": 1
            }
    },
    "fish_fillet_bombay_duck": {
            "name": "mc:fish_fillet_bombay_duck",
            "result": {
                    "id": "mc:fish_fillet_bombay_duck",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:bombay_duck": 1
            }
    },
    "fish_fillet_bonnetmouth": {
            "name": "mc:fish_fillet_bonnetmouth",
            "result": {
                    "id": "mc:fish_fillet_bonnetmouth",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:bonnetmouth": 1
            }
    },
    "fish_fillet_boxfish": {
            "name": "mc:fish_fillet_boxfish",
            "result": {
                    "id": "mc:fish_fillet_boxfish",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:boxfish": 1
            }
    },
    "fish_fillet_bristlemouth": {
            "name": "mc:fish_fillet_bristlemouth",
            "result": {
                    "id": "mc:fish_fillet_bristlemouth",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:bristlemouth": 1
            }
    },
    "fish_fillet_brook_lamprey": {
            "name": "mc:fish_fillet_brook_lamprey",
            "result": {
                    "id": "mc:fish_fillet_brook_lamprey",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:brook_lamprey": 1
            }
    },
    "fish_fillet_brown_trout": {
            "name": "mc:fish_fillet_brown_trout",
            "result": {
                    "id": "mc:fish_fillet_brown_trout",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:brown_trout": 1
            }
    },
    "fish_fillet_bullhead": {
            "name": "mc:fish_fillet_bullhead",
            "result": {
                    "id": "mc:fish_fillet_bullhead",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:bullhead": 1
            }
    },
    "fish_fillet_buri": {
            "name": "mc:fish_fillet_buri",
            "result": {
                    "id": "mc:fish_fillet_buri",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:buri": 1
            }
    },
    "fish_fillet_butterfly_ray": {
            "name": "mc:fish_fillet_butterfly_ray",
            "result": {
                    "id": "mc:fish_fillet_butterfly_ray",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:butterfly_ray": 1
            }
    },
    "fish_fillet_canary_rockfish": {
            "name": "mc:fish_fillet_canary_rockfish",
            "result": {
                    "id": "mc:fish_fillet_canary_rockfish",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:canary_rockfish": 1
            }
    },
    "fish_fillet_cardinal_tetra": {
            "name": "mc:fish_fillet_cardinal_tetra",
            "result": {
                    "id": "mc:fish_fillet_cardinal_tetra",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:cardinal_tetra": 1
            }
    },
    "fish_fillet_carpsucker": {
            "name": "mc:fish_fillet_carpsucker",
            "result": {
                    "id": "mc:fish_fillet_carpsucker",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:carpsucker": 1
            }
    },
    "fish_fillet_catla": {
            "name": "mc:fish_fillet_catla",
            "result": {
                    "id": "mc:fish_fillet_catla",
                    "count": 2
            },
            "requiredLevel": 5,
            "ingredients": {
                    "mc:catla": 1
            }
    },
    "fish_fillet_chain_pickerel": {
            "name": "mc:fish_fillet_chain_pickerel",
            "result": {
                    "id": "mc:fish_fillet_chain_pickerel",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:chain_pickerel": 1
            }
    },
    "fish_fillet_charr": {
            "name": "mc:fish_fillet_charr",
            "result": {
                    "id": "mc:fish_fillet_charr",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:charr": 1
            }
    },
    "fish_fillet_chinook_salmon": {
            "name": "mc:fish_fillet_chinook_salmon",
            "result": {
                    "id": "mc:fish_fillet_chinook_salmon",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:chinook_salmon": 1
            }
    },
    "fish_fillet_cichlid": {
            "name": "mc:fish_fillet_cichlid",
            "result": {
                    "id": "mc:fish_fillet_cichlid",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:cichlid": 1
            }
    },
    "fish_fillet_climbing_gourami": {
            "name": "mc:fish_fillet_climbing_gourami",
            "result": {
                    "id": "mc:fish_fillet_climbing_gourami",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:climbing_gourami": 1
            }
    },
    "fish_fillet_clown_triggerfish": {
            "name": "mc:fish_fillet_clown_triggerfish",
            "result": {
                    "id": "mc:fish_fillet_clown_triggerfish",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:clown_triggerfish": 1
            }
    },
    "fish_fillet_codlet": {
            "name": "mc:fish_fillet_codlet",
            "result": {
                    "id": "mc:fish_fillet_codlet",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:codlet": 1
            }
    },
    "fish_fillet_coho_salmon": {
            "name": "mc:fish_fillet_coho_salmon",
            "result": {
                    "id": "mc:fish_fillet_coho_salmon",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:coho_salmon": 1
            }
    },
    "fish_fillet_colorado_squawfish": {
            "name": "mc:fish_fillet_colorado_squawfish",
            "result": {
                    "id": "mc:fish_fillet_colorado_squawfish",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:colorado_squawfish": 1
            }
    },
    "fish_fillet_common_carp": {
            "name": "mc:fish_fillet_common_carp",
            "result": {
                    "id": "mc:fish_fillet_common_carp",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:common_carp": 1
            }
    },
    "fish_fillet_convict_cichlid": {
            "name": "mc:fish_fillet_convict_cichlid",
            "result": {
                    "id": "mc:fish_fillet_convict_cichlid",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:convict_cichlid": 1
            }
    },
    "fish_fillet_cow_shark": {
            "name": "mc:fish_fillet_cow_shark",
            "result": {
                    "id": "mc:fish_fillet_cow_shark",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:cow_shark": 1
            }
    },
    "fish_fillet_crappie": {
            "name": "mc:fish_fillet_crappie",
            "result": {
                    "id": "mc:fish_fillet_crappie",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:crappie": 1
            }
    },
    "fish_fillet_crevice_kelpfish": {
            "name": "mc:fish_fillet_crevice_kelpfish",
            "result": {
                    "id": "mc:fish_fillet_crevice_kelpfish",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:crevice_kelpfish": 1
            }
    },
    "fish_fillet_crucian_carp": {
            "name": "mc:fish_fillet_crucian_carp",
            "result": {
                    "id": "mc:fish_fillet_crucian_carp",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:crucian_carp": 1
            }
    },
    "fish_fillet_cutlassfish": {
            "name": "mc:fish_fillet_cutlassfish",
            "result": {
                    "id": "mc:fish_fillet_cutlassfish",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:cutlassfish": 1
            }
    },
    "fish_fillet_dace": {
            "name": "mc:fish_fillet_dace",
            "result": {
                    "id": "mc:fish_fillet_dace",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:dace": 1
            }
    },
    "fish_fillet_dartfish": {
            "name": "mc:fish_fillet_dartfish",
            "result": {
                    "id": "mc:fish_fillet_dartfish",
                    "count": 2
            },
            "requiredLevel": 6,
            "ingredients": {
                    "mc:dartfish": 1
            }
    },
    "fish_fillet_deep_sea_smelt": {
            "name": "mc:fish_fillet_deep_sea_smelt",
            "result": {
                    "id": "mc:fish_fillet_deep_sea_smelt",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:deep_sea_smelt": 1
            }
    },
    "fish_fillet_delta_smelt": {
            "name": "mc:fish_fillet_delta_smelt",
            "result": {
                    "id": "mc:fish_fillet_delta_smelt",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:delta_smelt": 1
            }
    },
    "fish_fillet_devario": {
            "name": "mc:fish_fillet_devario",
            "result": {
                    "id": "mc:fish_fillet_devario",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:devario": 1
            }
    },
    "fish_fillet_dogfish": {
            "name": "mc:fish_fillet_dogfish",
            "result": {
                    "id": "mc:fish_fillet_dogfish",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:dogfish": 1
            }
    },
    "fish_fillet_dolly_varden_trout": {
            "name": "mc:fish_fillet_dolly_varden_trout",
            "result": {
                    "id": "mc:fish_fillet_dolly_varden_trout",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:dolly_varden_trout": 1
            }
    },
    "fish_fillet_dory": {
            "name": "mc:fish_fillet_dory",
            "result": {
                    "id": "mc:fish_fillet_dory",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:dory": 1
            }
    },
    "fish_fillet_dragonfish": {
            "name": "mc:fish_fillet_dragonfish",
            "result": {
                    "id": "mc:fish_fillet_dragonfish",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:dragonfish": 1
            }
    },
    "fish_fillet_duckbill": {
            "name": "mc:fish_fillet_duckbill",
            "result": {
                    "id": "mc:fish_fillet_duckbill",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:duckbill": 1
            }
    },
    "fish_fillet_dwarf_gourami": {
            "name": "mc:fish_fillet_dwarf_gourami",
            "result": {
                    "id": "mc:fish_fillet_dwarf_gourami",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:dwarf_gourami": 1
            }
    },
    "fish_fillet_eel": {
            "name": "mc:fish_fillet_eel",
            "result": {
                    "id": "mc:fish_fillet_eel",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:eel": 1
            }
    },
    "fish_fillet_eeltail_catfish": {
            "name": "mc:fish_fillet_eeltail_catfish",
            "result": {
                    "id": "mc:fish_fillet_eeltail_catfish",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:eeltail_catfish": 1
            }
    },
    "fish_fillet_electric_knifefish": {
            "name": "mc:fish_fillet_electric_knifefish",
            "result": {
                    "id": "mc:fish_fillet_electric_knifefish",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:electric_knifefish": 1
            }
    },
    "fish_fillet_elver": {
            "name": "mc:fish_fillet_elver",
            "result": {
                    "id": "mc:fish_fillet_elver",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:elver": 1
            }
    },
    "fish_fillet_emperor_angelfish": {
            "name": "mc:fish_fillet_emperor_angelfish",
            "result": {
                    "id": "mc:fish_fillet_emperor_angelfish",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:emperor_angelfish": 1
            }
    },
    "fish_fillet_eulachon": {
            "name": "mc:fish_fillet_eulachon",
            "result": {
                    "id": "mc:fish_fillet_eulachon",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:eulachon": 1
            }
    },
    "fish_fillet_european_minnow": {
            "name": "mc:fish_fillet_european_minnow",
            "result": {
                    "id": "mc:fish_fillet_european_minnow",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:european_minnow": 1
            }
    },
    "fish_fillet_false_moray": {
            "name": "mc:fish_fillet_false_moray",
            "result": {
                    "id": "mc:fish_fillet_false_moray",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:false_moray": 1
            }
    },
    "fish_fillet_featherback": {
            "name": "mc:fish_fillet_featherback",
            "result": {
                    "id": "mc:fish_fillet_featherback",
                    "count": 2
            },
            "requiredLevel": 7,
            "ingredients": {
                    "mc:featherback": 1
            }
    },
    "fish_fillet_fingerfish": {
            "name": "mc:fish_fillet_fingerfish",
            "result": {
                    "id": "mc:fish_fillet_fingerfish",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:fingerfish": 1
            }
    },
    "fish_fillet_flabby_whale_fish": {
            "name": "mc:fish_fillet_flabby_whale_fish",
            "result": {
                    "id": "mc:fish_fillet_flabby_whale_fish",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:flabby_whale_fish": 1
            }
    },
    "fish_fillet_flagtail": {
            "name": "mc:fish_fillet_flagtail",
            "result": {
                    "id": "mc:fish_fillet_flagtail",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:flagtail": 1
            }
    },
    "fish_fillet_flathead_catfish": {
            "name": "mc:fish_fillet_flathead_catfish",
            "result": {
                    "id": "mc:fish_fillet_flathead_catfish",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:flathead_catfish": 1
            }
    },
    "fish_fillet_flying_gurnard": {
            "name": "mc:fish_fillet_flying_gurnard",
            "result": {
                    "id": "mc:fish_fillet_flying_gurnard",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:flying_gurnard": 1
            }
    },
    "fish_fillet_french_angelfish": {
            "name": "mc:fish_fillet_french_angelfish",
            "result": {
                    "id": "mc:fish_fillet_french_angelfish",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:french_angelfish": 1
            }
    },
    "fish_fillet_freshwater_shark": {
            "name": "mc:fish_fillet_freshwater_shark",
            "result": {
                    "id": "mc:fish_fillet_freshwater_shark",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:freshwater_shark": 1
            }
    },
    "fish_fillet_frogmouth_catfish": {
            "name": "mc:fish_fillet_frogmouth_catfish",
            "result": {
                    "id": "mc:fish_fillet_frogmouth_catfish",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:frogmouth_catfish": 1
            }
    },
    "fish_fillet_gar": {
            "name": "mc:fish_fillet_gar",
            "result": {
                    "id": "mc:fish_fillet_gar",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:gar": 1
            }
    },
    "fish_fillet_ghost_fish": {
            "name": "mc:fish_fillet_ghost_fish",
            "result": {
                    "id": "mc:fish_fillet_ghost_fish",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:ghost_fish": 1
            }
    },
    "fish_fillet_ghost_shark": {
            "name": "mc:fish_fillet_ghost_shark",
            "result": {
                    "id": "mc:fish_fillet_ghost_shark",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:ghost_shark": 1
            }
    },
    "fish_fillet_giant_sea_bass": {
            "name": "mc:fish_fillet_giant_sea_bass",
            "result": {
                    "id": "mc:fish_fillet_giant_sea_bass",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:giant_sea_bass": 1
            }
    },
    "fish_fillet_gizzard_shad": {
            "name": "mc:fish_fillet_gizzard_shad",
            "result": {
                    "id": "mc:fish_fillet_gizzard_shad",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:gizzard_shad": 1
            }
    },
    "fish_fillet_glowlight_danio": {
            "name": "mc:fish_fillet_glowlight_danio",
            "result": {
                    "id": "mc:fish_fillet_glowlight_danio",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:glowlight_danio": 1
            }
    },
    "fish_fillet_golden_dojo": {
            "name": "mc:fish_fillet_golden_dojo",
            "result": {
                    "id": "mc:fish_fillet_golden_dojo",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:golden_dojo": 1
            }
    },
    "fish_fillet_goldeye": {
            "name": "mc:fish_fillet_goldeye",
            "result": {
                    "id": "mc:fish_fillet_goldeye",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:goldeye": 1
            }
    },
    "fish_fillet_gopher_rockfish": {
            "name": "mc:fish_fillet_gopher_rockfish",
            "result": {
                    "id": "mc:fish_fillet_gopher_rockfish",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:gopher_rockfish": 1
            }
    },
    "fish_fillet_gray_mullet": {
            "name": "mc:fish_fillet_gray_mullet",
            "result": {
                    "id": "mc:fish_fillet_gray_mullet",
                    "count": 2
            },
            "requiredLevel": 8,
            "ingredients": {
                    "mc:gray_mullet": 1
            }
    },
    "fish_fillet_green_spotted_puffer": {
            "name": "mc:fish_fillet_green_spotted_puffer",
            "result": {
                    "id": "mc:fish_fillet_green_spotted_puffer",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:green_spotted_puffer": 1
            }
    },
    "fish_fillet_grenadier": {
            "name": "mc:fish_fillet_grenadier",
            "result": {
                    "id": "mc:fish_fillet_grenadier",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:grenadier": 1
            }
    },
    "fish_fillet_grunt": {
            "name": "mc:fish_fillet_grunt",
            "result": {
                    "id": "mc:fish_fillet_grunt",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:grunt": 1
            }
    },
    "fish_fillet_guitarfish": {
            "name": "mc:fish_fillet_guitarfish",
            "result": {
                    "id": "mc:fish_fillet_guitarfish",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:guitarfish": 1
            }
    },
    "fish_fillet_gunnel": {
            "name": "mc:fish_fillet_gunnel",
            "result": {
                    "id": "mc:fish_fillet_gunnel",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:gunnel": 1
            }
    },
    "fish_fillet_hagfish": {
            "name": "mc:fish_fillet_hagfish",
            "result": {
                    "id": "mc:fish_fillet_hagfish",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:hagfish": 1
            }
    },
    "fish_fillet_halfmoon": {
            "name": "mc:fish_fillet_halfmoon",
            "result": {
                    "id": "mc:fish_fillet_halfmoon",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:halfmoon": 1
            }
    },
    "fish_fillet_hammerhead_shark": {
            "name": "mc:fish_fillet_hammerhead_shark",
            "result": {
                    "id": "mc:fish_fillet_hammerhead_shark",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:hammerhead_shark": 1
            }
    },
    "fish_fillet_harelip_sucker": {
            "name": "mc:fish_fillet_harelip_sucker",
            "result": {
                    "id": "mc:fish_fillet_harelip_sucker",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:harelip_sucker": 1
            }
    },
    "fish_fillet_herring": {
            "name": "mc:fish_fillet_herring",
            "result": {
                    "id": "mc:fish_fillet_herring",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:herring": 1
            }
    },
    "fish_fillet_hog_sucker": {
            "name": "mc:fish_fillet_hog_sucker",
            "result": {
                    "id": "mc:fish_fillet_hog_sucker",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:hog_sucker": 1
            }
    },
    "fish_fillet_horsefish": {
            "name": "mc:fish_fillet_horsefish",
            "result": {
                    "id": "mc:fish_fillet_horsefish",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:horsefish": 1
            }
    },
    "fish_fillet_humuhumunukunukuapua_a": {
            "name": "mc:fish_fillet_humuhumunukunukuapua_a",
            "result": {
                    "id": "mc:fish_fillet_humuhumunukunukuapua_a",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:humuhumunukunukuapua_a": 1
            }
    },
    "fish_fillet_ilish_hilsha": {
            "name": "mc:fish_fillet_ilish_hilsha",
            "result": {
                    "id": "mc:fish_fillet_ilish_hilsha",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:ilish_hilsha": 1
            }
    },
    "fish_fillet_jack_dempsey": {
            "name": "mc:fish_fillet_jack_dempsey",
            "result": {
                    "id": "mc:fish_fillet_jack_dempsey",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:jack_dempsey": 1
            }
    },
    "fish_fillet_jawfish": {
            "name": "mc:fish_fillet_jawfish",
            "result": {
                    "id": "mc:fish_fillet_jawfish",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:jawfish": 1
            }
    },
    "fish_fillet_jewelfish": {
            "name": "mc:fish_fillet_jewelfish",
            "result": {
                    "id": "mc:fish_fillet_jewelfish",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:jewelfish": 1
            }
    },
    "fish_fillet_kingfish": {
            "name": "mc:fish_fillet_kingfish",
            "result": {
                    "id": "mc:fish_fillet_kingfish",
                    "count": 2
            },
            "requiredLevel": 9,
            "ingredients": {
                    "mc:kingfish": 1
            }
    },
    "fish_fillet_lake_whitefish": {
            "name": "mc:fish_fillet_lake_whitefish",
            "result": {
                    "id": "mc:fish_fillet_lake_whitefish",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:lake_whitefish": 1
            }
    },
    "fish_fillet_leatherjacket": {
            "name": "mc:fish_fillet_leatherjacket",
            "result": {
                    "id": "mc:fish_fillet_leatherjacket",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:leatherjacket": 1
            }
    },
    "fish_fillet_loach_catfish": {
            "name": "mc:fish_fillet_loach_catfish",
            "result": {
                    "id": "mc:fish_fillet_loach_catfish",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:loach_catfish": 1
            }
    },
    "fish_fillet_longfin_dragonfish": {
            "name": "mc:fish_fillet_longfin_dragonfish",
            "result": {
                    "id": "mc:fish_fillet_longfin_dragonfish",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:longfin_dragonfish": 1
            }
    },
    "fish_fillet_lost_river_sucker": {
            "name": "mc:fish_fillet_lost_river_sucker",
            "result": {
                    "id": "mc:fish_fillet_lost_river_sucker",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:lost_river_sucker": 1
            }
    },
    "fish_fillet_madtom": {
            "name": "mc:fish_fillet_madtom",
            "result": {
                    "id": "mc:fish_fillet_madtom",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:madtom": 1
            }
    },
    "fish_fillet_mantis_shrimp": {
            "name": "mc:fish_fillet_mantis_shrimp",
            "result": {
                    "id": "mc:fish_fillet_mantis_shrimp",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:mantis_shrimp": 1
            }
    },
    "fish_fillet_medaka": {
            "name": "mc:fish_fillet_medaka",
            "result": {
                    "id": "mc:fish_fillet_medaka",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:medaka": 1
            }
    },
    "fish_fillet_mooneye": {
            "name": "mc:fish_fillet_mooneye",
            "result": {
                    "id": "mc:fish_fillet_mooneye",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:mooneye": 1
            }
    },
    "fish_fillet_mud_catfish": {
            "name": "mc:fish_fillet_mud_catfish",
            "result": {
                    "id": "mc:fish_fillet_mud_catfish",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:mud_catfish": 1
            }
    },
    "fish_fillet_muskellunge": {
            "name": "mc:fish_fillet_muskellunge",
            "result": {
                    "id": "mc:fish_fillet_muskellunge",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:muskellunge": 1
            }
    },
    "fish_fillet_nautilus": {
            "name": "mc:fish_fillet_nautilus",
            "result": {
                    "id": "mc:fish_fillet_nautilus",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:nautilus": 1
            }
    },
    "fish_fillet_oarfish": {
            "name": "mc:fish_fillet_oarfish",
            "result": {
                    "id": "mc:fish_fillet_oarfish",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:oarfish": 1
            }
    },
    "fish_fillet_opah": {
            "name": "mc:fish_fillet_opah",
            "result": {
                    "id": "mc:fish_fillet_opah",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:opah": 1
            }
    },
    "fish_fillet_pacific_trout": {
            "name": "mc:fish_fillet_pacific_trout",
            "result": {
                    "id": "mc:fish_fillet_pacific_trout",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:pacific_trout": 1
            }
    },
    "fish_fillet_paradise_fish": {
            "name": "mc:fish_fillet_paradise_fish",
            "result": {
                    "id": "mc:fish_fillet_paradise_fish",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:paradise_fish": 1
            }
    },
    "fish_fillet_pelican_gulper": {
            "name": "mc:fish_fillet_pelican_gulper",
            "result": {
                    "id": "mc:fish_fillet_pelican_gulper",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:pelican_gulper": 1
            }
    },
    "fish_fillet_pike": {
            "name": "mc:fish_fillet_pike",
            "result": {
                    "id": "mc:fish_fillet_pike",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:pike": 1
            }
    },
    "fish_fillet_pollock": {
            "name": "mc:fish_fillet_pollock",
            "result": {
                    "id": "mc:fish_fillet_pollock",
                    "count": 2
            },
            "requiredLevel": 10,
            "ingredients": {
                    "mc:pollock": 1
            }
    },
    "fish_fillet_rattail": {
            "name": "mc:fish_fillet_rattail",
            "result": {
                    "id": "mc:fish_fillet_rattail",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:rattail": 1
            }
    },
    "fish_fillet_roosterfish": {
            "name": "mc:fish_fillet_roosterfish",
            "result": {
                    "id": "mc:fish_fillet_roosterfish",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:roosterfish": 1
            }
    },
    "fish_fillet_russian_sturgeon": {
            "name": "mc:fish_fillet_russian_sturgeon",
            "result": {
                    "id": "mc:fish_fillet_russian_sturgeon",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:russian_sturgeon": 1
            }
    },
    "fish_fillet_sand_stargazer": {
            "name": "mc:fish_fillet_sand_stargazer",
            "result": {
                    "id": "mc:fish_fillet_sand_stargazer",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:sand_stargazer": 1
            }
    },
    "fish_fillet_scallop": {
            "name": "mc:fish_fillet_scallop",
            "result": {
                    "id": "mc:fish_fillet_scallop",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:scallop": 1
            }
    },
    "fish_fillet_sea_bass": {
            "name": "mc:fish_fillet_sea_bass",
            "result": {
                    "id": "mc:fish_fillet_sea_bass",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:sea_bass": 1
            }
    },
    "fish_fillet_sea_lamprey": {
            "name": "mc:fish_fillet_sea_lamprey",
            "result": {
                    "id": "mc:fish_fillet_sea_lamprey",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:sea_lamprey": 1
            }
    },
    "fish_fillet_sheatfish": {
            "name": "mc:fish_fillet_sheatfish",
            "result": {
                    "id": "mc:fish_fillet_sheatfish",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:sheatfish": 1
            }
    },
    "fish_fillet_skilfish": {
            "name": "mc:fish_fillet_skilfish",
            "result": {
                    "id": "mc:fish_fillet_skilfish",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:skilfish": 1
            }
    },
    "fish_fillet_smallmouth_bass": {
            "name": "mc:fish_fillet_smallmouth_bass",
            "result": {
                    "id": "mc:fish_fillet_smallmouth_bass",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:smallmouth_bass": 1
            }
    },
    "fish_fillet_snook": {
            "name": "mc:fish_fillet_snook",
            "result": {
                    "id": "mc:fish_fillet_snook",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:snook": 1
            }
    },
    "fish_fillet_spearfish": {
            "name": "mc:fish_fillet_spearfish",
            "result": {
                    "id": "mc:fish_fillet_spearfish",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:spearfish": 1
            }
    },
    "fish_fillet_sturgeon": {
            "name": "mc:fish_fillet_sturgeon",
            "result": {
                    "id": "mc:fish_fillet_sturgeon",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:sturgeon": 1
            }
    },
    "fish_fillet_swordfish": {
            "name": "mc:fish_fillet_swordfish",
            "result": {
                    "id": "mc:fish_fillet_swordfish",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:swordfish": 1
            }
    },
    "fish_fillet_tiger_shark": {
            "name": "mc:fish_fillet_tiger_shark",
            "result": {
                    "id": "mc:fish_fillet_tiger_shark",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:tiger_shark": 1
            }
    },
    "fish_fillet_triggerfish": {
            "name": "mc:fish_fillet_triggerfish",
            "result": {
                    "id": "mc:fish_fillet_triggerfish",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:triggerfish": 1
            }
    },
    "fish_fillet_wahoo": {
            "name": "mc:fish_fillet_wahoo",
            "result": {
                    "id": "mc:fish_fillet_wahoo",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:wahoo": 1
            }
    },
    "fish_fillet_white_marlin": {
            "name": "mc:fish_fillet_white_marlin",
            "result": {
                    "id": "mc:fish_fillet_white_marlin",
                    "count": 2
            },
            "requiredLevel": 11,
            "ingredients": {
                    "mc:white_marlin": 1
            }
    },
    "fish_fillet_yellowfin_tuna": {
            "name": "mc:fish_fillet_yellowfin_tuna",
            "result": {
                    "id": "mc:fish_fillet_yellowfin_tuna",
                    "count": 2
            },
            "requiredLevel": 12,
            "ingredients": {
                    "mc:yellowfin_tuna": 1
            }
    },
    "fish_fillet_yellowtail_horse_mackerel": {
            "name": "mc:fish_fillet_yellowtail_horse_mackerel",
            "result": {
                    "id": "mc:fish_fillet_yellowtail_horse_mackerel",
                    "count": 2
            },
            "requiredLevel": 12,
            "ingredients": {
                    "mc:yellowtail_horse_mackerel": 1
            }
    },
    "homeprep_asparagus_garnish": {
            "name": "mc:homeprep_asparagus_garnish",
            "result": {
                    "id": "mc:homeprep_asparagus_garnish",
                    "count": 3
            },
            "requiredLevel": 12,
            "ingredients": {
                    "mc:asparagus_cut": 1
            }
    },
    "homeprep_asparagus_sliced": {
            "name": "mc:homeprep_asparagus_sliced",
            "result": {
                    "id": "mc:homeprep_asparagus_sliced",
                    "count": 2
            },
            "requiredLevel": 12,
            "ingredients": {
                    "mc:asparagus_cut": 1
            }
    },
    "homeprep_beetroot_garnish": {
            "name": "mc:homeprep_beetroot_garnish",
            "result": {
                    "id": "mc:homeprep_beetroot_garnish",
                    "count": 3
            },
            "requiredLevel": 12,
            "ingredients": {
                    "minecraft:beetroot": 2
            }
    },
    "homeprep_carrot_diced": {
            "name": "mc:homeprep_carrot_diced",
            "result": {
                    "id": "mc:homeprep_carrot_diced",
                    "count": 2
            },
            "requiredLevel": 12,
            "ingredients": {
                    "minecraft:carrot": 2
            }
    },
    "homeprep_cream_diced": {
            "name": "mc:homeprep_cream_diced",
            "result": {
                    "id": "mc:homeprep_cream_diced",
                    "count": 2
            },
            "requiredLevel": 12,
            "ingredients": {
                    "mc:cream_sauce": 1
            }
    },
    "homeprep_custard_diced": {
            "name": "mc:homeprep_custard_diced",
            "result": {
                    "id": "mc:homeprep_custard_diced",
                    "count": 2
            },
            "requiredLevel": 12,
            "ingredients": {
                    "mc:custard_cream": 1
            }
    },
    "homeprep_garlic_diced": {
            "name": "mc:homeprep_garlic_diced",
            "result": {
                    "id": "mc:homeprep_garlic_diced",
                    "count": 2
            },
            "requiredLevel": 12,
            "ingredients": {
                    "mc:garlic_mizin": 1
            }
    },
    "homeprep_ginger_sliced": {
            "name": "mc:homeprep_ginger_sliced",
            "result": {
                    "id": "mc:homeprep_ginger_sliced",
                    "count": 2
            },
            "requiredLevel": 12,
            "ingredients": {
                    "mc:grated_ginger": 1
            }
    },
    "homeprep_honey_diced": {
            "name": "mc:homeprep_honey_diced",
            "result": {
                    "id": "mc:homeprep_honey_diced",
                    "count": 2
            },
            "requiredLevel": 12,
            "ingredients": {
                    "minecraft:honey_bottle": 1
            }
    },
    "homeprep_kelp_sliced": {
            "name": "mc:homeprep_kelp_sliced",
            "result": {
                    "id": "mc:homeprep_kelp_sliced",
                    "count": 2
            },
            "requiredLevel": 12,
            "ingredients": {
                    "minecraft:kelp": 2
            }
    },
    "homeprep_leek_garnish": {
            "name": "mc:homeprep_leek_garnish",
            "result": {
                    "id": "mc:homeprep_leek_garnish",
                    "count": 3
            },
            "requiredLevel": 12,
            "ingredients": {
                    "mc:leek_chopped": 1
            }
    },
    "homeprep_pie_dough_sliced": {
            "name": "mc:homeprep_pie_dough_sliced",
            "result": {
                    "id": "mc:homeprep_pie_dough_sliced",
                    "count": 2
            },
            "requiredLevel": 12,
            "ingredients": {
                    "mc:pie_dough": 1
            }
    },
    "homeprep_potato_sliced": {
            "name": "mc:homeprep_potato_sliced",
            "result": {
                    "id": "mc:homeprep_potato_sliced",
                    "count": 2
            },
            "requiredLevel": 12,
            "ingredients": {
                    "minecraft:potato": 2
            }
    },
    "homeprep_rice_garnish": {
            "name": "mc:homeprep_rice_garnish",
            "result": {
                    "id": "mc:homeprep_rice_garnish",
                    "count": 3
            },
            "requiredLevel": 12,
            "ingredients": {
                    "mc:cooked_rice": 1
            }
    },
    "homeprep_teriyaki_garnish": {
            "name": "mc:homeprep_teriyaki_garnish",
            "result": {
                    "id": "mc:homeprep_teriyaki_garnish",
                    "count": 3
            },
            "requiredLevel": 12,
            "ingredients": {
                    "mc:teriyaki_sauce": 1
            }
    },
    "homeprep_zucchini_diced": {
            "name": "mc:homeprep_zucchini_diced",
            "result": {
                    "id": "mc:homeprep_zucchini_diced",
                    "count": 2
            },
            "requiredLevel": 12,
            "ingredients": {
                    "mc:zucchini_slice": 1
            }
    },
    "fish_fillet_african_lungfish": {
            "name": "mc:fish_fillet_african_lungfish",
            "result": {
                    "id": "mc:fish_fillet_african_lungfish",
                    "count": 2
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:african_lungfish": 1
            }
    },
    "fish_fillet_alaska_blackfish": {
            "name": "mc:fish_fillet_alaska_blackfish",
            "result": {
                    "id": "mc:fish_fillet_alaska_blackfish",
                    "count": 2
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:alaska_blackfish": 1
            }
    },
    "fish_fillet_algae_eater": {
            "name": "mc:fish_fillet_algae_eater",
            "result": {
                    "id": "mc:fish_fillet_algae_eater",
                    "count": 2
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:algae_eater": 1
            }
    },
    "fish_fillet_american_sole": {
            "name": "mc:fish_fillet_american_sole",
            "result": {
                    "id": "mc:fish_fillet_american_sole",
                    "count": 2
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:american_sole": 1
            }
    },
    "fish_fillet_angelfish": {
            "name": "mc:fish_fillet_angelfish",
            "result": {
                    "id": "mc:fish_fillet_angelfish",
                    "count": 2
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:angelfish": 1
            }
    },
    "fish_fillet_antarctic_cod": {
            "name": "mc:fish_fillet_antarctic_cod",
            "result": {
                    "id": "mc:fish_fillet_antarctic_cod",
                    "count": 2
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:antarctic_cod": 1
            }
    },
    "fish_fillet_archerfish": {
            "name": "mc:fish_fillet_archerfish",
            "result": {
                    "id": "mc:fish_fillet_archerfish",
                    "count": 2
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:archerfish": 1
            }
    },
    "fish_fillet_armorhead": {
            "name": "mc:fish_fillet_armorhead",
            "result": {
                    "id": "mc:fish_fillet_armorhead",
                    "count": 2
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:armorhead": 1
            }
    },
    "fish_fillet_arrowtooth_eel": {
            "name": "mc:fish_fillet_arrowtooth_eel",
            "result": {
                    "id": "mc:fish_fillet_arrowtooth_eel",
                    "count": 2
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:arrowtooth_eel": 1
            }
    },
    "fish_fillet_atlantic_bonito": {
            "name": "mc:fish_fillet_atlantic_bonito",
            "result": {
                    "id": "mc:fish_fillet_atlantic_bonito",
                    "count": 2
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:atlantic_bonito": 1
            }
    },
    "fish_fillet_atlantic_saury": {
            "name": "mc:fish_fillet_atlantic_saury",
            "result": {
                    "id": "mc:fish_fillet_atlantic_saury",
                    "count": 2
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:atlantic_saury": 1
            }
    },
    "fish_fillet_australian_grayling": {
            "name": "mc:fish_fillet_australian_grayling",
            "result": {
                    "id": "mc:fish_fillet_australian_grayling",
                    "count": 2
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:australian_grayling": 1
            }
    },
    "fish_fillet_ayu": {
            "name": "mc:fish_fillet_ayu",
            "result": {
                    "id": "mc:fish_fillet_ayu",
                    "count": 2
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:ayu": 1
            }
    },
    "fish_fillet_bamboo_shark": {
            "name": "mc:fish_fillet_bamboo_shark",
            "result": {
                    "id": "mc:fish_fillet_bamboo_shark",
                    "count": 2
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:bamboo_shark": 1
            }
    },
    "homeprep_lotus_root_garnish": {
            "name": "mc:homeprep_lotus_root_garnish",
            "result": {
                    "id": "mc:homeprep_lotus_root_garnish",
                    "count": 3
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:lotus_root_slice": 1
            }
    },
    "homeprep_peanut_diced": {
            "name": "mc:homeprep_peanut_diced",
            "result": {
                    "id": "mc:homeprep_peanut_diced",
                    "count": 2
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:peanut_butter": 1
            }
    },
    "homeprep_peanut_sliced": {
            "name": "mc:homeprep_peanut_sliced",
            "result": {
                    "id": "mc:homeprep_peanut_sliced",
                    "count": 2
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:peanut_butter": 1
            }
    },
    "homeprep_sesame_sliced": {
            "name": "mc:homeprep_sesame_sliced",
            "result": {
                    "id": "mc:homeprep_sesame_sliced",
                    "count": 2
            },
            "requiredLevel": 13,
            "ingredients": {
                    "mc:sesame_seed_powder": 1
            }
    },
    "fish_fillet_banjo": {
            "name": "mc:fish_fillet_banjo",
            "result": {
                    "id": "mc:fish_fillet_banjo",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:banjo": 1
            }
    },
    "fish_fillet_barbel_less_catfish": {
            "name": "mc:fish_fillet_barbel_less_catfish",
            "result": {
                    "id": "mc:fish_fillet_barbel_less_catfish",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:barbel_less_catfish": 1
            }
    },
    "fish_fillet_barracuda": {
            "name": "mc:fish_fillet_barracuda",
            "result": {
                    "id": "mc:fish_fillet_barracuda",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:barracuda": 1
            }
    },
    "fish_fillet_barreleye": {
            "name": "mc:fish_fillet_barreleye",
            "result": {
                    "id": "mc:fish_fillet_barreleye",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:barreleye": 1
            }
    },
    "fish_fillet_bat_ray": {
            "name": "mc:fish_fillet_bat_ray",
            "result": {
                    "id": "mc:fish_fillet_bat_ray",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:bat_ray": 1
            }
    },
    "fish_fillet_beaked_sandfish": {
            "name": "mc:fish_fillet_beaked_sandfish",
            "result": {
                    "id": "mc:fish_fillet_beaked_sandfish",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:beaked_sandfish": 1
            }
    },
    "fish_fillet_betta": {
            "name": "mc:fish_fillet_betta",
            "result": {
                    "id": "mc:fish_fillet_betta",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:betta": 1
            }
    },
    "fish_fillet_bigeye_squaretail": {
            "name": "mc:fish_fillet_bigeye_squaretail",
            "result": {
                    "id": "mc:fish_fillet_bigeye_squaretail",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:bigeye_squaretail": 1
            }
    },
    "fish_fillet_bigscale": {
            "name": "mc:fish_fillet_bigscale",
            "result": {
                    "id": "mc:fish_fillet_bigscale",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:bigscale": 1
            }
    },
    "fish_fillet_black_angelfish": {
            "name": "mc:fish_fillet_black_angelfish",
            "result": {
                    "id": "mc:fish_fillet_black_angelfish",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:black_angelfish": 1
            }
    },
    "fish_fillet_black_neon_tetra": {
            "name": "mc:fish_fillet_black_neon_tetra",
            "result": {
                    "id": "mc:fish_fillet_black_neon_tetra",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:black_neon_tetra": 1
            }
    },
    "fish_fillet_black_swallower": {
            "name": "mc:fish_fillet_black_swallower",
            "result": {
                    "id": "mc:fish_fillet_black_swallower",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:black_swallower": 1
            }
    },
    "fish_fillet_blackfin_tuna": {
            "name": "mc:fish_fillet_blackfin_tuna",
            "result": {
                    "id": "mc:fish_fillet_blackfin_tuna",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:blackfin_tuna": 1
            }
    },
    "fish_fillet_blenny": {
            "name": "mc:fish_fillet_blenny",
            "result": {
                    "id": "mc:fish_fillet_blenny",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:blenny": 1
            }
    },
    "fish_fillet_blowfish": {
            "name": "mc:fish_fillet_blowfish",
            "result": {
                    "id": "mc:fish_fillet_blowfish",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:blowfish": 1
            }
    },
    "fish_fillet_blue_gourami": {
            "name": "mc:fish_fillet_blue_gourami",
            "result": {
                    "id": "mc:fish_fillet_blue_gourami",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:blue_gourami": 1
            }
    },
    "fish_fillet_blue_whiting": {
            "name": "mc:fish_fillet_blue_whiting",
            "result": {
                    "id": "mc:fish_fillet_blue_whiting",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:blue_whiting": 1
            }
    },
    "fish_fillet_bluntnose_knifefish": {
            "name": "mc:fish_fillet_bluntnose_knifefish",
            "result": {
                    "id": "mc:fish_fillet_bluntnose_knifefish",
                    "count": 2
            },
            "requiredLevel": 14,
            "ingredients": {
                    "mc:bluntnose_knifefish": 1
            }
    },
    "fish_fillet_bobtail_snipe_eel": {
            "name": "mc:fish_fillet_bobtail_snipe_eel",
            "result": {
                    "id": "mc:fish_fillet_bobtail_snipe_eel",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:bobtail_snipe_eel": 1
            }
    },
    "fish_fillet_bonefish": {
            "name": "mc:fish_fillet_bonefish",
            "result": {
                    "id": "mc:fish_fillet_bonefish",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:bonefish": 1
            }
    },
    "fish_fillet_bonytail": {
            "name": "mc:fish_fillet_bonytail",
            "result": {
                    "id": "mc:fish_fillet_bonytail",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:bonytail": 1
            }
    },
    "fish_fillet_bramble_shark": {
            "name": "mc:fish_fillet_bramble_shark",
            "result": {
                    "id": "mc:fish_fillet_bramble_shark",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:bramble_shark": 1
            }
    },
    "fish_fillet_bristlenose_catfish": {
            "name": "mc:fish_fillet_bristlenose_catfish",
            "result": {
                    "id": "mc:fish_fillet_bristlenose_catfish",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:bristlenose_catfish": 1
            }
    },
    "fish_fillet_brook_stickleback": {
            "name": "mc:fish_fillet_brook_stickleback",
            "result": {
                    "id": "mc:fish_fillet_brook_stickleback",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:brook_stickleback": 1
            }
    },
    "fish_fillet_buffalo_fish": {
            "name": "mc:fish_fillet_buffalo_fish",
            "result": {
                    "id": "mc:fish_fillet_buffalo_fish",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:buffalo_fish": 1
            }
    },
    "fish_fillet_bullhead_shark": {
            "name": "mc:fish_fillet_bullhead_shark",
            "result": {
                    "id": "mc:fish_fillet_bullhead_shark",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:bullhead_shark": 1
            }
    },
    "fish_fillet_burma_danio": {
            "name": "mc:fish_fillet_burma_danio",
            "result": {
                    "id": "mc:fish_fillet_burma_danio",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:burma_danio": 1
            }
    },
    "fish_fillet_butterflyfish": {
            "name": "mc:fish_fillet_butterflyfish",
            "result": {
                    "id": "mc:fish_fillet_butterflyfish",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:butterflyfish": 1
            }
    },
    "fish_fillet_candiru": {
            "name": "mc:fish_fillet_candiru",
            "result": {
                    "id": "mc:fish_fillet_candiru",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:candiru": 1
            }
    },
    "fish_fillet_cardinalfish": {
            "name": "mc:fish_fillet_cardinalfish",
            "result": {
                    "id": "mc:fish_fillet_cardinalfish",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:cardinalfish": 1
            }
    },
    "fish_fillet_cat_shark": {
            "name": "mc:fish_fillet_cat_shark",
            "result": {
                    "id": "mc:fish_fillet_cat_shark",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:cat_shark": 1
            }
    },
    "fish_fillet_cavefish": {
            "name": "mc:fish_fillet_cavefish",
            "result": {
                    "id": "mc:fish_fillet_cavefish",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:cavefish": 1
            }
    },
    "fish_fillet_channel_bass": {
            "name": "mc:fish_fillet_channel_bass",
            "result": {
                    "id": "mc:fish_fillet_channel_bass",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:channel_bass": 1
            }
    },
    "fish_fillet_cherry_salmon": {
            "name": "mc:fish_fillet_cherry_salmon",
            "result": {
                    "id": "mc:fish_fillet_cherry_salmon",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:cherry_salmon": 1
            }
    },
    "fish_fillet_chub": {
            "name": "mc:fish_fillet_chub",
            "result": {
                    "id": "mc:fish_fillet_chub",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:chub": 1
            }
    },
    "fish_fillet_cisco": {
            "name": "mc:fish_fillet_cisco",
            "result": {
                    "id": "mc:fish_fillet_cisco",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:cisco": 1
            }
    },
    "fish_fillet_climbing_perch": {
            "name": "mc:fish_fillet_climbing_perch",
            "result": {
                    "id": "mc:fish_fillet_climbing_perch",
                    "count": 2
            },
            "requiredLevel": 15,
            "ingredients": {
                    "mc:climbing_perch": 1
            }
    },
    "fish_fillet_clownfish": {
            "name": "mc:fish_fillet_clownfish",
            "result": {
                    "id": "mc:fish_fillet_clownfish",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:clownfish": 1
            }
    },
    "fish_fillet_codling": {
            "name": "mc:fish_fillet_codling",
            "result": {
                    "id": "mc:fish_fillet_codling",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:codling": 1
            }
    },
    "fish_fillet_coley": {
            "name": "mc:fish_fillet_coley",
            "result": {
                    "id": "mc:fish_fillet_coley",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:coley": 1
            }
    },
    "fish_fillet_combfish": {
            "name": "mc:fish_fillet_combfish",
            "result": {
                    "id": "mc:fish_fillet_combfish",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:combfish": 1
            }
    },
    "fish_fillet_common_tunny": {
            "name": "mc:fish_fillet_common_tunny",
            "result": {
                    "id": "mc:fish_fillet_common_tunny",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:common_tunny": 1
            }
    },
    "fish_fillet_cookiecutter_shark": {
            "name": "mc:fish_fillet_cookiecutter_shark",
            "result": {
                    "id": "mc:fish_fillet_cookiecutter_shark",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:cookiecutter_shark": 1
            }
    },
    "fish_fillet_cowfish": {
            "name": "mc:fish_fillet_cowfish",
            "result": {
                    "id": "mc:fish_fillet_cowfish",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:cowfish": 1
            }
    },
    "fish_fillet_crayfish": {
            "name": "mc:fish_fillet_crayfish",
            "result": {
                    "id": "mc:fish_fillet_crayfish",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:crayfish": 1
            }
    },
    "fish_fillet_croaker": {
            "name": "mc:fish_fillet_croaker",
            "result": {
                    "id": "mc:fish_fillet_croaker",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:croaker": 1
            }
    },
    "fish_fillet_cuckoo_wrasse": {
            "name": "mc:fish_fillet_cuckoo_wrasse",
            "result": {
                    "id": "mc:fish_fillet_cuckoo_wrasse",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:cuckoo_wrasse": 1
            }
    },
    "fish_fillet_cutthroat_eel": {
            "name": "mc:fish_fillet_cutthroat_eel",
            "result": {
                    "id": "mc:fish_fillet_cutthroat_eel",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:cutthroat_eel": 1
            }
    },
    "fish_fillet_daggertooth_pike_conger": {
            "name": "mc:fish_fillet_daggertooth_pike_conger",
            "result": {
                    "id": "mc:fish_fillet_daggertooth_pike_conger",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:daggertooth_pike_conger": 1
            }
    },
    "fish_fillet_dealfish": {
            "name": "mc:fish_fillet_dealfish",
            "result": {
                    "id": "mc:fish_fillet_dealfish",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:dealfish": 1
            }
    },
    "fish_fillet_deepwater_cardinalfish": {
            "name": "mc:fish_fillet_deepwater_cardinalfish",
            "result": {
                    "id": "mc:fish_fillet_deepwater_cardinalfish",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:deepwater_cardinalfish": 1
            }
    },
    "fish_fillet_demoiselle": {
            "name": "mc:fish_fillet_demoiselle",
            "result": {
                    "id": "mc:fish_fillet_demoiselle",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:demoiselle": 1
            }
    },
    "fish_fillet_devil_ray": {
            "name": "mc:fish_fillet_devil_ray",
            "result": {
                    "id": "mc:fish_fillet_devil_ray",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:devil_ray": 1
            }
    },
    "fish_fillet_dogfish_shark": {
            "name": "mc:fish_fillet_dogfish_shark",
            "result": {
                    "id": "mc:fish_fillet_dogfish_shark",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:dogfish_shark": 1
            }
    },
    "fish_fillet_dolphin_fish": {
            "name": "mc:fish_fillet_dolphin_fish",
            "result": {
                    "id": "mc:fish_fillet_dolphin_fish",
                    "count": 2
            },
            "requiredLevel": 16,
            "ingredients": {
                    "mc:dolphin_fish": 1
            }
    },
    "fish_fillet_dottyback": {
            "name": "mc:fish_fillet_dottyback",
            "result": {
                    "id": "mc:fish_fillet_dottyback",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:dottyback": 1
            }
    },
    "fish_fillet_driftfish": {
            "name": "mc:fish_fillet_driftfish",
            "result": {
                    "id": "mc:fish_fillet_driftfish",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:driftfish": 1
            }
    },
    "fish_fillet_duckbill_eel": {
            "name": "mc:fish_fillet_duckbill_eel",
            "result": {
                    "id": "mc:fish_fillet_duckbill_eel",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:duckbill_eel": 1
            }
    },
    "fish_fillet_dwarf_loach": {
            "name": "mc:fish_fillet_dwarf_loach",
            "result": {
                    "id": "mc:fish_fillet_dwarf_loach",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:dwarf_loach": 1
            }
    },
    "fish_fillet_eel_cod": {
            "name": "mc:fish_fillet_eel_cod",
            "result": {
                    "id": "mc:fish_fillet_eel_cod",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:eel_cod": 1
            }
    },
    "fish_fillet_elasmobranch": {
            "name": "mc:fish_fillet_elasmobranch",
            "result": {
                    "id": "mc:fish_fillet_elasmobranch",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:elasmobranch": 1
            }
    },
    "fish_fillet_electric_ray": {
            "name": "mc:fish_fillet_electric_ray",
            "result": {
                    "id": "mc:fish_fillet_electric_ray",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:electric_ray": 1
            }
    },
    "fish_fillet_ember_parrotfish": {
            "name": "mc:fish_fillet_ember_parrotfish",
            "result": {
                    "id": "mc:fish_fillet_ember_parrotfish",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:ember_parrotfish": 1
            }
    },
    "fish_fillet_emperor_bream": {
            "name": "mc:fish_fillet_emperor_bream",
            "result": {
                    "id": "mc:fish_fillet_emperor_bream",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:emperor_bream": 1
            }
    },
    "fish_fillet_european_chub": {
            "name": "mc:fish_fillet_european_chub",
            "result": {
                    "id": "mc:fish_fillet_european_chub",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:european_chub": 1
            }
    },
    "fish_fillet_european_perch": {
            "name": "mc:fish_fillet_european_perch",
            "result": {
                    "id": "mc:fish_fillet_european_perch",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:european_perch": 1
            }
    },
    "fish_fillet_false_trevally": {
            "name": "mc:fish_fillet_false_trevally",
            "result": {
                    "id": "mc:fish_fillet_false_trevally",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:false_trevally": 1
            }
    },
    "fish_fillet_fierasfer": {
            "name": "mc:fish_fillet_fierasfer",
            "result": {
                    "id": "mc:fish_fillet_fierasfer",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:fierasfer": 1
            }
    },
    "fish_fillet_fire_bar_danio": {
            "name": "mc:fish_fillet_fire_bar_danio",
            "result": {
                    "id": "mc:fish_fillet_fire_bar_danio",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:fire_bar_danio": 1
            }
    },
    "fish_fillet_flagblenny": {
            "name": "mc:fish_fillet_flagblenny",
            "result": {
                    "id": "mc:fish_fillet_flagblenny",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:flagblenny": 1
            }
    },
    "fish_fillet_flashlight_fish": {
            "name": "mc:fish_fillet_flashlight_fish",
            "result": {
                    "id": "mc:fish_fillet_flashlight_fish",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:flashlight_fish": 1
            }
    },
    "fish_fillet_flier": {
            "name": "mc:fish_fillet_flier",
            "result": {
                    "id": "mc:fish_fillet_flier",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:flier": 1
            }
    },
    "fish_fillet_footballfish": {
            "name": "mc:fish_fillet_footballfish",
            "result": {
                    "id": "mc:fish_fillet_footballfish",
                    "count": 2
            },
            "requiredLevel": 17,
            "ingredients": {
                    "mc:footballfish": 1
            }
    },
    "fish_fillet_freshwater_eel": {
            "name": "mc:fish_fillet_freshwater_eel",
            "result": {
                    "id": "mc:fish_fillet_freshwater_eel",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:freshwater_eel": 1
            }
    },
    "fish_fillet_frigate_mackerel": {
            "name": "mc:fish_fillet_frigate_mackerel",
            "result": {
                    "id": "mc:fish_fillet_frigate_mackerel",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:frigate_mackerel": 1
            }
    },
    "fish_fillet_fusilier_fish": {
            "name": "mc:fish_fillet_fusilier_fish",
            "result": {
                    "id": "mc:fish_fillet_fusilier_fish",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:fusilier_fish": 1
            }
    },
    "fish_fillet_garden_eel": {
            "name": "mc:fish_fillet_garden_eel",
            "result": {
                    "id": "mc:fish_fillet_garden_eel",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:garden_eel": 1
            }
    },
    "fish_fillet_ghost_flathead": {
            "name": "mc:fish_fillet_ghost_flathead",
            "result": {
                    "id": "mc:fish_fillet_ghost_flathead",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:ghost_flathead": 1
            }
    },
    "fish_fillet_ghoul": {
            "name": "mc:fish_fillet_ghoul",
            "result": {
                    "id": "mc:fish_fillet_ghoul",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:ghoul": 1
            }
    },
    "fish_fillet_giant_squid": {
            "name": "mc:fish_fillet_giant_squid",
            "result": {
                    "id": "mc:fish_fillet_giant_squid",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:giant_squid": 1
            }
    },
    "fish_fillet_glass_catfish": {
            "name": "mc:fish_fillet_glass_catfish",
            "result": {
                    "id": "mc:fish_fillet_glass_catfish",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:glass_catfish": 1
            }
    },
    "fish_fillet_goatfish": {
            "name": "mc:fish_fillet_goatfish",
            "result": {
                    "id": "mc:fish_fillet_goatfish",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:goatfish": 1
            }
    },
    "fish_fillet_golden_loach": {
            "name": "mc:fish_fillet_golden_loach",
            "result": {
                    "id": "mc:fish_fillet_golden_loach",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:golden_loach": 1
            }
    },
    "fish_fillet_goldfish": {
            "name": "mc:fish_fillet_goldfish",
            "result": {
                    "id": "mc:fish_fillet_goldfish",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:goldfish": 1
            }
    },
    "fish_fillet_gourami": {
            "name": "mc:fish_fillet_gourami",
            "result": {
                    "id": "mc:fish_fillet_gourami",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:gourami": 1
            }
    },
    "fish_fillet_gray_reef_shark": {
            "name": "mc:fish_fillet_gray_reef_shark",
            "result": {
                    "id": "mc:fish_fillet_gray_reef_shark",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:gray_reef_shark": 1
            }
    },
    "fish_fillet_green_swordtail": {
            "name": "mc:fish_fillet_green_swordtail",
            "result": {
                    "id": "mc:fish_fillet_green_swordtail",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:green_swordtail": 1
            }
    },
    "fish_fillet_ground_shark": {
            "name": "mc:fish_fillet_ground_shark",
            "result": {
                    "id": "mc:fish_fillet_ground_shark",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:ground_shark": 1
            }
    },
    "fish_fillet_grunt_sculpin": {
            "name": "mc:fish_fillet_grunt_sculpin",
            "result": {
                    "id": "mc:fish_fillet_grunt_sculpin",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:grunt_sculpin": 1
            }
    },
    "fish_fillet_gulf_menhaden": {
            "name": "mc:fish_fillet_gulf_menhaden",
            "result": {
                    "id": "mc:fish_fillet_gulf_menhaden",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:gulf_menhaden": 1
            }
    },
    "fish_fillet_guppy": {
            "name": "mc:fish_fillet_guppy",
            "result": {
                    "id": "mc:fish_fillet_guppy",
                    "count": 2
            },
            "requiredLevel": 18,
            "ingredients": {
                    "mc:guppy": 1
            }
    },
    "fish_fillet_hairtail": {
            "name": "mc:fish_fillet_hairtail",
            "result": {
                    "id": "mc:fish_fillet_hairtail",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:hairtail": 1
            }
    },
    "fish_fillet_halibut": {
            "name": "mc:fish_fillet_halibut",
            "result": {
                    "id": "mc:fish_fillet_halibut",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:halibut": 1
            }
    },
    "fish_fillet_hammerjaw": {
            "name": "mc:fish_fillet_hammerjaw",
            "result": {
                    "id": "mc:fish_fillet_hammerjaw",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:hammerjaw": 1
            }
    },
    "fish_fillet_hatchetfish": {
            "name": "mc:fish_fillet_hatchetfish",
            "result": {
                    "id": "mc:fish_fillet_hatchetfish",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:hatchetfish": 1
            }
    },
    "fish_fillet_herring_smelt": {
            "name": "mc:fish_fillet_herring_smelt",
            "result": {
                    "id": "mc:fish_fillet_herring_smelt",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:herring_smelt": 1
            }
    },
    "fish_fillet_hoki": {
            "name": "mc:fish_fillet_hoki",
            "result": {
                    "id": "mc:fish_fillet_hoki",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:hoki": 1
            }
    },
    "fish_fillet_horseshoe_crab": {
            "name": "mc:fish_fillet_horseshoe_crab",
            "result": {
                    "id": "mc:fish_fillet_horseshoe_crab",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:horseshoe_crab": 1
            }
    },
    "fish_fillet_hussar": {
            "name": "mc:fish_fillet_hussar",
            "result": {
                    "id": "mc:fish_fillet_hussar",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:hussar": 1
            }
    },
    "fish_fillet_inanga": {
            "name": "mc:fish_fillet_inanga",
            "result": {
                    "id": "mc:fish_fillet_inanga",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:inanga": 1
            }
    },
    "fish_fillet_jackfish": {
            "name": "mc:fish_fillet_jackfish",
            "result": {
                    "id": "mc:fish_fillet_jackfish",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:jackfish": 1
            }
    },
    "fish_fillet_jellyfish": {
            "name": "mc:fish_fillet_jellyfish",
            "result": {
                    "id": "mc:fish_fillet_jellyfish",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:jellyfish": 1
            }
    },
    "fish_fillet_john_dory": {
            "name": "mc:fish_fillet_john_dory",
            "result": {
                    "id": "mc:fish_fillet_john_dory",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:john_dory": 1
            }
    },
    "fish_fillet_knifefish": {
            "name": "mc:fish_fillet_knifefish",
            "result": {
                    "id": "mc:fish_fillet_knifefish",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:knifefish": 1
            }
    },
    "fish_fillet_lamprey": {
            "name": "mc:fish_fillet_lamprey",
            "result": {
                    "id": "mc:fish_fillet_lamprey",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:lamprey": 1
            }
    },
    "fish_fillet_ling": {
            "name": "mc:fish_fillet_ling",
            "result": {
                    "id": "mc:fish_fillet_ling",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:ling": 1
            }
    },
    "fish_fillet_lobster": {
            "name": "mc:fish_fillet_lobster",
            "result": {
                    "id": "mc:fish_fillet_lobster",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:lobster": 1
            }
    },
    "fish_fillet_longnose_sucker": {
            "name": "mc:fish_fillet_longnose_sucker",
            "result": {
                    "id": "mc:fish_fillet_longnose_sucker",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:longnose_sucker": 1
            }
    },
    "fish_fillet_loweye_catfish": {
            "name": "mc:fish_fillet_loweye_catfish",
            "result": {
                    "id": "mc:fish_fillet_loweye_catfish",
                    "count": 2
            },
            "requiredLevel": 19,
            "ingredients": {
                    "mc:loweye_catfish": 1
            }
    },
    "fish_fillet_mahi_mahi": {
            "name": "mc:fish_fillet_mahi_mahi",
            "result": {
                    "id": "mc:fish_fillet_mahi_mahi",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:mahi_mahi": 1
            }
    },
    "fish_fillet_marine_hatchetfish": {
            "name": "mc:fish_fillet_marine_hatchetfish",
            "result": {
                    "id": "mc:fish_fillet_marine_hatchetfish",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:marine_hatchetfish": 1
            }
    },
    "fish_fillet_mexican_golden_trout": {
            "name": "mc:fish_fillet_mexican_golden_trout",
            "result": {
                    "id": "mc:fish_fillet_mexican_golden_trout",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:mexican_golden_trout": 1
            }
    },
    "fish_fillet_moorish_idol": {
            "name": "mc:fish_fillet_moorish_idol",
            "result": {
                    "id": "mc:fish_fillet_moorish_idol",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:moorish_idol": 1
            }
    },
    "fish_fillet_mudskipper": {
            "name": "mc:fish_fillet_mudskipper",
            "result": {
                    "id": "mc:fish_fillet_mudskipper",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:mudskipper": 1
            }
    },
    "fish_fillet_muskie": {
            "name": "mc:fish_fillet_muskie",
            "result": {
                    "id": "mc:fish_fillet_muskie",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:muskie": 1
            }
    },
    "fish_fillet_needlefish": {
            "name": "mc:fish_fillet_needlefish",
            "result": {
                    "id": "mc:fish_fillet_needlefish",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:needlefish": 1
            }
    },
    "fish_fillet_octopus": {
            "name": "mc:fish_fillet_octopus",
            "result": {
                    "id": "mc:fish_fillet_octopus",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:octopus": 1
            }
    },
    "fish_fillet_oscar": {
            "name": "mc:fish_fillet_oscar",
            "result": {
                    "id": "mc:fish_fillet_oscar",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:oscar": 1
            }
    },
    "fish_fillet_pacific_viperfish": {
            "name": "mc:fish_fillet_pacific_viperfish",
            "result": {
                    "id": "mc:fish_fillet_pacific_viperfish",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:pacific_viperfish": 1
            }
    },
    "fish_fillet_parasitic_catfish": {
            "name": "mc:fish_fillet_parasitic_catfish",
            "result": {
                    "id": "mc:fish_fillet_parasitic_catfish",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:parasitic_catfish": 1
            }
    },
    "fish_fillet_pencil_catfish": {
            "name": "mc:fish_fillet_pencil_catfish",
            "result": {
                    "id": "mc:fish_fillet_pencil_catfish",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:pencil_catfish": 1
            }
    },
    "fish_fillet_pilchard": {
            "name": "mc:fish_fillet_pilchard",
            "result": {
                    "id": "mc:fish_fillet_pilchard",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:pilchard": 1
            }
    },
    "fish_fillet_pomfret": {
            "name": "mc:fish_fillet_pomfret",
            "result": {
                    "id": "mc:fish_fillet_pomfret",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:pomfret": 1
            }
    },
    "fish_fillet_remora": {
            "name": "mc:fish_fillet_remora",
            "result": {
                    "id": "mc:fish_fillet_remora",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:remora": 1
            }
    },
    "fish_fillet_ropefish": {
            "name": "mc:fish_fillet_ropefish",
            "result": {
                    "id": "mc:fish_fillet_ropefish",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:ropefish": 1
            }
    },
    "fish_fillet_sailfish": {
            "name": "mc:fish_fillet_sailfish",
            "result": {
                    "id": "mc:fish_fillet_sailfish",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:sailfish": 1
            }
    },
    "fish_fillet_sardine": {
            "name": "mc:fish_fillet_sardine",
            "result": {
                    "id": "mc:fish_fillet_sardine",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:sardine": 1
            }
    },
    "fish_fillet_scaly_dragonfish": {
            "name": "mc:fish_fillet_scaly_dragonfish",
            "result": {
                    "id": "mc:fish_fillet_scaly_dragonfish",
                    "count": 2
            },
            "requiredLevel": 20,
            "ingredients": {
                    "mc:scaly_dragonfish": 1
            }
    },
    "fish_fillet_sea_catfish": {
            "name": "mc:fish_fillet_sea_catfish",
            "result": {
                    "id": "mc:fish_fillet_sea_catfish",
                    "count": 2
            },
            "requiredLevel": 21,
            "ingredients": {
                    "mc:sea_catfish": 1
            }
    },
    "fish_fillet_sea_snail": {
            "name": "mc:fish_fillet_sea_snail",
            "result": {
                    "id": "mc:fish_fillet_sea_snail",
                    "count": 2
            },
            "requiredLevel": 21,
            "ingredients": {
                    "mc:sea_snail": 1
            }
    },
    "fish_fillet_shortnose_sucker": {
            "name": "mc:fish_fillet_shortnose_sucker",
            "result": {
                    "id": "mc:fish_fillet_shortnose_sucker",
                    "count": 2
            },
            "requiredLevel": 21,
            "ingredients": {
                    "mc:shortnose_sucker": 1
            }
    },
    "fish_fillet_skipjack_tuna": {
            "name": "mc:fish_fillet_skipjack_tuna",
            "result": {
                    "id": "mc:fish_fillet_skipjack_tuna",
                    "count": 2
            },
            "requiredLevel": 21,
            "ingredients": {
                    "mc:skipjack_tuna": 1
            }
    },
    "fish_fillet_snake_mackerel": {
            "name": "mc:fish_fillet_snake_mackerel",
            "result": {
                    "id": "mc:fish_fillet_snake_mackerel",
                    "count": 2
            },
            "requiredLevel": 21,
            "ingredients": {
                    "mc:snake_mackerel": 1
            }
    },
    "fish_fillet_sockeye_salmon": {
            "name": "mc:fish_fillet_sockeye_salmon",
            "result": {
                    "id": "mc:fish_fillet_sockeye_salmon",
                    "count": 2
            },
            "requiredLevel": 21,
            "ingredients": {
                    "mc:sockeye_salmon": 1
            }
    },
    "fish_fillet_spiny_dwarf_catfish": {
            "name": "mc:fish_fillet_spiny_dwarf_catfish",
            "result": {
                    "id": "mc:fish_fillet_spiny_dwarf_catfish",
                    "count": 2
            },
            "requiredLevel": 21,
            "ingredients": {
                    "mc:spiny_dwarf_catfish": 1
            }
    },
    "fish_fillet_sunfish": {
            "name": "mc:fish_fillet_sunfish",
            "result": {
                    "id": "mc:fish_fillet_sunfish",
                    "count": 2
            },
            "requiredLevel": 21,
            "ingredients": {
                    "mc:sunfish": 1
            }
    },
    "fish_fillet_tai": {
            "name": "mc:fish_fillet_tai",
            "result": {
                    "id": "mc:fish_fillet_tai",
                    "count": 2
            },
            "requiredLevel": 21,
            "ingredients": {
                    "mc:tai": 1
            }
    },
    "fish_fillet_tigerfish": {
            "name": "mc:fish_fillet_tigerfish",
            "result": {
                    "id": "mc:fish_fillet_tigerfish",
                    "count": 2
            },
            "requiredLevel": 21,
            "ingredients": {
                    "mc:tigerfish": 1
            }
    },
    "fish_fillet_tripletail": {
            "name": "mc:fish_fillet_tripletail",
            "result": {
                    "id": "mc:fish_fillet_tripletail",
                    "count": 2
            },
            "requiredLevel": 21,
            "ingredients": {
                    "mc:tripletail": 1
            }
    },
    "fish_fillet_walleye": {
            "name": "mc:fish_fillet_walleye",
            "result": {
                    "id": "mc:fish_fillet_walleye",
                    "count": 2
            },
            "requiredLevel": 21,
            "ingredients": {
                    "mc:walleye": 1
            }
    },
    "fish_fillet_wrasse": {
            "name": "mc:fish_fillet_wrasse",
            "result": {
                    "id": "mc:fish_fillet_wrasse",
                    "count": 2
            },
            "requiredLevel": 21,
            "ingredients": {
                    "mc:wrasse": 1
            }
    },
    "fish_fillet_yellowtail": {
            "name": "mc:fish_fillet_yellowtail",
            "result": {
                    "id": "mc:fish_fillet_yellowtail",
                    "count": 2
            },
            "requiredLevel": 21,
            "ingredients": {
                    "mc:yellowtail": 1
            }
    },
    "fish_fillet_zebra_tilapia": {
            "name": "mc:fish_fillet_zebra_tilapia",
            "result": {
                    "id": "mc:fish_fillet_zebra_tilapia",
                    "count": 2
            },
            "requiredLevel": 21,
            "ingredients": {
                    "mc:zebra_tilapia": 1
            }
    },
    "homeprep_chicken_sliced": {
            "name": "mc:homeprep_chicken_sliced",
            "result": {
                    "id": "mc:homeprep_chicken_sliced",
                    "count": 2
            },
            "requiredLevel": 21,
            "ingredients": {
                    "minecraft:chicken": 1
            }
    },
    "homeprep_pie_dough_garnish": {
            "name": "mc:homeprep_pie_dough_garnish",
            "result": {
                    "id": "mc:homeprep_pie_dough_garnish",
                    "count": 3
            },
            "requiredLevel": 21,
            "ingredients": {
                    "mc:pie_dough": 1
            }
    },
    "homeprep_pork_diced": {
            "name": "mc:homeprep_pork_diced",
            "result": {
                    "id": "mc:homeprep_pork_diced",
                    "count": 2
            },
            "requiredLevel": 21,
            "ingredients": {
                    "mc:pork_chop": 1
            }
    },
    "homeprep_anko_diced": {
            "name": "mc:homeprep_anko_diced",
            "result": {
                    "id": "mc:homeprep_anko_diced",
                    "count": 2
            },
            "requiredLevel": 22,
            "ingredients": {
                    "mc:anko": 1
            }
    },
    "homeprep_cabbage_diced": {
            "name": "mc:homeprep_cabbage_diced",
            "result": {
                    "id": "mc:homeprep_cabbage_diced",
                    "count": 2
            },
            "requiredLevel": 22,
            "ingredients": {
                    "mc:cabbage_chopped": 1
            }
    },
    "homeprep_chili_diced": {
            "name": "mc:homeprep_chili_diced",
            "result": {
                    "id": "mc:homeprep_chili_diced",
                    "count": 2
            },
            "requiredLevel": 22,
            "ingredients": {
                    "mc:chili_powder": 1
            }
    },
    "homeprep_chocolate_diced": {
            "name": "mc:homeprep_chocolate_diced",
            "result": {
                    "id": "mc:homeprep_chocolate_diced",
                    "count": 2
            },
            "requiredLevel": 22,
            "ingredients": {
                    "mc:milk_chocolate": 1
            }
    },
    "homeprep_chocolate_sliced": {
            "name": "mc:homeprep_chocolate_sliced",
            "result": {
                    "id": "mc:homeprep_chocolate_sliced",
                    "count": 2
            },
            "requiredLevel": 22,
            "ingredients": {
                    "mc:milk_chocolate": 1
            }
    },
    "homeprep_coffee_diced": {
            "name": "mc:homeprep_coffee_diced",
            "result": {
                    "id": "mc:homeprep_coffee_diced",
                    "count": 2
            },
            "requiredLevel": 22,
            "ingredients": {
                    "mc:coffee": 1
            }
    },
    "homeprep_garlic_garnish": {
            "name": "mc:homeprep_garlic_garnish",
            "result": {
                    "id": "mc:homeprep_garlic_garnish",
                    "count": 3
            },
            "requiredLevel": 22,
            "ingredients": {
                    "mc:garlic_mizin": 1
            }
    },
    "homeprep_garlic_sliced": {
            "name": "mc:homeprep_garlic_sliced",
            "result": {
                    "id": "mc:homeprep_garlic_sliced",
                    "count": 2
            },
            "requiredLevel": 22,
            "ingredients": {
                    "mc:garlic_mizin": 1
            }
    },
    "homeprep_honey_garnish": {
            "name": "mc:homeprep_honey_garnish",
            "result": {
                    "id": "mc:homeprep_honey_garnish",
                    "count": 3
            },
            "requiredLevel": 22,
            "ingredients": {
                    "minecraft:honey_bottle": 1
            }
    },
    "homeprep_honey_sliced": {
            "name": "mc:homeprep_honey_sliced",
            "result": {
                    "id": "mc:homeprep_honey_sliced",
                    "count": 2
            },
            "requiredLevel": 22,
            "ingredients": {
                    "minecraft:honey_bottle": 1
            }
    },
    "homeprep_onion_sliced": {
            "name": "mc:homeprep_onion_sliced",
            "result": {
                    "id": "mc:homeprep_onion_sliced",
                    "count": 2
            },
            "requiredLevel": 22,
            "ingredients": {
                    "mc:onion": 1
            }
    },
    "homeprep_pineapple_diced": {
            "name": "mc:homeprep_pineapple_diced",
            "result": {
                    "id": "mc:homeprep_pineapple_diced",
                    "count": 2
            },
            "requiredLevel": 22,
            "ingredients": {
                    "mc:pineapple_cut": 1
            }
    },
    "homeprep_potato_garnish": {
            "name": "mc:homeprep_potato_garnish",
            "result": {
                    "id": "mc:homeprep_potato_garnish",
                    "count": 3
            },
            "requiredLevel": 22,
            "ingredients": {
                    "minecraft:potato": 2
            }
    },
    "homeprep_sesame_garnish": {
            "name": "mc:homeprep_sesame_garnish",
            "result": {
                    "id": "mc:homeprep_sesame_garnish",
                    "count": 3
            },
            "requiredLevel": 22,
            "ingredients": {
                    "mc:sesame_seed_powder": 1
            }
    },
    "homeprep_soba_diced": {
            "name": "mc:homeprep_soba_diced",
            "result": {
                    "id": "mc:homeprep_soba_diced",
                    "count": 2
            },
            "requiredLevel": 22,
            "ingredients": {
                    "mc:soba_noodle": 1
            }
    },
    "homeprep_udon_sliced": {
            "name": "mc:homeprep_udon_sliced",
            "result": {
                    "id": "mc:homeprep_udon_sliced",
                    "count": 2
            },
            "requiredLevel": 22,
            "ingredients": {
                    "mc:udon_noodle": 1
            }
    },
    "homeprep_vinegared_rice_garnish": {
            "name": "mc:homeprep_vinegared_rice_garnish",
            "result": {
                    "id": "mc:homeprep_vinegared_rice_garnish",
                    "count": 3
            },
            "requiredLevel": 22,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1
            }
    },
    "homeprep_zucchini_sliced": {
            "name": "mc:homeprep_zucchini_sliced",
            "result": {
                    "id": "mc:homeprep_zucchini_sliced",
                    "count": 2
            },
            "requiredLevel": 22,
            "ingredients": {
                    "mc:zucchini_slice": 1
            }
    },
    "fish_fillet_aholehole": {
            "name": "mc:fish_fillet_aholehole",
            "result": {
                    "id": "mc:fish_fillet_aholehole",
                    "count": 2
            },
            "requiredLevel": 23,
            "ingredients": {
                    "mc:aholehole": 1
            }
    },
    "fish_fillet_albacore": {
            "name": "mc:fish_fillet_albacore",
            "result": {
                    "id": "mc:fish_fillet_albacore",
                    "count": 2
            },
            "requiredLevel": 23,
            "ingredients": {
                    "mc:albacore": 1
            }
    },
    "fish_fillet_alligator_gar": {
            "name": "mc:fish_fillet_alligator_gar",
            "result": {
                    "id": "mc:fish_fillet_alligator_gar",
                    "count": 2
            },
            "requiredLevel": 23,
            "ingredients": {
                    "mc:alligator_gar": 1
            }
    },
    "fish_fillet_amur_pike": {
            "name": "mc:fish_fillet_amur_pike",
            "result": {
                    "id": "mc:fish_fillet_amur_pike",
                    "count": 2
            },
            "requiredLevel": 23,
            "ingredients": {
                    "mc:amur_pike": 1
            }
    },
    "fish_fillet_angler": {
            "name": "mc:fish_fillet_angler",
            "result": {
                    "id": "mc:fish_fillet_angler",
                    "count": 2
            },
            "requiredLevel": 23,
            "ingredients": {
                    "mc:angler": 1
            }
    },
    "fish_fillet_antarctic_icefish": {
            "name": "mc:fish_fillet_antarctic_icefish",
            "result": {
                    "id": "mc:fish_fillet_antarctic_icefish",
                    "count": 2
            },
            "requiredLevel": 23,
            "ingredients": {
                    "mc:antarctic_icefish": 1
            }
    },
    "fish_fillet_arctic_char": {
            "name": "mc:fish_fillet_arctic_char",
            "result": {
                    "id": "mc:fish_fillet_arctic_char",
                    "count": 2
            },
            "requiredLevel": 23,
            "ingredients": {
                    "mc:arctic_char": 1
            }
    },
    "fish_fillet_armorhead_catfish": {
            "name": "mc:fish_fillet_armorhead_catfish",
            "result": {
                    "id": "mc:fish_fillet_armorhead_catfish",
                    "count": 2
            },
            "requiredLevel": 23,
            "ingredients": {
                    "mc:armorhead_catfish": 1
            }
    },
    "fish_fillet_asian_carp": {
            "name": "mc:fish_fillet_asian_carp",
            "result": {
                    "id": "mc:fish_fillet_asian_carp",
                    "count": 2
            },
            "requiredLevel": 23,
            "ingredients": {
                    "mc:asian_carp": 1
            }
    },
    "fish_fillet_atlantic_cod": {
            "name": "mc:fish_fillet_atlantic_cod",
            "result": {
                    "id": "mc:fish_fillet_atlantic_cod",
                    "count": 2
            },
            "requiredLevel": 23,
            "ingredients": {
                    "mc:atlantic_cod": 1
            }
    },
    "fish_fillet_atlantic_sharpnose_shark": {
            "name": "mc:fish_fillet_atlantic_sharpnose_shark",
            "result": {
                    "id": "mc:fish_fillet_atlantic_sharpnose_shark",
                    "count": 2
            },
            "requiredLevel": 23,
            "ingredients": {
                    "mc:atlantic_sharpnose_shark": 1
            }
    },
    "fish_fillet_australian_herring": {
            "name": "mc:fish_fillet_australian_herring",
            "result": {
                    "id": "mc:fish_fillet_australian_herring",
                    "count": 2
            },
            "requiredLevel": 23,
            "ingredients": {
                    "mc:australian_herring": 1
            }
    },
    "fish_fillet_baikal_oilfish": {
            "name": "mc:fish_fillet_baikal_oilfish",
            "result": {
                    "id": "mc:fish_fillet_baikal_oilfish",
                    "count": 2
            },
            "requiredLevel": 23,
            "ingredients": {
                    "mc:baikal_oilfish": 1
            }
    },
    "homeprep_carrot_sliced": {
            "name": "mc:homeprep_carrot_sliced",
            "result": {
                    "id": "mc:homeprep_carrot_sliced",
                    "count": 2
            },
            "requiredLevel": 23,
            "ingredients": {
                    "minecraft:carrot": 2
            }
    },
    "homeprep_custard_sliced": {
            "name": "mc:homeprep_custard_sliced",
            "result": {
                    "id": "mc:homeprep_custard_sliced",
                    "count": 2
            },
            "requiredLevel": 23,
            "ingredients": {
                    "mc:custard_cream": 1
            }
    },
    "homeprep_ginger_garnish": {
            "name": "mc:homeprep_ginger_garnish",
            "result": {
                    "id": "mc:homeprep_ginger_garnish",
                    "count": 3
            },
            "requiredLevel": 23,
            "ingredients": {
                    "mc:grated_ginger": 1
            }
    },
    "homeprep_kelp_garnish": {
            "name": "mc:homeprep_kelp_garnish",
            "result": {
                    "id": "mc:homeprep_kelp_garnish",
                    "count": 3
            },
            "requiredLevel": 23,
            "ingredients": {
                    "minecraft:kelp": 2
            }
    },
    "homeprep_onion_diced": {
            "name": "mc:homeprep_onion_diced",
            "result": {
                    "id": "mc:homeprep_onion_diced",
                    "count": 2
            },
            "requiredLevel": 23,
            "ingredients": {
                    "mc:onion": 1
            }
    },
    "fish_fillet_banded_killifish": {
            "name": "mc:fish_fillet_banded_killifish",
            "result": {
                    "id": "mc:fish_fillet_banded_killifish",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:banded_killifish": 1
            }
    },
    "fish_fillet_banjo_catfish": {
            "name": "mc:fish_fillet_banjo_catfish",
            "result": {
                    "id": "mc:fish_fillet_banjo_catfish",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:banjo_catfish": 1
            }
    },
    "fish_fillet_barbeled_dragonfish": {
            "name": "mc:fish_fillet_barbeled_dragonfish",
            "result": {
                    "id": "mc:fish_fillet_barbeled_dragonfish",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:barbeled_dragonfish": 1
            }
    },
    "fish_fillet_barracudina": {
            "name": "mc:fish_fillet_barracudina",
            "result": {
                    "id": "mc:fish_fillet_barracudina",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:barracudina": 1
            }
    },
    "fish_fillet_basking_shark": {
            "name": "mc:fish_fillet_basking_shark",
            "result": {
                    "id": "mc:fish_fillet_basking_shark",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:basking_shark": 1
            }
    },
    "fish_fillet_batfish": {
            "name": "mc:fish_fillet_batfish",
            "result": {
                    "id": "mc:fish_fillet_batfish",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:batfish": 1
            }
    },
    "fish_fillet_beardfish": {
            "name": "mc:fish_fillet_beardfish",
            "result": {
                    "id": "mc:fish_fillet_beardfish",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:beardfish": 1
            }
    },
    "fish_fillet_bichir": {
            "name": "mc:fish_fillet_bichir",
            "result": {
                    "id": "mc:fish_fillet_bichir",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:bichir": 1
            }
    },
    "fish_fillet_bigeye_tuna": {
            "name": "mc:fish_fillet_bigeye_tuna",
            "result": {
                    "id": "mc:fish_fillet_bigeye_tuna",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:bigeye_tuna": 1
            }
    },
    "fish_fillet_bigscale_pomfret": {
            "name": "mc:fish_fillet_bigscale_pomfret",
            "result": {
                    "id": "mc:fish_fillet_bigscale_pomfret",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:bigscale_pomfret": 1
            }
    },
    "fish_fillet_black_bass": {
            "name": "mc:fish_fillet_black_bass",
            "result": {
                    "id": "mc:fish_fillet_black_bass",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:black_bass": 1
            }
    },
    "fish_fillet_black_scabbardfish": {
            "name": "mc:fish_fillet_black_scabbardfish",
            "result": {
                    "id": "mc:fish_fillet_black_scabbardfish",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:black_scabbardfish": 1
            }
    },
    "fish_fillet_black_tetra": {
            "name": "mc:fish_fillet_black_tetra",
            "result": {
                    "id": "mc:fish_fillet_black_tetra",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:black_tetra": 1
            }
    },
    "fish_fillet_blackfish": {
            "name": "mc:fish_fillet_blackfish",
            "result": {
                    "id": "mc:fish_fillet_blackfish",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:blackfish": 1
            }
    },
    "fish_fillet_blind_goby": {
            "name": "mc:fish_fillet_blind_goby",
            "result": {
                    "id": "mc:fish_fillet_blind_goby",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:blind_goby": 1
            }
    },
    "fish_fillet_blue_catfish": {
            "name": "mc:fish_fillet_blue_catfish",
            "result": {
                    "id": "mc:fish_fillet_blue_catfish",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:blue_catfish": 1
            }
    },
    "fish_fillet_blue_redstripe_danio": {
            "name": "mc:fish_fillet_blue_redstripe_danio",
            "result": {
                    "id": "mc:fish_fillet_blue_redstripe_danio",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:blue_redstripe_danio": 1
            }
    },
    "fish_fillet_bluefin_tuna": {
            "name": "mc:fish_fillet_bluefin_tuna",
            "result": {
                    "id": "mc:fish_fillet_bluefin_tuna",
                    "count": 2
            },
            "requiredLevel": 24,
            "ingredients": {
                    "mc:bluefin_tuna": 1
            }
    },
    "fish_fillet_bluntnose_minnow": {
            "name": "mc:fish_fillet_bluntnose_minnow",
            "result": {
                    "id": "mc:fish_fillet_bluntnose_minnow",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:bluntnose_minnow": 1
            }
    },
    "fish_fillet_bocaccio": {
            "name": "mc:fish_fillet_bocaccio",
            "result": {
                    "id": "mc:fish_fillet_bocaccio",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:bocaccio": 1
            }
    },
    "fish_fillet_bonito": {
            "name": "mc:fish_fillet_bonito",
            "result": {
                    "id": "mc:fish_fillet_bonito",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:bonito": 1
            }
    },
    "fish_fillet_bonytongue": {
            "name": "mc:fish_fillet_bonytongue",
            "result": {
                    "id": "mc:fish_fillet_bonytongue",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:bonytongue": 1
            }
    },
    "fish_fillet_bream": {
            "name": "mc:fish_fillet_bream",
            "result": {
                    "id": "mc:fish_fillet_bream",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:bream": 1
            }
    },
    "fish_fillet_broadband_dogfish": {
            "name": "mc:fish_fillet_broadband_dogfish",
            "result": {
                    "id": "mc:fish_fillet_broadband_dogfish",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:broadband_dogfish": 1
            }
    },
    "fish_fillet_brook_trout": {
            "name": "mc:fish_fillet_brook_trout",
            "result": {
                    "id": "mc:fish_fillet_brook_trout",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:brook_trout": 1
            }
    },
    "fish_fillet_bull_shark": {
            "name": "mc:fish_fillet_bull_shark",
            "result": {
                    "id": "mc:fish_fillet_bull_shark",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:bull_shark": 1
            }
    },
    "fish_fillet_bumblebee_goby": {
            "name": "mc:fish_fillet_bumblebee_goby",
            "result": {
                    "id": "mc:fish_fillet_bumblebee_goby",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:bumblebee_goby": 1
            }
    },
    "fish_fillet_burrowing_goby": {
            "name": "mc:fish_fillet_burrowing_goby",
            "result": {
                    "id": "mc:fish_fillet_burrowing_goby",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:burrowing_goby": 1
            }
    },
    "fish_fillet_california_flyingfish": {
            "name": "mc:fish_fillet_california_flyingfish",
            "result": {
                    "id": "mc:fish_fillet_california_flyingfish",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:california_flyingfish": 1
            }
    },
    "fish_fillet_candlefish": {
            "name": "mc:fish_fillet_candlefish",
            "result": {
                    "id": "mc:fish_fillet_candlefish",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:candlefish": 1
            }
    },
    "fish_fillet_carp": {
            "name": "mc:fish_fillet_carp",
            "result": {
                    "id": "mc:fish_fillet_carp",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:carp": 1
            }
    },
    "fish_fillet_catalufa": {
            "name": "mc:fish_fillet_catalufa",
            "result": {
                    "id": "mc:fish_fillet_catalufa",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:catalufa": 1
            }
    },
    "fish_fillet_celebes_rainbowfish": {
            "name": "mc:fish_fillet_celebes_rainbowfish",
            "result": {
                    "id": "mc:fish_fillet_celebes_rainbowfish",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:celebes_rainbowfish": 1
            }
    },
    "fish_fillet_channel_catfish": {
            "name": "mc:fish_fillet_channel_catfish",
            "result": {
                    "id": "mc:fish_fillet_channel_catfish",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:channel_catfish": 1
            }
    },
    "fish_fillet_cherubfish": {
            "name": "mc:fish_fillet_cherubfish",
            "result": {
                    "id": "mc:fish_fillet_cherubfish",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:cherubfish": 1
            }
    },
    "fish_fillet_chubsucker": {
            "name": "mc:fish_fillet_chubsucker",
            "result": {
                    "id": "mc:fish_fillet_chubsucker",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:chubsucker": 1
            }
    },
    "fish_fillet_clam": {
            "name": "mc:fish_fillet_clam",
            "result": {
                    "id": "mc:fish_fillet_clam",
                    "count": 2
            },
            "requiredLevel": 25,
            "ingredients": {
                    "mc:clam": 1
            }
    },
    "fish_fillet_clingfish": {
            "name": "mc:fish_fillet_clingfish",
            "result": {
                    "id": "mc:fish_fillet_clingfish",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:clingfish": 1
            }
    },
    "fish_fillet_cobbler": {
            "name": "mc:fish_fillet_cobbler",
            "result": {
                    "id": "mc:fish_fillet_cobbler",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:cobbler": 1
            }
    },
    "fish_fillet_coelacanth": {
            "name": "mc:fish_fillet_coelacanth",
            "result": {
                    "id": "mc:fish_fillet_coelacanth",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:coelacanth": 1
            }
    },
    "fish_fillet_collared_carpetshark": {
            "name": "mc:fish_fillet_collared_carpetshark",
            "result": {
                    "id": "mc:fish_fillet_collared_carpetshark",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:collared_carpetshark": 1
            }
    },
    "fish_fillet_combtail_gourami": {
            "name": "mc:fish_fillet_combtail_gourami",
            "result": {
                    "id": "mc:fish_fillet_combtail_gourami",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:combtail_gourami": 1
            }
    },
    "fish_fillet_conger_eel": {
            "name": "mc:fish_fillet_conger_eel",
            "result": {
                    "id": "mc:fish_fillet_conger_eel",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:conger_eel": 1
            }
    },
    "fish_fillet_coolie_loach": {
            "name": "mc:fish_fillet_coolie_loach",
            "result": {
                    "id": "mc:fish_fillet_coolie_loach",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:coolie_loach": 1
            }
    },
    "fish_fillet_cownose_ray": {
            "name": "mc:fish_fillet_cownose_ray",
            "result": {
                    "id": "mc:fish_fillet_cownose_ray",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:cownose_ray": 1
            }
    },
    "fish_fillet_creek_chub": {
            "name": "mc:fish_fillet_creek_chub",
            "result": {
                    "id": "mc:fish_fillet_creek_chub",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:creek_chub": 1
            }
    },
    "fish_fillet_crocodile_icefish": {
            "name": "mc:fish_fillet_crocodile_icefish",
            "result": {
                    "id": "mc:fish_fillet_crocodile_icefish",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:crocodile_icefish": 1
            }
    },
    "fish_fillet_cusk": {
            "name": "mc:fish_fillet_cusk",
            "result": {
                    "id": "mc:fish_fillet_cusk",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:cusk": 1
            }
    },
    "fish_fillet_cutthroat_trout": {
            "name": "mc:fish_fillet_cutthroat_trout",
            "result": {
                    "id": "mc:fish_fillet_cutthroat_trout",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:cutthroat_trout": 1
            }
    },
    "fish_fillet_damselfish": {
            "name": "mc:fish_fillet_damselfish",
            "result": {
                    "id": "mc:fish_fillet_damselfish",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:damselfish": 1
            }
    },
    "fish_fillet_death_valley_pupfish": {
            "name": "mc:fish_fillet_death_valley_pupfish",
            "result": {
                    "id": "mc:fish_fillet_death_valley_pupfish",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:death_valley_pupfish": 1
            }
    },
    "fish_fillet_deepwater_flathead": {
            "name": "mc:fish_fillet_deepwater_flathead",
            "result": {
                    "id": "mc:fish_fillet_deepwater_flathead",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:deepwater_flathead": 1
            }
    },
    "fish_fillet_denticle_herring": {
            "name": "mc:fish_fillet_denticle_herring",
            "result": {
                    "id": "mc:fish_fillet_denticle_herring",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:denticle_herring": 1
            }
    },
    "fish_fillet_dhufish": {
            "name": "mc:fish_fillet_dhufish",
            "result": {
                    "id": "mc:fish_fillet_dhufish",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:dhufish": 1
            }
    },
    "fish_fillet_dogteeth_tetra": {
            "name": "mc:fish_fillet_dogteeth_tetra",
            "result": {
                    "id": "mc:fish_fillet_dogteeth_tetra",
                    "count": 2
            },
            "requiredLevel": 26,
            "ingredients": {
                    "mc:dogteeth_tetra": 1
            }
    },
    "fish_fillet_dorab_wolf_herring": {
            "name": "mc:fish_fillet_dorab_wolf_herring",
            "result": {
                    "id": "mc:fish_fillet_dorab_wolf_herring",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:dorab_wolf_herring": 1
            }
    },
    "fish_fillet_dragon_goby": {
            "name": "mc:fish_fillet_dragon_goby",
            "result": {
                    "id": "mc:fish_fillet_dragon_goby",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:dragon_goby": 1
            }
    },
    "fish_fillet_driftwood_catfish": {
            "name": "mc:fish_fillet_driftwood_catfish",
            "result": {
                    "id": "mc:fish_fillet_driftwood_catfish",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:driftwood_catfish": 1
            }
    },
    "fish_fillet_dusky_grouper": {
            "name": "mc:fish_fillet_dusky_grouper",
            "result": {
                    "id": "mc:fish_fillet_dusky_grouper",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:dusky_grouper": 1
            }
    },
    "fish_fillet_eagle_ray": {
            "name": "mc:fish_fillet_eagle_ray",
            "result": {
                    "id": "mc:fish_fillet_eagle_ray",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:eagle_ray": 1
            }
    },
    "fish_fillet_eel_goby": {
            "name": "mc:fish_fillet_eel_goby",
            "result": {
                    "id": "mc:fish_fillet_eel_goby",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:eel_goby": 1
            }
    },
    "fish_fillet_electric_catfish": {
            "name": "mc:fish_fillet_electric_catfish",
            "result": {
                    "id": "mc:fish_fillet_electric_catfish",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:electric_catfish": 1
            }
    },
    "fish_fillet_elephant_fish": {
            "name": "mc:fish_fillet_elephant_fish",
            "result": {
                    "id": "mc:fish_fillet_elephant_fish",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:elephant_fish": 1
            }
    },
    "fish_fillet_emerald_catfish": {
            "name": "mc:fish_fillet_emerald_catfish",
            "result": {
                    "id": "mc:fish_fillet_emerald_catfish",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:emerald_catfish": 1
            }
    },
    "fish_fillet_escolar": {
            "name": "mc:fish_fillet_escolar",
            "result": {
                    "id": "mc:fish_fillet_escolar",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:escolar": 1
            }
    },
    "fish_fillet_european_eel": {
            "name": "mc:fish_fillet_european_eel",
            "result": {
                    "id": "mc:fish_fillet_european_eel",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:european_eel": 1
            }
    },
    "fish_fillet_false_brotula": {
            "name": "mc:fish_fillet_false_brotula",
            "result": {
                    "id": "mc:fish_fillet_false_brotula",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:false_brotula": 1
            }
    },
    "fish_fillet_fangtooth": {
            "name": "mc:fish_fillet_fangtooth",
            "result": {
                    "id": "mc:fish_fillet_fangtooth",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:fangtooth": 1
            }
    },
    "fish_fillet_filefish": {
            "name": "mc:fish_fillet_filefish",
            "result": {
                    "id": "mc:fish_fillet_filefish",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:filefish": 1
            }
    },
    "fish_fillet_fire_goby": {
            "name": "mc:fish_fillet_fire_goby",
            "result": {
                    "id": "mc:fish_fillet_fire_goby",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:fire_goby": 1
            }
    },
    "fish_fillet_flagfin": {
            "name": "mc:fish_fillet_flagfin",
            "result": {
                    "id": "mc:fish_fillet_flagfin",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:flagfin": 1
            }
    },
    "fish_fillet_flatfish": {
            "name": "mc:fish_fillet_flatfish",
            "result": {
                    "id": "mc:fish_fillet_flatfish",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:flatfish": 1
            }
    },
    "fish_fillet_flounder": {
            "name": "mc:fish_fillet_flounder",
            "result": {
                    "id": "mc:fish_fillet_flounder",
                    "count": 2
            },
            "requiredLevel": 27,
            "ingredients": {
                    "mc:flounder": 1
            }
    },
    "fish_fillet_forehead_brooder": {
            "name": "mc:fish_fillet_forehead_brooder",
            "result": {
                    "id": "mc:fish_fillet_forehead_brooder",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:forehead_brooder": 1
            }
    },
    "fish_fillet_freshwater_goby": {
            "name": "mc:fish_fillet_freshwater_goby",
            "result": {
                    "id": "mc:fish_fillet_freshwater_goby",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:freshwater_goby": 1
            }
    },
    "fish_fillet_frilled_shark": {
            "name": "mc:fish_fillet_frilled_shark",
            "result": {
                    "id": "mc:fish_fillet_frilled_shark",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:frilled_shark": 1
            }
    },
    "fish_fillet_galjoen_fish": {
            "name": "mc:fish_fillet_galjoen_fish",
            "result": {
                    "id": "mc:fish_fillet_galjoen_fish",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:galjoen_fish": 1
            }
    },
    "fish_fillet_garibaldi": {
            "name": "mc:fish_fillet_garibaldi",
            "result": {
                    "id": "mc:fish_fillet_garibaldi",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:garibaldi": 1
            }
    },
    "fish_fillet_ghost_knifefish": {
            "name": "mc:fish_fillet_ghost_knifefish",
            "result": {
                    "id": "mc:fish_fillet_ghost_knifefish",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:ghost_knifefish": 1
            }
    },
    "fish_fillet_giant_danio": {
            "name": "mc:fish_fillet_giant_danio",
            "result": {
                    "id": "mc:fish_fillet_giant_danio",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:giant_danio": 1
            }
    },
    "fish_fillet_gibberfish": {
            "name": "mc:fish_fillet_gibberfish",
            "result": {
                    "id": "mc:fish_fillet_gibberfish",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:gibberfish": 1
            }
    },
    "fish_fillet_glass_knifefish": {
            "name": "mc:fish_fillet_glass_knifefish",
            "result": {
                    "id": "mc:fish_fillet_glass_knifefish",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:glass_knifefish": 1
            }
    },
    "fish_fillet_goblin_shark": {
            "name": "mc:fish_fillet_goblin_shark",
            "result": {
                    "id": "mc:fish_fillet_goblin_shark",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:goblin_shark": 1
            }
    },
    "fish_fillet_golden_shiner": {
            "name": "mc:fish_fillet_golden_shiner",
            "result": {
                    "id": "mc:fish_fillet_golden_shiner",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:golden_shiner": 1
            }
    },
    "fish_fillet_gombessa": {
            "name": "mc:fish_fillet_gombessa",
            "result": {
                    "id": "mc:fish_fillet_gombessa",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:gombessa": 1
            }
    },
    "fish_fillet_grass_carp": {
            "name": "mc:fish_fillet_grass_carp",
            "result": {
                    "id": "mc:fish_fillet_grass_carp",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:grass_carp": 1
            }
    },
    "fish_fillet_grayling": {
            "name": "mc:fish_fillet_grayling",
            "result": {
                    "id": "mc:fish_fillet_grayling",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:grayling": 1
            }
    },
    "fish_fillet_greeneye": {
            "name": "mc:fish_fillet_greeneye",
            "result": {
                    "id": "mc:fish_fillet_greeneye",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:greeneye": 1
            }
    },
    "fish_fillet_grouper": {
            "name": "mc:fish_fillet_grouper",
            "result": {
                    "id": "mc:fish_fillet_grouper",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:grouper": 1
            }
    },
    "fish_fillet_grunter": {
            "name": "mc:fish_fillet_grunter",
            "result": {
                    "id": "mc:fish_fillet_grunter",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:grunter": 1
            }
    },
    "fish_fillet_gulper": {
            "name": "mc:fish_fillet_gulper",
            "result": {
                    "id": "mc:fish_fillet_gulper",
                    "count": 2
            },
            "requiredLevel": 28,
            "ingredients": {
                    "mc:gulper": 1
            }
    },
    "fish_fillet_gurnard": {
            "name": "mc:fish_fillet_gurnard",
            "result": {
                    "id": "mc:fish_fillet_gurnard",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:gurnard": 1
            }
    },
    "fish_fillet_hake": {
            "name": "mc:fish_fillet_hake",
            "result": {
                    "id": "mc:fish_fillet_hake",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:hake": 1
            }
    },
    "fish_fillet_halosaur": {
            "name": "mc:fish_fillet_halosaur",
            "result": {
                    "id": "mc:fish_fillet_halosaur",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:halosaur": 1
            }
    },
    "fish_fillet_handfish": {
            "name": "mc:fish_fillet_handfish",
            "result": {
                    "id": "mc:fish_fillet_handfish",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:handfish": 1
            }
    },
    "fish_fillet_hawkfish": {
            "name": "mc:fish_fillet_hawkfish",
            "result": {
                    "id": "mc:fish_fillet_hawkfish",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:hawkfish": 1
            }
    },
    "fish_fillet_hickory_shad": {
            "name": "mc:fish_fillet_hickory_shad",
            "result": {
                    "id": "mc:fish_fillet_hickory_shad",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:hickory_shad": 1
            }
    },
    "fish_fillet_horn_shark": {
            "name": "mc:fish_fillet_horn_shark",
            "result": {
                    "id": "mc:fish_fillet_horn_shark",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:horn_shark": 1
            }
    },
    "fish_fillet_houndshark": {
            "name": "mc:fish_fillet_houndshark",
            "result": {
                    "id": "mc:fish_fillet_houndshark",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:houndshark": 1
            }
    },
    "fish_fillet_icefish": {
            "name": "mc:fish_fillet_icefish",
            "result": {
                    "id": "mc:fish_fillet_icefish",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:icefish": 1
            }
    },
    "fish_fillet_inconnu": {
            "name": "mc:fish_fillet_inconnu",
            "result": {
                    "id": "mc:fish_fillet_inconnu",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:inconnu": 1
            }
    },
    "fish_fillet_japanese_eel": {
            "name": "mc:fish_fillet_japanese_eel",
            "result": {
                    "id": "mc:fish_fillet_japanese_eel",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:japanese_eel": 1
            }
    },
    "fish_fillet_jellynose_fish": {
            "name": "mc:fish_fillet_jellynose_fish",
            "result": {
                    "id": "mc:fish_fillet_jellynose_fish",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:jellynose_fish": 1
            }
    },
    "fish_fillet_king_of_the_salmon": {
            "name": "mc:fish_fillet_king_of_the_salmon",
            "result": {
                    "id": "mc:fish_fillet_king_of_the_salmon",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:king_of_the_salmon": 1
            }
    },
    "fish_fillet_koi": {
            "name": "mc:fish_fillet_koi",
            "result": {
                    "id": "mc:fish_fillet_koi",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:koi": 1
            }
    },
    "fish_fillet_lanternfish": {
            "name": "mc:fish_fillet_lanternfish",
            "result": {
                    "id": "mc:fish_fillet_lanternfish",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:lanternfish": 1
            }
    },
    "fish_fillet_lionfish": {
            "name": "mc:fish_fillet_lionfish",
            "result": {
                    "id": "mc:fish_fillet_lionfish",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:lionfish": 1
            }
    },
    "fish_fillet_long_finned_char": {
            "name": "mc:fish_fillet_long_finned_char",
            "result": {
                    "id": "mc:fish_fillet_long_finned_char",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:long_finned_char": 1
            }
    },
    "fish_fillet_longnose_whiptail_catfish": {
            "name": "mc:fish_fillet_longnose_whiptail_catfish",
            "result": {
                    "id": "mc:fish_fillet_longnose_whiptail_catfish",
                    "count": 2
            },
            "requiredLevel": 29,
            "ingredients": {
                    "mc:longnose_whiptail_catfish": 1
            }
    },
    "fish_fillet_lungfish": {
            "name": "mc:fish_fillet_lungfish",
            "result": {
                    "id": "mc:fish_fillet_lungfish",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:lungfish": 1
            }
    },
    "fish_fillet_manefish": {
            "name": "mc:fish_fillet_manefish",
            "result": {
                    "id": "mc:fish_fillet_manefish",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:manefish": 1
            }
    },
    "fish_fillet_marlin": {
            "name": "mc:fish_fillet_marlin",
            "result": {
                    "id": "mc:fish_fillet_marlin",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:marlin": 1
            }
    },
    "fish_fillet_milkfish": {
            "name": "mc:fish_fillet_milkfish",
            "result": {
                    "id": "mc:fish_fillet_milkfish",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:milkfish": 1
            }
    },
    "fish_fillet_moray_eel": {
            "name": "mc:fish_fillet_moray_eel",
            "result": {
                    "id": "mc:fish_fillet_moray_eel",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:moray_eel": 1
            }
    },
    "fish_fillet_mullet": {
            "name": "mc:fish_fillet_mullet",
            "result": {
                    "id": "mc:fish_fillet_mullet",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:mullet": 1
            }
    },
    "fish_fillet_mussel": {
            "name": "mc:fish_fillet_mussel",
            "result": {
                    "id": "mc:fish_fillet_mussel",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:mussel": 1
            }
    },
    "fish_fillet_new_world_rivuline": {
            "name": "mc:fish_fillet_new_world_rivuline",
            "result": {
                    "id": "mc:fish_fillet_new_world_rivuline",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:new_world_rivuline": 1
            }
    },
    "fish_fillet_oilfish": {
            "name": "mc:fish_fillet_oilfish",
            "result": {
                    "id": "mc:fish_fillet_oilfish",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:oilfish": 1
            }
    },
    "fish_fillet_oyster": {
            "name": "mc:fish_fillet_oyster",
            "result": {
                    "id": "mc:fish_fillet_oyster",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:oyster": 1
            }
    },
    "fish_fillet_paddlefish": {
            "name": "mc:fish_fillet_paddlefish",
            "result": {
                    "id": "mc:fish_fillet_paddlefish",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:paddlefish": 1
            }
    },
    "fish_fillet_parrotfish": {
            "name": "mc:fish_fillet_parrotfish",
            "result": {
                    "id": "mc:fish_fillet_parrotfish",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:parrotfish": 1
            }
    },
    "fish_fillet_peppered_corydoras": {
            "name": "mc:fish_fillet_peppered_corydoras",
            "result": {
                    "id": "mc:fish_fillet_peppered_corydoras",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:peppered_corydoras": 1
            }
    },
    "fish_fillet_piranha": {
            "name": "mc:fish_fillet_piranha",
            "result": {
                    "id": "mc:fish_fillet_piranha",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:piranha": 1
            }
    },
    "fish_fillet_pupfish": {
            "name": "mc:fish_fillet_pupfish",
            "result": {
                    "id": "mc:fish_fillet_pupfish",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:pupfish": 1
            }
    },
    "fish_fillet_roach": {
            "name": "mc:fish_fillet_roach",
            "result": {
                    "id": "mc:fish_fillet_roach",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:roach": 1
            }
    },
    "fish_fillet_rudd": {
            "name": "mc:fish_fillet_rudd",
            "result": {
                    "id": "mc:fish_fillet_rudd",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:rudd": 1
            }
    },
    "fish_fillet_sand_knifefish": {
            "name": "mc:fish_fillet_sand_knifefish",
            "result": {
                    "id": "mc:fish_fillet_sand_knifefish",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:sand_knifefish": 1
            }
    },
    "fish_fillet_saury": {
            "name": "mc:fish_fillet_saury",
            "result": {
                    "id": "mc:fish_fillet_saury",
                    "count": 2
            },
            "requiredLevel": 30,
            "ingredients": {
                    "mc:saury": 1
            }
    },
    "fish_fillet_scat": {
            "name": "mc:fish_fillet_scat",
            "result": {
                    "id": "mc:fish_fillet_scat",
                    "count": 2
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:scat": 1
            }
    },
    "fish_fillet_sea_​​cucumber": {
            "name": "mc:fish_fillet_sea_​​cucumber",
            "result": {
                    "id": "mc:fish_fillet_sea_​​cucumber",
                    "count": 2
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:sea_​​cucumber": 1
            }
    },
    "fish_fillet_sea_urchin": {
            "name": "mc:fish_fillet_sea_urchin",
            "result": {
                    "id": "mc:fish_fillet_sea_urchin",
                    "count": 2
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:sea_urchin": 1
            }
    },
    "fish_fillet_shovelnose_sturgeon": {
            "name": "mc:fish_fillet_shovelnose_sturgeon",
            "result": {
                    "id": "mc:fish_fillet_shovelnose_sturgeon",
                    "count": 2
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:shovelnose_sturgeon": 1
            }
    },
    "fish_fillet_slickhead": {
            "name": "mc:fish_fillet_slickhead",
            "result": {
                    "id": "mc:fish_fillet_slickhead",
                    "count": 2
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:slickhead": 1
            }
    },
    "fish_fillet_snakehead": {
            "name": "mc:fish_fillet_snakehead",
            "result": {
                    "id": "mc:fish_fillet_snakehead",
                    "count": 2
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:snakehead": 1
            }
    },
    "fish_fillet_south_american_lungfish": {
            "name": "mc:fish_fillet_south_american_lungfish",
            "result": {
                    "id": "mc:fish_fillet_south_american_lungfish",
                    "count": 2
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:south_american_lungfish": 1
            }
    },
    "fish_fillet_starfish": {
            "name": "mc:fish_fillet_starfish",
            "result": {
                    "id": "mc:fish_fillet_starfish",
                    "count": 2
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:starfish": 1
            }
    },
    "fish_fillet_surgeonfish": {
            "name": "mc:fish_fillet_surgeonfish",
            "result": {
                    "id": "mc:fish_fillet_surgeonfish",
                    "count": 2
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:surgeonfish": 1
            }
    },
    "fish_fillet_tarpon": {
            "name": "mc:fish_fillet_tarpon",
            "result": {
                    "id": "mc:fish_fillet_tarpon",
                    "count": 2
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:tarpon": 1
            }
    },
    "fish_fillet_tilapia": {
            "name": "mc:fish_fillet_tilapia",
            "result": {
                    "id": "mc:fish_fillet_tilapia",
                    "count": 2
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:tilapia": 1
            }
    },
    "fish_fillet_tuna": {
            "name": "mc:fish_fillet_tuna",
            "result": {
                    "id": "mc:fish_fillet_tuna",
                    "count": 2
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:tuna": 1
            }
    },
    "fish_fillet_warty_angler": {
            "name": "mc:fish_fillet_warty_angler",
            "result": {
                    "id": "mc:fish_fillet_warty_angler",
                    "count": 2
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:warty_angler": 1
            }
    },
    "fish_fillet_yamame_trout": {
            "name": "mc:fish_fillet_yamame_trout",
            "result": {
                    "id": "mc:fish_fillet_yamame_trout",
                    "count": 2
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:yamame_trout": 1
            }
    },
    "fish_fillet_yellowtail_amberjack": {
            "name": "mc:fish_fillet_yellowtail_amberjack",
            "result": {
                    "id": "mc:fish_fillet_yellowtail_amberjack",
                    "count": 2
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:yellowtail_amberjack": 1
            }
    },
    "homeprep_butter_diced": {
            "name": "mc:homeprep_butter_diced",
            "result": {
                    "id": "mc:homeprep_butter_diced",
                    "count": 2
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:butter": 1
            }
    },
    "homeprep_cream_sliced": {
            "name": "mc:homeprep_cream_sliced",
            "result": {
                    "id": "mc:homeprep_cream_sliced",
                    "count": 2
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:cream_sauce": 1
            }
    },
    "homeprep_zucchini_garnish": {
            "name": "mc:homeprep_zucchini_garnish",
            "result": {
                    "id": "mc:homeprep_zucchini_garnish",
                    "count": 3
            },
            "requiredLevel": 31,
            "ingredients": {
                    "mc:zucchini_slice": 1
            }
    },
    "homeprep_anko_sliced": {
            "name": "mc:homeprep_anko_sliced",
            "result": {
                    "id": "mc:homeprep_anko_sliced",
                    "count": 2
            },
            "requiredLevel": 32,
            "ingredients": {
                    "mc:anko": 1
            }
    },
    "homeprep_apple_diced": {
            "name": "mc:homeprep_apple_diced",
            "result": {
                    "id": "mc:homeprep_apple_diced",
                    "count": 2
            },
            "requiredLevel": 32,
            "ingredients": {
                    "minecraft:apple": 1
            }
    },
    "homeprep_apple_sliced": {
            "name": "mc:homeprep_apple_sliced",
            "result": {
                    "id": "mc:homeprep_apple_sliced",
                    "count": 2
            },
            "requiredLevel": 32,
            "ingredients": {
                    "minecraft:apple": 1
            }
    },
    "homeprep_beef_diced": {
            "name": "mc:homeprep_beef_diced",
            "result": {
                    "id": "mc:homeprep_beef_diced",
                    "count": 2
            },
            "requiredLevel": 32,
            "ingredients": {
                    "mc:beef_loin": 1
            }
    },
    "homeprep_carrot_garnish": {
            "name": "mc:homeprep_carrot_garnish",
            "result": {
                    "id": "mc:homeprep_carrot_garnish",
                    "count": 3
            },
            "requiredLevel": 32,
            "ingredients": {
                    "minecraft:carrot": 2
            }
    },
    "homeprep_chicken_garnish": {
            "name": "mc:homeprep_chicken_garnish",
            "result": {
                    "id": "mc:homeprep_chicken_garnish",
                    "count": 3
            },
            "requiredLevel": 32,
            "ingredients": {
                    "minecraft:chicken": 1
            }
    },
    "homeprep_chili_sliced": {
            "name": "mc:homeprep_chili_sliced",
            "result": {
                    "id": "mc:homeprep_chili_sliced",
                    "count": 2
            },
            "requiredLevel": 32,
            "ingredients": {
                    "mc:chili_powder": 1
            }
    },
    "homeprep_custard_garnish": {
            "name": "mc:homeprep_custard_garnish",
            "result": {
                    "id": "mc:homeprep_custard_garnish",
                    "count": 3
            },
            "requiredLevel": 32,
            "ingredients": {
                    "mc:custard_cream": 1
            }
    },
    "homeprep_milk_diced": {
            "name": "mc:homeprep_milk_diced",
            "result": {
                    "id": "mc:homeprep_milk_diced",
                    "count": 2
            },
            "requiredLevel": 32,
            "ingredients": {
                    "mc:milk": 1
            }
    },
    "homeprep_peanut_garnish": {
            "name": "mc:homeprep_peanut_garnish",
            "result": {
                    "id": "mc:homeprep_peanut_garnish",
                    "count": 3
            },
            "requiredLevel": 32,
            "ingredients": {
                    "mc:peanut_butter": 1
            }
    },
    "homeprep_pineapple_sliced": {
            "name": "mc:homeprep_pineapple_sliced",
            "result": {
                    "id": "mc:homeprep_pineapple_sliced",
                    "count": 2
            },
            "requiredLevel": 32,
            "ingredients": {
                    "mc:pineapple_cut": 1
            }
    },
    "homeprep_pork_garnish": {
            "name": "mc:homeprep_pork_garnish",
            "result": {
                    "id": "mc:homeprep_pork_garnish",
                    "count": 3
            },
            "requiredLevel": 32,
            "ingredients": {
                    "mc:pork_chop": 1
            }
    },
    "homeprep_pork_sliced": {
            "name": "mc:homeprep_pork_sliced",
            "result": {
                    "id": "mc:homeprep_pork_sliced",
                    "count": 2
            },
            "requiredLevel": 32,
            "ingredients": {
                    "mc:pork_chop": 1
            }
    },
    "homeprep_ramen_diced": {
            "name": "mc:homeprep_ramen_diced",
            "result": {
                    "id": "mc:homeprep_ramen_diced",
                    "count": 2
            },
            "requiredLevel": 32,
            "ingredients": {
                    "mc:noodle": 1
            }
    },
    "homeprep_soba_garnish": {
            "name": "mc:homeprep_soba_garnish",
            "result": {
                    "id": "mc:homeprep_soba_garnish",
                    "count": 3
            },
            "requiredLevel": 32,
            "ingredients": {
                    "mc:soba_noodle": 1
            }
    },
    "homeprep_soba_sliced": {
            "name": "mc:homeprep_soba_sliced",
            "result": {
                    "id": "mc:homeprep_soba_sliced",
                    "count": 2
            },
            "requiredLevel": 32,
            "ingredients": {
                    "mc:soba_noodle": 1
            }
    },
    "homeprep_strawberry_diced": {
            "name": "mc:homeprep_strawberry_diced",
            "result": {
                    "id": "mc:homeprep_strawberry_diced",
                    "count": 2
            },
            "requiredLevel": 32,
            "ingredients": {
                    "mc:straw_berry": 1
            }
    },
    "homeprep_tomato_diced": {
            "name": "mc:homeprep_tomato_diced",
            "result": {
                    "id": "mc:homeprep_tomato_diced",
                    "count": 2
            },
            "requiredLevel": 32,
            "ingredients": {
                    "mc:tomato_sauce": 1
            }
    },
    "fish_fillet_airbreathing_catfish": {
            "name": "mc:fish_fillet_airbreathing_catfish",
            "result": {
                    "id": "mc:fish_fillet_airbreathing_catfish",
                    "count": 2
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:airbreathing_catfish": 1
            }
    },
    "fish_fillet_alewife": {
            "name": "mc:fish_fillet_alewife",
            "result": {
                    "id": "mc:fish_fillet_alewife",
                    "count": 2
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:alewife": 1
            }
    },
    "fish_fillet_alligatorfish": {
            "name": "mc:fish_fillet_alligatorfish",
            "result": {
                    "id": "mc:fish_fillet_alligatorfish",
                    "count": 2
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:alligatorfish": 1
            }
    },
    "fish_fillet_anchovy": {
            "name": "mc:fish_fillet_anchovy",
            "result": {
                    "id": "mc:fish_fillet_anchovy",
                    "count": 2
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:anchovy": 1
            }
    },
    "fish_fillet_angler_catfish": {
            "name": "mc:fish_fillet_angler_catfish",
            "result": {
                    "id": "mc:fish_fillet_angler_catfish",
                    "count": 2
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:angler_catfish": 1
            }
    },
    "fish_fillet_antenna_codlet": {
            "name": "mc:fish_fillet_antenna_codlet",
            "result": {
                    "id": "mc:fish_fillet_antenna_codlet",
                    "count": 2
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:antenna_codlet": 1
            }
    },
    "fish_fillet_armored_gurnard": {
            "name": "mc:fish_fillet_armored_gurnard",
            "result": {
                    "id": "mc:fish_fillet_armored_gurnard",
                    "count": 2
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:armored_gurnard": 1
            }
    },
    "fish_fillet_armoured_catfish": {
            "name": "mc:fish_fillet_armoured_catfish",
            "result": {
                    "id": "mc:fish_fillet_armoured_catfish",
                    "count": 2
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:armoured_catfish": 1
            }
    },
    "fish_fillet_asiatic_glassfish": {
            "name": "mc:fish_fillet_asiatic_glassfish",
            "result": {
                    "id": "mc:fish_fillet_asiatic_glassfish",
                    "count": 2
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:asiatic_glassfish": 1
            }
    },
    "fish_fillet_atlantic_herring": {
            "name": "mc:fish_fillet_atlantic_herring",
            "result": {
                    "id": "mc:fish_fillet_atlantic_herring",
                    "count": 2
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:atlantic_herring": 1
            }
    },
    "fish_fillet_atlantic_silverside": {
            "name": "mc:fish_fillet_atlantic_silverside",
            "result": {
                    "id": "mc:fish_fillet_atlantic_silverside",
                    "count": 2
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:atlantic_silverside": 1
            }
    },
    "fish_fillet_australian_lungfish": {
            "name": "mc:fish_fillet_australian_lungfish",
            "result": {
                    "id": "mc:fish_fillet_australian_lungfish",
                    "count": 2
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:australian_lungfish": 1
            }
    },
    "fish_fillet_bala_shark": {
            "name": "mc:fish_fillet_bala_shark",
            "result": {
                    "id": "mc:fish_fillet_bala_shark",
                    "count": 2
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:bala_shark": 1
            }
    },
    "fish_fillet_bandfish": {
            "name": "mc:fish_fillet_bandfish",
            "result": {
                    "id": "mc:fish_fillet_bandfish",
                    "count": 2
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:bandfish": 1
            }
    },
    "fish_fillet_barb": {
            "name": "mc:fish_fillet_barb",
            "result": {
                    "id": "mc:fish_fillet_barb",
                    "count": 2
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:barb": 1
            }
    },
    "fish_fillet_barbeled_houndshark": {
            "name": "mc:fish_fillet_barbeled_houndshark",
            "result": {
                    "id": "mc:fish_fillet_barbeled_houndshark",
                    "count": 2
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:barbeled_houndshark": 1
            }
    },
    "fish_fillet_barramundi": {
            "name": "mc:fish_fillet_barramundi",
            "result": {
                    "id": "mc:fish_fillet_barramundi",
                    "count": 2
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:barramundi": 1
            }
    },
    "homeprep_udon_garnish": {
            "name": "mc:homeprep_udon_garnish",
            "result": {
                    "id": "mc:homeprep_udon_garnish",
                    "count": 3
            },
            "requiredLevel": 33,
            "ingredients": {
                    "mc:udon_noodle": 1
            }
    },
    "fish_fillet_bass": {
            "name": "mc:fish_fillet_bass",
            "result": {
                    "id": "mc:fish_fillet_bass",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:bass": 1
            }
    },
    "fish_fillet_beachsalmon": {
            "name": "mc:fish_fillet_beachsalmon",
            "result": {
                    "id": "mc:fish_fillet_beachsalmon",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:beachsalmon": 1
            }
    },
    "fish_fillet_beluga_sturgeon": {
            "name": "mc:fish_fillet_beluga_sturgeon",
            "result": {
                    "id": "mc:fish_fillet_beluga_sturgeon",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:beluga_sturgeon": 1
            }
    },
    "fish_fillet_bicolor_goat_fish": {
            "name": "mc:fish_fillet_bicolor_goat_fish",
            "result": {
                    "id": "mc:fish_fillet_bicolor_goat_fish",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:bicolor_goat_fish": 1
            }
    },
    "fish_fillet_bighead_carp": {
            "name": "mc:fish_fillet_bighead_carp",
            "result": {
                    "id": "mc:fish_fillet_bighead_carp",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:bighead_carp": 1
            }
    },
    "fish_fillet_billfish": {
            "name": "mc:fish_fillet_billfish",
            "result": {
                    "id": "mc:fish_fillet_billfish",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:billfish": 1
            }
    },
    "fish_fillet_black_dragonfish": {
            "name": "mc:fish_fillet_black_dragonfish",
            "result": {
                    "id": "mc:fish_fillet_black_dragonfish",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:black_dragonfish": 1
            }
    },
    "fish_fillet_black_scalyfin": {
            "name": "mc:fish_fillet_black_scalyfin",
            "result": {
                    "id": "mc:fish_fillet_black_scalyfin",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:black_scalyfin": 1
            }
    },
    "fish_fillet_black_triggerfish": {
            "name": "mc:fish_fillet_black_triggerfish",
            "result": {
                    "id": "mc:fish_fillet_black_triggerfish",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:black_triggerfish": 1
            }
    },
    "fish_fillet_blacktip_reef_shark": {
            "name": "mc:fish_fillet_blacktip_reef_shark",
            "result": {
                    "id": "mc:fish_fillet_blacktip_reef_shark",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:blacktip_reef_shark": 1
            }
    },
    "fish_fillet_blind_shark": {
            "name": "mc:fish_fillet_blind_shark",
            "result": {
                    "id": "mc:fish_fillet_blind_shark",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:blind_shark": 1
            }
    },
    "fish_fillet_blue_danio": {
            "name": "mc:fish_fillet_blue_danio",
            "result": {
                    "id": "mc:fish_fillet_blue_danio",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:blue_danio": 1
            }
    },
    "fish_fillet_blue_shark": {
            "name": "mc:fish_fillet_blue_shark",
            "result": {
                    "id": "mc:fish_fillet_blue_shark",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:blue_shark": 1
            }
    },
    "fish_fillet_bluefish": {
            "name": "mc:fish_fillet_bluefish",
            "result": {
                    "id": "mc:fish_fillet_bluefish",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:bluefish": 1
            }
    },
    "fish_fillet_boafish": {
            "name": "mc:fish_fillet_boafish",
            "result": {
                    "id": "mc:fish_fillet_boafish",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:boafish": 1
            }
    },
    "fish_fillet_boga": {
            "name": "mc:fish_fillet_boga",
            "result": {
                    "id": "mc:fish_fillet_boga",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:boga": 1
            }
    },
    "fish_fillet_bonnethead_shark": {
            "name": "mc:fish_fillet_bonnethead_shark",
            "result": {
                    "id": "mc:fish_fillet_bonnethead_shark",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:bonnethead_shark": 1
            }
    },
    "fish_fillet_bowfin": {
            "name": "mc:fish_fillet_bowfin",
            "result": {
                    "id": "mc:fish_fillet_bowfin",
                    "count": 2
            },
            "requiredLevel": 34,
            "ingredients": {
                    "mc:bowfin": 1
            }
    },
    "fish_fillet_brill": {
            "name": "mc:fish_fillet_brill",
            "result": {
                    "id": "mc:fish_fillet_brill",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:brill": 1
            }
    },
    "fish_fillet_bronze_corydoras": {
            "name": "mc:fish_fillet_bronze_corydoras",
            "result": {
                    "id": "mc:fish_fillet_bronze_corydoras",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:bronze_corydoras": 1
            }
    },
    "fish_fillet_brotula": {
            "name": "mc:fish_fillet_brotula",
            "result": {
                    "id": "mc:fish_fillet_brotula",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:brotula": 1
            }
    },
    "fish_fillet_bull_trout": {
            "name": "mc:fish_fillet_bull_trout",
            "result": {
                    "id": "mc:fish_fillet_bull_trout",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:bull_trout": 1
            }
    },
    "fish_fillet_burbot": {
            "name": "mc:fish_fillet_burbot",
            "result": {
                    "id": "mc:fish_fillet_burbot",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:burbot": 1
            }
    },
    "fish_fillet_butterfish": {
            "name": "mc:fish_fillet_butterfish",
            "result": {
                    "id": "mc:fish_fillet_butterfish",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:butterfish": 1
            }
    },
    "fish_fillet_california_halibut": {
            "name": "mc:fish_fillet_california_halibut",
            "result": {
                    "id": "mc:fish_fillet_california_halibut",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:california_halibut": 1
            }
    },
    "fish_fillet_capelin": {
            "name": "mc:fish_fillet_capelin",
            "result": {
                    "id": "mc:fish_fillet_capelin",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:capelin": 1
            }
    },
    "fish_fillet_carpetshark": {
            "name": "mc:fish_fillet_carpetshark",
            "result": {
                    "id": "mc:fish_fillet_carpetshark",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:carpetshark": 1
            }
    },
    "fish_fillet_catfish": {
            "name": "mc:fish_fillet_catfish",
            "result": {
                    "id": "mc:fish_fillet_catfish",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:catfish": 1
            }
    },
    "fish_fillet_central_mudminnow": {
            "name": "mc:fish_fillet_central_mudminnow",
            "result": {
                    "id": "mc:fish_fillet_central_mudminnow",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:central_mudminnow": 1
            }
    },
    "fish_fillet_char": {
            "name": "mc:fish_fillet_char",
            "result": {
                    "id": "mc:fish_fillet_char",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:char": 1
            }
    },
    "fish_fillet_chimaera": {
            "name": "mc:fish_fillet_chimaera",
            "result": {
                    "id": "mc:fish_fillet_chimaera",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:chimaera": 1
            }
    },
    "fish_fillet_chum_salmon": {
            "name": "mc:fish_fillet_chum_salmon",
            "result": {
                    "id": "mc:fish_fillet_chum_salmon",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:chum_salmon": 1
            }
    },
    "fish_fillet_climbing_catfish": {
            "name": "mc:fish_fillet_climbing_catfish",
            "result": {
                    "id": "mc:fish_fillet_climbing_catfish",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:climbing_catfish": 1
            }
    },
    "fish_fillet_clown_loach": {
            "name": "mc:fish_fillet_clown_loach",
            "result": {
                    "id": "mc:fish_fillet_clown_loach",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:clown_loach": 1
            }
    },
    "fish_fillet_cobia": {
            "name": "mc:fish_fillet_cobia",
            "result": {
                    "id": "mc:fish_fillet_cobia",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:cobia": 1
            }
    },
    "fish_fillet_coffinfish": {
            "name": "mc:fish_fillet_coffinfish",
            "result": {
                    "id": "mc:fish_fillet_coffinfish",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:coffinfish": 1
            }
    },
    "fish_fillet_collared_dogfish": {
            "name": "mc:fish_fillet_collared_dogfish",
            "result": {
                    "id": "mc:fish_fillet_collared_dogfish",
                    "count": 2
            },
            "requiredLevel": 35,
            "ingredients": {
                    "mc:collared_dogfish": 1
            }
    },
    "fish_fillet_combtooth_blenny": {
            "name": "mc:fish_fillet_combtooth_blenny",
            "result": {
                    "id": "mc:fish_fillet_combtooth_blenny",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:combtooth_blenny": 1
            }
    },
    "fish_fillet_convict_blenny": {
            "name": "mc:fish_fillet_convict_blenny",
            "result": {
                    "id": "mc:fish_fillet_convict_blenny",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:convict_blenny": 1
            }
    },
    "fish_fillet_cornetfish": {
            "name": "mc:fish_fillet_cornetfish",
            "result": {
                    "id": "mc:fish_fillet_cornetfish",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:cornetfish": 1
            }
    },
    "fish_fillet_crab": {
            "name": "mc:fish_fillet_crab",
            "result": {
                    "id": "mc:fish_fillet_crab",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:crab": 1
            }
    },
    "fish_fillet_crestfish": {
            "name": "mc:fish_fillet_crestfish",
            "result": {
                    "id": "mc:fish_fillet_crestfish",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:crestfish": 1
            }
    },
    "fish_fillet_crocodile_shark": {
            "name": "mc:fish_fillet_crocodile_shark",
            "result": {
                    "id": "mc:fish_fillet_crocodile_shark",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:crocodile_shark": 1
            }
    },
    "fish_fillet_cusk_eel": {
            "name": "mc:fish_fillet_cusk_eel",
            "result": {
                    "id": "mc:fish_fillet_cusk_eel",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:cusk_eel": 1
            }
    },
    "fish_fillet_dab": {
            "name": "mc:fish_fillet_dab",
            "result": {
                    "id": "mc:fish_fillet_dab",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:dab": 1
            }
    },
    "fish_fillet_danio": {
            "name": "mc:fish_fillet_danio",
            "result": {
                    "id": "mc:fish_fillet_danio",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:danio": 1
            }
    },
    "fish_fillet_deep_sea_eel": {
            "name": "mc:fish_fillet_deep_sea_eel",
            "result": {
                    "id": "mc:fish_fillet_deep_sea_eel",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:deep_sea_eel": 1
            }
    },
    "fish_fillet_deepwater_stingray": {
            "name": "mc:fish_fillet_deepwater_stingray",
            "result": {
                    "id": "mc:fish_fillet_deepwater_stingray",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:deepwater_stingray": 1
            }
    },
    "fish_fillet_desert_pupfish": {
            "name": "mc:fish_fillet_desert_pupfish",
            "result": {
                    "id": "mc:fish_fillet_desert_pupfish",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:desert_pupfish": 1
            }
    },
    "fish_fillet_discus": {
            "name": "mc:fish_fillet_discus",
            "result": {
                    "id": "mc:fish_fillet_discus",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:discus": 1
            }
    },
    "fish_fillet_dojo_loach": {
            "name": "mc:fish_fillet_dojo_loach",
            "result": {
                    "id": "mc:fish_fillet_dojo_loach",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:dojo_loach": 1
            }
    },
    "fish_fillet_dorado": {
            "name": "mc:fish_fillet_dorado",
            "result": {
                    "id": "mc:fish_fillet_dorado",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:dorado": 1
            }
    },
    "fish_fillet_dragonet": {
            "name": "mc:fish_fillet_dragonet",
            "result": {
                    "id": "mc:fish_fillet_dragonet",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:dragonet": 1
            }
    },
    "fish_fillet_drum": {
            "name": "mc:fish_fillet_drum",
            "result": {
                    "id": "mc:fish_fillet_drum",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:drum": 1
            }
    },
    "fish_fillet_dusky_shark": {
            "name": "mc:fish_fillet_dusky_shark",
            "result": {
                    "id": "mc:fish_fillet_dusky_shark",
                    "count": 2
            },
            "requiredLevel": 36,
            "ingredients": {
                    "mc:dusky_shark": 1
            }
    },
    "fish_fillet_earthworm_eel": {
            "name": "mc:fish_fillet_earthworm_eel",
            "result": {
                    "id": "mc:fish_fillet_earthworm_eel",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:earthworm_eel": 1
            }
    },
    "fish_fillet_eelpout": {
            "name": "mc:fish_fillet_eelpout",
            "result": {
                    "id": "mc:fish_fillet_eelpout",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:eelpout": 1
            }
    },
    "fish_fillet_electric_eel": {
            "name": "mc:fish_fillet_electric_eel",
            "result": {
                    "id": "mc:fish_fillet_electric_eel",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:electric_eel": 1
            }
    },
    "fish_fillet_elephantnose_fish": {
            "name": "mc:fish_fillet_elephantnose_fish",
            "result": {
                    "id": "mc:fish_fillet_elephantnose_fish",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:elephantnose_fish": 1
            }
    },
    "fish_fillet_emperor": {
            "name": "mc:fish_fillet_emperor",
            "result": {
                    "id": "mc:fish_fillet_emperor",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:emperor": 1
            }
    },
    "fish_fillet_eucla_cod": {
            "name": "mc:fish_fillet_eucla_cod",
            "result": {
                    "id": "mc:fish_fillet_eucla_cod",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:eucla_cod": 1
            }
    },
    "fish_fillet_european_flounder": {
            "name": "mc:fish_fillet_european_flounder",
            "result": {
                    "id": "mc:fish_fillet_european_flounder",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:european_flounder": 1
            }
    },
    "fish_fillet_false_cat_shark": {
            "name": "mc:fish_fillet_false_cat_shark",
            "result": {
                    "id": "mc:fish_fillet_false_cat_shark",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:false_cat_shark": 1
            }
    },
    "fish_fillet_fathead_sculpin": {
            "name": "mc:fish_fillet_fathead_sculpin",
            "result": {
                    "id": "mc:fish_fillet_fathead_sculpin",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:fathead_sculpin": 1
            }
    },
    "fish_fillet_finback_cat_shark": {
            "name": "mc:fish_fillet_finback_cat_shark",
            "result": {
                    "id": "mc:fish_fillet_finback_cat_shark",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:finback_cat_shark": 1
            }
    },
    "fish_fillet_firefish": {
            "name": "mc:fish_fillet_firefish",
            "result": {
                    "id": "mc:fish_fillet_firefish",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:firefish": 1
            }
    },
    "fish_fillet_flagfish": {
            "name": "mc:fish_fillet_flagfish",
            "result": {
                    "id": "mc:fish_fillet_flagfish",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:flagfish": 1
            }
    },
    "fish_fillet_flathead": {
            "name": "mc:fish_fillet_flathead",
            "result": {
                    "id": "mc:fish_fillet_flathead",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:flathead": 1
            }
    },
    "fish_fillet_flying_fish": {
            "name": "mc:fish_fillet_flying_fish",
            "result": {
                    "id": "mc:fish_fillet_flying_fish",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:flying_fish": 1
            }
    },
    "fish_fillet_four_eyed_fish": {
            "name": "mc:fish_fillet_four_eyed_fish",
            "result": {
                    "id": "mc:fish_fillet_four_eyed_fish",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:four_eyed_fish": 1
            }
    },
    "fish_fillet_freshwater_hatchetfish": {
            "name": "mc:fish_fillet_freshwater_hatchetfish",
            "result": {
                    "id": "mc:fish_fillet_freshwater_hatchetfish",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:freshwater_hatchetfish": 1
            }
    },
    "fish_fillet_frogfish": {
            "name": "mc:fish_fillet_frogfish",
            "result": {
                    "id": "mc:fish_fillet_frogfish",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:frogfish": 1
            }
    },
    "fish_fillet_ganges_shark": {
            "name": "mc:fish_fillet_ganges_shark",
            "result": {
                    "id": "mc:fish_fillet_ganges_shark",
                    "count": 2
            },
            "requiredLevel": 37,
            "ingredients": {
                    "mc:ganges_shark": 1
            }
    },
    "fish_fillet_garpike": {
            "name": "mc:fish_fillet_garpike",
            "result": {
                    "id": "mc:fish_fillet_garpike",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:garpike": 1
            }
    },
    "fish_fillet_ghost_pipefish": {
            "name": "mc:fish_fillet_ghost_pipefish",
            "result": {
                    "id": "mc:fish_fillet_ghost_pipefish",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:ghost_pipefish": 1
            }
    },
    "fish_fillet_giant_gourami": {
            "name": "mc:fish_fillet_giant_gourami",
            "result": {
                    "id": "mc:fish_fillet_giant_gourami",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:giant_gourami": 1
            }
    },
    "fish_fillet_gila_trout": {
            "name": "mc:fish_fillet_gila_trout",
            "result": {
                    "id": "mc:fish_fillet_gila_trout",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:gila_trout": 1
            }
    },
    "fish_fillet_glassfish": {
            "name": "mc:fish_fillet_glassfish",
            "result": {
                    "id": "mc:fish_fillet_glassfish",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:glassfish": 1
            }
    },
    "fish_fillet_goby": {
            "name": "mc:fish_fillet_goby",
            "result": {
                    "id": "mc:fish_fillet_goby",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:goby": 1
            }
    },
    "fish_fillet_golden_trout": {
            "name": "mc:fish_fillet_golden_trout",
            "result": {
                    "id": "mc:fish_fillet_golden_trout",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:golden_trout": 1
            }
    },
    "fish_fillet_goosefish": {
            "name": "mc:fish_fillet_goosefish",
            "result": {
                    "id": "mc:fish_fillet_goosefish",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:goosefish": 1
            }
    },
    "fish_fillet_graveldiver": {
            "name": "mc:fish_fillet_graveldiver",
            "result": {
                    "id": "mc:fish_fillet_graveldiver",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:graveldiver": 1
            }
    },
    "fish_fillet_great_white_shark": {
            "name": "mc:fish_fillet_great_white_shark",
            "result": {
                    "id": "mc:fish_fillet_great_white_shark",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:great_white_shark": 1
            }
    },
    "fish_fillet_greenling": {
            "name": "mc:fish_fillet_greenling",
            "result": {
                    "id": "mc:fish_fillet_greenling",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:greenling": 1
            }
    },
    "fish_fillet_grunion": {
            "name": "mc:fish_fillet_grunion",
            "result": {
                    "id": "mc:fish_fillet_grunion",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:grunion": 1
            }
    },
    "fish_fillet_gudgeon": {
            "name": "mc:fish_fillet_gudgeon",
            "result": {
                    "id": "mc:fish_fillet_gudgeon",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:gudgeon": 1
            }
    },
    "fish_fillet_gulper_eel": {
            "name": "mc:fish_fillet_gulper_eel",
            "result": {
                    "id": "mc:fish_fillet_gulper_eel",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:gulper_eel": 1
            }
    },
    "fish_fillet_haddock": {
            "name": "mc:fish_fillet_haddock",
            "result": {
                    "id": "mc:fish_fillet_haddock",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:haddock": 1
            }
    },
    "fish_fillet_halfbeak": {
            "name": "mc:fish_fillet_halfbeak",
            "result": {
                    "id": "mc:fish_fillet_halfbeak",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:halfbeak": 1
            }
    },
    "fish_fillet_hamlet": {
            "name": "mc:fish_fillet_hamlet",
            "result": {
                    "id": "mc:fish_fillet_hamlet",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:hamlet": 1
            }
    },
    "fish_fillet_hardhead_catfish": {
            "name": "mc:fish_fillet_hardhead_catfish",
            "result": {
                    "id": "mc:fish_fillet_hardhead_catfish",
                    "count": 2
            },
            "requiredLevel": 38,
            "ingredients": {
                    "mc:hardhead_catfish": 1
            }
    },
    "fish_fillet_hermit_crab": {
            "name": "mc:fish_fillet_hermit_crab",
            "result": {
                    "id": "mc:fish_fillet_hermit_crab",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:hermit_crab": 1
            }
    },
    "fish_fillet_hillstream_loach": {
            "name": "mc:fish_fillet_hillstream_loach",
            "result": {
                    "id": "mc:fish_fillet_hillstream_loach",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:hillstream_loach": 1
            }
    },
    "fish_fillet_horse_mackerel": {
            "name": "mc:fish_fillet_horse_mackerel",
            "result": {
                    "id": "mc:fish_fillet_horse_mackerel",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:horse_mackerel": 1
            }
    },
    "fish_fillet_huchen": {
            "name": "mc:fish_fillet_huchen",
            "result": {
                    "id": "mc:fish_fillet_huchen",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:huchen": 1
            }
    },
    "fish_fillet_ide": {
            "name": "mc:fish_fillet_ide",
            "result": {
                    "id": "mc:fish_fillet_ide",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:ide": 1
            }
    },
    "fish_fillet_jack": {
            "name": "mc:fish_fillet_jack",
            "result": {
                    "id": "mc:fish_fillet_jack",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:jack": 1
            }
    },
    "fish_fillet_javelin": {
            "name": "mc:fish_fillet_javelin",
            "result": {
                    "id": "mc:fish_fillet_javelin",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:javelin": 1
            }
    },
    "fish_fillet_jewel_tetra": {
            "name": "mc:fish_fillet_jewel_tetra",
            "result": {
                    "id": "mc:fish_fillet_jewel_tetra",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:jewel_tetra": 1
            }
    },
    "fish_fillet_king_salmon": {
            "name": "mc:fish_fillet_king_salmon",
            "result": {
                    "id": "mc:fish_fillet_king_salmon",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:king_salmon": 1
            }
    },
    "fish_fillet_lake_trout": {
            "name": "mc:fish_fillet_lake_trout",
            "result": {
                    "id": "mc:fish_fillet_lake_trout",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:lake_trout": 1
            }
    },
    "fish_fillet_leaffish": {
            "name": "mc:fish_fillet_leaffish",
            "result": {
                    "id": "mc:fish_fillet_leaffish",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:leaffish": 1
            }
    },
    "fish_fillet_loach": {
            "name": "mc:fish_fillet_loach",
            "result": {
                    "id": "mc:fish_fillet_loach",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:loach": 1
            }
    },
    "fish_fillet_long_whiskered_catfish": {
            "name": "mc:fish_fillet_long_whiskered_catfish",
            "result": {
                    "id": "mc:fish_fillet_long_whiskered_catfish",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:long_whiskered_catfish": 1
            }
    },
    "fish_fillet_loosejaw": {
            "name": "mc:fish_fillet_loosejaw",
            "result": {
                    "id": "mc:fish_fillet_loosejaw",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:loosejaw": 1
            }
    },
    "fish_fillet_mackerel": {
            "name": "mc:fish_fillet_mackerel",
            "result": {
                    "id": "mc:fish_fillet_mackerel",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:mackerel": 1
            }
    },
    "fish_fillet_manta_ray": {
            "name": "mc:fish_fillet_manta_ray",
            "result": {
                    "id": "mc:fish_fillet_manta_ray",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:manta_ray": 1
            }
    },
    "fish_fillet_masu_salmon": {
            "name": "mc:fish_fillet_masu_salmon",
            "result": {
                    "id": "mc:fish_fillet_masu_salmon",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:masu_salmon": 1
            }
    },
    "fish_fillet_modoc_sucker": {
            "name": "mc:fish_fillet_modoc_sucker",
            "result": {
                    "id": "mc:fish_fillet_modoc_sucker",
                    "count": 2
            },
            "requiredLevel": 39,
            "ingredients": {
                    "mc:modoc_sucker": 1
            }
    },
    "fish_fillet_mozambique_tilapia": {
            "name": "mc:fish_fillet_mozambique_tilapia",
            "result": {
                    "id": "mc:fish_fillet_mozambique_tilapia",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:mozambique_tilapia": 1
            }
    },
    "fish_fillet_mummichog": {
            "name": "mc:fish_fillet_mummichog",
            "result": {
                    "id": "mc:fish_fillet_mummichog",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:mummichog": 1
            }
    },
    "fish_fillet_naked_back_knifefish": {
            "name": "mc:fish_fillet_naked_back_knifefish",
            "result": {
                    "id": "mc:fish_fillet_naked_back_knifefish",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:naked_back_knifefish": 1
            }
    },
    "fish_fillet_north_american_freshwater_catfish": {
            "name": "mc:fish_fillet_north_american_freshwater_catfish",
            "result": {
                    "id": "mc:fish_fillet_north_american_freshwater_catfish",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:north_american_freshwater_catfish": 1
            }
    },
    "fish_fillet_old_world_knifefish": {
            "name": "mc:fish_fillet_old_world_knifefish",
            "result": {
                    "id": "mc:fish_fillet_old_world_knifefish",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:old_world_knifefish": 1
            }
    },
    "fish_fillet_pacific_salmon": {
            "name": "mc:fish_fillet_pacific_salmon",
            "result": {
                    "id": "mc:fish_fillet_pacific_salmon",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:pacific_salmon": 1
            }
    },
    "fish_fillet_pancake_batfish": {
            "name": "mc:fish_fillet_pancake_batfish",
            "result": {
                    "id": "mc:fish_fillet_pancake_batfish",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:pancake_batfish": 1
            }
    },
    "fish_fillet_peamouth": {
            "name": "mc:fish_fillet_peamouth",
            "result": {
                    "id": "mc:fish_fillet_peamouth",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:peamouth": 1
            }
    },
    "fish_fillet_perch": {
            "name": "mc:fish_fillet_perch",
            "result": {
                    "id": "mc:fish_fillet_perch",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:perch": 1
            }
    },
    "fish_fillet_pleco": {
            "name": "mc:fish_fillet_pleco",
            "result": {
                    "id": "mc:fish_fillet_pleco",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:pleco": 1
            }
    },
    "fish_fillet_rainbow_trout": {
            "name": "mc:fish_fillet_rainbow_trout",
            "result": {
                    "id": "mc:fish_fillet_rainbow_trout",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:rainbow_trout": 1
            }
    },
    "fish_fillet_rockfish": {
            "name": "mc:fish_fillet_rockfish",
            "result": {
                    "id": "mc:fish_fillet_rockfish",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:rockfish": 1
            }
    },
    "fish_fillet_ruffe": {
            "name": "mc:fish_fillet_ruffe",
            "result": {
                    "id": "mc:fish_fillet_ruffe",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:ruffe": 1
            }
    },
    "fish_fillet_sand_lance": {
            "name": "mc:fish_fillet_sand_lance",
            "result": {
                    "id": "mc:fish_fillet_sand_lance",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:sand_lance": 1
            }
    },
    "fish_fillet_sawfish": {
            "name": "mc:fish_fillet_sawfish",
            "result": {
                    "id": "mc:fish_fillet_sawfish",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:sawfish": 1
            }
    },
    "fish_fillet_scorpionfish": {
            "name": "mc:fish_fillet_scorpionfish",
            "result": {
                    "id": "mc:fish_fillet_scorpionfish",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:scorpionfish": 1
            }
    },
    "fish_fillet_sea_dragon": {
            "name": "mc:fish_fillet_sea_dragon",
            "result": {
                    "id": "mc:fish_fillet_sea_dragon",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:sea_dragon": 1
            }
    },
    "fish_fillet_searobin": {
            "name": "mc:fish_fillet_searobin",
            "result": {
                    "id": "mc:fish_fillet_searobin",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:searobin": 1
            }
    },
    "fish_fillet_shrimp": {
            "name": "mc:fish_fillet_shrimp",
            "result": {
                    "id": "mc:fish_fillet_shrimp",
                    "count": 2
            },
            "requiredLevel": 40,
            "ingredients": {
                    "mc:shrimp": 1
            }
    },
    "fish_fillet_slimy_mackerel": {
            "name": "mc:fish_fillet_slimy_mackerel",
            "result": {
                    "id": "mc:fish_fillet_slimy_mackerel",
                    "count": 2
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:slimy_mackerel": 1
            }
    },
    "fish_fillet_snapper": {
            "name": "mc:fish_fillet_snapper",
            "result": {
                    "id": "mc:fish_fillet_snapper",
                    "count": 2
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:snapper": 1
            }
    },
    "fish_fillet_spanish_mackerel": {
            "name": "mc:fish_fillet_spanish_mackerel",
            "result": {
                    "id": "mc:fish_fillet_spanish_mackerel",
                    "count": 2
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:spanish_mackerel": 1
            }
    },
    "fish_fillet_stingray": {
            "name": "mc:fish_fillet_stingray",
            "result": {
                    "id": "mc:fish_fillet_stingray",
                    "count": 2
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:stingray": 1
            }
    },
    "fish_fillet_sweetfish": {
            "name": "mc:fish_fillet_sweetfish",
            "result": {
                    "id": "mc:fish_fillet_sweetfish",
                    "count": 2
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:sweetfish": 1
            }
    },
    "fish_fillet_tench": {
            "name": "mc:fish_fillet_tench",
            "result": {
                    "id": "mc:fish_fillet_tench",
                    "count": 2
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:tench": 1
            }
    },
    "fish_fillet_tilefish": {
            "name": "mc:fish_fillet_tilefish",
            "result": {
                    "id": "mc:fish_fillet_tilefish",
                    "count": 2
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:tilefish": 1
            }
    },
    "fish_fillet_viperfish": {
            "name": "mc:fish_fillet_viperfish",
            "result": {
                    "id": "mc:fish_fillet_viperfish",
                    "count": 2
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:viperfish": 1
            }
    },
    "fish_fillet_whale_shark": {
            "name": "mc:fish_fillet_whale_shark",
            "result": {
                    "id": "mc:fish_fillet_whale_shark",
                    "count": 2
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:whale_shark": 1
            }
    },
    "fish_fillet_yellow_jack": {
            "name": "mc:fish_fillet_yellow_jack",
            "result": {
                    "id": "mc:fish_fillet_yellow_jack",
                    "count": 2
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:yellow_jack": 1
            }
    },
    "fish_fillet_yellowtail_barracuda": {
            "name": "mc:fish_fillet_yellowtail_barracuda",
            "result": {
                    "id": "mc:fish_fillet_yellowtail_barracuda",
                    "count": 2
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:yellowtail_barracuda": 1
            }
    },
    "homeprep_anko_garnish": {
            "name": "mc:homeprep_anko_garnish",
            "result": {
                    "id": "mc:homeprep_anko_garnish",
                    "count": 3
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:anko": 1
            }
    },
    "homeprep_barley_diced": {
            "name": "mc:homeprep_barley_diced",
            "result": {
                    "id": "mc:homeprep_barley_diced",
                    "count": 2
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:barley": 1
            }
    },
    "homeprep_butter_sliced": {
            "name": "mc:homeprep_butter_sliced",
            "result": {
                    "id": "mc:homeprep_butter_sliced",
                    "count": 2
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:butter": 1
            }
    },
    "homeprep_cabbage_sliced": {
            "name": "mc:homeprep_cabbage_sliced",
            "result": {
                    "id": "mc:homeprep_cabbage_sliced",
                    "count": 2
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:cabbage_chopped": 1
            }
    },
    "homeprep_chili_garnish": {
            "name": "mc:homeprep_chili_garnish",
            "result": {
                    "id": "mc:homeprep_chili_garnish",
                    "count": 3
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:chili_powder": 1
            }
    },
    "homeprep_coffee_sliced": {
            "name": "mc:homeprep_coffee_sliced",
            "result": {
                    "id": "mc:homeprep_coffee_sliced",
                    "count": 2
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:coffee": 1
            }
    },
    "homeprep_spinach_diced": {
            "name": "mc:homeprep_spinach_diced",
            "result": {
                    "id": "mc:homeprep_spinach_diced",
                    "count": 2
            },
            "requiredLevel": 41,
            "ingredients": {
                    "mc:spinach_chopped": 1
            }
    },
    "homeprep_bacon_diced": {
            "name": "mc:homeprep_bacon_diced",
            "result": {
                    "id": "mc:homeprep_bacon_diced",
                    "count": 2
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:bacon": 1
            }
    },
    "homeprep_beef_garnish": {
            "name": "mc:homeprep_beef_garnish",
            "result": {
                    "id": "mc:homeprep_beef_garnish",
                    "count": 3
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:beef_loin": 1
            }
    },
    "homeprep_beef_sliced": {
            "name": "mc:homeprep_beef_sliced",
            "result": {
                    "id": "mc:homeprep_beef_sliced",
                    "count": 2
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:beef_loin": 1
            }
    },
    "homeprep_butter_garnish": {
            "name": "mc:homeprep_butter_garnish",
            "result": {
                    "id": "mc:homeprep_butter_garnish",
                    "count": 3
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:butter": 1
            }
    },
    "homeprep_chocolate_garnish": {
            "name": "mc:homeprep_chocolate_garnish",
            "result": {
                    "id": "mc:homeprep_chocolate_garnish",
                    "count": 3
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:milk_chocolate": 1
            }
    },
    "homeprep_cream_garnish": {
            "name": "mc:homeprep_cream_garnish",
            "result": {
                    "id": "mc:homeprep_cream_garnish",
                    "count": 3
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:cream_sauce": 1
            }
    },
    "homeprep_curry_diced": {
            "name": "mc:homeprep_curry_diced",
            "result": {
                    "id": "mc:homeprep_curry_diced",
                    "count": 2
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:curry_powder": 1
            }
    },
    "homeprep_curry_sliced": {
            "name": "mc:homeprep_curry_sliced",
            "result": {
                    "id": "mc:homeprep_curry_sliced",
                    "count": 2
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:curry_powder": 1
            }
    },
    "homeprep_flour_diced": {
            "name": "mc:homeprep_flour_diced",
            "result": {
                    "id": "mc:homeprep_flour_diced",
                    "count": 2
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:flour": 1
            }
    },
    "homeprep_flour_sliced": {
            "name": "mc:homeprep_flour_sliced",
            "result": {
                    "id": "mc:homeprep_flour_sliced",
                    "count": 2
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:flour": 1
            }
    },
    "homeprep_herb_diced": {
            "name": "mc:homeprep_herb_diced",
            "result": {
                    "id": "mc:homeprep_herb_diced",
                    "count": 2
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:basil": 1,
                    "mc:shiso_leaf": 1
            }
    },
    "homeprep_macaroni_diced": {
            "name": "mc:homeprep_macaroni_diced",
            "result": {
                    "id": "mc:homeprep_macaroni_diced",
                    "count": 2
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:macaroni": 1
            }
    },
    "homeprep_milk_sliced": {
            "name": "mc:homeprep_milk_sliced",
            "result": {
                    "id": "mc:homeprep_milk_sliced",
                    "count": 2
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:milk": 1
            }
    },
    "homeprep_miso_diced": {
            "name": "mc:homeprep_miso_diced",
            "result": {
                    "id": "mc:homeprep_miso_diced",
                    "count": 2
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:miso": 1
            }
    },
    "homeprep_onion_garnish": {
            "name": "mc:homeprep_onion_garnish",
            "result": {
                    "id": "mc:homeprep_onion_garnish",
                    "count": 3
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:onion": 1
            }
    },
    "homeprep_pineapple_garnish": {
            "name": "mc:homeprep_pineapple_garnish",
            "result": {
                    "id": "mc:homeprep_pineapple_garnish",
                    "count": 3
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:pineapple_cut": 1
            }
    },
    "homeprep_ramen_sliced": {
            "name": "mc:homeprep_ramen_sliced",
            "result": {
                    "id": "mc:homeprep_ramen_sliced",
                    "count": 2
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:noodle": 1
            }
    },
    "homeprep_tomato_sliced": {
            "name": "mc:homeprep_tomato_sliced",
            "result": {
                    "id": "mc:homeprep_tomato_sliced",
                    "count": 2
            },
            "requiredLevel": 42,
            "ingredients": {
                    "mc:tomato_sauce": 1
            }
    },
    "homeprep_apple_garnish": {
            "name": "mc:homeprep_apple_garnish",
            "result": {
                    "id": "mc:homeprep_apple_garnish",
                    "count": 3
            },
            "requiredLevel": 43,
            "ingredients": {
                    "minecraft:apple": 1
            }
    },
    "homeprep_barley_garnish": {
            "name": "mc:homeprep_barley_garnish",
            "result": {
                    "id": "mc:homeprep_barley_garnish",
                    "count": 3
            },
            "requiredLevel": 43,
            "ingredients": {
                    "mc:barley": 1
            }
    },
    "homeprep_barley_sliced": {
            "name": "mc:homeprep_barley_sliced",
            "result": {
                    "id": "mc:homeprep_barley_sliced",
                    "count": 2
            },
            "requiredLevel": 43,
            "ingredients": {
                    "mc:barley": 1
            }
    },
    "homeprep_bread_sliced": {
            "name": "mc:homeprep_bread_sliced",
            "result": {
                    "id": "mc:homeprep_bread_sliced",
                    "count": 2
            },
            "requiredLevel": 43,
            "ingredients": {
                    "minecraft:bread": 1
            }
    },
    "homeprep_buns_diced": {
            "name": "mc:homeprep_buns_diced",
            "result": {
                    "id": "mc:homeprep_buns_diced",
                    "count": 2
            },
            "requiredLevel": 43,
            "ingredients": {
                    "mc:buns": 1
            }
    },
    "homeprep_cheese_diced": {
            "name": "mc:homeprep_cheese_diced",
            "result": {
                    "id": "mc:homeprep_cheese_diced",
                    "count": 2
            },
            "requiredLevel": 43,
            "ingredients": {
                    "mc:cheese": 1
            }
    },
    "homeprep_daikon_diced": {
            "name": "mc:homeprep_daikon_diced",
            "result": {
                    "id": "mc:homeprep_daikon_diced",
                    "count": 2
            },
            "requiredLevel": 43,
            "ingredients": {
                    "mc:daikon_grated": 1
            }
    },
    "homeprep_egg_sliced": {
            "name": "mc:homeprep_egg_sliced",
            "result": {
                    "id": "mc:homeprep_egg_sliced",
                    "count": 2
            },
            "requiredLevel": 43,
            "ingredients": {
                    "minecraft:egg": 2
            }
    },
    "homeprep_eggplant_diced": {
            "name": "mc:homeprep_eggplant_diced",
            "result": {
                    "id": "mc:homeprep_eggplant_diced",
                    "count": 2
            },
            "requiredLevel": 43,
            "ingredients": {
                    "mc:eggplant_slice": 1
            }
    },
    "homeprep_herb_sliced": {
            "name": "mc:homeprep_herb_sliced",
            "result": {
                    "id": "mc:homeprep_herb_sliced",
                    "count": 2
            },
            "requiredLevel": 43,
            "ingredients": {
                    "mc:basil": 1,
                    "mc:shiso_leaf": 1
            }
    },
    "homeprep_matcha_diced": {
            "name": "mc:homeprep_matcha_diced",
            "result": {
                    "id": "mc:homeprep_matcha_diced",
                    "count": 2
            },
            "requiredLevel": 43,
            "ingredients": {
                    "mc:green_tea": 1
            }
    },
    "homeprep_milk_garnish": {
            "name": "mc:homeprep_milk_garnish",
            "result": {
                    "id": "mc:homeprep_milk_garnish",
                    "count": 3
            },
            "requiredLevel": 43,
            "ingredients": {
                    "mc:milk": 1
            }
    },
    "homeprep_ramen_garnish": {
            "name": "mc:homeprep_ramen_garnish",
            "result": {
                    "id": "mc:homeprep_ramen_garnish",
                    "count": 3
            },
            "requiredLevel": 43,
            "ingredients": {
                    "mc:noodle": 1
            }
    },
    "homeprep_spinach_garnish": {
            "name": "mc:homeprep_spinach_garnish",
            "result": {
                    "id": "mc:homeprep_spinach_garnish",
                    "count": 3
            },
            "requiredLevel": 43,
            "ingredients": {
                    "mc:spinach_chopped": 1
            }
    },
    "homeprep_spinach_sliced": {
            "name": "mc:homeprep_spinach_sliced",
            "result": {
                    "id": "mc:homeprep_spinach_sliced",
                    "count": 2
            },
            "requiredLevel": 43,
            "ingredients": {
                    "mc:spinach_chopped": 1
            }
    },
    "homeprep_strawberry_sliced": {
            "name": "mc:homeprep_strawberry_sliced",
            "result": {
                    "id": "mc:homeprep_strawberry_sliced",
                    "count": 2
            },
            "requiredLevel": 43,
            "ingredients": {
                    "mc:straw_berry": 1
            }
    },
    "homeprep_sweet_corn_diced": {
            "name": "mc:homeprep_sweet_corn_diced",
            "result": {
                    "id": "mc:homeprep_sweet_corn_diced",
                    "count": 2
            },
            "requiredLevel": 43,
            "ingredients": {
                    "mc:sweet_corn": 1
            }
    },
    "homeprep_tomato_garnish": {
            "name": "mc:homeprep_tomato_garnish",
            "result": {
                    "id": "mc:homeprep_tomato_garnish",
                    "count": 3
            },
            "requiredLevel": 43,
            "ingredients": {
                    "mc:tomato_sauce": 1
            }
    },
    "homeprep_bacon_garnish": {
            "name": "mc:homeprep_bacon_garnish",
            "result": {
                    "id": "mc:homeprep_bacon_garnish",
                    "count": 3
            },
            "requiredLevel": 44,
            "ingredients": {
                    "mc:bacon": 1
            }
    },
    "homeprep_bacon_sliced": {
            "name": "mc:homeprep_bacon_sliced",
            "result": {
                    "id": "mc:homeprep_bacon_sliced",
                    "count": 2
            },
            "requiredLevel": 44,
            "ingredients": {
                    "mc:bacon": 1
            }
    },
    "homeprep_bell_pepper_diced": {
            "name": "mc:homeprep_bell_pepper_diced",
            "result": {
                    "id": "mc:homeprep_bell_pepper_diced",
                    "count": 2
            },
            "requiredLevel": 44,
            "ingredients": {
                    "mc:bell_pepper_slice": 1
            }
    },
    "homeprep_bread_diced": {
            "name": "mc:homeprep_bread_diced",
            "result": {
                    "id": "mc:homeprep_bread_diced",
                    "count": 2
            },
            "requiredLevel": 44,
            "ingredients": {
                    "minecraft:bread": 1
            }
    },
    "homeprep_cabbage_garnish": {
            "name": "mc:homeprep_cabbage_garnish",
            "result": {
                    "id": "mc:homeprep_cabbage_garnish",
                    "count": 3
            },
            "requiredLevel": 44,
            "ingredients": {
                    "mc:cabbage_chopped": 1
            }
    },
    "homeprep_coffee_garnish": {
            "name": "mc:homeprep_coffee_garnish",
            "result": {
                    "id": "mc:homeprep_coffee_garnish",
                    "count": 3
            },
            "requiredLevel": 44,
            "ingredients": {
                    "mc:coffee": 1
            }
    },
    "homeprep_curry_garnish": {
            "name": "mc:homeprep_curry_garnish",
            "result": {
                    "id": "mc:homeprep_curry_garnish",
                    "count": 3
            },
            "requiredLevel": 44,
            "ingredients": {
                    "mc:curry_powder": 1
            }
    },
    "homeprep_egg_diced": {
            "name": "mc:homeprep_egg_diced",
            "result": {
                    "id": "mc:homeprep_egg_diced",
                    "count": 2
            },
            "requiredLevel": 44,
            "ingredients": {
                    "minecraft:egg": 2
            }
    },
    "homeprep_eggplant_sliced": {
            "name": "mc:homeprep_eggplant_sliced",
            "result": {
                    "id": "mc:homeprep_eggplant_sliced",
                    "count": 2
            },
            "requiredLevel": 44,
            "ingredients": {
                    "mc:eggplant_slice": 1
            }
    },
    "homeprep_flour_garnish": {
            "name": "mc:homeprep_flour_garnish",
            "result": {
                    "id": "mc:homeprep_flour_garnish",
                    "count": 3
            },
            "requiredLevel": 44,
            "ingredients": {
                    "mc:flour": 1
            }
    },
    "homeprep_herb_garnish": {
            "name": "mc:homeprep_herb_garnish",
            "result": {
                    "id": "mc:homeprep_herb_garnish",
                    "count": 3
            },
            "requiredLevel": 44,
            "ingredients": {
                    "mc:basil": 1,
                    "mc:shiso_leaf": 1
            }
    },
    "homeprep_macaroni_garnish": {
            "name": "mc:homeprep_macaroni_garnish",
            "result": {
                    "id": "mc:homeprep_macaroni_garnish",
                    "count": 3
            },
            "requiredLevel": 44,
            "ingredients": {
                    "mc:macaroni": 1
            }
    },
    "homeprep_macaroni_sliced": {
            "name": "mc:homeprep_macaroni_sliced",
            "result": {
                    "id": "mc:homeprep_macaroni_sliced",
                    "count": 2
            },
            "requiredLevel": 44,
            "ingredients": {
                    "mc:macaroni": 1
            }
    },
    "homeprep_matcha_sliced": {
            "name": "mc:homeprep_matcha_sliced",
            "result": {
                    "id": "mc:homeprep_matcha_sliced",
                    "count": 2
            },
            "requiredLevel": 44,
            "ingredients": {
                    "mc:green_tea": 1
            }
    },
    "homeprep_mikan_diced": {
            "name": "mc:homeprep_mikan_diced",
            "result": {
                    "id": "mc:homeprep_mikan_diced",
                    "count": 2
            },
            "requiredLevel": 44,
            "ingredients": {
                    "mc:mikan": 1
            }
    },
    "homeprep_miso_sliced": {
            "name": "mc:homeprep_miso_sliced",
            "result": {
                    "id": "mc:homeprep_miso_sliced",
                    "count": 2
            },
            "requiredLevel": 44,
            "ingredients": {
                    "mc:miso": 1
            }
    },
    "homeprep_pumpkin_diced": {
            "name": "mc:homeprep_pumpkin_diced",
            "result": {
                    "id": "mc:homeprep_pumpkin_diced",
                    "count": 2
            },
            "requiredLevel": 44,
            "ingredients": {
                    "minecraft:pumpkin": 1
            }
    },
    "homeprep_soy_sauce_diced": {
            "name": "mc:homeprep_soy_sauce_diced",
            "result": {
                    "id": "mc:homeprep_soy_sauce_diced",
                    "count": 2
            },
            "requiredLevel": 44,
            "ingredients": {
                    "mc:syoyu": 1
            }
    },
    "homeprep_bread_garnish": {
            "name": "mc:homeprep_bread_garnish",
            "result": {
                    "id": "mc:homeprep_bread_garnish",
                    "count": 3
            },
            "requiredLevel": 45,
            "ingredients": {
                    "minecraft:bread": 1
            }
    },
    "homeprep_buns_sliced": {
            "name": "mc:homeprep_buns_sliced",
            "result": {
                    "id": "mc:homeprep_buns_sliced",
                    "count": 2
            },
            "requiredLevel": 45,
            "ingredients": {
                    "mc:buns": 1
            }
    },
    "homeprep_burdock_diced": {
            "name": "mc:homeprep_burdock_diced",
            "result": {
                    "id": "mc:homeprep_burdock_diced",
                    "count": 2
            },
            "requiredLevel": 45,
            "ingredients": {
                    "mc:burdock_shaved": 1
            }
    },
    "homeprep_burdock_sliced": {
            "name": "mc:homeprep_burdock_sliced",
            "result": {
                    "id": "mc:homeprep_burdock_sliced",
                    "count": 2
            },
            "requiredLevel": 45,
            "ingredients": {
                    "mc:burdock_shaved": 1
            }
    },
    "homeprep_cheese_sliced": {
            "name": "mc:homeprep_cheese_sliced",
            "result": {
                    "id": "mc:homeprep_cheese_sliced",
                    "count": 2
            },
            "requiredLevel": 45,
            "ingredients": {
                    "mc:cheese": 1
            }
    },
    "homeprep_daikon_garnish": {
            "name": "mc:homeprep_daikon_garnish",
            "result": {
                    "id": "mc:homeprep_daikon_garnish",
                    "count": 3
            },
            "requiredLevel": 45,
            "ingredients": {
                    "mc:daikon_grated": 1
            }
    },
    "homeprep_daikon_sliced": {
            "name": "mc:homeprep_daikon_sliced",
            "result": {
                    "id": "mc:homeprep_daikon_sliced",
                    "count": 2
            },
            "requiredLevel": 45,
            "ingredients": {
                    "mc:daikon_grated": 1
            }
    },
    "homeprep_eggplant_garnish": {
            "name": "mc:homeprep_eggplant_garnish",
            "result": {
                    "id": "mc:homeprep_eggplant_garnish",
                    "count": 3
            },
            "requiredLevel": 45,
            "ingredients": {
                    "mc:eggplant_slice": 1
            }
    },
    "homeprep_lotus_root_diced": {
            "name": "mc:homeprep_lotus_root_diced",
            "result": {
                    "id": "mc:homeprep_lotus_root_diced",
                    "count": 2
            },
            "requiredLevel": 45,
            "ingredients": {
                    "mc:lotus_root_slice": 1
            }
    },
    "homeprep_matcha_garnish": {
            "name": "mc:homeprep_matcha_garnish",
            "result": {
                    "id": "mc:homeprep_matcha_garnish",
                    "count": 3
            },
            "requiredLevel": 45,
            "ingredients": {
                    "mc:green_tea": 1
            }
    },
    "homeprep_mikan_sliced": {
            "name": "mc:homeprep_mikan_sliced",
            "result": {
                    "id": "mc:homeprep_mikan_sliced",
                    "count": 2
            },
            "requiredLevel": 45,
            "ingredients": {
                    "mc:mikan": 1
            }
    },
    "homeprep_mushroom_diced": {
            "name": "mc:homeprep_mushroom_diced",
            "result": {
                    "id": "mc:homeprep_mushroom_diced",
                    "count": 2
            },
            "requiredLevel": 45,
            "ingredients": {
                    "minecraft:brown_mushroom": 2
            }
    },
    "homeprep_rice_diced": {
            "name": "mc:homeprep_rice_diced",
            "result": {
                    "id": "mc:homeprep_rice_diced",
                    "count": 2
            },
            "requiredLevel": 45,
            "ingredients": {
                    "mc:cooked_rice": 1
            }
    },
    "homeprep_soy_sauce_sliced": {
            "name": "mc:homeprep_soy_sauce_sliced",
            "result": {
                    "id": "mc:homeprep_soy_sauce_sliced",
                    "count": 2
            },
            "requiredLevel": 45,
            "ingredients": {
                    "mc:syoyu": 1
            }
    },
    "homeprep_strawberry_garnish": {
            "name": "mc:homeprep_strawberry_garnish",
            "result": {
                    "id": "mc:homeprep_strawberry_garnish",
                    "count": 3
            },
            "requiredLevel": 45,
            "ingredients": {
                    "mc:straw_berry": 1
            }
    },
    "homeprep_sweet_corn_garnish": {
            "name": "mc:homeprep_sweet_corn_garnish",
            "result": {
                    "id": "mc:homeprep_sweet_corn_garnish",
                    "count": 3
            },
            "requiredLevel": 45,
            "ingredients": {
                    "mc:sweet_corn": 1
            }
    },
    "homeprep_sweet_corn_sliced": {
            "name": "mc:homeprep_sweet_corn_sliced",
            "result": {
                    "id": "mc:homeprep_sweet_corn_sliced",
                    "count": 2
            },
            "requiredLevel": 45,
            "ingredients": {
                    "mc:sweet_corn": 1
            }
    },
    "homeprep_teriyaki_diced": {
            "name": "mc:homeprep_teriyaki_diced",
            "result": {
                    "id": "mc:homeprep_teriyaki_diced",
                    "count": 2
            },
            "requiredLevel": 45,
            "ingredients": {
                    "mc:teriyaki_sauce": 1
            }
    },
    "homeprep_tortilla_diced": {
            "name": "mc:homeprep_tortilla_diced",
            "result": {
                    "id": "mc:homeprep_tortilla_diced",
                    "count": 2
            },
            "requiredLevel": 45,
            "ingredients": {
                    "mc:tortilla_dough": 1
            }
    },
    "homeprep_asparagus_diced": {
            "name": "mc:homeprep_asparagus_diced",
            "result": {
                    "id": "mc:homeprep_asparagus_diced",
                    "count": 2
            },
            "requiredLevel": 46,
            "ingredients": {
                    "mc:asparagus_cut": 1
            }
    },
    "homeprep_beetroot_diced": {
            "name": "mc:homeprep_beetroot_diced",
            "result": {
                    "id": "mc:homeprep_beetroot_diced",
                    "count": 2
            },
            "requiredLevel": 46,
            "ingredients": {
                    "minecraft:beetroot": 2
            }
    },
    "homeprep_beetroot_sliced": {
            "name": "mc:homeprep_beetroot_sliced",
            "result": {
                    "id": "mc:homeprep_beetroot_sliced",
                    "count": 2
            },
            "requiredLevel": 46,
            "ingredients": {
                    "minecraft:beetroot": 2
            }
    },
    "homeprep_bell_pepper_garnish": {
            "name": "mc:homeprep_bell_pepper_garnish",
            "result": {
                    "id": "mc:homeprep_bell_pepper_garnish",
                    "count": 3
            },
            "requiredLevel": 46,
            "ingredients": {
                    "mc:bell_pepper_slice": 1
            }
    },
    "homeprep_bell_pepper_sliced": {
            "name": "mc:homeprep_bell_pepper_sliced",
            "result": {
                    "id": "mc:homeprep_bell_pepper_sliced",
                    "count": 2
            },
            "requiredLevel": 46,
            "ingredients": {
                    "mc:bell_pepper_slice": 1
            }
    },
    "homeprep_egg_garnish": {
            "name": "mc:homeprep_egg_garnish",
            "result": {
                    "id": "mc:homeprep_egg_garnish",
                    "count": 3
            },
            "requiredLevel": 46,
            "ingredients": {
                    "minecraft:egg": 2
            }
    },
    "homeprep_ginger_diced": {
            "name": "mc:homeprep_ginger_diced",
            "result": {
                    "id": "mc:homeprep_ginger_diced",
                    "count": 2
            },
            "requiredLevel": 46,
            "ingredients": {
                    "mc:grated_ginger": 1
            }
    },
    "homeprep_kelp_diced": {
            "name": "mc:homeprep_kelp_diced",
            "result": {
                    "id": "mc:homeprep_kelp_diced",
                    "count": 2
            },
            "requiredLevel": 46,
            "ingredients": {
                    "minecraft:kelp": 2
            }
    },
    "homeprep_leek_diced": {
            "name": "mc:homeprep_leek_diced",
            "result": {
                    "id": "mc:homeprep_leek_diced",
                    "count": 2
            },
            "requiredLevel": 46,
            "ingredients": {
                    "mc:leek_chopped": 1
            }
    },
    "homeprep_leek_sliced": {
            "name": "mc:homeprep_leek_sliced",
            "result": {
                    "id": "mc:homeprep_leek_sliced",
                    "count": 2
            },
            "requiredLevel": 46,
            "ingredients": {
                    "mc:leek_chopped": 1
            }
    },
    "homeprep_lotus_root_sliced": {
            "name": "mc:homeprep_lotus_root_sliced",
            "result": {
                    "id": "mc:homeprep_lotus_root_sliced",
                    "count": 2
            },
            "requiredLevel": 46,
            "ingredients": {
                    "mc:lotus_root_slice": 1
            }
    },
    "homeprep_mikan_garnish": {
            "name": "mc:homeprep_mikan_garnish",
            "result": {
                    "id": "mc:homeprep_mikan_garnish",
                    "count": 3
            },
            "requiredLevel": 46,
            "ingredients": {
                    "mc:mikan": 1
            }
    },
    "homeprep_miso_garnish": {
            "name": "mc:homeprep_miso_garnish",
            "result": {
                    "id": "mc:homeprep_miso_garnish",
                    "count": 3
            },
            "requiredLevel": 46,
            "ingredients": {
                    "mc:miso": 1
            }
    },
    "homeprep_pie_dough_diced": {
            "name": "mc:homeprep_pie_dough_diced",
            "result": {
                    "id": "mc:homeprep_pie_dough_diced",
                    "count": 2
            },
            "requiredLevel": 46,
            "ingredients": {
                    "mc:pie_dough": 1
            }
    },
    "homeprep_pumpkin_garnish": {
            "name": "mc:homeprep_pumpkin_garnish",
            "result": {
                    "id": "mc:homeprep_pumpkin_garnish",
                    "count": 3
            },
            "requiredLevel": 46,
            "ingredients": {
                    "minecraft:pumpkin": 1
            }
    },
    "homeprep_pumpkin_sliced": {
            "name": "mc:homeprep_pumpkin_sliced",
            "result": {
                    "id": "mc:homeprep_pumpkin_sliced",
                    "count": 2
            },
            "requiredLevel": 46,
            "ingredients": {
                    "minecraft:pumpkin": 1
            }
    },
    "homeprep_soy_sauce_garnish": {
            "name": "mc:homeprep_soy_sauce_garnish",
            "result": {
                    "id": "mc:homeprep_soy_sauce_garnish",
                    "count": 3
            },
            "requiredLevel": 46,
            "ingredients": {
                    "mc:syoyu": 1
            }
    },
    "homeprep_tortilla_sliced": {
            "name": "mc:homeprep_tortilla_sliced",
            "result": {
                    "id": "mc:homeprep_tortilla_sliced",
                    "count": 2
            },
            "requiredLevel": 46,
            "ingredients": {
                    "mc:tortilla_dough": 1
            }
    },
    "homeprep_buns_garnish": {
            "name": "mc:homeprep_buns_garnish",
            "result": {
                    "id": "mc:homeprep_buns_garnish",
                    "count": 3
            },
            "requiredLevel": 47,
            "ingredients": {
                    "mc:buns": 1
            }
    },
    "homeprep_burdock_garnish": {
            "name": "mc:homeprep_burdock_garnish",
            "result": {
                    "id": "mc:homeprep_burdock_garnish",
                    "count": 3
            },
            "requiredLevel": 47,
            "ingredients": {
                    "mc:burdock_shaved": 1
            }
    },
    "homeprep_cheese_garnish": {
            "name": "mc:homeprep_cheese_garnish",
            "result": {
                    "id": "mc:homeprep_cheese_garnish",
                    "count": 3
            },
            "requiredLevel": 47,
            "ingredients": {
                    "mc:cheese": 1
            }
    },
    "homeprep_mushroom_sliced": {
            "name": "mc:homeprep_mushroom_sliced",
            "result": {
                    "id": "mc:homeprep_mushroom_sliced",
                    "count": 2
            },
            "requiredLevel": 47,
            "ingredients": {
                    "minecraft:brown_mushroom": 2
            }
    },
    "homeprep_potato_diced": {
            "name": "mc:homeprep_potato_diced",
            "result": {
                    "id": "mc:homeprep_potato_diced",
                    "count": 2
            },
            "requiredLevel": 47,
            "ingredients": {
                    "minecraft:potato": 2
            }
    },
    "homeprep_rice_sliced": {
            "name": "mc:homeprep_rice_sliced",
            "result": {
                    "id": "mc:homeprep_rice_sliced",
                    "count": 2
            },
            "requiredLevel": 47,
            "ingredients": {
                    "mc:cooked_rice": 1
            }
    },
    "homeprep_sesame_diced": {
            "name": "mc:homeprep_sesame_diced",
            "result": {
                    "id": "mc:homeprep_sesame_diced",
                    "count": 2
            },
            "requiredLevel": 47,
            "ingredients": {
                    "mc:sesame_seed_powder": 1
            }
    },
    "homeprep_teriyaki_sliced": {
            "name": "mc:homeprep_teriyaki_sliced",
            "result": {
                    "id": "mc:homeprep_teriyaki_sliced",
                    "count": 2
            },
            "requiredLevel": 47,
            "ingredients": {
                    "mc:teriyaki_sauce": 1
            }
    },
    "homeprep_vinegared_rice_diced": {
            "name": "mc:homeprep_vinegared_rice_diced",
            "result": {
                    "id": "mc:homeprep_vinegared_rice_diced",
                    "count": 2
            },
            "requiredLevel": 47,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1
            }
    },
    "fish_nigiri_abalone": {
            "name": "mc:fish_nigiri_abalone",
            "result": "mc:fish_nigiri_abalone",
            "requiredLevel": 139,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:abalone": 1
            }
    },
    "fish_nigiri_alaska_blackfish": {
            "name": "mc:fish_nigiri_alaska_blackfish",
            "result": "mc:fish_nigiri_alaska_blackfish",
            "requiredLevel": 139,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:alaska_blackfish": 1
            }
    },
    "fish_nigiri_alligator_gar": {
            "name": "mc:fish_nigiri_alligator_gar",
            "result": "mc:fish_nigiri_alligator_gar",
            "requiredLevel": 139,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:alligator_gar": 1
            }
    },
    "fish_nigiri_anchovy": {
            "name": "mc:fish_nigiri_anchovy",
            "result": "mc:fish_nigiri_anchovy",
            "requiredLevel": 139,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:anchovy": 1
            }
    },
    "fish_nigiri_anglerfish": {
            "name": "mc:fish_nigiri_anglerfish",
            "result": "mc:fish_nigiri_anglerfish",
            "requiredLevel": 139,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:anglerfish": 1
            }
    },
    "fish_nigiri_archerfish": {
            "name": "mc:fish_nigiri_archerfish",
            "result": "mc:fish_nigiri_archerfish",
            "requiredLevel": 139,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:archerfish": 1
            }
    },
    "fish_nigiri_armorhead_catfish": {
            "name": "mc:fish_nigiri_armorhead_catfish",
            "result": "mc:fish_nigiri_armorhead_catfish",
            "requiredLevel": 139,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:armorhead_catfish": 1
            }
    },
    "fish_nigiri_asiatic_glassfish": {
            "name": "mc:fish_nigiri_asiatic_glassfish",
            "result": "mc:fish_nigiri_asiatic_glassfish",
            "requiredLevel": 139,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:asiatic_glassfish": 1
            }
    },
    "fish_nigiri_atlantic_salmon": {
            "name": "mc:fish_nigiri_atlantic_salmon",
            "result": "mc:fish_nigiri_atlantic_salmon",
            "requiredLevel": 139,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:atlantic_salmon": 1
            }
    },
    "fish_nigiri_australian_grayling": {
            "name": "mc:fish_nigiri_australian_grayling",
            "result": "mc:fish_nigiri_australian_grayling",
            "requiredLevel": 139,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:australian_grayling": 1
            }
    },
    "fish_nigiri_baikal_oilfish": {
            "name": "mc:fish_nigiri_baikal_oilfish",
            "result": "mc:fish_nigiri_baikal_oilfish",
            "requiredLevel": 139,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:baikal_oilfish": 1
            }
    },
    "fish_nigiri_bandfish": {
            "name": "mc:fish_nigiri_bandfish",
            "result": "mc:fish_nigiri_bandfish",
            "requiredLevel": 139,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bandfish": 1
            }
    },
    "fish_nigiri_barbel": {
            "name": "mc:fish_nigiri_barbel",
            "result": "mc:fish_nigiri_barbel",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:barbel": 1
            }
    },
    "fish_nigiri_barracuda": {
            "name": "mc:fish_nigiri_barracuda",
            "result": "mc:fish_nigiri_barracuda",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:barracuda": 1
            }
    },
    "fish_nigiri_basking_shark": {
            "name": "mc:fish_nigiri_basking_shark",
            "result": "mc:fish_nigiri_basking_shark",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:basking_shark": 1
            }
    },
    "fish_nigiri_beachsalmon": {
            "name": "mc:fish_nigiri_beachsalmon",
            "result": "mc:fish_nigiri_beachsalmon",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:beachsalmon": 1
            }
    },
    "fish_nigiri_bengal_danio": {
            "name": "mc:fish_nigiri_bengal_danio",
            "result": "mc:fish_nigiri_bengal_danio",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bengal_danio": 1
            }
    },
    "fish_nigiri_bigeye_squaretail": {
            "name": "mc:fish_nigiri_bigeye_squaretail",
            "result": "mc:fish_nigiri_bigeye_squaretail",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bigeye_squaretail": 1
            }
    },
    "fish_nigiri_bigscale_pomfret": {
            "name": "mc:fish_nigiri_bigscale_pomfret",
            "result": "mc:fish_nigiri_bigscale_pomfret",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bigscale_pomfret": 1
            }
    },
    "fish_nigiri_black_dragonfish": {
            "name": "mc:fish_nigiri_black_dragonfish",
            "result": "mc:fish_nigiri_black_dragonfish",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:black_dragonfish": 1
            }
    },
    "fish_nigiri_black_sea_bass": {
            "name": "mc:fish_nigiri_black_sea_bass",
            "result": "mc:fish_nigiri_black_sea_bass",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:black_sea_bass": 1
            }
    },
    "fish_nigiri_blackfin_tuna": {
            "name": "mc:fish_nigiri_blackfin_tuna",
            "result": "mc:fish_nigiri_blackfin_tuna",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:blackfin_tuna": 1
            }
    },
    "fish_nigiri_blind_goby": {
            "name": "mc:fish_nigiri_blind_goby",
            "result": "mc:fish_nigiri_blind_goby",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:blind_goby": 1
            }
    },
    "fish_nigiri_blue_danio": {
            "name": "mc:fish_nigiri_blue_danio",
            "result": "mc:fish_nigiri_blue_danio",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:blue_danio": 1
            }
    },
    "fish_nigiri_blue_triggerfish": {
            "name": "mc:fish_nigiri_blue_triggerfish",
            "result": "mc:fish_nigiri_blue_triggerfish",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:blue_triggerfish": 1
            }
    },
    "fish_nigiri_bluntnose_knifefish": {
            "name": "mc:fish_nigiri_bluntnose_knifefish",
            "result": "mc:fish_nigiri_bluntnose_knifefish",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bluntnose_knifefish": 1
            }
    },
    "fish_nigiri_bocaccio": {
            "name": "mc:fish_nigiri_bocaccio",
            "result": "mc:fish_nigiri_bocaccio",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bocaccio": 1
            }
    },
    "fish_nigiri_bonnethead_shark": {
            "name": "mc:fish_nigiri_bonnethead_shark",
            "result": "mc:fish_nigiri_bonnethead_shark",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bonnethead_shark": 1
            }
    },
    "fish_nigiri_boxfish": {
            "name": "mc:fish_nigiri_boxfish",
            "result": "mc:fish_nigiri_boxfish",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:boxfish": 1
            }
    },
    "fish_nigiri_bristlenose_catfish": {
            "name": "mc:fish_nigiri_bristlenose_catfish",
            "result": "mc:fish_nigiri_bristlenose_catfish",
            "requiredLevel": 140,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bristlenose_catfish": 1
            }
    },
    "fish_nigiri_brook_trout": {
            "name": "mc:fish_nigiri_brook_trout",
            "result": "mc:fish_nigiri_brook_trout",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:brook_trout": 1
            }
    },
    "fish_nigiri_bull_trout": {
            "name": "mc:fish_nigiri_bull_trout",
            "result": "mc:fish_nigiri_bull_trout",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bull_trout": 1
            }
    },
    "fish_nigiri_buri": {
            "name": "mc:fish_nigiri_buri",
            "result": "mc:fish_nigiri_buri",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:buri": 1
            }
    },
    "fish_nigiri_butterflyfish": {
            "name": "mc:fish_nigiri_butterflyfish",
            "result": "mc:fish_nigiri_butterflyfish",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:butterflyfish": 1
            }
    },
    "fish_nigiri_candlefish": {
            "name": "mc:fish_nigiri_candlefish",
            "result": "mc:fish_nigiri_candlefish",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:candlefish": 1
            }
    },
    "fish_nigiri_carpetshark": {
            "name": "mc:fish_nigiri_carpetshark",
            "result": "mc:fish_nigiri_carpetshark",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:carpetshark": 1
            }
    },
    "fish_nigiri_catla": {
            "name": "mc:fish_nigiri_catla",
            "result": "mc:fish_nigiri_catla",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:catla": 1
            }
    },
    "fish_nigiri_channel_bass": {
            "name": "mc:fish_nigiri_channel_bass",
            "result": "mc:fish_nigiri_channel_bass",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:channel_bass": 1
            }
    },
    "fish_nigiri_cherubfish": {
            "name": "mc:fish_nigiri_cherubfish",
            "result": "mc:fish_nigiri_cherubfish",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cherubfish": 1
            }
    },
    "fish_nigiri_chum_salmon": {
            "name": "mc:fish_nigiri_chum_salmon",
            "result": "mc:fish_nigiri_chum_salmon",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:chum_salmon": 1
            }
    },
    "fish_nigiri_climbing_gourami": {
            "name": "mc:fish_nigiri_climbing_gourami",
            "result": "mc:fish_nigiri_climbing_gourami",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:climbing_gourami": 1
            }
    },
    "fish_nigiri_clownfish": {
            "name": "mc:fish_nigiri_clownfish",
            "result": "mc:fish_nigiri_clownfish",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:clownfish": 1
            }
    },
    "fish_nigiri_coelacanth": {
            "name": "mc:fish_nigiri_coelacanth",
            "result": "mc:fish_nigiri_coelacanth",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:coelacanth": 1
            }
    },
    "fish_nigiri_collared_dogfish": {
            "name": "mc:fish_nigiri_collared_dogfish",
            "result": "mc:fish_nigiri_collared_dogfish",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:collared_dogfish": 1
            }
    },
    "fish_nigiri_common_carp": {
            "name": "mc:fish_nigiri_common_carp",
            "result": "mc:fish_nigiri_common_carp",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:common_carp": 1
            }
    },
    "fish_nigiri_cookiecutter_shark": {
            "name": "mc:fish_nigiri_cookiecutter_shark",
            "result": "mc:fish_nigiri_cookiecutter_shark",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cookiecutter_shark": 1
            }
    },
    "fish_nigiri_cownose_ray": {
            "name": "mc:fish_nigiri_cownose_ray",
            "result": "mc:fish_nigiri_cownose_ray",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cownose_ray": 1
            }
    },
    "fish_nigiri_crestfish": {
            "name": "mc:fish_nigiri_crestfish",
            "result": "mc:fish_nigiri_crestfish",
            "requiredLevel": 141,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:crestfish": 1
            }
    },
    "fish_nigiri_crucian_carp": {
            "name": "mc:fish_nigiri_crucian_carp",
            "result": "mc:fish_nigiri_crucian_carp",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:crucian_carp": 1
            }
    },
    "fish_nigiri_cutthroat_eel": {
            "name": "mc:fish_nigiri_cutthroat_eel",
            "result": "mc:fish_nigiri_cutthroat_eel",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cutthroat_eel": 1
            }
    },
    "fish_nigiri_damselfish": {
            "name": "mc:fish_nigiri_damselfish",
            "result": "mc:fish_nigiri_damselfish",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:damselfish": 1
            }
    },
    "fish_nigiri_deep_sea_eel": {
            "name": "mc:fish_nigiri_deep_sea_eel",
            "result": "mc:fish_nigiri_deep_sea_eel",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:deep_sea_eel": 1
            }
    },
    "fish_nigiri_delta_smelt": {
            "name": "mc:fish_nigiri_delta_smelt",
            "result": "mc:fish_nigiri_delta_smelt",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:delta_smelt": 1
            }
    },
    "fish_nigiri_devil_ray": {
            "name": "mc:fish_nigiri_devil_ray",
            "result": "mc:fish_nigiri_devil_ray",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:devil_ray": 1
            }
    },
    "fish_nigiri_dogteeth_tetra": {
            "name": "mc:fish_nigiri_dogteeth_tetra",
            "result": "mc:fish_nigiri_dogteeth_tetra",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dogteeth_tetra": 1
            }
    },
    "fish_nigiri_dorado": {
            "name": "mc:fish_nigiri_dorado",
            "result": "mc:fish_nigiri_dorado",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dorado": 1
            }
    },
    "fish_nigiri_dragonfish": {
            "name": "mc:fish_nigiri_dragonfish",
            "result": "mc:fish_nigiri_dragonfish",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dragonfish": 1
            }
    },
    "fish_nigiri_duckbill_eel": {
            "name": "mc:fish_nigiri_duckbill_eel",
            "result": "mc:fish_nigiri_duckbill_eel",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:duckbill_eel": 1
            }
    },
    "fish_nigiri_eagle_ray": {
            "name": "mc:fish_nigiri_eagle_ray",
            "result": "mc:fish_nigiri_eagle_ray",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:eagle_ray": 1
            }
    },
    "fish_nigiri_eelpout": {
            "name": "mc:fish_nigiri_eelpout",
            "result": "mc:fish_nigiri_eelpout",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:eelpout": 1
            }
    },
    "fish_nigiri_electric_knifefish": {
            "name": "mc:fish_nigiri_electric_knifefish",
            "result": "mc:fish_nigiri_electric_knifefish",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:electric_knifefish": 1
            }
    },
    "fish_nigiri_ember_parrotfish": {
            "name": "mc:fish_nigiri_ember_parrotfish",
            "result": "mc:fish_nigiri_ember_parrotfish",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:ember_parrotfish": 1
            }
    },
    "fish_nigiri_escolar": {
            "name": "mc:fish_nigiri_escolar",
            "result": "mc:fish_nigiri_escolar",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:escolar": 1
            }
    },
    "fish_nigiri_european_flounder": {
            "name": "mc:fish_nigiri_european_flounder",
            "result": "mc:fish_nigiri_european_flounder",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:european_flounder": 1
            }
    },
    "fish_nigiri_false_moray": {
            "name": "mc:fish_nigiri_false_moray",
            "result": "mc:fish_nigiri_false_moray",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:false_moray": 1
            }
    },
    "fish_nigiri_fierasfer": {
            "name": "mc:fish_nigiri_fierasfer",
            "result": "mc:fish_nigiri_fierasfer",
            "requiredLevel": 142,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:fierasfer": 1
            }
    },
    "fish_nigiri_fire_goby": {
            "name": "mc:fish_nigiri_fire_goby",
            "result": "mc:fish_nigiri_fire_goby",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:fire_goby": 1
            }
    },
    "fish_nigiri_flagfish": {
            "name": "mc:fish_nigiri_flagfish",
            "result": "mc:fish_nigiri_flagfish",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:flagfish": 1
            }
    },
    "fish_nigiri_flathead_catfish": {
            "name": "mc:fish_nigiri_flathead_catfish",
            "result": "mc:fish_nigiri_flathead_catfish",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:flathead_catfish": 1
            }
    },
    "fish_nigiri_footballfish": {
            "name": "mc:fish_nigiri_footballfish",
            "result": "mc:fish_nigiri_footballfish",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:footballfish": 1
            }
    },
    "fish_nigiri_freshwater_goby": {
            "name": "mc:fish_nigiri_freshwater_goby",
            "result": "mc:fish_nigiri_freshwater_goby",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:freshwater_goby": 1
            }
    },
    "fish_nigiri_frogfish": {
            "name": "mc:fish_nigiri_frogfish",
            "result": "mc:fish_nigiri_frogfish",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:frogfish": 1
            }
    },
    "fish_nigiri_gar": {
            "name": "mc:fish_nigiri_gar",
            "result": "mc:fish_nigiri_gar",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:gar": 1
            }
    },
    "fish_nigiri_ghost_flathead": {
            "name": "mc:fish_nigiri_ghost_flathead",
            "result": "mc:fish_nigiri_ghost_flathead",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:ghost_flathead": 1
            }
    },
    "fish_nigiri_giant_danio": {
            "name": "mc:fish_nigiri_giant_danio",
            "result": "mc:fish_nigiri_giant_danio",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:giant_danio": 1
            }
    },
    "fish_nigiri_gila_trout": {
            "name": "mc:fish_nigiri_gila_trout",
            "result": "mc:fish_nigiri_gila_trout",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:gila_trout": 1
            }
    },
    "fish_nigiri_glowlight_danio": {
            "name": "mc:fish_nigiri_glowlight_danio",
            "result": "mc:fish_nigiri_glowlight_danio",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:glowlight_danio": 1
            }
    },
    "fish_nigiri_golden_loach": {
            "name": "mc:fish_nigiri_golden_loach",
            "result": "mc:fish_nigiri_golden_loach",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:golden_loach": 1
            }
    },
    "fish_nigiri_gombessa": {
            "name": "mc:fish_nigiri_gombessa",
            "result": "mc:fish_nigiri_gombessa",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:gombessa": 1
            }
    },
    "fish_nigiri_graveldiver": {
            "name": "mc:fish_nigiri_graveldiver",
            "result": "mc:fish_nigiri_graveldiver",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:graveldiver": 1
            }
    },
    "fish_nigiri_green_spotted_puffer": {
            "name": "mc:fish_nigiri_green_spotted_puffer",
            "result": "mc:fish_nigiri_green_spotted_puffer",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:green_spotted_puffer": 1
            }
    },
    "fish_nigiri_ground_shark": {
            "name": "mc:fish_nigiri_ground_shark",
            "result": "mc:fish_nigiri_ground_shark",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:ground_shark": 1
            }
    },
    "fish_nigiri_grunter": {
            "name": "mc:fish_nigiri_grunter",
            "result": "mc:fish_nigiri_grunter",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:grunter": 1
            }
    },
    "fish_nigiri_gulper_eel": {
            "name": "mc:fish_nigiri_gulper_eel",
            "result": "mc:fish_nigiri_gulper_eel",
            "requiredLevel": 143,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:gulper_eel": 1
            }
    },
    "fish_nigiri_hagfish": {
            "name": "mc:fish_nigiri_hagfish",
            "result": "mc:fish_nigiri_hagfish",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:hagfish": 1
            }
    },
    "fish_nigiri_halibut": {
            "name": "mc:fish_nigiri_halibut",
            "result": "mc:fish_nigiri_halibut",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:halibut": 1
            }
    },
    "fish_nigiri_handfish": {
            "name": "mc:fish_nigiri_handfish",
            "result": "mc:fish_nigiri_handfish",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:handfish": 1
            }
    },
    "fish_nigiri_hermit_crab": {
            "name": "mc:fish_nigiri_hermit_crab",
            "result": "mc:fish_nigiri_hermit_crab",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:hermit_crab": 1
            }
    },
    "fish_nigiri_hog_sucker": {
            "name": "mc:fish_nigiri_hog_sucker",
            "result": "mc:fish_nigiri_hog_sucker",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:hog_sucker": 1
            }
    },
    "fish_nigiri_horseshoe_crab": {
            "name": "mc:fish_nigiri_horseshoe_crab",
            "result": "mc:fish_nigiri_horseshoe_crab",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:horseshoe_crab": 1
            }
    },
    "fish_nigiri_icefish": {
            "name": "mc:fish_nigiri_icefish",
            "result": "mc:fish_nigiri_icefish",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:icefish": 1
            }
    },
    "fish_nigiri_jack": {
            "name": "mc:fish_nigiri_jack",
            "result": "mc:fish_nigiri_jack",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:jack": 1
            }
    },
    "fish_nigiri_jawfish": {
            "name": "mc:fish_nigiri_jawfish",
            "result": "mc:fish_nigiri_jawfish",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:jawfish": 1
            }
    },
    "fish_nigiri_john_dory": {
            "name": "mc:fish_nigiri_john_dory",
            "result": "mc:fish_nigiri_john_dory",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:john_dory": 1
            }
    },
    "fish_nigiri_koi": {
            "name": "mc:fish_nigiri_koi",
            "result": "mc:fish_nigiri_koi",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:koi": 1
            }
    },
    "fish_nigiri_leaffish": {
            "name": "mc:fish_nigiri_leaffish",
            "result": "mc:fish_nigiri_leaffish",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:leaffish": 1
            }
    },
    "fish_nigiri_loach_catfish": {
            "name": "mc:fish_nigiri_loach_catfish",
            "result": "mc:fish_nigiri_loach_catfish",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:loach_catfish": 1
            }
    },
    "fish_nigiri_longnose_sucker": {
            "name": "mc:fish_nigiri_longnose_sucker",
            "result": "mc:fish_nigiri_longnose_sucker",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:longnose_sucker": 1
            }
    },
    "fish_nigiri_lungfish": {
            "name": "mc:fish_nigiri_lungfish",
            "result": "mc:fish_nigiri_lungfish",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:lungfish": 1
            }
    },
    "fish_nigiri_manta_ray": {
            "name": "mc:fish_nigiri_manta_ray",
            "result": "mc:fish_nigiri_manta_ray",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:manta_ray": 1
            }
    },
    "fish_nigiri_medaka": {
            "name": "mc:fish_nigiri_medaka",
            "result": "mc:fish_nigiri_medaka",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:medaka": 1
            }
    },
    "fish_nigiri_moorish_idol": {
            "name": "mc:fish_nigiri_moorish_idol",
            "result": "mc:fish_nigiri_moorish_idol",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:moorish_idol": 1
            }
    },
    "fish_nigiri_mullet": {
            "name": "mc:fish_nigiri_mullet",
            "result": "mc:fish_nigiri_mullet",
            "requiredLevel": 144,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:mullet": 1
            }
    },
    "fish_nigiri_naked_back_knifefish": {
            "name": "mc:fish_nigiri_naked_back_knifefish",
            "result": "mc:fish_nigiri_naked_back_knifefish",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:naked_back_knifefish": 1
            }
    },
    "fish_nigiri_oarfish": {
            "name": "mc:fish_nigiri_oarfish",
            "result": "mc:fish_nigiri_oarfish",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:oarfish": 1
            }
    },
    "fish_nigiri_oscar": {
            "name": "mc:fish_nigiri_oscar",
            "result": "mc:fish_nigiri_oscar",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:oscar": 1
            }
    },
    "fish_nigiri_paddlefish": {
            "name": "mc:fish_nigiri_paddlefish",
            "result": "mc:fish_nigiri_paddlefish",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:paddlefish": 1
            }
    },
    "fish_nigiri_peamouth": {
            "name": "mc:fish_nigiri_peamouth",
            "result": "mc:fish_nigiri_peamouth",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:peamouth": 1
            }
    },
    "fish_nigiri_pike": {
            "name": "mc:fish_nigiri_pike",
            "result": "mc:fish_nigiri_pike",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:pike": 1
            }
    },
    "fish_nigiri_pomfret": {
            "name": "mc:fish_nigiri_pomfret",
            "result": "mc:fish_nigiri_pomfret",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:pomfret": 1
            }
    },
    "fish_nigiri_roach": {
            "name": "mc:fish_nigiri_roach",
            "result": "mc:fish_nigiri_roach",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:roach": 1
            }
    },
    "fish_nigiri_ruffe": {
            "name": "mc:fish_nigiri_ruffe",
            "result": "mc:fish_nigiri_ruffe",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:ruffe": 1
            }
    },
    "fish_nigiri_salmon_roe": {
            "name": "mc:fish_nigiri_salmon_roe",
            "result": "mc:fish_nigiri_salmon_roe",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "minecraft:salmon": 1
            }
    },
    "fish_nigiri_sand_stargazer": {
            "name": "mc:fish_nigiri_sand_stargazer",
            "result": "mc:fish_nigiri_sand_stargazer",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sand_stargazer": 1
            }
    },
    "fish_nigiri_scaly_dragonfish": {
            "name": "mc:fish_nigiri_scaly_dragonfish",
            "result": "mc:fish_nigiri_scaly_dragonfish",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:scaly_dragonfish": 1
            }
    },
    "fish_nigiri_sea_​​cucumber": {
            "name": "mc:fish_nigiri_sea_​​cucumber",
            "result": "mc:fish_nigiri_sea_​​cucumber",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sea_​​cucumber": 1
            }
    },
    "fish_nigiri_searobin": {
            "name": "mc:fish_nigiri_searobin",
            "result": "mc:fish_nigiri_searobin",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:searobin": 1
            }
    },
    "fish_nigiri_skilfish": {
            "name": "mc:fish_nigiri_skilfish",
            "result": "mc:fish_nigiri_skilfish",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:skilfish": 1
            }
    },
    "fish_nigiri_snake_mackerel": {
            "name": "mc:fish_nigiri_snake_mackerel",
            "result": "mc:fish_nigiri_snake_mackerel",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:snake_mackerel": 1
            }
    },
    "fish_nigiri_south_american_lungfish": {
            "name": "mc:fish_nigiri_south_american_lungfish",
            "result": "mc:fish_nigiri_south_american_lungfish",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:south_american_lungfish": 1
            }
    },
    "fish_nigiri_stingray": {
            "name": "mc:fish_nigiri_stingray",
            "result": "mc:fish_nigiri_stingray",
            "requiredLevel": 145,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:stingray": 1
            }
    },
    "fish_nigiri_african_lungfish": {
            "name": "mc:fish_nigiri_african_lungfish",
            "result": "mc:fish_nigiri_african_lungfish",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:african_lungfish": 1
            }
    },
    "fish_nigiri_albacore": {
            "name": "mc:fish_nigiri_albacore",
            "result": "mc:fish_nigiri_albacore",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:albacore": 1
            }
    },
    "fish_nigiri_alligatorfish": {
            "name": "mc:fish_nigiri_alligatorfish",
            "result": "mc:fish_nigiri_alligatorfish",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:alligatorfish": 1
            }
    },
    "fish_nigiri_anemonefish": {
            "name": "mc:fish_nigiri_anemonefish",
            "result": "mc:fish_nigiri_anemonefish",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:anemonefish": 1
            }
    },
    "fish_nigiri_antarctic_cod": {
            "name": "mc:fish_nigiri_antarctic_cod",
            "result": "mc:fish_nigiri_antarctic_cod",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:antarctic_cod": 1
            }
    },
    "fish_nigiri_arctic_char": {
            "name": "mc:fish_nigiri_arctic_char",
            "result": "mc:fish_nigiri_arctic_char",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:arctic_char": 1
            }
    },
    "fish_nigiri_armoured_catfish": {
            "name": "mc:fish_nigiri_armoured_catfish",
            "result": "mc:fish_nigiri_armoured_catfish",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:armoured_catfish": 1
            }
    },
    "fish_nigiri_atka_mackerel": {
            "name": "mc:fish_nigiri_atka_mackerel",
            "result": "mc:fish_nigiri_atka_mackerel",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:atka_mackerel": 1
            }
    },
    "fish_nigiri_atlantic_saury": {
            "name": "mc:fish_nigiri_atlantic_saury",
            "result": "mc:fish_nigiri_atlantic_saury",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:atlantic_saury": 1
            }
    },
    "fish_nigiri_australian_herring": {
            "name": "mc:fish_nigiri_australian_herring",
            "result": "mc:fish_nigiri_australian_herring",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:australian_herring": 1
            }
    },
    "fish_nigiri_bala_shark": {
            "name": "mc:fish_nigiri_bala_shark",
            "result": "mc:fish_nigiri_bala_shark",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bala_shark": 1
            }
    },
    "fish_nigiri_bangus": {
            "name": "mc:fish_nigiri_bangus",
            "result": "mc:fish_nigiri_bangus",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bangus": 1
            }
    },
    "fish_nigiri_swordfish": {
            "name": "mc:fish_nigiri_swordfish",
            "result": "mc:fish_nigiri_swordfish",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:swordfish": 1
            }
    },
    "fish_nigiri_tigerfish": {
            "name": "mc:fish_nigiri_tigerfish",
            "result": "mc:fish_nigiri_tigerfish",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:tigerfish": 1
            }
    },
    "fish_nigiri_tuna": {
            "name": "mc:fish_nigiri_tuna",
            "result": "mc:fish_nigiri_tuna",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:tuna": 1
            }
    },
    "fish_nigiri_whale_shark": {
            "name": "mc:fish_nigiri_whale_shark",
            "result": "mc:fish_nigiri_whale_shark",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:whale_shark": 1
            }
    },
    "fish_nigiri_yellowfin_tuna": {
            "name": "mc:fish_nigiri_yellowfin_tuna",
            "result": "mc:fish_nigiri_yellowfin_tuna",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:yellowfin_tuna": 1
            }
    },
    "fish_nigiri_zebra_tilapia": {
            "name": "mc:fish_nigiri_zebra_tilapia",
            "result": "mc:fish_nigiri_zebra_tilapia",
            "requiredLevel": 146,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:zebra_tilapia": 1
            }
    },
    "fish_nigiri_barbel_less_catfish": {
            "name": "mc:fish_nigiri_barbel_less_catfish",
            "result": "mc:fish_nigiri_barbel_less_catfish",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:barbel_less_catfish": 1
            }
    },
    "fish_nigiri_barracudina": {
            "name": "mc:fish_nigiri_barracudina",
            "result": "mc:fish_nigiri_barracudina",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:barracudina": 1
            }
    },
    "fish_nigiri_bass": {
            "name": "mc:fish_nigiri_bass",
            "result": "mc:fish_nigiri_bass",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bass": 1
            }
    },
    "fish_nigiri_beaked_salmon": {
            "name": "mc:fish_nigiri_beaked_salmon",
            "result": "mc:fish_nigiri_beaked_salmon",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:beaked_salmon": 1
            }
    },
    "fish_nigiri_betta": {
            "name": "mc:fish_nigiri_betta",
            "result": "mc:fish_nigiri_betta",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:betta": 1
            }
    },
    "fish_nigiri_bigeye_tuna": {
            "name": "mc:fish_nigiri_bigeye_tuna",
            "result": "mc:fish_nigiri_bigeye_tuna",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bigeye_tuna": 1
            }
    },
    "fish_nigiri_billfish": {
            "name": "mc:fish_nigiri_billfish",
            "result": "mc:fish_nigiri_billfish",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:billfish": 1
            }
    },
    "fish_nigiri_black_mackerel": {
            "name": "mc:fish_nigiri_black_mackerel",
            "result": "mc:fish_nigiri_black_mackerel",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:black_mackerel": 1
            }
    },
    "fish_nigiri_black_swallower": {
            "name": "mc:fish_nigiri_black_swallower",
            "result": "mc:fish_nigiri_black_swallower",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:black_swallower": 1
            }
    },
    "fish_nigiri_blackfish": {
            "name": "mc:fish_nigiri_blackfish",
            "result": "mc:fish_nigiri_blackfish",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:blackfish": 1
            }
    },
    "fish_nigiri_blind_shark": {
            "name": "mc:fish_nigiri_blind_shark",
            "result": "mc:fish_nigiri_blind_shark",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:blind_shark": 1
            }
    },
    "fish_nigiri_blue_eye_trevalla": {
            "name": "mc:fish_nigiri_blue_eye_trevalla",
            "result": "mc:fish_nigiri_blue_eye_trevalla",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:blue_eye_trevalla": 1
            }
    },
    "fish_nigiri_blue_whiting": {
            "name": "mc:fish_nigiri_blue_whiting",
            "result": "mc:fish_nigiri_blue_whiting",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:blue_whiting": 1
            }
    },
    "fish_nigiri_bluntnose_minnow": {
            "name": "mc:fish_nigiri_bluntnose_minnow",
            "result": "mc:fish_nigiri_bluntnose_minnow",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bluntnose_minnow": 1
            }
    },
    "fish_nigiri_boga": {
            "name": "mc:fish_nigiri_boga",
            "result": "mc:fish_nigiri_boga",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:boga": 1
            }
    },
    "fish_nigiri_bonnetmouth": {
            "name": "mc:fish_nigiri_bonnetmouth",
            "result": "mc:fish_nigiri_bonnetmouth",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bonnetmouth": 1
            }
    },
    "fish_nigiri_bramble_shark": {
            "name": "mc:fish_nigiri_bramble_shark",
            "result": "mc:fish_nigiri_bramble_shark",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bramble_shark": 1
            }
    },
    "fish_nigiri_broadband_dogfish": {
            "name": "mc:fish_nigiri_broadband_dogfish",
            "result": "mc:fish_nigiri_broadband_dogfish",
            "requiredLevel": 147,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:broadband_dogfish": 1
            }
    },
    "fish_nigiri_brotula": {
            "name": "mc:fish_nigiri_brotula",
            "result": "mc:fish_nigiri_brotula",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:brotula": 1
            }
    },
    "fish_nigiri_bullhead": {
            "name": "mc:fish_nigiri_bullhead",
            "result": "mc:fish_nigiri_bullhead",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bullhead": 1
            }
    },
    "fish_nigiri_burma_danio": {
            "name": "mc:fish_nigiri_burma_danio",
            "result": "mc:fish_nigiri_burma_danio",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:burma_danio": 1
            }
    },
    "fish_nigiri_california_flyingfish": {
            "name": "mc:fish_nigiri_california_flyingfish",
            "result": "mc:fish_nigiri_california_flyingfish",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:california_flyingfish": 1
            }
    },
    "fish_nigiri_capelin": {
            "name": "mc:fish_nigiri_capelin",
            "result": "mc:fish_nigiri_capelin",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:capelin": 1
            }
    },
    "fish_nigiri_carpsucker": {
            "name": "mc:fish_nigiri_carpsucker",
            "result": "mc:fish_nigiri_carpsucker",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:carpsucker": 1
            }
    },
    "fish_nigiri_cavefish": {
            "name": "mc:fish_nigiri_cavefish",
            "result": "mc:fish_nigiri_cavefish",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cavefish": 1
            }
    },
    "fish_nigiri_channel_catfish": {
            "name": "mc:fish_nigiri_channel_catfish",
            "result": "mc:fish_nigiri_channel_catfish",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:channel_catfish": 1
            }
    },
    "fish_nigiri_chimaera": {
            "name": "mc:fish_nigiri_chimaera",
            "result": "mc:fish_nigiri_chimaera",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:chimaera": 1
            }
    },
    "fish_nigiri_cichlid": {
            "name": "mc:fish_nigiri_cichlid",
            "result": "mc:fish_nigiri_cichlid",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cichlid": 1
            }
    },
    "fish_nigiri_climbing_perch": {
            "name": "mc:fish_nigiri_climbing_perch",
            "result": "mc:fish_nigiri_climbing_perch",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:climbing_perch": 1
            }
    },
    "fish_nigiri_cobbler": {
            "name": "mc:fish_nigiri_cobbler",
            "result": "mc:fish_nigiri_cobbler",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cobbler": 1
            }
    },
    "fish_nigiri_cod": {
            "name": "mc:fish_nigiri_cod",
            "result": "mc:fish_nigiri_cod",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "minecraft:cod": 1
            }
    },
    "fish_nigiri_coffinfish": {
            "name": "mc:fish_nigiri_coffinfish",
            "result": "mc:fish_nigiri_coffinfish",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:coffinfish": 1
            }
    },
    "fish_nigiri_colorado_squawfish": {
            "name": "mc:fish_nigiri_colorado_squawfish",
            "result": "mc:fish_nigiri_colorado_squawfish",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:colorado_squawfish": 1
            }
    },
    "fish_nigiri_common_tunny": {
            "name": "mc:fish_nigiri_common_tunny",
            "result": "mc:fish_nigiri_common_tunny",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:common_tunny": 1
            }
    },
    "fish_nigiri_coolie_loach": {
            "name": "mc:fish_nigiri_coolie_loach",
            "result": "mc:fish_nigiri_coolie_loach",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:coolie_loach": 1
            }
    },
    "fish_nigiri_crab": {
            "name": "mc:fish_nigiri_crab",
            "result": "mc:fish_nigiri_crab",
            "requiredLevel": 148,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:crab": 1
            }
    },
    "fish_nigiri_crevice_kelpfish": {
            "name": "mc:fish_nigiri_crevice_kelpfish",
            "result": "mc:fish_nigiri_crevice_kelpfish",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:crevice_kelpfish": 1
            }
    },
    "fish_nigiri_cuckoo_wrasse": {
            "name": "mc:fish_nigiri_cuckoo_wrasse",
            "result": "mc:fish_nigiri_cuckoo_wrasse",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cuckoo_wrasse": 1
            }
    },
    "fish_nigiri_cutthroat_trout": {
            "name": "mc:fish_nigiri_cutthroat_trout",
            "result": "mc:fish_nigiri_cutthroat_trout",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cutthroat_trout": 1
            }
    },
    "fish_nigiri_danio": {
            "name": "mc:fish_nigiri_danio",
            "result": "mc:fish_nigiri_danio",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:danio": 1
            }
    },
    "fish_nigiri_deep_sea_smelt": {
            "name": "mc:fish_nigiri_deep_sea_smelt",
            "result": "mc:fish_nigiri_deep_sea_smelt",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:deep_sea_smelt": 1
            }
    },
    "fish_nigiri_demoiselle": {
            "name": "mc:fish_nigiri_demoiselle",
            "result": "mc:fish_nigiri_demoiselle",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:demoiselle": 1
            }
    },
    "fish_nigiri_dhufish": {
            "name": "mc:fish_nigiri_dhufish",
            "result": "mc:fish_nigiri_dhufish",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dhufish": 1
            }
    },
    "fish_nigiri_dojo_loach": {
            "name": "mc:fish_nigiri_dojo_loach",
            "result": "mc:fish_nigiri_dojo_loach",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dojo_loach": 1
            }
    },
    "fish_nigiri_dory": {
            "name": "mc:fish_nigiri_dory",
            "result": "mc:fish_nigiri_dory",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dory": 1
            }
    },
    "fish_nigiri_driftfish": {
            "name": "mc:fish_nigiri_driftfish",
            "result": "mc:fish_nigiri_driftfish",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:driftfish": 1
            }
    },
    "fish_nigiri_dusky_grouper": {
            "name": "mc:fish_nigiri_dusky_grouper",
            "result": "mc:fish_nigiri_dusky_grouper",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dusky_grouper": 1
            }
    },
    "fish_nigiri_earthworm_eel": {
            "name": "mc:fish_nigiri_earthworm_eel",
            "result": "mc:fish_nigiri_earthworm_eel",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:earthworm_eel": 1
            }
    },
    "fish_nigiri_eeltail_catfish": {
            "name": "mc:fish_nigiri_eeltail_catfish",
            "result": "mc:fish_nigiri_eeltail_catfish",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:eeltail_catfish": 1
            }
    },
    "fish_nigiri_electric_ray": {
            "name": "mc:fish_nigiri_electric_ray",
            "result": "mc:fish_nigiri_electric_ray",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:electric_ray": 1
            }
    },
    "fish_nigiri_emerald_catfish": {
            "name": "mc:fish_nigiri_emerald_catfish",
            "result": "mc:fish_nigiri_emerald_catfish",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:emerald_catfish": 1
            }
    },
    "fish_nigiri_eucla_cod": {
            "name": "mc:fish_nigiri_eucla_cod",
            "result": "mc:fish_nigiri_eucla_cod",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:eucla_cod": 1
            }
    },
    "fish_nigiri_european_minnow": {
            "name": "mc:fish_nigiri_european_minnow",
            "result": "mc:fish_nigiri_european_minnow",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:european_minnow": 1
            }
    },
    "fish_nigiri_false_trevally": {
            "name": "mc:fish_nigiri_false_trevally",
            "result": "mc:fish_nigiri_false_trevally",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:false_trevally": 1
            }
    },
    "fish_nigiri_filefish": {
            "name": "mc:fish_nigiri_filefish",
            "result": "mc:fish_nigiri_filefish",
            "requiredLevel": 149,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:filefish": 1
            }
    },
    "fish_nigiri_firefish": {
            "name": "mc:fish_nigiri_firefish",
            "result": "mc:fish_nigiri_firefish",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:firefish": 1
            }
    },
    "fish_nigiri_flagtail": {
            "name": "mc:fish_nigiri_flagtail",
            "result": "mc:fish_nigiri_flagtail",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:flagtail": 1
            }
    },
    "fish_nigiri_flier": {
            "name": "mc:fish_nigiri_flier",
            "result": "mc:fish_nigiri_flier",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:flier": 1
            }
    },
    "fish_nigiri_forehead_brooder": {
            "name": "mc:fish_nigiri_forehead_brooder",
            "result": "mc:fish_nigiri_forehead_brooder",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:forehead_brooder": 1
            }
    },
    "fish_nigiri_freshwater_hatchetfish": {
            "name": "mc:fish_nigiri_freshwater_hatchetfish",
            "result": "mc:fish_nigiri_freshwater_hatchetfish",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:freshwater_hatchetfish": 1
            }
    },
    "fish_nigiri_frogmouth_catfish": {
            "name": "mc:fish_nigiri_frogmouth_catfish",
            "result": "mc:fish_nigiri_frogmouth_catfish",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:frogmouth_catfish": 1
            }
    },
    "fish_nigiri_garden_eel": {
            "name": "mc:fish_nigiri_garden_eel",
            "result": "mc:fish_nigiri_garden_eel",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:garden_eel": 1
            }
    },
    "fish_nigiri_ghost_knifefish": {
            "name": "mc:fish_nigiri_ghost_knifefish",
            "result": "mc:fish_nigiri_ghost_knifefish",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:ghost_knifefish": 1
            }
    },
    "fish_nigiri_giant_gourami": {
            "name": "mc:fish_nigiri_giant_gourami",
            "result": "mc:fish_nigiri_giant_gourami",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:giant_gourami": 1
            }
    },
    "fish_nigiri_gizzard_shad": {
            "name": "mc:fish_nigiri_gizzard_shad",
            "result": "mc:fish_nigiri_gizzard_shad",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:gizzard_shad": 1
            }
    },
    "fish_nigiri_goatfish": {
            "name": "mc:fish_nigiri_goatfish",
            "result": "mc:fish_nigiri_goatfish",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:goatfish": 1
            }
    },
    "fish_nigiri_golden_shiner": {
            "name": "mc:fish_nigiri_golden_shiner",
            "result": "mc:fish_nigiri_golden_shiner",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:golden_shiner": 1
            }
    },
    "fish_nigiri_goosefish": {
            "name": "mc:fish_nigiri_goosefish",
            "result": "mc:fish_nigiri_goosefish",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:goosefish": 1
            }
    },
    "fish_nigiri_gray_mullet": {
            "name": "mc:fish_nigiri_gray_mullet",
            "result": "mc:fish_nigiri_gray_mullet",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:gray_mullet": 1
            }
    },
    "fish_nigiri_green_swordtail": {
            "name": "mc:fish_nigiri_green_swordtail",
            "result": "mc:fish_nigiri_green_swordtail",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:green_swordtail": 1
            }
    },
    "fish_nigiri_grouper": {
            "name": "mc:fish_nigiri_grouper",
            "result": "mc:fish_nigiri_grouper",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:grouper": 1
            }
    },
    "fish_nigiri_gudgeon": {
            "name": "mc:fish_nigiri_gudgeon",
            "result": "mc:fish_nigiri_gudgeon",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:gudgeon": 1
            }
    },
    "fish_nigiri_gunnel": {
            "name": "mc:fish_nigiri_gunnel",
            "result": "mc:fish_nigiri_gunnel",
            "requiredLevel": 150,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:gunnel": 1
            }
    },
    "fish_nigiri_hairtail": {
            "name": "mc:fish_nigiri_hairtail",
            "result": "mc:fish_nigiri_hairtail",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:hairtail": 1
            }
    },
    "fish_nigiri_halosaur": {
            "name": "mc:fish_nigiri_halosaur",
            "result": "mc:fish_nigiri_halosaur",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:halosaur": 1
            }
    },
    "fish_nigiri_hardhead_catfish": {
            "name": "mc:fish_nigiri_hardhead_catfish",
            "result": "mc:fish_nigiri_hardhead_catfish",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:hardhead_catfish": 1
            }
    },
    "fish_nigiri_herring": {
            "name": "mc:fish_nigiri_herring",
            "result": "mc:fish_nigiri_herring",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:herring": 1
            }
    },
    "fish_nigiri_hoki": {
            "name": "mc:fish_nigiri_hoki",
            "result": "mc:fish_nigiri_hoki",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:hoki": 1
            }
    },
    "fish_nigiri_houndshark": {
            "name": "mc:fish_nigiri_houndshark",
            "result": "mc:fish_nigiri_houndshark",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:houndshark": 1
            }
    },
    "fish_nigiri_ide": {
            "name": "mc:fish_nigiri_ide",
            "result": "mc:fish_nigiri_ide",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:ide": 1
            }
    },
    "fish_nigiri_jack_dempsey": {
            "name": "mc:fish_nigiri_jack_dempsey",
            "result": "mc:fish_nigiri_jack_dempsey",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:jack_dempsey": 1
            }
    },
    "fish_nigiri_jellyfish": {
            "name": "mc:fish_nigiri_jellyfish",
            "result": "mc:fish_nigiri_jellyfish",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:jellyfish": 1
            }
    },
    "fish_nigiri_king_of_the_salmon": {
            "name": "mc:fish_nigiri_king_of_the_salmon",
            "result": "mc:fish_nigiri_king_of_the_salmon",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:king_of_the_salmon": 1
            }
    },
    "fish_nigiri_lake_trout": {
            "name": "mc:fish_nigiri_lake_trout",
            "result": "mc:fish_nigiri_lake_trout",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:lake_trout": 1
            }
    },
    "fish_nigiri_leatherjacket": {
            "name": "mc:fish_nigiri_leatherjacket",
            "result": "mc:fish_nigiri_leatherjacket",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:leatherjacket": 1
            }
    },
    "fish_nigiri_lobster": {
            "name": "mc:fish_nigiri_lobster",
            "result": "mc:fish_nigiri_lobster",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:lobster": 1
            }
    },
    "fish_nigiri_longnose_whiptail_catfish": {
            "name": "mc:fish_nigiri_longnose_whiptail_catfish",
            "result": "mc:fish_nigiri_longnose_whiptail_catfish",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:longnose_whiptail_catfish": 1
            }
    },
    "fish_nigiri_mackerel": {
            "name": "mc:fish_nigiri_mackerel",
            "result": "mc:fish_nigiri_mackerel",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:mackerel": 1
            }
    },
    "fish_nigiri_mantis_shrimp": {
            "name": "mc:fish_nigiri_mantis_shrimp",
            "result": "mc:fish_nigiri_mantis_shrimp",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:mantis_shrimp": 1
            }
    },
    "fish_nigiri_mexican_golden_trout": {
            "name": "mc:fish_nigiri_mexican_golden_trout",
            "result": "mc:fish_nigiri_mexican_golden_trout",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:mexican_golden_trout": 1
            }
    },
    "fish_nigiri_moray_eel": {
            "name": "mc:fish_nigiri_moray_eel",
            "result": "mc:fish_nigiri_moray_eel",
            "requiredLevel": 151,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:moray_eel": 1
            }
    },
    "fish_nigiri_mummichog": {
            "name": "mc:fish_nigiri_mummichog",
            "result": "mc:fish_nigiri_mummichog",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:mummichog": 1
            }
    },
    "fish_nigiri_nautilus": {
            "name": "mc:fish_nigiri_nautilus",
            "result": "mc:fish_nigiri_nautilus",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:nautilus": 1
            }
    },
    "fish_nigiri_octopus": {
            "name": "mc:fish_nigiri_octopus",
            "result": "mc:fish_nigiri_octopus",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:octopus": 1
            }
    },
    "fish_nigiri_oyster": {
            "name": "mc:fish_nigiri_oyster",
            "result": "mc:fish_nigiri_oyster",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:oyster": 1
            }
    },
    "fish_nigiri_pancake_batfish": {
            "name": "mc:fish_nigiri_pancake_batfish",
            "result": "mc:fish_nigiri_pancake_batfish",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:pancake_batfish": 1
            }
    },
    "fish_nigiri_pelican_gulper": {
            "name": "mc:fish_nigiri_pelican_gulper",
            "result": "mc:fish_nigiri_pelican_gulper",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:pelican_gulper": 1
            }
    },
    "fish_nigiri_pilchard": {
            "name": "mc:fish_nigiri_pilchard",
            "result": "mc:fish_nigiri_pilchard",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:pilchard": 1
            }
    },
    "fish_nigiri_pupfish": {
            "name": "mc:fish_nigiri_pupfish",
            "result": "mc:fish_nigiri_pupfish",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:pupfish": 1
            }
    },
    "fish_nigiri_rockfish": {
            "name": "mc:fish_nigiri_rockfish",
            "result": "mc:fish_nigiri_rockfish",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:rockfish": 1
            }
    },
    "fish_nigiri_russian_sturgeon": {
            "name": "mc:fish_nigiri_russian_sturgeon",
            "result": "mc:fish_nigiri_russian_sturgeon",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:russian_sturgeon": 1
            }
    },
    "fish_nigiri_sardine": {
            "name": "mc:fish_nigiri_sardine",
            "result": "mc:fish_nigiri_sardine",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sardine": 1
            }
    },
    "fish_nigiri_scat": {
            "name": "mc:fish_nigiri_scat",
            "result": "mc:fish_nigiri_scat",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:scat": 1
            }
    },
    "fish_nigiri_sea_dragon": {
            "name": "mc:fish_nigiri_sea_dragon",
            "result": "mc:fish_nigiri_sea_dragon",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sea_dragon": 1
            }
    },
    "fish_nigiri_sheatfish": {
            "name": "mc:fish_nigiri_sheatfish",
            "result": "mc:fish_nigiri_sheatfish",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sheatfish": 1
            }
    },
    "fish_nigiri_skipjack_tuna": {
            "name": "mc:fish_nigiri_skipjack_tuna",
            "result": "mc:fish_nigiri_skipjack_tuna",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:skipjack_tuna": 1
            }
    },
    "fish_nigiri_snakehead": {
            "name": "mc:fish_nigiri_snakehead",
            "result": "mc:fish_nigiri_snakehead",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:snakehead": 1
            }
    },
    "fish_nigiri_spanish_mackerel": {
            "name": "mc:fish_nigiri_spanish_mackerel",
            "result": "mc:fish_nigiri_spanish_mackerel",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:spanish_mackerel": 1
            }
    },
    "fish_nigiri_sturgeon": {
            "name": "mc:fish_nigiri_sturgeon",
            "result": "mc:fish_nigiri_sturgeon",
            "requiredLevel": 152,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sturgeon": 1
            }
    },
    "fish_nigiri_aholehole": {
            "name": "mc:fish_nigiri_aholehole",
            "result": "mc:fish_nigiri_aholehole",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:aholehole": 1
            }
    },
    "fish_nigiri_alewife": {
            "name": "mc:fish_nigiri_alewife",
            "result": "mc:fish_nigiri_alewife",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:alewife": 1
            }
    },
    "fish_nigiri_amberjack": {
            "name": "mc:fish_nigiri_amberjack",
            "result": "mc:fish_nigiri_amberjack",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:amberjack": 1
            }
    },
    "fish_nigiri_angelfish": {
            "name": "mc:fish_nigiri_angelfish",
            "result": "mc:fish_nigiri_angelfish",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:angelfish": 1
            }
    },
    "fish_nigiri_antarctic_icefish": {
            "name": "mc:fish_nigiri_antarctic_icefish",
            "result": "mc:fish_nigiri_antarctic_icefish",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:antarctic_icefish": 1
            }
    },
    "fish_nigiri_armored_gurnard": {
            "name": "mc:fish_nigiri_armored_gurnard",
            "result": "mc:fish_nigiri_armored_gurnard",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:armored_gurnard": 1
            }
    },
    "fish_nigiri_arowana": {
            "name": "mc:fish_nigiri_arowana",
            "result": "mc:fish_nigiri_arowana",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:arowana": 1
            }
    },
    "fish_nigiri_atlantic_bonito": {
            "name": "mc:fish_nigiri_atlantic_bonito",
            "result": "mc:fish_nigiri_atlantic_bonito",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:atlantic_bonito": 1
            }
    },
    "fish_nigiri_atlantic_sharpnose_shark": {
            "name": "mc:fish_nigiri_atlantic_sharpnose_shark",
            "result": "mc:fish_nigiri_atlantic_sharpnose_shark",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:atlantic_sharpnose_shark": 1
            }
    },
    "fish_nigiri_australian_lungfish": {
            "name": "mc:fish_nigiri_australian_lungfish",
            "result": "mc:fish_nigiri_australian_lungfish",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:australian_lungfish": 1
            }
    },
    "fish_nigiri_ballan_wrasse": {
            "name": "mc:fish_nigiri_ballan_wrasse",
            "result": "mc:fish_nigiri_ballan_wrasse",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:ballan_wrasse": 1
            }
    },
    "fish_nigiri_banjo": {
            "name": "mc:fish_nigiri_banjo",
            "result": "mc:fish_nigiri_banjo",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:banjo": 1
            }
    },
    "fish_nigiri_barbeled_dragonfish": {
            "name": "mc:fish_nigiri_barbeled_dragonfish",
            "result": "mc:fish_nigiri_barbeled_dragonfish",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:barbeled_dragonfish": 1
            }
    },
    "fish_nigiri_tai": {
            "name": "mc:fish_nigiri_tai",
            "result": "mc:fish_nigiri_tai",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:tai": 1
            }
    },
    "fish_nigiri_tilapia": {
            "name": "mc:fish_nigiri_tilapia",
            "result": "mc:fish_nigiri_tilapia",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:tilapia": 1
            }
    },
    "fish_nigiri_viperfish": {
            "name": "mc:fish_nigiri_viperfish",
            "result": "mc:fish_nigiri_viperfish",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:viperfish": 1
            }
    },
    "fish_nigiri_white_marlin": {
            "name": "mc:fish_nigiri_white_marlin",
            "result": "mc:fish_nigiri_white_marlin",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:white_marlin": 1
            }
    },
    "fish_nigiri_yellowtail": {
            "name": "mc:fish_nigiri_yellowtail",
            "result": "mc:fish_nigiri_yellowtail",
            "requiredLevel": 153,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:yellowtail": 1
            }
    },
    "fish_nigiri_barramundi": {
            "name": "mc:fish_nigiri_barramundi",
            "result": "mc:fish_nigiri_barramundi",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:barramundi": 1
            }
    },
    "fish_nigiri_basslet": {
            "name": "mc:fish_nigiri_basslet",
            "result": "mc:fish_nigiri_basslet",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:basslet": 1
            }
    },
    "fish_nigiri_beaked_sandfish": {
            "name": "mc:fish_nigiri_beaked_sandfish",
            "result": "mc:fish_nigiri_beaked_sandfish",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:beaked_sandfish": 1
            }
    },
    "fish_nigiri_bichir": {
            "name": "mc:fish_nigiri_bichir",
            "result": "mc:fish_nigiri_bichir",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bichir": 1
            }
    },
    "fish_nigiri_bighead_carp": {
            "name": "mc:fish_nigiri_bighead_carp",
            "result": "mc:fish_nigiri_bighead_carp",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bighead_carp": 1
            }
    },
    "fish_nigiri_bitterling": {
            "name": "mc:fish_nigiri_bitterling",
            "result": "mc:fish_nigiri_bitterling",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bitterling": 1
            }
    },
    "fish_nigiri_black_neon_tetra": {
            "name": "mc:fish_nigiri_black_neon_tetra",
            "result": "mc:fish_nigiri_black_neon_tetra",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:black_neon_tetra": 1
            }
    },
    "fish_nigiri_black_tetra": {
            "name": "mc:fish_nigiri_black_tetra",
            "result": "mc:fish_nigiri_black_tetra",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:black_tetra": 1
            }
    },
    "fish_nigiri_blacktip_reef_shark": {
            "name": "mc:fish_nigiri_blacktip_reef_shark",
            "result": "mc:fish_nigiri_blacktip_reef_shark",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:blacktip_reef_shark": 1
            }
    },
    "fish_nigiri_blobfish": {
            "name": "mc:fish_nigiri_blobfish",
            "result": "mc:fish_nigiri_blobfish",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:blobfish": 1
            }
    },
    "fish_nigiri_blue_gourami": {
            "name": "mc:fish_nigiri_blue_gourami",
            "result": "mc:fish_nigiri_blue_gourami",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:blue_gourami": 1
            }
    },
    "fish_nigiri_bluefin_tuna": {
            "name": "mc:fish_nigiri_bluefin_tuna",
            "result": "mc:fish_nigiri_bluefin_tuna",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bluefin_tuna": 1
            }
    },
    "fish_nigiri_boafish": {
            "name": "mc:fish_nigiri_boafish",
            "result": "mc:fish_nigiri_boafish",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:boafish": 1
            }
    },
    "fish_nigiri_bombay_duck": {
            "name": "mc:fish_nigiri_bombay_duck",
            "result": "mc:fish_nigiri_bombay_duck",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bombay_duck": 1
            }
    },
    "fish_nigiri_bonytail": {
            "name": "mc:fish_nigiri_bonytail",
            "result": "mc:fish_nigiri_bonytail",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bonytail": 1
            }
    },
    "fish_nigiri_bream": {
            "name": "mc:fish_nigiri_bream",
            "result": "mc:fish_nigiri_bream",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bream": 1
            }
    },
    "fish_nigiri_bronze_corydoras": {
            "name": "mc:fish_nigiri_bronze_corydoras",
            "result": "mc:fish_nigiri_bronze_corydoras",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bronze_corydoras": 1
            }
    },
    "fish_nigiri_brown_trout": {
            "name": "mc:fish_nigiri_brown_trout",
            "result": "mc:fish_nigiri_brown_trout",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:brown_trout": 1
            }
    },
    "fish_nigiri_bullhead_shark": {
            "name": "mc:fish_nigiri_bullhead_shark",
            "result": "mc:fish_nigiri_bullhead_shark",
            "requiredLevel": 154,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bullhead_shark": 1
            }
    },
    "fish_nigiri_burrowing_goby": {
            "name": "mc:fish_nigiri_burrowing_goby",
            "result": "mc:fish_nigiri_burrowing_goby",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:burrowing_goby": 1
            }
    },
    "fish_nigiri_california_halibut": {
            "name": "mc:fish_nigiri_california_halibut",
            "result": "mc:fish_nigiri_california_halibut",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:california_halibut": 1
            }
    },
    "fish_nigiri_cardinal_tetra": {
            "name": "mc:fish_nigiri_cardinal_tetra",
            "result": "mc:fish_nigiri_cardinal_tetra",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cardinal_tetra": 1
            }
    },
    "fish_nigiri_cat_shark": {
            "name": "mc:fish_nigiri_cat_shark",
            "result": "mc:fish_nigiri_cat_shark",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cat_shark": 1
            }
    },
    "fish_nigiri_celebes_rainbowfish": {
            "name": "mc:fish_nigiri_celebes_rainbowfish",
            "result": "mc:fish_nigiri_celebes_rainbowfish",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:celebes_rainbowfish": 1
            }
    },
    "fish_nigiri_char": {
            "name": "mc:fish_nigiri_char",
            "result": "mc:fish_nigiri_char",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:char": 1
            }
    },
    "fish_nigiri_chinook_salmon": {
            "name": "mc:fish_nigiri_chinook_salmon",
            "result": "mc:fish_nigiri_chinook_salmon",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:chinook_salmon": 1
            }
    },
    "fish_nigiri_cisco": {
            "name": "mc:fish_nigiri_cisco",
            "result": "mc:fish_nigiri_cisco",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cisco": 1
            }
    },
    "fish_nigiri_clingfish": {
            "name": "mc:fish_nigiri_clingfish",
            "result": "mc:fish_nigiri_clingfish",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:clingfish": 1
            }
    },
    "fish_nigiri_cobia": {
            "name": "mc:fish_nigiri_cobia",
            "result": "mc:fish_nigiri_cobia",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cobia": 1
            }
    },
    "fish_nigiri_coho_salmon": {
            "name": "mc:fish_nigiri_coho_salmon",
            "result": "mc:fish_nigiri_coho_salmon",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:coho_salmon": 1
            }
    },
    "fish_nigiri_combfish": {
            "name": "mc:fish_nigiri_combfish",
            "result": "mc:fish_nigiri_combfish",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:combfish": 1
            }
    },
    "fish_nigiri_conger_eel": {
            "name": "mc:fish_nigiri_conger_eel",
            "result": "mc:fish_nigiri_conger_eel",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:conger_eel": 1
            }
    },
    "fish_nigiri_cornetfish": {
            "name": "mc:fish_nigiri_cornetfish",
            "result": "mc:fish_nigiri_cornetfish",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cornetfish": 1
            }
    },
    "fish_nigiri_crappie": {
            "name": "mc:fish_nigiri_crappie",
            "result": "mc:fish_nigiri_crappie",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:crappie": 1
            }
    },
    "fish_nigiri_croaker": {
            "name": "mc:fish_nigiri_croaker",
            "result": "mc:fish_nigiri_croaker",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:croaker": 1
            }
    },
    "fish_nigiri_cusk": {
            "name": "mc:fish_nigiri_cusk",
            "result": "mc:fish_nigiri_cusk",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cusk": 1
            }
    },
    "fish_nigiri_dab": {
            "name": "mc:fish_nigiri_dab",
            "result": "mc:fish_nigiri_dab",
            "requiredLevel": 155,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dab": 1
            }
    },
    "fish_nigiri_dartfish": {
            "name": "mc:fish_nigiri_dartfish",
            "result": "mc:fish_nigiri_dartfish",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dartfish": 1
            }
    },
    "fish_nigiri_deepwater_cardinalfish": {
            "name": "mc:fish_nigiri_deepwater_cardinalfish",
            "result": "mc:fish_nigiri_deepwater_cardinalfish",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:deepwater_cardinalfish": 1
            }
    },
    "fish_nigiri_denticle_herring": {
            "name": "mc:fish_nigiri_denticle_herring",
            "result": "mc:fish_nigiri_denticle_herring",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:denticle_herring": 1
            }
    },
    "fish_nigiri_discus": {
            "name": "mc:fish_nigiri_discus",
            "result": "mc:fish_nigiri_discus",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:discus": 1
            }
    },
    "fish_nigiri_dolly_varden_trout": {
            "name": "mc:fish_nigiri_dolly_varden_trout",
            "result": "mc:fish_nigiri_dolly_varden_trout",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dolly_varden_trout": 1
            }
    },
    "fish_nigiri_dottyback": {
            "name": "mc:fish_nigiri_dottyback",
            "result": "mc:fish_nigiri_dottyback",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dottyback": 1
            }
    },
    "fish_nigiri_driftwood_catfish": {
            "name": "mc:fish_nigiri_driftwood_catfish",
            "result": "mc:fish_nigiri_driftwood_catfish",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:driftwood_catfish": 1
            }
    },
    "fish_nigiri_dusky_shark": {
            "name": "mc:fish_nigiri_dusky_shark",
            "result": "mc:fish_nigiri_dusky_shark",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dusky_shark": 1
            }
    },
    "fish_nigiri_eel": {
            "name": "mc:fish_nigiri_eel",
            "result": "mc:fish_nigiri_eel",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:eel": 1
            }
    },
    "fish_nigiri_elasmobranch": {
            "name": "mc:fish_nigiri_elasmobranch",
            "result": "mc:fish_nigiri_elasmobranch",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:elasmobranch": 1
            }
    },
    "fish_nigiri_elephant_fish": {
            "name": "mc:fish_nigiri_elephant_fish",
            "result": "mc:fish_nigiri_elephant_fish",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:elephant_fish": 1
            }
    },
    "fish_nigiri_emperor": {
            "name": "mc:fish_nigiri_emperor",
            "result": "mc:fish_nigiri_emperor",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:emperor": 1
            }
    },
    "fish_nigiri_eulachon": {
            "name": "mc:fish_nigiri_eulachon",
            "result": "mc:fish_nigiri_eulachon",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:eulachon": 1
            }
    },
    "fish_nigiri_european_perch": {
            "name": "mc:fish_nigiri_european_perch",
            "result": "mc:fish_nigiri_european_perch",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:european_perch": 1
            }
    },
    "fish_nigiri_fangtooth": {
            "name": "mc:fish_nigiri_fangtooth",
            "result": "mc:fish_nigiri_fangtooth",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:fangtooth": 1
            }
    },
    "fish_nigiri_finback_cat_shark": {
            "name": "mc:fish_nigiri_finback_cat_shark",
            "result": "mc:fish_nigiri_finback_cat_shark",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:finback_cat_shark": 1
            }
    },
    "fish_nigiri_flabby_whale_fish": {
            "name": "mc:fish_nigiri_flabby_whale_fish",
            "result": "mc:fish_nigiri_flabby_whale_fish",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:flabby_whale_fish": 1
            }
    },
    "fish_nigiri_flashlight_fish": {
            "name": "mc:fish_nigiri_flashlight_fish",
            "result": "mc:fish_nigiri_flashlight_fish",
            "requiredLevel": 156,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:flashlight_fish": 1
            }
    },
    "fish_nigiri_flounder": {
            "name": "mc:fish_nigiri_flounder",
            "result": "mc:fish_nigiri_flounder",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:flounder": 1
            }
    },
    "fish_nigiri_four_eyed_fish": {
            "name": "mc:fish_nigiri_four_eyed_fish",
            "result": "mc:fish_nigiri_four_eyed_fish",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:four_eyed_fish": 1
            }
    },
    "fish_nigiri_freshwater_shark": {
            "name": "mc:fish_nigiri_freshwater_shark",
            "result": "mc:fish_nigiri_freshwater_shark",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:freshwater_shark": 1
            }
    },
    "fish_nigiri_fusilier_fish": {
            "name": "mc:fish_nigiri_fusilier_fish",
            "result": "mc:fish_nigiri_fusilier_fish",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:fusilier_fish": 1
            }
    },
    "fish_nigiri_garibaldi": {
            "name": "mc:fish_nigiri_garibaldi",
            "result": "mc:fish_nigiri_garibaldi",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:garibaldi": 1
            }
    },
    "fish_nigiri_ghost_pipefish": {
            "name": "mc:fish_nigiri_ghost_pipefish",
            "result": "mc:fish_nigiri_ghost_pipefish",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:ghost_pipefish": 1
            }
    },
    "fish_nigiri_giant_sea_bass": {
            "name": "mc:fish_nigiri_giant_sea_bass",
            "result": "mc:fish_nigiri_giant_sea_bass",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:giant_sea_bass": 1
            }
    },
    "fish_nigiri_glass_catfish": {
            "name": "mc:fish_nigiri_glass_catfish",
            "result": "mc:fish_nigiri_glass_catfish",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:glass_catfish": 1
            }
    },
    "fish_nigiri_goblin_shark": {
            "name": "mc:fish_nigiri_goblin_shark",
            "result": "mc:fish_nigiri_goblin_shark",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:goblin_shark": 1
            }
    },
    "fish_nigiri_golden_trout": {
            "name": "mc:fish_nigiri_golden_trout",
            "result": "mc:fish_nigiri_golden_trout",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:golden_trout": 1
            }
    },
    "fish_nigiri_gopher_rockfish": {
            "name": "mc:fish_nigiri_gopher_rockfish",
            "result": "mc:fish_nigiri_gopher_rockfish",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:gopher_rockfish": 1
            }
    },
    "fish_nigiri_gray_reef_shark": {
            "name": "mc:fish_nigiri_gray_reef_shark",
            "result": "mc:fish_nigiri_gray_reef_shark",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:gray_reef_shark": 1
            }
    },
    "fish_nigiri_greeneye": {
            "name": "mc:fish_nigiri_greeneye",
            "result": "mc:fish_nigiri_greeneye",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:greeneye": 1
            }
    },
    "fish_nigiri_grunion": {
            "name": "mc:fish_nigiri_grunion",
            "result": "mc:fish_nigiri_grunion",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:grunion": 1
            }
    },
    "fish_nigiri_guitarfish": {
            "name": "mc:fish_nigiri_guitarfish",
            "result": "mc:fish_nigiri_guitarfish",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:guitarfish": 1
            }
    },
    "fish_nigiri_guppy": {
            "name": "mc:fish_nigiri_guppy",
            "result": "mc:fish_nigiri_guppy",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:guppy": 1
            }
    },
    "fish_nigiri_hake": {
            "name": "mc:fish_nigiri_hake",
            "result": "mc:fish_nigiri_hake",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:hake": 1
            }
    },
    "fish_nigiri_hamlet": {
            "name": "mc:fish_nigiri_hamlet",
            "result": "mc:fish_nigiri_hamlet",
            "requiredLevel": 157,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:hamlet": 1
            }
    },
    "fish_nigiri_harelip_sucker": {
            "name": "mc:fish_nigiri_harelip_sucker",
            "result": "mc:fish_nigiri_harelip_sucker",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:harelip_sucker": 1
            }
    },
    "fish_nigiri_herring_smelt": {
            "name": "mc:fish_nigiri_herring_smelt",
            "result": "mc:fish_nigiri_herring_smelt",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:herring_smelt": 1
            }
    },
    "fish_nigiri_horn_shark": {
            "name": "mc:fish_nigiri_horn_shark",
            "result": "mc:fish_nigiri_horn_shark",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:horn_shark": 1
            }
    },
    "fish_nigiri_huchen": {
            "name": "mc:fish_nigiri_huchen",
            "result": "mc:fish_nigiri_huchen",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:huchen": 1
            }
    },
    "fish_nigiri_ilish_hilsha": {
            "name": "mc:fish_nigiri_ilish_hilsha",
            "result": "mc:fish_nigiri_ilish_hilsha",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:ilish_hilsha": 1
            }
    },
    "fish_nigiri_jackfish": {
            "name": "mc:fish_nigiri_jackfish",
            "result": "mc:fish_nigiri_jackfish",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:jackfish": 1
            }
    },
    "fish_nigiri_jellynose_fish": {
            "name": "mc:fish_nigiri_jellynose_fish",
            "result": "mc:fish_nigiri_jellynose_fish",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:jellynose_fish": 1
            }
    },
    "fish_nigiri_king_salmon": {
            "name": "mc:fish_nigiri_king_salmon",
            "result": "mc:fish_nigiri_king_salmon",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:king_salmon": 1
            }
    },
    "fish_nigiri_lake_whitefish": {
            "name": "mc:fish_nigiri_lake_whitefish",
            "result": "mc:fish_nigiri_lake_whitefish",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:lake_whitefish": 1
            }
    },
    "fish_nigiri_ling": {
            "name": "mc:fish_nigiri_ling",
            "result": "mc:fish_nigiri_ling",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:ling": 1
            }
    },
    "fish_nigiri_long_finned_char": {
            "name": "mc:fish_nigiri_long_finned_char",
            "result": "mc:fish_nigiri_long_finned_char",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:long_finned_char": 1
            }
    },
    "fish_nigiri_loosejaw": {
            "name": "mc:fish_nigiri_loosejaw",
            "result": "mc:fish_nigiri_loosejaw",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:loosejaw": 1
            }
    },
    "fish_nigiri_madtom": {
            "name": "mc:fish_nigiri_madtom",
            "result": "mc:fish_nigiri_madtom",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:madtom": 1
            }
    },
    "fish_nigiri_marine_hatchetfish": {
            "name": "mc:fish_nigiri_marine_hatchetfish",
            "result": "mc:fish_nigiri_marine_hatchetfish",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:marine_hatchetfish": 1
            }
    },
    "fish_nigiri_milkfish": {
            "name": "mc:fish_nigiri_milkfish",
            "result": "mc:fish_nigiri_milkfish",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:milkfish": 1
            }
    },
    "fish_nigiri_mozambique_tilapia": {
            "name": "mc:fish_nigiri_mozambique_tilapia",
            "result": "mc:fish_nigiri_mozambique_tilapia",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:mozambique_tilapia": 1
            }
    },
    "fish_nigiri_muskellunge": {
            "name": "mc:fish_nigiri_muskellunge",
            "result": "mc:fish_nigiri_muskellunge",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:muskellunge": 1
            }
    },
    "fish_nigiri_needlefish": {
            "name": "mc:fish_nigiri_needlefish",
            "result": "mc:fish_nigiri_needlefish",
            "requiredLevel": 158,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:needlefish": 1
            }
    },
    "fish_nigiri_oilfish": {
            "name": "mc:fish_nigiri_oilfish",
            "result": "mc:fish_nigiri_oilfish",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:oilfish": 1
            }
    },
    "fish_nigiri_pacific_salmon": {
            "name": "mc:fish_nigiri_pacific_salmon",
            "result": "mc:fish_nigiri_pacific_salmon",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:pacific_salmon": 1
            }
    },
    "fish_nigiri_paradise_fish": {
            "name": "mc:fish_nigiri_paradise_fish",
            "result": "mc:fish_nigiri_paradise_fish",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:paradise_fish": 1
            }
    },
    "fish_nigiri_pencil_catfish": {
            "name": "mc:fish_nigiri_pencil_catfish",
            "result": "mc:fish_nigiri_pencil_catfish",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:pencil_catfish": 1
            }
    },
    "fish_nigiri_piranha": {
            "name": "mc:fish_nigiri_piranha",
            "result": "mc:fish_nigiri_piranha",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:piranha": 1
            }
    },
    "fish_nigiri_rainbow_trout": {
            "name": "mc:fish_nigiri_rainbow_trout",
            "result": "mc:fish_nigiri_rainbow_trout",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:rainbow_trout": 1
            }
    },
    "fish_nigiri_roosterfish": {
            "name": "mc:fish_nigiri_roosterfish",
            "result": "mc:fish_nigiri_roosterfish",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:roosterfish": 1
            }
    },
    "fish_nigiri_sailfish": {
            "name": "mc:fish_nigiri_sailfish",
            "result": "mc:fish_nigiri_sailfish",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sailfish": 1
            }
    },
    "fish_nigiri_salmon": {
            "name": "mc:fish_nigiri_salmon",
            "result": "mc:fish_nigiri_salmon",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "minecraft:salmon": 1
            }
    },
    "fish_nigiri_saury": {
            "name": "mc:fish_nigiri_saury",
            "result": "mc:fish_nigiri_saury",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:saury": 1
            }
    },
    "fish_nigiri_scorpionfish": {
            "name": "mc:fish_nigiri_scorpionfish",
            "result": "mc:fish_nigiri_scorpionfish",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:scorpionfish": 1
            }
    },
    "fish_nigiri_sea_lamprey": {
            "name": "mc:fish_nigiri_sea_lamprey",
            "result": "mc:fish_nigiri_sea_lamprey",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sea_lamprey": 1
            }
    },
    "fish_nigiri_shortnose_sucker": {
            "name": "mc:fish_nigiri_shortnose_sucker",
            "result": "mc:fish_nigiri_shortnose_sucker",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:shortnose_sucker": 1
            }
    },
    "fish_nigiri_slickhead": {
            "name": "mc:fish_nigiri_slickhead",
            "result": "mc:fish_nigiri_slickhead",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:slickhead": 1
            }
    },
    "fish_nigiri_snapper": {
            "name": "mc:fish_nigiri_snapper",
            "result": "mc:fish_nigiri_snapper",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:snapper": 1
            }
    },
    "fish_nigiri_spearfish": {
            "name": "mc:fish_nigiri_spearfish",
            "result": "mc:fish_nigiri_spearfish",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:spearfish": 1
            }
    },
    "fish_nigiri_sunfish": {
            "name": "mc:fish_nigiri_sunfish",
            "result": "mc:fish_nigiri_sunfish",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sunfish": 1
            }
    },
    "fish_nigiri_tarpon": {
            "name": "mc:fish_nigiri_tarpon",
            "result": "mc:fish_nigiri_tarpon",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:tarpon": 1
            }
    },
    "fish_nigiri_tilefish": {
            "name": "mc:fish_nigiri_tilefish",
            "result": "mc:fish_nigiri_tilefish",
            "requiredLevel": 159,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:tilefish": 1
            }
    },
    "fish_nigiri_airbreathing_catfish": {
            "name": "mc:fish_nigiri_airbreathing_catfish",
            "result": "mc:fish_nigiri_airbreathing_catfish",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:airbreathing_catfish": 1
            }
    },
    "fish_nigiri_alfonsino": {
            "name": "mc:fish_nigiri_alfonsino",
            "result": "mc:fish_nigiri_alfonsino",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:alfonsino": 1
            }
    },
    "fish_nigiri_american_sole": {
            "name": "mc:fish_nigiri_american_sole",
            "result": "mc:fish_nigiri_american_sole",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:american_sole": 1
            }
    },
    "fish_nigiri_angler": {
            "name": "mc:fish_nigiri_angler",
            "result": "mc:fish_nigiri_angler",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:angler": 1
            }
    },
    "fish_nigiri_antenna_codlet": {
            "name": "mc:fish_nigiri_antenna_codlet",
            "result": "mc:fish_nigiri_antenna_codlet",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:antenna_codlet": 1
            }
    },
    "fish_nigiri_armored_searobin": {
            "name": "mc:fish_nigiri_armored_searobin",
            "result": "mc:fish_nigiri_armored_searobin",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:armored_searobin": 1
            }
    },
    "fish_nigiri_arrowtooth_eel": {
            "name": "mc:fish_nigiri_arrowtooth_eel",
            "result": "mc:fish_nigiri_arrowtooth_eel",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:arrowtooth_eel": 1
            }
    },
    "fish_nigiri_atlantic_cod": {
            "name": "mc:fish_nigiri_atlantic_cod",
            "result": "mc:fish_nigiri_atlantic_cod",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:atlantic_cod": 1
            }
    },
    "fish_nigiri_atlantic_silverside": {
            "name": "mc:fish_nigiri_atlantic_silverside",
            "result": "mc:fish_nigiri_atlantic_silverside",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:atlantic_silverside": 1
            }
    },
    "fish_nigiri_australian_prowfish": {
            "name": "mc:fish_nigiri_australian_prowfish",
            "result": "mc:fish_nigiri_australian_prowfish",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:australian_prowfish": 1
            }
    },
    "fish_nigiri_bamboo_shark": {
            "name": "mc:fish_nigiri_bamboo_shark",
            "result": "mc:fish_nigiri_bamboo_shark",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bamboo_shark": 1
            }
    },
    "fish_nigiri_banjo_catfish": {
            "name": "mc:fish_nigiri_banjo_catfish",
            "result": "mc:fish_nigiri_banjo_catfish",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:banjo_catfish": 1
            }
    },
    "fish_nigiri_barbeled_houndshark": {
            "name": "mc:fish_nigiri_barbeled_houndshark",
            "result": "mc:fish_nigiri_barbeled_houndshark",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:barbeled_houndshark": 1
            }
    },
    "fish_nigiri_barred_danio": {
            "name": "mc:fish_nigiri_barred_danio",
            "result": "mc:fish_nigiri_barred_danio",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:barred_danio": 1
            }
    },
    "fish_nigiri_bat_ray": {
            "name": "mc:fish_nigiri_bat_ray",
            "result": "mc:fish_nigiri_bat_ray",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bat_ray": 1
            }
    },
    "fish_nigiri_wahoo": {
            "name": "mc:fish_nigiri_wahoo",
            "result": "mc:fish_nigiri_wahoo",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:wahoo": 1
            }
    },
    "fish_nigiri_wrasse": {
            "name": "mc:fish_nigiri_wrasse",
            "result": "mc:fish_nigiri_wrasse",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:wrasse": 1
            }
    },
    "fish_nigiri_yellowtail_amberjack": {
            "name": "mc:fish_nigiri_yellowtail_amberjack",
            "result": "mc:fish_nigiri_yellowtail_amberjack",
            "requiredLevel": 160,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:yellowtail_amberjack": 1
            }
    },
    "fish_nigiri_beardfish": {
            "name": "mc:fish_nigiri_beardfish",
            "result": "mc:fish_nigiri_beardfish",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:beardfish": 1
            }
    },
    "fish_nigiri_bicolor_goat_fish": {
            "name": "mc:fish_nigiri_bicolor_goat_fish",
            "result": "mc:fish_nigiri_bicolor_goat_fish",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bicolor_goat_fish": 1
            }
    },
    "fish_nigiri_bigmouth_buffalo": {
            "name": "mc:fish_nigiri_bigmouth_buffalo",
            "result": "mc:fish_nigiri_bigmouth_buffalo",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bigmouth_buffalo": 1
            }
    },
    "fish_nigiri_black_angelfish": {
            "name": "mc:fish_nigiri_black_angelfish",
            "result": "mc:fish_nigiri_black_angelfish",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:black_angelfish": 1
            }
    },
    "fish_nigiri_black_scabbardfish": {
            "name": "mc:fish_nigiri_black_scabbardfish",
            "result": "mc:fish_nigiri_black_scabbardfish",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:black_scabbardfish": 1
            }
    },
    "fish_nigiri_black_triggerfish": {
            "name": "mc:fish_nigiri_black_triggerfish",
            "result": "mc:fish_nigiri_black_triggerfish",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:black_triggerfish": 1
            }
    },
    "fish_nigiri_bleak": {
            "name": "mc:fish_nigiri_bleak",
            "result": "mc:fish_nigiri_bleak",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bleak": 1
            }
    },
    "fish_nigiri_blowfish": {
            "name": "mc:fish_nigiri_blowfish",
            "result": "mc:fish_nigiri_blowfish",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:blowfish": 1
            }
    },
    "fish_nigiri_blue_redstripe_danio": {
            "name": "mc:fish_nigiri_blue_redstripe_danio",
            "result": "mc:fish_nigiri_blue_redstripe_danio",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:blue_redstripe_danio": 1
            }
    },
    "fish_nigiri_bluefish": {
            "name": "mc:fish_nigiri_bluefish",
            "result": "mc:fish_nigiri_bluefish",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bluefish": 1
            }
    },
    "fish_nigiri_boarfish": {
            "name": "mc:fish_nigiri_boarfish",
            "result": "mc:fish_nigiri_boarfish",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:boarfish": 1
            }
    },
    "fish_nigiri_bonefish": {
            "name": "mc:fish_nigiri_bonefish",
            "result": "mc:fish_nigiri_bonefish",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bonefish": 1
            }
    },
    "fish_nigiri_bonytongue": {
            "name": "mc:fish_nigiri_bonytongue",
            "result": "mc:fish_nigiri_bonytongue",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bonytongue": 1
            }
    },
    "fish_nigiri_brill": {
            "name": "mc:fish_nigiri_brill",
            "result": "mc:fish_nigiri_brill",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:brill": 1
            }
    },
    "fish_nigiri_brook_lamprey": {
            "name": "mc:fish_nigiri_brook_lamprey",
            "result": "mc:fish_nigiri_brook_lamprey",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:brook_lamprey": 1
            }
    },
    "fish_nigiri_buffalo_fish": {
            "name": "mc:fish_nigiri_buffalo_fish",
            "result": "mc:fish_nigiri_buffalo_fish",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:buffalo_fish": 1
            }
    },
    "fish_nigiri_bumblebee_goby": {
            "name": "mc:fish_nigiri_bumblebee_goby",
            "result": "mc:fish_nigiri_bumblebee_goby",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bumblebee_goby": 1
            }
    },
    "fish_nigiri_butterfish": {
            "name": "mc:fish_nigiri_butterfish",
            "result": "mc:fish_nigiri_butterfish",
            "requiredLevel": 161,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:butterfish": 1
            }
    },
    "fish_nigiri_canary_rockfish": {
            "name": "mc:fish_nigiri_canary_rockfish",
            "result": "mc:fish_nigiri_canary_rockfish",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:canary_rockfish": 1
            }
    },
    "fish_nigiri_cardinalfish": {
            "name": "mc:fish_nigiri_cardinalfish",
            "result": "mc:fish_nigiri_cardinalfish",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cardinalfish": 1
            }
    },
    "fish_nigiri_catalufa": {
            "name": "mc:fish_nigiri_catalufa",
            "result": "mc:fish_nigiri_catalufa",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:catalufa": 1
            }
    },
    "fish_nigiri_central_mudminnow": {
            "name": "mc:fish_nigiri_central_mudminnow",
            "result": "mc:fish_nigiri_central_mudminnow",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:central_mudminnow": 1
            }
    },
    "fish_nigiri_charr": {
            "name": "mc:fish_nigiri_charr",
            "result": "mc:fish_nigiri_charr",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:charr": 1
            }
    },
    "fish_nigiri_chub": {
            "name": "mc:fish_nigiri_chub",
            "result": "mc:fish_nigiri_chub",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:chub": 1
            }
    },
    "fish_nigiri_clam": {
            "name": "mc:fish_nigiri_clam",
            "result": "mc:fish_nigiri_clam",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:clam": 1
            }
    },
    "fish_nigiri_clown_loach": {
            "name": "mc:fish_nigiri_clown_loach",
            "result": "mc:fish_nigiri_clown_loach",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:clown_loach": 1
            }
    },
    "fish_nigiri_codlet": {
            "name": "mc:fish_nigiri_codlet",
            "result": "mc:fish_nigiri_codlet",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:codlet": 1
            }
    },
    "fish_nigiri_coley": {
            "name": "mc:fish_nigiri_coley",
            "result": "mc:fish_nigiri_coley",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:coley": 1
            }
    },
    "fish_nigiri_combtail_gourami": {
            "name": "mc:fish_nigiri_combtail_gourami",
            "result": "mc:fish_nigiri_combtail_gourami",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:combtail_gourami": 1
            }
    },
    "fish_nigiri_convict_blenny": {
            "name": "mc:fish_nigiri_convict_blenny",
            "result": "mc:fish_nigiri_convict_blenny",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:convict_blenny": 1
            }
    },
    "fish_nigiri_cow_shark": {
            "name": "mc:fish_nigiri_cow_shark",
            "result": "mc:fish_nigiri_cow_shark",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cow_shark": 1
            }
    },
    "fish_nigiri_crayfish": {
            "name": "mc:fish_nigiri_crayfish",
            "result": "mc:fish_nigiri_crayfish",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:crayfish": 1
            }
    },
    "fish_nigiri_crocodile_icefish": {
            "name": "mc:fish_nigiri_crocodile_icefish",
            "result": "mc:fish_nigiri_crocodile_icefish",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:crocodile_icefish": 1
            }
    },
    "fish_nigiri_cusk_eel": {
            "name": "mc:fish_nigiri_cusk_eel",
            "result": "mc:fish_nigiri_cusk_eel",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cusk_eel": 1
            }
    },
    "fish_nigiri_dace": {
            "name": "mc:fish_nigiri_dace",
            "result": "mc:fish_nigiri_dace",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dace": 1
            }
    },
    "fish_nigiri_dealfish": {
            "name": "mc:fish_nigiri_dealfish",
            "result": "mc:fish_nigiri_dealfish",
            "requiredLevel": 162,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dealfish": 1
            }
    },
    "fish_nigiri_deepwater_flathead": {
            "name": "mc:fish_nigiri_deepwater_flathead",
            "result": "mc:fish_nigiri_deepwater_flathead",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:deepwater_flathead": 1
            }
    },
    "fish_nigiri_desert_pupfish": {
            "name": "mc:fish_nigiri_desert_pupfish",
            "result": "mc:fish_nigiri_desert_pupfish",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:desert_pupfish": 1
            }
    },
    "fish_nigiri_dogfish": {
            "name": "mc:fish_nigiri_dogfish",
            "result": "mc:fish_nigiri_dogfish",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dogfish": 1
            }
    },
    "fish_nigiri_dolphin_fish": {
            "name": "mc:fish_nigiri_dolphin_fish",
            "result": "mc:fish_nigiri_dolphin_fish",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dolphin_fish": 1
            }
    },
    "fish_nigiri_dragon_goby": {
            "name": "mc:fish_nigiri_dragon_goby",
            "result": "mc:fish_nigiri_dragon_goby",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dragon_goby": 1
            }
    },
    "fish_nigiri_drum": {
            "name": "mc:fish_nigiri_drum",
            "result": "mc:fish_nigiri_drum",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:drum": 1
            }
    },
    "fish_nigiri_dwarf_gourami": {
            "name": "mc:fish_nigiri_dwarf_gourami",
            "result": "mc:fish_nigiri_dwarf_gourami",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dwarf_gourami": 1
            }
    },
    "fish_nigiri_eel_cod": {
            "name": "mc:fish_nigiri_eel_cod",
            "result": "mc:fish_nigiri_eel_cod",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:eel_cod": 1
            }
    },
    "fish_nigiri_electric_catfish": {
            "name": "mc:fish_nigiri_electric_catfish",
            "result": "mc:fish_nigiri_electric_catfish",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:electric_catfish": 1
            }
    },
    "fish_nigiri_elephantnose_fish": {
            "name": "mc:fish_nigiri_elephantnose_fish",
            "result": "mc:fish_nigiri_elephantnose_fish",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:elephantnose_fish": 1
            }
    },
    "fish_nigiri_emperor_angelfish": {
            "name": "mc:fish_nigiri_emperor_angelfish",
            "result": "mc:fish_nigiri_emperor_angelfish",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:emperor_angelfish": 1
            }
    },
    "fish_nigiri_european_chub": {
            "name": "mc:fish_nigiri_european_chub",
            "result": "mc:fish_nigiri_european_chub",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:european_chub": 1
            }
    },
    "fish_nigiri_false_brotula": {
            "name": "mc:fish_nigiri_false_brotula",
            "result": "mc:fish_nigiri_false_brotula",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:false_brotula": 1
            }
    },
    "fish_nigiri_fathead_sculpin": {
            "name": "mc:fish_nigiri_fathead_sculpin",
            "result": "mc:fish_nigiri_fathead_sculpin",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:fathead_sculpin": 1
            }
    },
    "fish_nigiri_fingerfish": {
            "name": "mc:fish_nigiri_fingerfish",
            "result": "mc:fish_nigiri_fingerfish",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:fingerfish": 1
            }
    },
    "fish_nigiri_flagblenny": {
            "name": "mc:fish_nigiri_flagblenny",
            "result": "mc:fish_nigiri_flagblenny",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:flagblenny": 1
            }
    },
    "fish_nigiri_flatfish": {
            "name": "mc:fish_nigiri_flatfish",
            "result": "mc:fish_nigiri_flatfish",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:flatfish": 1
            }
    },
    "fish_nigiri_flying_fish": {
            "name": "mc:fish_nigiri_flying_fish",
            "result": "mc:fish_nigiri_flying_fish",
            "requiredLevel": 163,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:flying_fish": 1
            }
    },
    "fish_nigiri_french_angelfish": {
            "name": "mc:fish_nigiri_french_angelfish",
            "result": "mc:fish_nigiri_french_angelfish",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:french_angelfish": 1
            }
    },
    "fish_nigiri_frigate_mackerel": {
            "name": "mc:fish_nigiri_frigate_mackerel",
            "result": "mc:fish_nigiri_frigate_mackerel",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:frigate_mackerel": 1
            }
    },
    "fish_nigiri_galjoen_fish": {
            "name": "mc:fish_nigiri_galjoen_fish",
            "result": "mc:fish_nigiri_galjoen_fish",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:galjoen_fish": 1
            }
    },
    "fish_nigiri_garpike": {
            "name": "mc:fish_nigiri_garpike",
            "result": "mc:fish_nigiri_garpike",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:garpike": 1
            }
    },
    "fish_nigiri_ghost_shark": {
            "name": "mc:fish_nigiri_ghost_shark",
            "result": "mc:fish_nigiri_ghost_shark",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:ghost_shark": 1
            }
    },
    "fish_nigiri_giant_squid": {
            "name": "mc:fish_nigiri_giant_squid",
            "result": "mc:fish_nigiri_giant_squid",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:giant_squid": 1
            }
    },
    "fish_nigiri_glass_knifefish": {
            "name": "mc:fish_nigiri_glass_knifefish",
            "result": "mc:fish_nigiri_glass_knifefish",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:glass_knifefish": 1
            }
    },
    "fish_nigiri_goby": {
            "name": "mc:fish_nigiri_goby",
            "result": "mc:fish_nigiri_goby",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:goby": 1
            }
    },
    "fish_nigiri_goldeye": {
            "name": "mc:fish_nigiri_goldeye",
            "result": "mc:fish_nigiri_goldeye",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:goldeye": 1
            }
    },
    "fish_nigiri_gourami": {
            "name": "mc:fish_nigiri_gourami",
            "result": "mc:fish_nigiri_gourami",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:gourami": 1
            }
    },
    "fish_nigiri_grayling": {
            "name": "mc:fish_nigiri_grayling",
            "result": "mc:fish_nigiri_grayling",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:grayling": 1
            }
    },
    "fish_nigiri_greenling": {
            "name": "mc:fish_nigiri_greenling",
            "result": "mc:fish_nigiri_greenling",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:greenling": 1
            }
    },
    "fish_nigiri_grunt": {
            "name": "mc:fish_nigiri_grunt",
            "result": "mc:fish_nigiri_grunt",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:grunt": 1
            }
    },
    "fish_nigiri_gulf_menhaden": {
            "name": "mc:fish_nigiri_gulf_menhaden",
            "result": "mc:fish_nigiri_gulf_menhaden",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:gulf_menhaden": 1
            }
    },
    "fish_nigiri_gurnard": {
            "name": "mc:fish_nigiri_gurnard",
            "result": "mc:fish_nigiri_gurnard",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:gurnard": 1
            }
    },
    "fish_nigiri_halfbeak": {
            "name": "mc:fish_nigiri_halfbeak",
            "result": "mc:fish_nigiri_halfbeak",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:halfbeak": 1
            }
    },
    "fish_nigiri_hammerhead_shark": {
            "name": "mc:fish_nigiri_hammerhead_shark",
            "result": "mc:fish_nigiri_hammerhead_shark",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:hammerhead_shark": 1
            }
    },
    "fish_nigiri_hatchetfish": {
            "name": "mc:fish_nigiri_hatchetfish",
            "result": "mc:fish_nigiri_hatchetfish",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:hatchetfish": 1
            }
    },
    "fish_nigiri_hickory_shad": {
            "name": "mc:fish_nigiri_hickory_shad",
            "result": "mc:fish_nigiri_hickory_shad",
            "requiredLevel": 164,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:hickory_shad": 1
            }
    },
    "fish_nigiri_horse_mackerel": {
            "name": "mc:fish_nigiri_horse_mackerel",
            "result": "mc:fish_nigiri_horse_mackerel",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:horse_mackerel": 1
            }
    },
    "fish_nigiri_humuhumunukunukuapua_a": {
            "name": "mc:fish_nigiri_humuhumunukunukuapua_a",
            "result": "mc:fish_nigiri_humuhumunukunukuapua_a",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:humuhumunukunukuapua_a": 1
            }
    },
    "fish_nigiri_inanga": {
            "name": "mc:fish_nigiri_inanga",
            "result": "mc:fish_nigiri_inanga",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:inanga": 1
            }
    },
    "fish_nigiri_japanese_eel": {
            "name": "mc:fish_nigiri_japanese_eel",
            "result": "mc:fish_nigiri_japanese_eel",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:japanese_eel": 1
            }
    },
    "fish_nigiri_jewel_tetra": {
            "name": "mc:fish_nigiri_jewel_tetra",
            "result": "mc:fish_nigiri_jewel_tetra",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:jewel_tetra": 1
            }
    },
    "fish_nigiri_kingfish": {
            "name": "mc:fish_nigiri_kingfish",
            "result": "mc:fish_nigiri_kingfish",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:kingfish": 1
            }
    },
    "fish_nigiri_lamprey": {
            "name": "mc:fish_nigiri_lamprey",
            "result": "mc:fish_nigiri_lamprey",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:lamprey": 1
            }
    },
    "fish_nigiri_lionfish": {
            "name": "mc:fish_nigiri_lionfish",
            "result": "mc:fish_nigiri_lionfish",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:lionfish": 1
            }
    },
    "fish_nigiri_long_whiskered_catfish": {
            "name": "mc:fish_nigiri_long_whiskered_catfish",
            "result": "mc:fish_nigiri_long_whiskered_catfish",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:long_whiskered_catfish": 1
            }
    },
    "fish_nigiri_lost_river_sucker": {
            "name": "mc:fish_nigiri_lost_river_sucker",
            "result": "mc:fish_nigiri_lost_river_sucker",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:lost_river_sucker": 1
            }
    },
    "fish_nigiri_mahi_mahi": {
            "name": "mc:fish_nigiri_mahi_mahi",
            "result": "mc:fish_nigiri_mahi_mahi",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:mahi_mahi": 1
            }
    },
    "fish_nigiri_marlin": {
            "name": "mc:fish_nigiri_marlin",
            "result": "mc:fish_nigiri_marlin",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:marlin": 1
            }
    },
    "fish_nigiri_modoc_sucker": {
            "name": "mc:fish_nigiri_modoc_sucker",
            "result": "mc:fish_nigiri_modoc_sucker",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:modoc_sucker": 1
            }
    },
    "fish_nigiri_mud_catfish": {
            "name": "mc:fish_nigiri_mud_catfish",
            "result": "mc:fish_nigiri_mud_catfish",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:mud_catfish": 1
            }
    },
    "fish_nigiri_muskie": {
            "name": "mc:fish_nigiri_muskie",
            "result": "mc:fish_nigiri_muskie",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:muskie": 1
            }
    },
    "fish_nigiri_new_world_rivuline": {
            "name": "mc:fish_nigiri_new_world_rivuline",
            "result": "mc:fish_nigiri_new_world_rivuline",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:new_world_rivuline": 1
            }
    },
    "fish_nigiri_old_world_knifefish": {
            "name": "mc:fish_nigiri_old_world_knifefish",
            "result": "mc:fish_nigiri_old_world_knifefish",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:old_world_knifefish": 1
            }
    },
    "fish_nigiri_pacific_trout": {
            "name": "mc:fish_nigiri_pacific_trout",
            "result": "mc:fish_nigiri_pacific_trout",
            "requiredLevel": 165,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:pacific_trout": 1
            }
    },
    "fish_nigiri_parasitic_catfish": {
            "name": "mc:fish_nigiri_parasitic_catfish",
            "result": "mc:fish_nigiri_parasitic_catfish",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:parasitic_catfish": 1
            }
    },
    "fish_nigiri_peppered_corydoras": {
            "name": "mc:fish_nigiri_peppered_corydoras",
            "result": "mc:fish_nigiri_peppered_corydoras",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:peppered_corydoras": 1
            }
    },
    "fish_nigiri_pleco": {
            "name": "mc:fish_nigiri_pleco",
            "result": "mc:fish_nigiri_pleco",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:pleco": 1
            }
    },
    "fish_nigiri_rattail": {
            "name": "mc:fish_nigiri_rattail",
            "result": "mc:fish_nigiri_rattail",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:rattail": 1
            }
    },
    "fish_nigiri_ropefish": {
            "name": "mc:fish_nigiri_ropefish",
            "result": "mc:fish_nigiri_ropefish",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:ropefish": 1
            }
    },
    "fish_nigiri_sand_knifefish": {
            "name": "mc:fish_nigiri_sand_knifefish",
            "result": "mc:fish_nigiri_sand_knifefish",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sand_knifefish": 1
            }
    },
    "fish_nigiri_sawfish": {
            "name": "mc:fish_nigiri_sawfish",
            "result": "mc:fish_nigiri_sawfish",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sawfish": 1
            }
    },
    "fish_nigiri_sea_bass": {
            "name": "mc:fish_nigiri_sea_bass",
            "result": "mc:fish_nigiri_sea_bass",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sea_bass": 1
            }
    },
    "fish_nigiri_sea_snail": {
            "name": "mc:fish_nigiri_sea_snail",
            "result": "mc:fish_nigiri_sea_snail",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sea_snail": 1
            }
    },
    "fish_nigiri_shovelnose_sturgeon": {
            "name": "mc:fish_nigiri_shovelnose_sturgeon",
            "result": "mc:fish_nigiri_shovelnose_sturgeon",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:shovelnose_sturgeon": 1
            }
    },
    "fish_nigiri_slimy_mackerel": {
            "name": "mc:fish_nigiri_slimy_mackerel",
            "result": "mc:fish_nigiri_slimy_mackerel",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:slimy_mackerel": 1
            }
    },
    "fish_nigiri_snook": {
            "name": "mc:fish_nigiri_snook",
            "result": "mc:fish_nigiri_snook",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:snook": 1
            }
    },
    "fish_nigiri_spiny_dwarf_catfish": {
            "name": "mc:fish_nigiri_spiny_dwarf_catfish",
            "result": "mc:fish_nigiri_spiny_dwarf_catfish",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:spiny_dwarf_catfish": 1
            }
    },
    "fish_nigiri_surgeonfish": {
            "name": "mc:fish_nigiri_surgeonfish",
            "result": "mc:fish_nigiri_surgeonfish",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:surgeonfish": 1
            }
    },
    "fish_nigiri_tench": {
            "name": "mc:fish_nigiri_tench",
            "result": "mc:fish_nigiri_tench",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:tench": 1
            }
    },
    "fish_nigiri_triggerfish": {
            "name": "mc:fish_nigiri_triggerfish",
            "result": "mc:fish_nigiri_triggerfish",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:triggerfish": 1
            }
    },
    "fish_nigiri_tropical_fish": {
            "name": "mc:fish_nigiri_tropical_fish",
            "result": "mc:fish_nigiri_tropical_fish",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "minecraft:tropical_fish": 1
            }
    },
    "fish_nigiri_walleye": {
            "name": "mc:fish_nigiri_walleye",
            "result": "mc:fish_nigiri_walleye",
            "requiredLevel": 166,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:walleye": 1
            }
    },
    "fish_nigiri_airsac_catfish": {
            "name": "mc:fish_nigiri_airsac_catfish",
            "result": "mc:fish_nigiri_airsac_catfish",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:airsac_catfish": 1
            }
    },
    "fish_nigiri_algae_eater": {
            "name": "mc:fish_nigiri_algae_eater",
            "result": "mc:fish_nigiri_algae_eater",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:algae_eater": 1
            }
    },
    "fish_nigiri_amur_pike": {
            "name": "mc:fish_nigiri_amur_pike",
            "result": "mc:fish_nigiri_amur_pike",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:amur_pike": 1
            }
    },
    "fish_nigiri_angler_catfish": {
            "name": "mc:fish_nigiri_angler_catfish",
            "result": "mc:fish_nigiri_angler_catfish",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:angler_catfish": 1
            }
    },
    "fish_nigiri_arapaima": {
            "name": "mc:fish_nigiri_arapaima",
            "result": "mc:fish_nigiri_arapaima",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:arapaima": 1
            }
    },
    "fish_nigiri_armorhead": {
            "name": "mc:fish_nigiri_armorhead",
            "result": "mc:fish_nigiri_armorhead",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:armorhead": 1
            }
    },
    "fish_nigiri_asian_carp": {
            "name": "mc:fish_nigiri_asian_carp",
            "result": "mc:fish_nigiri_asian_carp",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:asian_carp": 1
            }
    },
    "fish_nigiri_atlantic_herring": {
            "name": "mc:fish_nigiri_atlantic_herring",
            "result": "mc:fish_nigiri_atlantic_herring",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:atlantic_herring": 1
            }
    },
    "fish_nigiri_australasian_salmon": {
            "name": "mc:fish_nigiri_australasian_salmon",
            "result": "mc:fish_nigiri_australasian_salmon",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:australasian_salmon": 1
            }
    },
    "fish_nigiri_ayu": {
            "name": "mc:fish_nigiri_ayu",
            "result": "mc:fish_nigiri_ayu",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:ayu": 1
            }
    },
    "fish_nigiri_banded_killifish": {
            "name": "mc:fish_nigiri_banded_killifish",
            "result": "mc:fish_nigiri_banded_killifish",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:banded_killifish": 1
            }
    },
    "fish_nigiri_barb": {
            "name": "mc:fish_nigiri_barb",
            "result": "mc:fish_nigiri_barb",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:barb": 1
            }
    },
    "fish_nigiri_barfish": {
            "name": "mc:fish_nigiri_barfish",
            "result": "mc:fish_nigiri_barfish",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:barfish": 1
            }
    },
    "fish_nigiri_barreleye": {
            "name": "mc:fish_nigiri_barreleye",
            "result": "mc:fish_nigiri_barreleye",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:barreleye": 1
            }
    },
    "fish_nigiri_batfish": {
            "name": "mc:fish_nigiri_batfish",
            "result": "mc:fish_nigiri_batfish",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:batfish": 1
            }
    },
    "fish_nigiri_beluga_sturgeon": {
            "name": "mc:fish_nigiri_beluga_sturgeon",
            "result": "mc:fish_nigiri_beluga_sturgeon",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:beluga_sturgeon": 1
            }
    },
    "fish_nigiri_yamame_trout": {
            "name": "mc:fish_nigiri_yamame_trout",
            "result": "mc:fish_nigiri_yamame_trout",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:yamame_trout": 1
            }
    },
    "fish_nigiri_yellowtail_barracuda": {
            "name": "mc:fish_nigiri_yellowtail_barracuda",
            "result": "mc:fish_nigiri_yellowtail_barracuda",
            "requiredLevel": 167,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:yellowtail_barracuda": 1
            }
    },
    "fish_nigiri_bigeye": {
            "name": "mc:fish_nigiri_bigeye",
            "result": "mc:fish_nigiri_bigeye",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bigeye": 1
            }
    },
    "fish_nigiri_bigscale": {
            "name": "mc:fish_nigiri_bigscale",
            "result": "mc:fish_nigiri_bigscale",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bigscale": 1
            }
    },
    "fish_nigiri_black_bass": {
            "name": "mc:fish_nigiri_black_bass",
            "result": "mc:fish_nigiri_black_bass",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:black_bass": 1
            }
    },
    "fish_nigiri_black_scalyfin": {
            "name": "mc:fish_nigiri_black_scalyfin",
            "result": "mc:fish_nigiri_black_scalyfin",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:black_scalyfin": 1
            }
    },
    "fish_nigiri_blackchin": {
            "name": "mc:fish_nigiri_blackchin",
            "result": "mc:fish_nigiri_blackchin",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:blackchin": 1
            }
    },
    "fish_nigiri_blenny": {
            "name": "mc:fish_nigiri_blenny",
            "result": "mc:fish_nigiri_blenny",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:blenny": 1
            }
    },
    "fish_nigiri_blue_catfish": {
            "name": "mc:fish_nigiri_blue_catfish",
            "result": "mc:fish_nigiri_blue_catfish",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:blue_catfish": 1
            }
    },
    "fish_nigiri_blue_shark": {
            "name": "mc:fish_nigiri_blue_shark",
            "result": "mc:fish_nigiri_blue_shark",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:blue_shark": 1
            }
    },
    "fish_nigiri_bluegill": {
            "name": "mc:fish_nigiri_bluegill",
            "result": "mc:fish_nigiri_bluegill",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bluegill": 1
            }
    },
    "fish_nigiri_bobtail_snipe_eel": {
            "name": "mc:fish_nigiri_bobtail_snipe_eel",
            "result": "mc:fish_nigiri_bobtail_snipe_eel",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bobtail_snipe_eel": 1
            }
    },
    "fish_nigiri_bonito": {
            "name": "mc:fish_nigiri_bonito",
            "result": "mc:fish_nigiri_bonito",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bonito": 1
            }
    },
    "fish_nigiri_bowfin": {
            "name": "mc:fish_nigiri_bowfin",
            "result": "mc:fish_nigiri_bowfin",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bowfin": 1
            }
    },
    "fish_nigiri_bristlemouth": {
            "name": "mc:fish_nigiri_bristlemouth",
            "result": "mc:fish_nigiri_bristlemouth",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bristlemouth": 1
            }
    },
    "fish_nigiri_brook_stickleback": {
            "name": "mc:fish_nigiri_brook_stickleback",
            "result": "mc:fish_nigiri_brook_stickleback",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:brook_stickleback": 1
            }
    },
    "fish_nigiri_bull_shark": {
            "name": "mc:fish_nigiri_bull_shark",
            "result": "mc:fish_nigiri_bull_shark",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:bull_shark": 1
            }
    },
    "fish_nigiri_burbot": {
            "name": "mc:fish_nigiri_burbot",
            "result": "mc:fish_nigiri_burbot",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:burbot": 1
            }
    },
    "fish_nigiri_butterfly_ray": {
            "name": "mc:fish_nigiri_butterfly_ray",
            "result": "mc:fish_nigiri_butterfly_ray",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:butterfly_ray": 1
            }
    },
    "fish_nigiri_candiru": {
            "name": "mc:fish_nigiri_candiru",
            "result": "mc:fish_nigiri_candiru",
            "requiredLevel": 168,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:candiru": 1
            }
    },
    "fish_nigiri_carp": {
            "name": "mc:fish_nigiri_carp",
            "result": "mc:fish_nigiri_carp",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:carp": 1
            }
    },
    "fish_nigiri_catfish": {
            "name": "mc:fish_nigiri_catfish",
            "result": "mc:fish_nigiri_catfish",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:catfish": 1
            }
    },
    "fish_nigiri_chain_pickerel": {
            "name": "mc:fish_nigiri_chain_pickerel",
            "result": "mc:fish_nigiri_chain_pickerel",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:chain_pickerel": 1
            }
    },
    "fish_nigiri_cherry_salmon": {
            "name": "mc:fish_nigiri_cherry_salmon",
            "result": "mc:fish_nigiri_cherry_salmon",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cherry_salmon": 1
            }
    },
    "fish_nigiri_chubsucker": {
            "name": "mc:fish_nigiri_chubsucker",
            "result": "mc:fish_nigiri_chubsucker",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:chubsucker": 1
            }
    },
    "fish_nigiri_climbing_catfish": {
            "name": "mc:fish_nigiri_climbing_catfish",
            "result": "mc:fish_nigiri_climbing_catfish",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:climbing_catfish": 1
            }
    },
    "fish_nigiri_clown_triggerfish": {
            "name": "mc:fish_nigiri_clown_triggerfish",
            "result": "mc:fish_nigiri_clown_triggerfish",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:clown_triggerfish": 1
            }
    },
    "fish_nigiri_codling": {
            "name": "mc:fish_nigiri_codling",
            "result": "mc:fish_nigiri_codling",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:codling": 1
            }
    },
    "fish_nigiri_collared_carpetshark": {
            "name": "mc:fish_nigiri_collared_carpetshark",
            "result": "mc:fish_nigiri_collared_carpetshark",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:collared_carpetshark": 1
            }
    },
    "fish_nigiri_combtooth_blenny": {
            "name": "mc:fish_nigiri_combtooth_blenny",
            "result": "mc:fish_nigiri_combtooth_blenny",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:combtooth_blenny": 1
            }
    },
    "fish_nigiri_convict_cichlid": {
            "name": "mc:fish_nigiri_convict_cichlid",
            "result": "mc:fish_nigiri_convict_cichlid",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:convict_cichlid": 1
            }
    },
    "fish_nigiri_cowfish": {
            "name": "mc:fish_nigiri_cowfish",
            "result": "mc:fish_nigiri_cowfish",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cowfish": 1
            }
    },
    "fish_nigiri_creek_chub": {
            "name": "mc:fish_nigiri_creek_chub",
            "result": "mc:fish_nigiri_creek_chub",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:creek_chub": 1
            }
    },
    "fish_nigiri_crocodile_shark": {
            "name": "mc:fish_nigiri_crocodile_shark",
            "result": "mc:fish_nigiri_crocodile_shark",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:crocodile_shark": 1
            }
    },
    "fish_nigiri_cutlassfish": {
            "name": "mc:fish_nigiri_cutlassfish",
            "result": "mc:fish_nigiri_cutlassfish",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:cutlassfish": 1
            }
    },
    "fish_nigiri_daggertooth_pike_conger": {
            "name": "mc:fish_nigiri_daggertooth_pike_conger",
            "result": "mc:fish_nigiri_daggertooth_pike_conger",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:daggertooth_pike_conger": 1
            }
    },
    "fish_nigiri_death_valley_pupfish": {
            "name": "mc:fish_nigiri_death_valley_pupfish",
            "result": "mc:fish_nigiri_death_valley_pupfish",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:death_valley_pupfish": 1
            }
    },
    "fish_nigiri_deepwater_stingray": {
            "name": "mc:fish_nigiri_deepwater_stingray",
            "result": "mc:fish_nigiri_deepwater_stingray",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:deepwater_stingray": 1
            }
    },
    "fish_nigiri_devario": {
            "name": "mc:fish_nigiri_devario",
            "result": "mc:fish_nigiri_devario",
            "requiredLevel": 169,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:devario": 1
            }
    },
    "fish_nigiri_dogfish_shark": {
            "name": "mc:fish_nigiri_dogfish_shark",
            "result": "mc:fish_nigiri_dogfish_shark",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dogfish_shark": 1
            }
    },
    "fish_nigiri_dorab_wolf_herring": {
            "name": "mc:fish_nigiri_dorab_wolf_herring",
            "result": "mc:fish_nigiri_dorab_wolf_herring",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dorab_wolf_herring": 1
            }
    },
    "fish_nigiri_dragonet": {
            "name": "mc:fish_nigiri_dragonet",
            "result": "mc:fish_nigiri_dragonet",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dragonet": 1
            }
    },
    "fish_nigiri_duckbill": {
            "name": "mc:fish_nigiri_duckbill",
            "result": "mc:fish_nigiri_duckbill",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:duckbill": 1
            }
    },
    "fish_nigiri_dwarf_loach": {
            "name": "mc:fish_nigiri_dwarf_loach",
            "result": "mc:fish_nigiri_dwarf_loach",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:dwarf_loach": 1
            }
    },
    "fish_nigiri_eel_goby": {
            "name": "mc:fish_nigiri_eel_goby",
            "result": "mc:fish_nigiri_eel_goby",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:eel_goby": 1
            }
    },
    "fish_nigiri_electric_eel": {
            "name": "mc:fish_nigiri_electric_eel",
            "result": "mc:fish_nigiri_electric_eel",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:electric_eel": 1
            }
    },
    "fish_nigiri_elver": {
            "name": "mc:fish_nigiri_elver",
            "result": "mc:fish_nigiri_elver",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:elver": 1
            }
    },
    "fish_nigiri_emperor_bream": {
            "name": "mc:fish_nigiri_emperor_bream",
            "result": "mc:fish_nigiri_emperor_bream",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:emperor_bream": 1
            }
    },
    "fish_nigiri_european_eel": {
            "name": "mc:fish_nigiri_european_eel",
            "result": "mc:fish_nigiri_european_eel",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:european_eel": 1
            }
    },
    "fish_nigiri_false_cat_shark": {
            "name": "mc:fish_nigiri_false_cat_shark",
            "result": "mc:fish_nigiri_false_cat_shark",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:false_cat_shark": 1
            }
    },
    "fish_nigiri_featherback": {
            "name": "mc:fish_nigiri_featherback",
            "result": "mc:fish_nigiri_featherback",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:featherback": 1
            }
    },
    "fish_nigiri_fire_bar_danio": {
            "name": "mc:fish_nigiri_fire_bar_danio",
            "result": "mc:fish_nigiri_fire_bar_danio",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:fire_bar_danio": 1
            }
    },
    "fish_nigiri_flagfin": {
            "name": "mc:fish_nigiri_flagfin",
            "result": "mc:fish_nigiri_flagfin",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:flagfin": 1
            }
    },
    "fish_nigiri_flathead": {
            "name": "mc:fish_nigiri_flathead",
            "result": "mc:fish_nigiri_flathead",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:flathead": 1
            }
    },
    "fish_nigiri_flying_gurnard": {
            "name": "mc:fish_nigiri_flying_gurnard",
            "result": "mc:fish_nigiri_flying_gurnard",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:flying_gurnard": 1
            }
    },
    "fish_nigiri_freshwater_eel": {
            "name": "mc:fish_nigiri_freshwater_eel",
            "result": "mc:fish_nigiri_freshwater_eel",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:freshwater_eel": 1
            }
    },
    "fish_nigiri_frilled_shark": {
            "name": "mc:fish_nigiri_frilled_shark",
            "result": "mc:fish_nigiri_frilled_shark",
            "requiredLevel": 170,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:frilled_shark": 1
            }
    },
    "fish_nigiri_ganges_shark": {
            "name": "mc:fish_nigiri_ganges_shark",
            "result": "mc:fish_nigiri_ganges_shark",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:ganges_shark": 1
            }
    },
    "fish_nigiri_ghost_fish": {
            "name": "mc:fish_nigiri_ghost_fish",
            "result": "mc:fish_nigiri_ghost_fish",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:ghost_fish": 1
            }
    },
    "fish_nigiri_ghoul": {
            "name": "mc:fish_nigiri_ghoul",
            "result": "mc:fish_nigiri_ghoul",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:ghoul": 1
            }
    },
    "fish_nigiri_gibberfish": {
            "name": "mc:fish_nigiri_gibberfish",
            "result": "mc:fish_nigiri_gibberfish",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:gibberfish": 1
            }
    },
    "fish_nigiri_glassfish": {
            "name": "mc:fish_nigiri_glassfish",
            "result": "mc:fish_nigiri_glassfish",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:glassfish": 1
            }
    },
    "fish_nigiri_golden_dojo": {
            "name": "mc:fish_nigiri_golden_dojo",
            "result": "mc:fish_nigiri_golden_dojo",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:golden_dojo": 1
            }
    },
    "fish_nigiri_goldfish": {
            "name": "mc:fish_nigiri_goldfish",
            "result": "mc:fish_nigiri_goldfish",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:goldfish": 1
            }
    },
    "fish_nigiri_grass_carp": {
            "name": "mc:fish_nigiri_grass_carp",
            "result": "mc:fish_nigiri_grass_carp",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:grass_carp": 1
            }
    },
    "fish_nigiri_great_white_shark": {
            "name": "mc:fish_nigiri_great_white_shark",
            "result": "mc:fish_nigiri_great_white_shark",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:great_white_shark": 1
            }
    },
    "fish_nigiri_grenadier": {
            "name": "mc:fish_nigiri_grenadier",
            "result": "mc:fish_nigiri_grenadier",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:grenadier": 1
            }
    },
    "fish_nigiri_grunt_sculpin": {
            "name": "mc:fish_nigiri_grunt_sculpin",
            "result": "mc:fish_nigiri_grunt_sculpin",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:grunt_sculpin": 1
            }
    },
    "fish_nigiri_gulper": {
            "name": "mc:fish_nigiri_gulper",
            "result": "mc:fish_nigiri_gulper",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:gulper": 1
            }
    },
    "fish_nigiri_haddock": {
            "name": "mc:fish_nigiri_haddock",
            "result": "mc:fish_nigiri_haddock",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:haddock": 1
            }
    },
    "fish_nigiri_halfmoon": {
            "name": "mc:fish_nigiri_halfmoon",
            "result": "mc:fish_nigiri_halfmoon",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:halfmoon": 1
            }
    },
    "fish_nigiri_hammerjaw": {
            "name": "mc:fish_nigiri_hammerjaw",
            "result": "mc:fish_nigiri_hammerjaw",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:hammerjaw": 1
            }
    },
    "fish_nigiri_hawkfish": {
            "name": "mc:fish_nigiri_hawkfish",
            "result": "mc:fish_nigiri_hawkfish",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:hawkfish": 1
            }
    },
    "fish_nigiri_hillstream_loach": {
            "name": "mc:fish_nigiri_hillstream_loach",
            "result": "mc:fish_nigiri_hillstream_loach",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:hillstream_loach": 1
            }
    },
    "fish_nigiri_horsefish": {
            "name": "mc:fish_nigiri_horsefish",
            "result": "mc:fish_nigiri_horsefish",
            "requiredLevel": 171,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:horsefish": 1
            }
    },
    "fish_nigiri_hussar": {
            "name": "mc:fish_nigiri_hussar",
            "result": "mc:fish_nigiri_hussar",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:hussar": 1
            }
    },
    "fish_nigiri_inconnu": {
            "name": "mc:fish_nigiri_inconnu",
            "result": "mc:fish_nigiri_inconnu",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:inconnu": 1
            }
    },
    "fish_nigiri_javelin": {
            "name": "mc:fish_nigiri_javelin",
            "result": "mc:fish_nigiri_javelin",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:javelin": 1
            }
    },
    "fish_nigiri_jewelfish": {
            "name": "mc:fish_nigiri_jewelfish",
            "result": "mc:fish_nigiri_jewelfish",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:jewelfish": 1
            }
    },
    "fish_nigiri_knifefish": {
            "name": "mc:fish_nigiri_knifefish",
            "result": "mc:fish_nigiri_knifefish",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:knifefish": 1
            }
    },
    "fish_nigiri_lanternfish": {
            "name": "mc:fish_nigiri_lanternfish",
            "result": "mc:fish_nigiri_lanternfish",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:lanternfish": 1
            }
    },
    "fish_nigiri_loach": {
            "name": "mc:fish_nigiri_loach",
            "result": "mc:fish_nigiri_loach",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:loach": 1
            }
    },
    "fish_nigiri_longfin_dragonfish": {
            "name": "mc:fish_nigiri_longfin_dragonfish",
            "result": "mc:fish_nigiri_longfin_dragonfish",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:longfin_dragonfish": 1
            }
    },
    "fish_nigiri_loweye_catfish": {
            "name": "mc:fish_nigiri_loweye_catfish",
            "result": "mc:fish_nigiri_loweye_catfish",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:loweye_catfish": 1
            }
    },
    "fish_nigiri_manefish": {
            "name": "mc:fish_nigiri_manefish",
            "result": "mc:fish_nigiri_manefish",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:manefish": 1
            }
    },
    "fish_nigiri_masu_salmon": {
            "name": "mc:fish_nigiri_masu_salmon",
            "result": "mc:fish_nigiri_masu_salmon",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:masu_salmon": 1
            }
    },
    "fish_nigiri_mooneye": {
            "name": "mc:fish_nigiri_mooneye",
            "result": "mc:fish_nigiri_mooneye",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:mooneye": 1
            }
    },
    "fish_nigiri_mudskipper": {
            "name": "mc:fish_nigiri_mudskipper",
            "result": "mc:fish_nigiri_mudskipper",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:mudskipper": 1
            }
    },
    "fish_nigiri_mussel": {
            "name": "mc:fish_nigiri_mussel",
            "result": "mc:fish_nigiri_mussel",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:mussel": 1
            }
    },
    "fish_nigiri_north_american_freshwater_catfish": {
            "name": "mc:fish_nigiri_north_american_freshwater_catfish",
            "result": "mc:fish_nigiri_north_american_freshwater_catfish",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:north_american_freshwater_catfish": 1
            }
    },
    "fish_nigiri_opah": {
            "name": "mc:fish_nigiri_opah",
            "result": "mc:fish_nigiri_opah",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:opah": 1
            }
    },
    "fish_nigiri_pacific_viperfish": {
            "name": "mc:fish_nigiri_pacific_viperfish",
            "result": "mc:fish_nigiri_pacific_viperfish",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:pacific_viperfish": 1
            }
    },
    "fish_nigiri_parrotfish": {
            "name": "mc:fish_nigiri_parrotfish",
            "result": "mc:fish_nigiri_parrotfish",
            "requiredLevel": 172,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:parrotfish": 1
            }
    },
    "fish_nigiri_perch": {
            "name": "mc:fish_nigiri_perch",
            "result": "mc:fish_nigiri_perch",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:perch": 1
            }
    },
    "fish_nigiri_pollock": {
            "name": "mc:fish_nigiri_pollock",
            "result": "mc:fish_nigiri_pollock",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:pollock": 1
            }
    },
    "fish_nigiri_pufferfish": {
            "name": "mc:fish_nigiri_pufferfish",
            "result": "mc:fish_nigiri_pufferfish",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "minecraft:pufferfish": 1
            }
    },
    "fish_nigiri_remora": {
            "name": "mc:fish_nigiri_remora",
            "result": "mc:fish_nigiri_remora",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:remora": 1
            }
    },
    "fish_nigiri_rudd": {
            "name": "mc:fish_nigiri_rudd",
            "result": "mc:fish_nigiri_rudd",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:rudd": 1
            }
    },
    "fish_nigiri_sand_lance": {
            "name": "mc:fish_nigiri_sand_lance",
            "result": "mc:fish_nigiri_sand_lance",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sand_lance": 1
            }
    },
    "fish_nigiri_scallop": {
            "name": "mc:fish_nigiri_scallop",
            "result": "mc:fish_nigiri_scallop",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:scallop": 1
            }
    },
    "fish_nigiri_sea_catfish": {
            "name": "mc:fish_nigiri_sea_catfish",
            "result": "mc:fish_nigiri_sea_catfish",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sea_catfish": 1
            }
    },
    "fish_nigiri_sea_urchin": {
            "name": "mc:fish_nigiri_sea_urchin",
            "result": "mc:fish_nigiri_sea_urchin",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sea_urchin": 1
            }
    },
    "fish_nigiri_shrimp": {
            "name": "mc:fish_nigiri_shrimp",
            "result": "mc:fish_nigiri_shrimp",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:shrimp": 1
            }
    },
    "fish_nigiri_smallmouth_bass": {
            "name": "mc:fish_nigiri_smallmouth_bass",
            "result": "mc:fish_nigiri_smallmouth_bass",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:smallmouth_bass": 1
            }
    },
    "fish_nigiri_sockeye_salmon": {
            "name": "mc:fish_nigiri_sockeye_salmon",
            "result": "mc:fish_nigiri_sockeye_salmon",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sockeye_salmon": 1
            }
    },
    "fish_nigiri_starfish": {
            "name": "mc:fish_nigiri_starfish",
            "result": "mc:fish_nigiri_starfish",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:starfish": 1
            }
    },
    "fish_nigiri_sweetfish": {
            "name": "mc:fish_nigiri_sweetfish",
            "result": "mc:fish_nigiri_sweetfish",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:sweetfish": 1
            }
    },
    "fish_nigiri_tiger_shark": {
            "name": "mc:fish_nigiri_tiger_shark",
            "result": "mc:fish_nigiri_tiger_shark",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:tiger_shark": 1
            }
    },
    "fish_nigiri_tripletail": {
            "name": "mc:fish_nigiri_tripletail",
            "result": "mc:fish_nigiri_tripletail",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:tripletail": 1
            }
    },
    "fish_nigiri_warty_angler": {
            "name": "mc:fish_nigiri_warty_angler",
            "result": "mc:fish_nigiri_warty_angler",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:warty_angler": 1
            }
    },
    "fish_nigiri_yellow_jack": {
            "name": "mc:fish_nigiri_yellow_jack",
            "result": "mc:fish_nigiri_yellow_jack",
            "requiredLevel": 173,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:yellow_jack": 1
            }
    },
    "fish_nigiri_yellowtail_horse_mackerel": {
            "name": "mc:fish_nigiri_yellowtail_horse_mackerel",
            "result": "mc:fish_nigiri_yellowtail_horse_mackerel",
            "requiredLevel": 174,
            "ingredients": {
                    "mc:cooked_rice_vinegared": 1,
                    "mc:yellowtail_horse_mackerel": 1
            }
    }
    // Generated food expansion end
};
