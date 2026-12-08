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
    "cheese": {
        name: "mc:cheese",
        result: [{ id: "mc:cheese", count: 3 }, { id: "minecraft:bucket", count: 1 }],
        requiredLevel: 100,
        ingredients: { "mc:cheese_bucket": 1 },
    },
    "cut_raw_squid": {
        name: "mc:cut_raw_squid",
        result: "mc:cut_raw_squid",
        requiredLevel: 100,
        ingredients: { "mc:squid": 1 },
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
    // Food catalog start
    "chicken_thigh": {
        "name": "mc:chicken_thigh",
        "result": {
            "id": "mc:chicken_thigh",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:chicken": 1
        }
    },
    "chicken_breast": {
        "name": "mc:chicken_breast",
        "result": {
            "id": "mc:chicken_breast",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:chicken": 1
        }
    },
    "chicken_wing": {
        "name": "mc:chicken_wing",
        "result": {
            "id": "mc:chicken_wing",
            "count": 3
        },
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:chicken": 1
        }
    },
    "chicken_minced": {
        "name": "mc:chicken_minced",
        "result": "mc:chicken_minced",
        "requiredLevel": 12,
        "ingredients": {
            "mc:chicken_breast": 1
        }
    },
    "pork_minced": {
        "name": "mc:pork_minced",
        "result": "mc:pork_minced",
        "requiredLevel": 1,
        "ingredients": {
            "mc:pork_shoulder_loin": 1
        }
    },
    "pork_thin_slices": {
        "name": "mc:pork_thin_slices",
        "result": {
            "id": "mc:pork_thin_slices",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:pork_loin": 1
        }
    },
    "beef_thin_slices": {
        "name": "mc:beef_thin_slices",
        "result": {
            "id": "mc:beef_thin_slices",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:beef_loin": 1
        }
    },
    "beef_short_rib": {
        "name": "mc:beef_short_rib",
        "result": "mc:beef_short_rib",
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:beef": 1
        }
    },
    "beef_tongue": {
        "name": "mc:beef_tongue",
        "result": "mc:beef_tongue",
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:beef": 2
        }
    },
    "liver": {
        "name": "mc:liver",
        "result": "mc:liver",
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:porkchop": 2
        }
    },
    "lamb": {
        "name": "mc:lamb",
        "result": {
            "id": "mc:lamb",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:mutton": 1
        }
    },
    "okara": {
        "name": "mc:okara",
        "result": "mc:okara",
        "requiredLevel": 1,
        "ingredients": {
            "mc:soybeans": 1
        }
    },
    "shirataki": {
        "name": "mc:shirataki",
        "result": "mc:shirataki",
        "requiredLevel": 12,
        "ingredients": {
            "mc:konnyaku": 1
        }
    },
    "wakame": {
        "name": "mc:wakame",
        "result": {
            "id": "mc:wakame",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:kelp": 2
        }
    },
    "salmon_roe": {
        "name": "mc:salmon_roe",
        "result": "mc:salmon_roe",
        "requiredLevel": 23,
        "ingredients": {
            "minecraft:salmon": 2,
            "mc:syoyu": 1
        }
    },
    "white_fish_fillet__mc_aholehole": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:aholehole": 1
        }
    },
    "white_fish_fillet__mc_alaska_blackfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:alaska_blackfish": 1
        }
    },
    "white_fish_fillet__mc_albacore": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:albacore": 1
        }
    },
    "white_fish_fillet__mc_alewife": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:alewife": 1
        }
    },
    "white_fish_fillet__mc_alfonsino": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:alfonsino": 1
        }
    },
    "white_fish_fillet__mc_alligatorfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:alligatorfish": 1
        }
    },
    "white_fish_fillet__mc_american_sole": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:american_sole": 1
        }
    },
    "white_fish_fillet__mc_angler": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:angler": 1
        }
    },
    "white_fish_fillet__mc_anglerfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:anglerfish": 1
        }
    },
    "white_fish_fillet__mc_antarctic_cod": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:antarctic_cod": 1
        }
    },
    "white_fish_fillet__mc_antarctic_icefish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:antarctic_icefish": 1
        }
    },
    "white_fish_fillet__mc_antenna_codlet": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:antenna_codlet": 1
        }
    },
    "white_fish_fillet__mc_armored_gurnard": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:armored_gurnard": 1
        }
    },
    "white_fish_fillet__mc_armored_searobin": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:armored_searobin": 1
        }
    },
    "white_fish_fillet__mc_armorhead": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:armorhead": 1
        }
    },
    "white_fish_fillet__mc_arrowtooth_eel": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:arrowtooth_eel": 1
        }
    },
    "white_fish_fillet__mc_atlantic_cod": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:atlantic_cod": 1
        }
    },
    "white_fish_fillet__mc_atlantic_salmon": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:atlantic_salmon": 1
        }
    },
    "white_fish_fillet__mc_atlantic_sharpnose_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:atlantic_sharpnose_shark": 1
        }
    },
    "white_fish_fillet__mc_australasian_salmon": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:australasian_salmon": 1
        }
    },
    "white_fish_fillet__mc_australian_prowfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:australian_prowfish": 1
        }
    },
    "white_fish_fillet__mc_ayu": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:ayu": 1
        }
    },
    "white_fish_fillet__mc_baikal_oilfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:baikal_oilfish": 1
        }
    },
    "white_fish_fillet__mc_bala_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bala_shark": 1
        }
    },
    "white_fish_fillet__mc_ballan_wrasse": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:ballan_wrasse": 1
        }
    },
    "white_fish_fillet__mc_bamboo_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bamboo_shark": 1
        }
    },
    "white_fish_fillet__mc_bandfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bandfish": 1
        }
    },
    "white_fish_fillet__mc_banjo": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:banjo": 1
        }
    },
    "white_fish_fillet__mc_barfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:barfish": 1
        }
    },
    "white_fish_fillet__mc_barracuda": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:barracuda": 1
        }
    },
    "white_fish_fillet__mc_barracudina": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:barracudina": 1
        }
    },
    "white_fish_fillet__mc_beachsalmon": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:beachsalmon": 1
        }
    },
    "white_fish_fillet__mc_beaked_salmon": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:beaked_salmon": 1
        }
    },
    "white_fish_fillet__mc_beaked_sandfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:beaked_sandfish": 1
        }
    },
    "white_fish_fillet__mc_beardfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:beardfish": 1
        }
    },
    "white_fish_fillet__mc_bicolor_goat_fish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bicolor_goat_fish": 1
        }
    },
    "white_fish_fillet__mc_bigeye": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bigeye": 1
        }
    },
    "white_fish_fillet__mc_bigeye_squaretail": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bigeye_squaretail": 1
        }
    },
    "white_fish_fillet__mc_bigscale": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bigscale": 1
        }
    },
    "white_fish_fillet__mc_bitterling": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bitterling": 1
        }
    },
    "white_fish_fillet__mc_black_scabbardfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:black_scabbardfish": 1
        }
    },
    "white_fish_fillet__mc_black_scalyfin": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:black_scalyfin": 1
        }
    },
    "white_fish_fillet__mc_black_sea_bass": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:black_sea_bass": 1
        }
    },
    "white_fish_fillet__mc_black_triggerfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:black_triggerfish": 1
        }
    },
    "white_fish_fillet__mc_blackfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blackfish": 1
        }
    },
    "white_fish_fillet__mc_blacktip_reef_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blacktip_reef_shark": 1
        }
    },
    "white_fish_fillet__mc_blenny": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blenny": 1
        }
    },
    "white_fish_fillet__mc_blind_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blind_shark": 1
        }
    },
    "white_fish_fillet__mc_blowfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blowfish": 1
        }
    },
    "white_fish_fillet__mc_blue_eye_trevalla": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blue_eye_trevalla": 1
        }
    },
    "white_fish_fillet__mc_blue_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blue_shark": 1
        }
    },
    "white_fish_fillet__mc_blue_triggerfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blue_triggerfish": 1
        }
    },
    "white_fish_fillet__mc_blue_whiting": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blue_whiting": 1
        }
    },
    "white_fish_fillet__mc_boafish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:boafish": 1
        }
    },
    "white_fish_fillet__mc_boarfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:boarfish": 1
        }
    },
    "white_fish_fillet__mc_bobtail_snipe_eel": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bobtail_snipe_eel": 1
        }
    },
    "white_fish_fillet__mc_bocaccio": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bocaccio": 1
        }
    },
    "white_fish_fillet__mc_boga": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:boga": 1
        }
    },
    "white_fish_fillet__mc_bombay_duck": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bombay_duck": 1
        }
    },
    "white_fish_fillet__mc_bonefish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bonefish": 1
        }
    },
    "white_fish_fillet__mc_bonnethead_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bonnethead_shark": 1
        }
    },
    "white_fish_fillet__mc_bonnetmouth": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bonnetmouth": 1
        }
    },
    "white_fish_fillet__mc_bonytongue": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bonytongue": 1
        }
    },
    "white_fish_fillet__mc_bramble_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bramble_shark": 1
        }
    },
    "white_fish_fillet__mc_brill": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:brill": 1
        }
    },
    "white_fish_fillet__mc_broadband_dogfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:broadband_dogfish": 1
        }
    },
    "white_fish_fillet__mc_brotula": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:brotula": 1
        }
    },
    "white_fish_fillet__mc_bull_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bull_shark": 1
        }
    },
    "white_fish_fillet__mc_buri": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:buri": 1
        }
    },
    "white_fish_fillet__mc_burrowing_goby": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:burrowing_goby": 1
        }
    },
    "white_fish_fillet__mc_butterfly_ray": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:butterfly_ray": 1
        }
    },
    "white_fish_fillet__mc_california_halibut": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:california_halibut": 1
        }
    },
    "white_fish_fillet__mc_canary_rockfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:canary_rockfish": 1
        }
    },
    "white_fish_fillet__mc_cardinalfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cardinalfish": 1
        }
    },
    "white_fish_fillet__mc_cat_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cat_shark": 1
        }
    },
    "white_fish_fillet__mc_catalufa": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:catalufa": 1
        }
    },
    "white_fish_fillet__mc_channel_bass": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:channel_bass": 1
        }
    },
    "white_fish_fillet__mc_cherry_salmon": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cherry_salmon": 1
        }
    },
    "white_fish_fillet__mc_chimaera": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:chimaera": 1
        }
    },
    "white_fish_fillet__mc_chinook_salmon": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:chinook_salmon": 1
        }
    },
    "white_fish_fillet__mc_chum_salmon": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:chum_salmon": 1
        }
    },
    "white_fish_fillet__mc_cichlid": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cichlid": 1
        }
    },
    "white_fish_fillet__mc_clingfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:clingfish": 1
        }
    },
    "white_fish_fillet__mc_cobbler": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cobbler": 1
        }
    },
    "white_fish_fillet__mc_cobia": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cobia": 1
        }
    },
    "white_fish_fillet__mc_codlet": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:codlet": 1
        }
    },
    "white_fish_fillet__mc_codling": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:codling": 1
        }
    },
    "white_fish_fillet__mc_coho_salmon": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:coho_salmon": 1
        }
    },
    "white_fish_fillet__mc_coley": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:coley": 1
        }
    },
    "white_fish_fillet__mc_collared_dogfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:collared_dogfish": 1
        }
    },
    "white_fish_fillet__mc_combfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:combfish": 1
        }
    },
    "white_fish_fillet__mc_combtooth_blenny": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:combtooth_blenny": 1
        }
    },
    "white_fish_fillet__mc_conger_eel": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:conger_eel": 1
        }
    },
    "white_fish_fillet__mc_convict_blenny": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:convict_blenny": 1
        }
    },
    "white_fish_fillet__mc_cornetfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cornetfish": 1
        }
    },
    "white_fish_fillet__mc_cow_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cow_shark": 1
        }
    },
    "white_fish_fillet__mc_cownose_ray": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cownose_ray": 1
        }
    },
    "white_fish_fillet__mc_crestfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:crestfish": 1
        }
    },
    "white_fish_fillet__mc_crevice_kelpfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:crevice_kelpfish": 1
        }
    },
    "white_fish_fillet__mc_croaker": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:croaker": 1
        }
    },
    "white_fish_fillet__mc_crocodile_icefish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:crocodile_icefish": 1
        }
    },
    "white_fish_fillet__mc_crocodile_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:crocodile_shark": 1
        }
    },
    "white_fish_fillet__mc_cuckoo_wrasse": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cuckoo_wrasse": 1
        }
    },
    "white_fish_fillet__mc_cusk": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cusk": 1
        }
    },
    "white_fish_fillet__mc_cusk_eel": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cusk_eel": 1
        }
    },
    "white_fish_fillet__mc_cutlassfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cutlassfish": 1
        }
    },
    "white_fish_fillet__mc_cutthroat_eel": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cutthroat_eel": 1
        }
    },
    "white_fish_fillet__mc_dab": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dab": 1
        }
    },
    "white_fish_fillet__mc_dartfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dartfish": 1
        }
    },
    "white_fish_fillet__mc_dealfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dealfish": 1
        }
    },
    "white_fish_fillet__mc_deep_sea_eel": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:deep_sea_eel": 1
        }
    },
    "white_fish_fillet__mc_deepwater_cardinalfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:deepwater_cardinalfish": 1
        }
    },
    "white_fish_fillet__mc_deepwater_flathead": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:deepwater_flathead": 1
        }
    },
    "white_fish_fillet__mc_deepwater_stingray": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:deepwater_stingray": 1
        }
    },
    "white_fish_fillet__mc_demoiselle": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:demoiselle": 1
        }
    },
    "white_fish_fillet__mc_dhufish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dhufish": 1
        }
    },
    "white_fish_fillet__mc_dogfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dogfish": 1
        }
    },
    "white_fish_fillet__mc_dogfish_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dogfish_shark": 1
        }
    },
    "white_fish_fillet__mc_dolphin_fish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dolphin_fish": 1
        }
    },
    "white_fish_fillet__mc_dorado": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dorado": 1
        }
    },
    "white_fish_fillet__mc_dory": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dory": 1
        }
    },
    "white_fish_fillet__mc_dragon_goby": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dragon_goby": 1
        }
    },
    "white_fish_fillet__mc_dragonet": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dragonet": 1
        }
    },
    "white_fish_fillet__mc_driftfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:driftfish": 1
        }
    },
    "white_fish_fillet__mc_drum": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:drum": 1
        }
    },
    "white_fish_fillet__mc_duckbill": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:duckbill": 1
        }
    },
    "white_fish_fillet__mc_duckbill_eel": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:duckbill_eel": 1
        }
    },
    "white_fish_fillet__mc_dusky_grouper": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dusky_grouper": 1
        }
    },
    "white_fish_fillet__mc_dusky_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dusky_shark": 1
        }
    },
    "white_fish_fillet__mc_eagle_ray": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:eagle_ray": 1
        }
    },
    "white_fish_fillet__mc_earthworm_eel": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:earthworm_eel": 1
        }
    },
    "white_fish_fillet__mc_eel": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:eel": 1
        }
    },
    "white_fish_fillet__mc_eel_cod": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:eel_cod": 1
        }
    },
    "white_fish_fillet__mc_eel_goby": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:eel_goby": 1
        }
    },
    "white_fish_fillet__mc_eelpout": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:eelpout": 1
        }
    },
    "white_fish_fillet__mc_elasmobranch": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:elasmobranch": 1
        }
    },
    "white_fish_fillet__mc_elephant_fish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:elephant_fish": 1
        }
    },
    "white_fish_fillet__mc_ember_parrotfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:ember_parrotfish": 1
        }
    },
    "white_fish_fillet__mc_emperor": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:emperor": 1
        }
    },
    "white_fish_fillet__mc_escolar": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:escolar": 1
        }
    },
    "white_fish_fillet__mc_eucla_cod": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:eucla_cod": 1
        }
    },
    "white_fish_fillet__mc_european_eel": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:european_eel": 1
        }
    },
    "white_fish_fillet__mc_european_flounder": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:european_flounder": 1
        }
    },
    "white_fish_fillet__mc_false_brotula": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:false_brotula": 1
        }
    },
    "white_fish_fillet__mc_false_cat_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:false_cat_shark": 1
        }
    },
    "white_fish_fillet__mc_false_moray": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:false_moray": 1
        }
    },
    "white_fish_fillet__mc_fathead_sculpin": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:fathead_sculpin": 1
        }
    },
    "white_fish_fillet__mc_featherback": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:featherback": 1
        }
    },
    "white_fish_fillet__mc_fierasfer": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:fierasfer": 1
        }
    },
    "white_fish_fillet__mc_filefish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:filefish": 1
        }
    },
    "white_fish_fillet__mc_finback_cat_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:finback_cat_shark": 1
        }
    },
    "white_fish_fillet__mc_fingerfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:fingerfish": 1
        }
    },
    "white_fish_fillet__mc_flagblenny": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:flagblenny": 1
        }
    },
    "white_fish_fillet__mc_flagfin": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:flagfin": 1
        }
    },
    "white_fish_fillet__mc_flagfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:flagfish": 1
        }
    },
    "white_fish_fillet__mc_flagtail": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:flagtail": 1
        }
    },
    "white_fish_fillet__mc_flatfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:flatfish": 1
        }
    },
    "white_fish_fillet__mc_flathead": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:flathead": 1
        }
    },
    "white_fish_fillet__mc_flier": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:flier": 1
        }
    },
    "white_fish_fillet__mc_flounder": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:flounder": 1
        }
    },
    "white_fish_fillet__mc_flying_gurnard": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:flying_gurnard": 1
        }
    },
    "white_fish_fillet__mc_forehead_brooder": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:forehead_brooder": 1
        }
    },
    "white_fish_fillet__mc_freshwater_eel": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:freshwater_eel": 1
        }
    },
    "white_fish_fillet__mc_freshwater_goby": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:freshwater_goby": 1
        }
    },
    "white_fish_fillet__mc_freshwater_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:freshwater_shark": 1
        }
    },
    "white_fish_fillet__mc_frogfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:frogfish": 1
        }
    },
    "white_fish_fillet__mc_fusilier_fish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:fusilier_fish": 1
        }
    },
    "white_fish_fillet__mc_galjoen_fish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:galjoen_fish": 1
        }
    },
    "white_fish_fillet__mc_ganges_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:ganges_shark": 1
        }
    },
    "white_fish_fillet__mc_ghost_fish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:ghost_fish": 1
        }
    },
    "white_fish_fillet__mc_ghost_flathead": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:ghost_flathead": 1
        }
    },
    "white_fish_fillet__mc_ghost_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:ghost_shark": 1
        }
    },
    "white_fish_fillet__mc_giant_sea_bass": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:giant_sea_bass": 1
        }
    },
    "white_fish_fillet__mc_gibberfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:gibberfish": 1
        }
    },
    "white_fish_fillet__mc_goatfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:goatfish": 1
        }
    },
    "white_fish_fillet__mc_goby": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:goby": 1
        }
    },
    "white_fish_fillet__mc_goosefish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:goosefish": 1
        }
    },
    "white_fish_fillet__mc_gopher_rockfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:gopher_rockfish": 1
        }
    },
    "white_fish_fillet__mc_graveldiver": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:graveldiver": 1
        }
    },
    "white_fish_fillet__mc_gray_mullet": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:gray_mullet": 1
        }
    },
    "white_fish_fillet__mc_gray_reef_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:gray_reef_shark": 1
        }
    },
    "white_fish_fillet__mc_greeneye": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:greeneye": 1
        }
    },
    "white_fish_fillet__mc_greenling": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:greenling": 1
        }
    },
    "white_fish_fillet__mc_grenadier": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:grenadier": 1
        }
    },
    "white_fish_fillet__mc_ground_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:ground_shark": 1
        }
    },
    "white_fish_fillet__mc_grouper": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:grouper": 1
        }
    },
    "white_fish_fillet__mc_grunion": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:grunion": 1
        }
    },
    "white_fish_fillet__mc_grunt": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:grunt": 1
        }
    },
    "white_fish_fillet__mc_grunt_sculpin": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:grunt_sculpin": 1
        }
    },
    "white_fish_fillet__mc_grunter": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:grunter": 1
        }
    },
    "white_fish_fillet__mc_guitarfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:guitarfish": 1
        }
    },
    "white_fish_fillet__mc_gunnel": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:gunnel": 1
        }
    },
    "white_fish_fillet__mc_gurnard": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:gurnard": 1
        }
    },
    "white_fish_fillet__mc_haddock": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:haddock": 1
        }
    },
    "white_fish_fillet__mc_hagfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:hagfish": 1
        }
    },
    "white_fish_fillet__mc_hairtail": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:hairtail": 1
        }
    },
    "white_fish_fillet__mc_hake": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:hake": 1
        }
    },
    "white_fish_fillet__mc_halfmoon": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:halfmoon": 1
        }
    },
    "white_fish_fillet__mc_halibut": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:halibut": 1
        }
    },
    "white_fish_fillet__mc_halosaur": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:halosaur": 1
        }
    },
    "white_fish_fillet__mc_hamlet": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:hamlet": 1
        }
    },
    "white_fish_fillet__mc_hammerhead_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:hammerhead_shark": 1
        }
    },
    "white_fish_fillet__mc_hammerjaw": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:hammerjaw": 1
        }
    },
    "white_fish_fillet__mc_hoki": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:hoki": 1
        }
    },
    "white_fish_fillet__mc_horn_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:horn_shark": 1
        }
    },
    "white_fish_fillet__mc_horsefish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:horsefish": 1
        }
    },
    "white_fish_fillet__mc_houndshark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:houndshark": 1
        }
    },
    "white_fish_fillet__mc_hussar": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:hussar": 1
        }
    },
    "white_fish_fillet__mc_icefish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:icefish": 1
        }
    },
    "white_fish_fillet__mc_japanese_eel": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:japanese_eel": 1
        }
    },
    "white_fish_fillet__mc_javelin": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:javelin": 1
        }
    },
    "white_fish_fillet__mc_jawfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:jawfish": 1
        }
    },
    "white_fish_fillet__mc_jellynose_fish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:jellynose_fish": 1
        }
    },
    "white_fish_fillet__mc_john_dory": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:john_dory": 1
        }
    },
    "white_fish_fillet__mc_king_of_the_salmon": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:king_of_the_salmon": 1
        }
    },
    "white_fish_fillet__mc_king_salmon": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:king_salmon": 1
        }
    },
    "white_fish_fillet__mc_ling": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:ling": 1
        }
    },
    "white_fish_fillet__mc_mahi_mahi": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:mahi_mahi": 1
        }
    },
    "white_fish_fillet__mc_manefish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:manefish": 1
        }
    },
    "white_fish_fillet__mc_masu_salmon": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:masu_salmon": 1
        }
    },
    "white_fish_fillet__mc_moray_eel": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:moray_eel": 1
        }
    },
    "white_fish_fillet__mc_mudskipper": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:mudskipper": 1
        }
    },
    "white_fish_fillet__mc_mullet": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:mullet": 1
        }
    },
    "white_fish_fillet__mc_mummichog": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:mummichog": 1
        }
    },
    "white_fish_fillet__mc_new_world_rivuline": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:new_world_rivuline": 1
        }
    },
    "white_fish_fillet__mc_oarfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:oarfish": 1
        }
    },
    "white_fish_fillet__mc_oilfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:oilfish": 1
        }
    },
    "white_fish_fillet__mc_pacific_salmon": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:pacific_salmon": 1
        }
    },
    "white_fish_fillet__mc_parrotfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:parrotfish": 1
        }
    },
    "white_fish_fillet__mc_pollock": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:pollock": 1
        }
    },
    "white_fish_fillet__mc_rattail": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:rattail": 1
        }
    },
    "white_fish_fillet__mc_remora": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:remora": 1
        }
    },
    "white_fish_fillet__mc_rockfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:rockfish": 1
        }
    },
    "white_fish_fillet__mc_roosterfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:roosterfish": 1
        }
    },
    "white_fish_fillet__mc_ruffe": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:ruffe": 1
        }
    },
    "white_fish_fillet__mc_sand_lance": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:sand_lance": 1
        }
    },
    "white_fish_fillet__mc_scat": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:scat": 1
        }
    },
    "white_fish_fillet__mc_scorpionfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:scorpionfish": 1
        }
    },
    "white_fish_fillet__mc_sea_bass": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:sea_bass": 1
        }
    },
    "white_fish_fillet__mc_sea_catfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:sea_catfish": 1
        }
    },
    "white_fish_fillet__mc_searobin": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:searobin": 1
        }
    },
    "white_fish_fillet__mc_skilfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:skilfish": 1
        }
    },
    "white_fish_fillet__mc_slickhead": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:slickhead": 1
        }
    },
    "white_fish_fillet__mc_snapper": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:snapper": 1
        }
    },
    "white_fish_fillet__mc_sockeye_salmon": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:sockeye_salmon": 1
        }
    },
    "white_fish_fillet__mc_stingray": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:stingray": 1
        }
    },
    "white_fish_fillet__mc_sunfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:sunfish": 1
        }
    },
    "white_fish_fillet__mc_surgeonfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:surgeonfish": 1
        }
    },
    "white_fish_fillet__mc_sweetfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:sweetfish": 1
        }
    },
    "white_fish_fillet__mc_tai": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:tai": 1
        }
    },
    "white_fish_fillet__mc_tarpon": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:tarpon": 1
        }
    },
    "white_fish_fillet__mc_tiger_shark": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:tiger_shark": 1
        }
    },
    "white_fish_fillet__mc_tigerfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:tigerfish": 1
        }
    },
    "white_fish_fillet__mc_tilefish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:tilefish": 1
        }
    },
    "white_fish_fillet__mc_triggerfish": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:triggerfish": 1
        }
    },
    "white_fish_fillet__mc_tripletail": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:tripletail": 1
        }
    },
    "white_fish_fillet__mc_wrasse": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:wrasse": 1
        }
    },
    "white_fish_fillet__mc_yellowtail": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:yellowtail": 1
        }
    },
    "white_fish_fillet__mc_yellowtail_barracuda": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:yellowtail_barracuda": 1
        }
    },
    "white_fish_fillet__minecraft_cod": {
        "name": "mc:white_fish_fillet",
        "result": {
            "id": "mc:white_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:cod": 1
        }
    },
    "blue_fish_fillet__mc_amberjack": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:amberjack": 1
        }
    },
    "blue_fish_fillet__mc_anchovy": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:anchovy": 1
        }
    },
    "blue_fish_fillet__mc_atka_mackerel": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:atka_mackerel": 1
        }
    },
    "blue_fish_fillet__mc_atlantic_bonito": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:atlantic_bonito": 1
        }
    },
    "blue_fish_fillet__mc_atlantic_herring": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:atlantic_herring": 1
        }
    },
    "blue_fish_fillet__mc_atlantic_saury": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:atlantic_saury": 1
        }
    },
    "blue_fish_fillet__mc_atlantic_silverside": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:atlantic_silverside": 1
        }
    },
    "blue_fish_fillet__mc_australian_herring": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:australian_herring": 1
        }
    },
    "blue_fish_fillet__mc_bangus": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bangus": 1
        }
    },
    "blue_fish_fillet__mc_bigeye_tuna": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bigeye_tuna": 1
        }
    },
    "blue_fish_fillet__mc_bigscale_pomfret": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bigscale_pomfret": 1
        }
    },
    "blue_fish_fillet__mc_black_mackerel": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:black_mackerel": 1
        }
    },
    "blue_fish_fillet__mc_blackfin_tuna": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blackfin_tuna": 1
        }
    },
    "blue_fish_fillet__mc_bluefin_tuna": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bluefin_tuna": 1
        }
    },
    "blue_fish_fillet__mc_bluefish": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bluefish": 1
        }
    },
    "blue_fish_fillet__mc_bonito": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bonito": 1
        }
    },
    "blue_fish_fillet__mc_butterfish": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:butterfish": 1
        }
    },
    "blue_fish_fillet__mc_california_flyingfish": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:california_flyingfish": 1
        }
    },
    "blue_fish_fillet__mc_candlefish": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:candlefish": 1
        }
    },
    "blue_fish_fillet__mc_capelin": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:capelin": 1
        }
    },
    "blue_fish_fillet__mc_common_tunny": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:common_tunny": 1
        }
    },
    "blue_fish_fillet__mc_denticle_herring": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:denticle_herring": 1
        }
    },
    "blue_fish_fillet__mc_dorab_wolf_herring": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dorab_wolf_herring": 1
        }
    },
    "blue_fish_fillet__mc_eulachon": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:eulachon": 1
        }
    },
    "blue_fish_fillet__mc_false_trevally": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:false_trevally": 1
        }
    },
    "blue_fish_fillet__mc_flying_fish": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:flying_fish": 1
        }
    },
    "blue_fish_fillet__mc_frigate_mackerel": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:frigate_mackerel": 1
        }
    },
    "blue_fish_fillet__mc_gizzard_shad": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:gizzard_shad": 1
        }
    },
    "blue_fish_fillet__mc_gulf_menhaden": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:gulf_menhaden": 1
        }
    },
    "blue_fish_fillet__mc_halfbeak": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:halfbeak": 1
        }
    },
    "blue_fish_fillet__mc_herring": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:herring": 1
        }
    },
    "blue_fish_fillet__mc_herring_smelt": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:herring_smelt": 1
        }
    },
    "blue_fish_fillet__mc_hickory_shad": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:hickory_shad": 1
        }
    },
    "blue_fish_fillet__mc_horse_mackerel": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:horse_mackerel": 1
        }
    },
    "blue_fish_fillet__mc_ilish_hilsha": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:ilish_hilsha": 1
        }
    },
    "blue_fish_fillet__mc_jack": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:jack": 1
        }
    },
    "blue_fish_fillet__mc_jackfish": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:jackfish": 1
        }
    },
    "blue_fish_fillet__mc_kingfish": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:kingfish": 1
        }
    },
    "blue_fish_fillet__mc_leatherjacket": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:leatherjacket": 1
        }
    },
    "blue_fish_fillet__mc_mackerel": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:mackerel": 1
        }
    },
    "blue_fish_fillet__mc_milkfish": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:milkfish": 1
        }
    },
    "blue_fish_fillet__mc_needlefish": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:needlefish": 1
        }
    },
    "blue_fish_fillet__mc_pilchard": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:pilchard": 1
        }
    },
    "blue_fish_fillet__mc_pomfret": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:pomfret": 1
        }
    },
    "blue_fish_fillet__mc_sardine": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:sardine": 1
        }
    },
    "blue_fish_fillet__mc_saury": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:saury": 1
        }
    },
    "blue_fish_fillet__mc_skipjack_tuna": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:skipjack_tuna": 1
        }
    },
    "blue_fish_fillet__mc_slimy_mackerel": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:slimy_mackerel": 1
        }
    },
    "blue_fish_fillet__mc_snake_mackerel": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:snake_mackerel": 1
        }
    },
    "blue_fish_fillet__mc_spanish_mackerel": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:spanish_mackerel": 1
        }
    },
    "blue_fish_fillet__mc_tuna": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:tuna": 1
        }
    },
    "blue_fish_fillet__mc_wahoo": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:wahoo": 1
        }
    },
    "blue_fish_fillet__mc_yellow_jack": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:yellow_jack": 1
        }
    },
    "blue_fish_fillet__mc_yellowfin_tuna": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:yellowfin_tuna": 1
        }
    },
    "blue_fish_fillet__mc_yellowtail_amberjack": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:yellowtail_amberjack": 1
        }
    },
    "blue_fish_fillet__mc_yellowtail_horse_mackerel": {
        "name": "mc:blue_fish_fillet",
        "result": {
            "id": "mc:blue_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:yellowtail_horse_mackerel": 1
        }
    },
    "river_fish_fillet__mc_african_lungfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:african_lungfish": 1
        }
    },
    "river_fish_fillet__mc_airbreathing_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:airbreathing_catfish": 1
        }
    },
    "river_fish_fillet__mc_airsac_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:airsac_catfish": 1
        }
    },
    "river_fish_fillet__mc_alligator_gar": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:alligator_gar": 1
        }
    },
    "river_fish_fillet__mc_amur_pike": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:amur_pike": 1
        }
    },
    "river_fish_fillet__mc_angler_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:angler_catfish": 1
        }
    },
    "river_fish_fillet__mc_arapaima": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:arapaima": 1
        }
    },
    "river_fish_fillet__mc_arctic_char": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:arctic_char": 1
        }
    },
    "river_fish_fillet__mc_armorhead_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:armorhead_catfish": 1
        }
    },
    "river_fish_fillet__mc_armoured_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:armoured_catfish": 1
        }
    },
    "river_fish_fillet__mc_asian_carp": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:asian_carp": 1
        }
    },
    "river_fish_fillet__mc_australian_grayling": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:australian_grayling": 1
        }
    },
    "river_fish_fillet__mc_australian_lungfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:australian_lungfish": 1
        }
    },
    "river_fish_fillet__mc_banjo_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:banjo_catfish": 1
        }
    },
    "river_fish_fillet__mc_barb": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:barb": 1
        }
    },
    "river_fish_fillet__mc_barbel": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:barbel": 1
        }
    },
    "river_fish_fillet__mc_barbel_less_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:barbel_less_catfish": 1
        }
    },
    "river_fish_fillet__mc_barbeled_houndshark": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:barbeled_houndshark": 1
        }
    },
    "river_fish_fillet__mc_barramundi": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:barramundi": 1
        }
    },
    "river_fish_fillet__mc_bass": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bass": 1
        }
    },
    "river_fish_fillet__mc_basslet": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:basslet": 1
        }
    },
    "river_fish_fillet__mc_beluga_sturgeon": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:beluga_sturgeon": 1
        }
    },
    "river_fish_fillet__mc_bighead_carp": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bighead_carp": 1
        }
    },
    "river_fish_fillet__mc_bigmouth_buffalo": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bigmouth_buffalo": 1
        }
    },
    "river_fish_fillet__mc_black_bass": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:black_bass": 1
        }
    },
    "river_fish_fillet__mc_bleak": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bleak": 1
        }
    },
    "river_fish_fillet__mc_blue_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blue_catfish": 1
        }
    },
    "river_fish_fillet__mc_bluegill": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bluegill": 1
        }
    },
    "river_fish_fillet__mc_bluntnose_knifefish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bluntnose_knifefish": 1
        }
    },
    "river_fish_fillet__mc_bluntnose_minnow": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bluntnose_minnow": 1
        }
    },
    "river_fish_fillet__mc_bonytail": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bonytail": 1
        }
    },
    "river_fish_fillet__mc_bowfin": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bowfin": 1
        }
    },
    "river_fish_fillet__mc_bream": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bream": 1
        }
    },
    "river_fish_fillet__mc_bristlenose_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bristlenose_catfish": 1
        }
    },
    "river_fish_fillet__mc_brook_lamprey": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:brook_lamprey": 1
        }
    },
    "river_fish_fillet__mc_brook_stickleback": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:brook_stickleback": 1
        }
    },
    "river_fish_fillet__mc_brook_trout": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:brook_trout": 1
        }
    },
    "river_fish_fillet__mc_brown_trout": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:brown_trout": 1
        }
    },
    "river_fish_fillet__mc_buffalo_fish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:buffalo_fish": 1
        }
    },
    "river_fish_fillet__mc_bull_trout": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bull_trout": 1
        }
    },
    "river_fish_fillet__mc_bullhead": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bullhead": 1
        }
    },
    "river_fish_fillet__mc_bullhead_shark": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bullhead_shark": 1
        }
    },
    "river_fish_fillet__mc_burbot": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:burbot": 1
        }
    },
    "river_fish_fillet__mc_carp": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:carp": 1
        }
    },
    "river_fish_fillet__mc_carpetshark": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:carpetshark": 1
        }
    },
    "river_fish_fillet__mc_carpsucker": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:carpsucker": 1
        }
    },
    "river_fish_fillet__mc_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:catfish": 1
        }
    },
    "river_fish_fillet__mc_catla": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:catla": 1
        }
    },
    "river_fish_fillet__mc_central_mudminnow": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:central_mudminnow": 1
        }
    },
    "river_fish_fillet__mc_chain_pickerel": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:chain_pickerel": 1
        }
    },
    "river_fish_fillet__mc_channel_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:channel_catfish": 1
        }
    },
    "river_fish_fillet__mc_char": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:char": 1
        }
    },
    "river_fish_fillet__mc_charr": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:charr": 1
        }
    },
    "river_fish_fillet__mc_chub": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:chub": 1
        }
    },
    "river_fish_fillet__mc_chubsucker": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:chubsucker": 1
        }
    },
    "river_fish_fillet__mc_cisco": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cisco": 1
        }
    },
    "river_fish_fillet__mc_climbing_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:climbing_catfish": 1
        }
    },
    "river_fish_fillet__mc_climbing_gourami": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:climbing_gourami": 1
        }
    },
    "river_fish_fillet__mc_climbing_perch": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:climbing_perch": 1
        }
    },
    "river_fish_fillet__mc_collared_carpetshark": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:collared_carpetshark": 1
        }
    },
    "river_fish_fillet__mc_colorado_squawfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:colorado_squawfish": 1
        }
    },
    "river_fish_fillet__mc_combtail_gourami": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:combtail_gourami": 1
        }
    },
    "river_fish_fillet__mc_common_carp": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:common_carp": 1
        }
    },
    "river_fish_fillet__mc_crappie": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:crappie": 1
        }
    },
    "river_fish_fillet__mc_creek_chub": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:creek_chub": 1
        }
    },
    "river_fish_fillet__mc_crucian_carp": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:crucian_carp": 1
        }
    },
    "river_fish_fillet__mc_cutthroat_trout": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cutthroat_trout": 1
        }
    },
    "river_fish_fillet__mc_dace": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dace": 1
        }
    },
    "river_fish_fillet__mc_daggertooth_pike_conger": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:daggertooth_pike_conger": 1
        }
    },
    "river_fish_fillet__mc_deep_sea_smelt": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:deep_sea_smelt": 1
        }
    },
    "river_fish_fillet__mc_delta_smelt": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:delta_smelt": 1
        }
    },
    "river_fish_fillet__mc_dojo_loach": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dojo_loach": 1
        }
    },
    "river_fish_fillet__mc_dolly_varden_trout": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dolly_varden_trout": 1
        }
    },
    "river_fish_fillet__mc_driftwood_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:driftwood_catfish": 1
        }
    },
    "river_fish_fillet__mc_eeltail_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:eeltail_catfish": 1
        }
    },
    "river_fish_fillet__mc_electric_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:electric_catfish": 1
        }
    },
    "river_fish_fillet__mc_electric_knifefish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:electric_knifefish": 1
        }
    },
    "river_fish_fillet__mc_elver": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:elver": 1
        }
    },
    "river_fish_fillet__mc_emerald_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:emerald_catfish": 1
        }
    },
    "river_fish_fillet__mc_emperor_bream": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:emperor_bream": 1
        }
    },
    "river_fish_fillet__mc_european_chub": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:european_chub": 1
        }
    },
    "river_fish_fillet__mc_european_minnow": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:european_minnow": 1
        }
    },
    "river_fish_fillet__mc_european_perch": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:european_perch": 1
        }
    },
    "river_fish_fillet__mc_flathead_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:flathead_catfish": 1
        }
    },
    "river_fish_fillet__mc_frogmouth_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:frogmouth_catfish": 1
        }
    },
    "river_fish_fillet__mc_gar": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:gar": 1
        }
    },
    "river_fish_fillet__mc_garden_eel": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:garden_eel": 1
        }
    },
    "river_fish_fillet__mc_garpike": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:garpike": 1
        }
    },
    "river_fish_fillet__mc_ghost_knifefish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:ghost_knifefish": 1
        }
    },
    "river_fish_fillet__mc_giant_gourami": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:giant_gourami": 1
        }
    },
    "river_fish_fillet__mc_gila_trout": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:gila_trout": 1
        }
    },
    "river_fish_fillet__mc_golden_shiner": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:golden_shiner": 1
        }
    },
    "river_fish_fillet__mc_golden_trout": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:golden_trout": 1
        }
    },
    "river_fish_fillet__mc_goldeye": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:goldeye": 1
        }
    },
    "river_fish_fillet__mc_gourami": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:gourami": 1
        }
    },
    "river_fish_fillet__mc_grass_carp": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:grass_carp": 1
        }
    },
    "river_fish_fillet__mc_grayling": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:grayling": 1
        }
    },
    "river_fish_fillet__mc_gudgeon": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:gudgeon": 1
        }
    },
    "river_fish_fillet__mc_hardhead_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:hardhead_catfish": 1
        }
    },
    "river_fish_fillet__mc_harelip_sucker": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:harelip_sucker": 1
        }
    },
    "river_fish_fillet__mc_hillstream_loach": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:hillstream_loach": 1
        }
    },
    "river_fish_fillet__mc_hog_sucker": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:hog_sucker": 1
        }
    },
    "river_fish_fillet__mc_huchen": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:huchen": 1
        }
    },
    "river_fish_fillet__mc_ide": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:ide": 1
        }
    },
    "river_fish_fillet__mc_inanga": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:inanga": 1
        }
    },
    "river_fish_fillet__mc_inconnu": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:inconnu": 1
        }
    },
    "river_fish_fillet__mc_knifefish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:knifefish": 1
        }
    },
    "river_fish_fillet__mc_lake_trout": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:lake_trout": 1
        }
    },
    "river_fish_fillet__mc_lake_whitefish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:lake_whitefish": 1
        }
    },
    "river_fish_fillet__mc_lamprey": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:lamprey": 1
        }
    },
    "river_fish_fillet__mc_loach": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:loach": 1
        }
    },
    "river_fish_fillet__mc_loach_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:loach_catfish": 1
        }
    },
    "river_fish_fillet__mc_long_finned_char": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:long_finned_char": 1
        }
    },
    "river_fish_fillet__mc_long_whiskered_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:long_whiskered_catfish": 1
        }
    },
    "river_fish_fillet__mc_longnose_sucker": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:longnose_sucker": 1
        }
    },
    "river_fish_fillet__mc_longnose_whiptail_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:longnose_whiptail_catfish": 1
        }
    },
    "river_fish_fillet__mc_lost_river_sucker": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:lost_river_sucker": 1
        }
    },
    "river_fish_fillet__mc_loweye_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:loweye_catfish": 1
        }
    },
    "river_fish_fillet__mc_lungfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:lungfish": 1
        }
    },
    "river_fish_fillet__mc_madtom": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:madtom": 1
        }
    },
    "river_fish_fillet__mc_mexican_golden_trout": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:mexican_golden_trout": 1
        }
    },
    "river_fish_fillet__mc_modoc_sucker": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:modoc_sucker": 1
        }
    },
    "river_fish_fillet__mc_mooneye": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:mooneye": 1
        }
    },
    "river_fish_fillet__mc_mozambique_tilapia": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:mozambique_tilapia": 1
        }
    },
    "river_fish_fillet__mc_mud_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:mud_catfish": 1
        }
    },
    "river_fish_fillet__mc_muskellunge": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:muskellunge": 1
        }
    },
    "river_fish_fillet__mc_muskie": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:muskie": 1
        }
    },
    "river_fish_fillet__mc_naked_back_knifefish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:naked_back_knifefish": 1
        }
    },
    "river_fish_fillet__mc_north_american_freshwater_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:north_american_freshwater_catfish": 1
        }
    },
    "river_fish_fillet__mc_old_world_knifefish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:old_world_knifefish": 1
        }
    },
    "river_fish_fillet__mc_pacific_trout": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:pacific_trout": 1
        }
    },
    "river_fish_fillet__mc_paddlefish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:paddlefish": 1
        }
    },
    "river_fish_fillet__mc_peamouth": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:peamouth": 1
        }
    },
    "river_fish_fillet__mc_pencil_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:pencil_catfish": 1
        }
    },
    "river_fish_fillet__mc_perch": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:perch": 1
        }
    },
    "river_fish_fillet__mc_pike": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:pike": 1
        }
    },
    "river_fish_fillet__mc_rainbow_trout": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:rainbow_trout": 1
        }
    },
    "river_fish_fillet__mc_roach": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:roach": 1
        }
    },
    "river_fish_fillet__mc_rudd": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:rudd": 1
        }
    },
    "river_fish_fillet__mc_russian_sturgeon": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:russian_sturgeon": 1
        }
    },
    "river_fish_fillet__mc_sand_knifefish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:sand_knifefish": 1
        }
    },
    "river_fish_fillet__mc_sea_lamprey": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:sea_lamprey": 1
        }
    },
    "river_fish_fillet__mc_sheatfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:sheatfish": 1
        }
    },
    "river_fish_fillet__mc_shortnose_sucker": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:shortnose_sucker": 1
        }
    },
    "river_fish_fillet__mc_shovelnose_sturgeon": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:shovelnose_sturgeon": 1
        }
    },
    "river_fish_fillet__mc_smallmouth_bass": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:smallmouth_bass": 1
        }
    },
    "river_fish_fillet__mc_snakehead": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:snakehead": 1
        }
    },
    "river_fish_fillet__mc_snook": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:snook": 1
        }
    },
    "river_fish_fillet__mc_south_american_lungfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:south_american_lungfish": 1
        }
    },
    "river_fish_fillet__mc_spiny_dwarf_catfish": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:spiny_dwarf_catfish": 1
        }
    },
    "river_fish_fillet__mc_sturgeon": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:sturgeon": 1
        }
    },
    "river_fish_fillet__mc_tench": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:tench": 1
        }
    },
    "river_fish_fillet__mc_tilapia": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:tilapia": 1
        }
    },
    "river_fish_fillet__mc_walleye": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:walleye": 1
        }
    },
    "river_fish_fillet__mc_yamame_trout": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:yamame_trout": 1
        }
    },
    "river_fish_fillet__mc_zebra_tilapia": {
        "name": "mc:river_fish_fillet",
        "result": {
            "id": "mc:river_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:zebra_tilapia": 1
        }
    },
    "red_fish_fillet__mc_billfish": {
        "name": "mc:red_fish_fillet",
        "result": {
            "id": "mc:red_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:billfish": 1
        }
    },
    "red_fish_fillet__mc_marlin": {
        "name": "mc:red_fish_fillet",
        "result": {
            "id": "mc:red_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:marlin": 1
        }
    },
    "red_fish_fillet__mc_opah": {
        "name": "mc:red_fish_fillet",
        "result": {
            "id": "mc:red_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:opah": 1
        }
    },
    "red_fish_fillet__mc_sailfish": {
        "name": "mc:red_fish_fillet",
        "result": {
            "id": "mc:red_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:sailfish": 1
        }
    },
    "red_fish_fillet__mc_spearfish": {
        "name": "mc:red_fish_fillet",
        "result": {
            "id": "mc:red_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:spearfish": 1
        }
    },
    "red_fish_fillet__mc_swordfish": {
        "name": "mc:red_fish_fillet",
        "result": {
            "id": "mc:red_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:swordfish": 1
        }
    },
    "red_fish_fillet__mc_white_marlin": {
        "name": "mc:red_fish_fillet",
        "result": {
            "id": "mc:red_fish_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:white_marlin": 1
        }
    },
    "skipjack_fillet": {
        "name": "mc:skipjack_fillet",
        "result": {
            "id": "mc:skipjack_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:skipjack_tuna": 1
        }
    },
    "tuna_fillet__mc_tuna": {
        "name": "mc:tuna_fillet",
        "result": {
            "id": "mc:tuna_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:tuna": 1
        }
    },
    "tuna_fillet__mc_bluefin_tuna": {
        "name": "mc:tuna_fillet",
        "result": {
            "id": "mc:tuna_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bluefin_tuna": 1
        }
    },
    "tuna_fillet__mc_bigeye_tuna": {
        "name": "mc:tuna_fillet",
        "result": {
            "id": "mc:tuna_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bigeye_tuna": 1
        }
    },
    "tuna_fillet__mc_yellowfin_tuna": {
        "name": "mc:tuna_fillet",
        "result": {
            "id": "mc:tuna_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:yellowfin_tuna": 1
        }
    },
    "tuna_fillet__mc_blackfin_tuna": {
        "name": "mc:tuna_fillet",
        "result": {
            "id": "mc:tuna_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blackfin_tuna": 1
        }
    },
    "tuna_fillet__mc_albacore": {
        "name": "mc:tuna_fillet",
        "result": {
            "id": "mc:tuna_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:albacore": 1
        }
    },
    "tuna_fillet__mc_common_tunny": {
        "name": "mc:tuna_fillet",
        "result": {
            "id": "mc:tuna_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:common_tunny": 1
        }
    },
    "salmon_fillet__minecraft_salmon": {
        "name": "mc:salmon_fillet",
        "result": {
            "id": "mc:salmon_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:salmon": 1
        }
    },
    "salmon_fillet__mc_chum_salmon": {
        "name": "mc:salmon_fillet",
        "result": {
            "id": "mc:salmon_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:chum_salmon": 1
        }
    },
    "salmon_fillet__mc_atlantic_salmon": {
        "name": "mc:salmon_fillet",
        "result": {
            "id": "mc:salmon_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:atlantic_salmon": 1
        }
    },
    "salmon_fillet__mc_coho_salmon": {
        "name": "mc:salmon_fillet",
        "result": {
            "id": "mc:salmon_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:coho_salmon": 1
        }
    },
    "salmon_fillet__mc_sockeye_salmon": {
        "name": "mc:salmon_fillet",
        "result": {
            "id": "mc:salmon_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:sockeye_salmon": 1
        }
    },
    "salmon_fillet__mc_king_salmon": {
        "name": "mc:salmon_fillet",
        "result": {
            "id": "mc:salmon_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:king_salmon": 1
        }
    },
    "salmon_fillet__mc_chinook_salmon": {
        "name": "mc:salmon_fillet",
        "result": {
            "id": "mc:salmon_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:chinook_salmon": 1
        }
    },
    "salmon_fillet__mc_pacific_salmon": {
        "name": "mc:salmon_fillet",
        "result": {
            "id": "mc:salmon_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:pacific_salmon": 1
        }
    },
    "salmon_fillet__mc_masu_salmon": {
        "name": "mc:salmon_fillet",
        "result": {
            "id": "mc:salmon_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:masu_salmon": 1
        }
    },
    "salmon_fillet__mc_australasian_salmon": {
        "name": "mc:salmon_fillet",
        "result": {
            "id": "mc:salmon_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:australasian_salmon": 1
        }
    },
    "cod_fillet__minecraft_cod": {
        "name": "mc:cod_fillet",
        "result": {
            "id": "mc:cod_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:cod": 1
        }
    },
    "cod_fillet__mc_atlantic_cod": {
        "name": "mc:cod_fillet",
        "result": {
            "id": "mc:cod_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:atlantic_cod": 1
        }
    },
    "cod_fillet__mc_antarctic_cod": {
        "name": "mc:cod_fillet",
        "result": {
            "id": "mc:cod_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:antarctic_cod": 1
        }
    },
    "cod_fillet__mc_eucla_cod": {
        "name": "mc:cod_fillet",
        "result": {
            "id": "mc:cod_fillet",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:eucla_cod": 1
        }
    },
    "eel_fillet__mc_eel": {
        "name": "mc:eel_fillet",
        "result": "mc:eel_fillet",
        "requiredLevel": 1,
        "ingredients": {
            "mc:eel": 1
        }
    },
    "eel_fillet__mc_japanese_eel": {
        "name": "mc:eel_fillet",
        "result": "mc:eel_fillet",
        "requiredLevel": 1,
        "ingredients": {
            "mc:japanese_eel": 1
        }
    },
    "eel_fillet__mc_european_eel": {
        "name": "mc:eel_fillet",
        "result": "mc:eel_fillet",
        "requiredLevel": 1,
        "ingredients": {
            "mc:european_eel": 1
        }
    },
    "eel_fillet__mc_freshwater_eel": {
        "name": "mc:eel_fillet",
        "result": "mc:eel_fillet",
        "requiredLevel": 1,
        "ingredients": {
            "mc:freshwater_eel": 1
        }
    },
    "conger_fillet": {
        "name": "mc:conger_fillet",
        "result": "mc:conger_fillet",
        "requiredLevel": 1,
        "ingredients": {
            "mc:conger_eel": 1
        }
    },
    "squid_rings": {
        "name": "mc:squid_rings",
        "result": {
            "id": "mc:squid_rings",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:squid": 1
        }
    },
    "peeled_shrimp": {
        "name": "mc:peeled_shrimp",
        "result": {
            "id": "mc:peeled_shrimp",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:shrimp": 1
        }
    },
    "onion_slice": {
        "name": "mc:onion_slice",
        "result": {
            "id": "mc:onion_slice",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:onion": 1
        }
    },
    "carrot_julienne": {
        "name": "mc:carrot_julienne",
        "result": {
            "id": "mc:carrot_julienne",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:carrot": 1
        }
    },
    "potato_dice": {
        "name": "mc:potato_dice",
        "result": {
            "id": "mc:potato_dice",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:potato": 1
        }
    },
    "cabbage_shredded": {
        "name": "mc:cabbage_shredded",
        "result": {
            "id": "mc:cabbage_shredded",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cabbage": 1
        }
    },
    "broccoli_florets": {
        "name": "mc:broccoli_florets",
        "result": {
            "id": "mc:broccoli_florets",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:broccoli": 1
        }
    },
    "mushroom_slice": {
        "name": "mc:mushroom_slice",
        "result": {
            "id": "mc:mushroom_slice",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:brown_mushroom": 2
        }
    },
    "rice_bran": {
        "name": "mc:rice_bran",
        "result": [
            {
                "id": "mc:rice_bran",
                "count": 1
            },
            {
                "id": "mc:rice_polished",
                "count": 1
            }
        ],
        "requiredLevel": 1,
        "ingredients": {
            "mc:rice": 2
        }
    },
    "sweet_potato_dice": {
        "name": "mc:sweet_potato_dice",
        "result": {
            "id": "mc:sweet_potato_dice",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:sweet_potato": 1
        }
    },
    "pumpkin_dice": {
        "name": "mc:pumpkin_dice",
        "result": {
            "id": "mc:pumpkin_dice",
            "count": 4
        },
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:pumpkin": 1
        }
    },
    "taro_peeled": {
        "name": "mc:taro_peeled",
        "result": "mc:taro_peeled",
        "requiredLevel": 1,
        "ingredients": {
            "mc:taro": 1
        }
    },
    "grated_nagaimo": {
        "name": "mc:grated_nagaimo",
        "result": {
            "id": "mc:grated_nagaimo",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:nagaimo": 1
        }
    },
    "grated_wasabi": {
        "name": "mc:grated_wasabi",
        "result": {
            "id": "mc:grated_wasabi",
            "count": 3
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:wasabi": 1
        }
    },
    "lemon_juice": {
        "name": "mc:lemon_juice",
        "result": "mc:lemon_juice",
        "requiredLevel": 1,
        "ingredients": {
            "mc:lemon": 1
        }
    },
    "yuzu_peel": {
        "name": "mc:yuzu_peel",
        "result": {
            "id": "mc:yuzu_peel",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:yuzu": 1
        }
    },
    "avocado_slice": {
        "name": "mc:avocado_slice",
        "result": {
            "id": "mc:avocado_slice",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:avocado": 1
        }
    },
    "apple_slice": {
        "name": "mc:apple_slice",
        "result": {
            "id": "mc:apple_slice",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:apple": 1
        }
    },
    "banana_slice": {
        "name": "mc:banana_slice",
        "result": {
            "id": "mc:banana_slice",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:banana": 1
        }
    },
    "peach_slice": {
        "name": "mc:peach_slice",
        "result": {
            "id": "mc:peach_slice",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:peach": 1
        }
    },
    "mango_dice": {
        "name": "mc:mango_dice",
        "result": {
            "id": "mc:mango_dice",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:mango": 1
        }
    },
    "chopped_walnuts": {
        "name": "mc:chopped_walnuts",
        "result": {
            "id": "mc:chopped_walnuts",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:walnut": 2
        }
    },
    "sliced_almonds": {
        "name": "mc:sliced_almonds",
        "result": {
            "id": "mc:sliced_almonds",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:almond": 2
        }
    },
    "salsa": {
        "name": "mc:salsa",
        "result": {
            "id": "mc:salsa",
            "count": 2
        },
        "requiredLevel": 78,
        "ingredients": {
            "mc:tomato": 1,
            "mc:onion": 1,
            "mc:chili_pepper": 1,
            "mc:cilantro": 1
        }
    },
    "rice_polished": {
        "name": "mc:rice_polished",
        "result": "mc:rice_polished",
        "requiredLevel": 1,
        "ingredients": {
            "mc:rice": 1
        }
    },
    "cucumber_slice": {
        "name": "mc:cucumber_slice",
        "result": {
            "id": "mc:cucumber_slice",
            "count": 3
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cucumber": 1
        }
    },
    "cabbage_chopped": {
        "name": "mc:cabbage_chopped",
        "result": {
            "id": "mc:cabbage_chopped",
            "count": 3
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cabbage": 1
        }
    },
    "lettuce_leaf": {
        "name": "mc:lettuce_leaf",
        "result": {
            "id": "mc:lettuce_leaf",
            "count": 3
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:lettuce": 1
        }
    },
    "eggplant_slice": {
        "name": "mc:eggplant_slice",
        "result": {
            "id": "mc:eggplant_slice",
            "count": 3
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:eggplant": 1
        }
    },
    "bell_pepper_slice": {
        "name": "mc:bell_pepper_slice",
        "result": {
            "id": "mc:bell_pepper_slice",
            "count": 3
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bell_pepper": 1
        }
    },
    "leek_chopped": {
        "name": "mc:leek_chopped",
        "result": {
            "id": "mc:leek_chopped",
            "count": 4
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:leek": 1
        }
    },
    "grated_ginger": {
        "name": "mc:grated_ginger",
        "result": {
            "id": "mc:grated_ginger",
            "count": 3
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:ginger": 1
        }
    },
    "lotus_root_slice": {
        "name": "mc:lotus_root_slice",
        "result": {
            "id": "mc:lotus_root_slice",
            "count": 3
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:lotus_root": 1
        }
    },
    "burdock_shaved": {
        "name": "mc:burdock_shaved",
        "result": {
            "id": "mc:burdock_shaved",
            "count": 3
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:burdock": 1
        }
    },
    "daikon_grated": {
        "name": "mc:daikon_grated",
        "result": {
            "id": "mc:daikon_grated",
            "count": 3
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:daikon": 1
        }
    },
    "napa_cabbage_chopped": {
        "name": "mc:napa_cabbage_chopped",
        "result": {
            "id": "mc:napa_cabbage_chopped",
            "count": 3
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:napa_cabbage": 1
        }
    },
    "shiso_leaf": {
        "name": "mc:shiso_leaf",
        "result": {
            "id": "mc:shiso_leaf",
            "count": 4
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:shiso": 1
        }
    },
    "zucchini_slice": {
        "name": "mc:zucchini_slice",
        "result": {
            "id": "mc:zucchini_slice",
            "count": 3
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:zucchini": 1
        }
    },
    "asparagus_cut": {
        "name": "mc:asparagus_cut",
        "result": {
            "id": "mc:asparagus_cut",
            "count": 3
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:asparagus": 1
        }
    },
    "breadcrumbs": {
        "name": "mc:breadcrumbs",
        "result": {
            "id": "mc:breadcrumbs",
            "count": 3
        },
        "requiredLevel": 12,
        "ingredients": {
            "mc:shokupan": 1
        }
    },
    "fish_meal__mc_algae_eater": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:algae_eater": 1
        }
    },
    "fish_meal__mc_anemonefish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:anemonefish": 1
        }
    },
    "fish_meal__mc_angelfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:angelfish": 1
        }
    },
    "fish_meal__mc_archerfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:archerfish": 1
        }
    },
    "fish_meal__mc_arowana": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:arowana": 1
        }
    },
    "fish_meal__mc_asiatic_glassfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:asiatic_glassfish": 1
        }
    },
    "fish_meal__mc_banded_killifish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:banded_killifish": 1
        }
    },
    "fish_meal__mc_barbeled_dragonfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:barbeled_dragonfish": 1
        }
    },
    "fish_meal__mc_barred_danio": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:barred_danio": 1
        }
    },
    "fish_meal__mc_barreleye": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:barreleye": 1
        }
    },
    "fish_meal__mc_basking_shark": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:basking_shark": 1
        }
    },
    "fish_meal__mc_bat_ray": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bat_ray": 1
        }
    },
    "fish_meal__mc_batfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:batfish": 1
        }
    },
    "fish_meal__mc_bengal_danio": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bengal_danio": 1
        }
    },
    "fish_meal__mc_betta": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:betta": 1
        }
    },
    "fish_meal__mc_bichir": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bichir": 1
        }
    },
    "fish_meal__mc_black_angelfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:black_angelfish": 1
        }
    },
    "fish_meal__mc_black_dragonfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:black_dragonfish": 1
        }
    },
    "fish_meal__mc_black_neon_tetra": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:black_neon_tetra": 1
        }
    },
    "fish_meal__mc_black_swallower": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:black_swallower": 1
        }
    },
    "fish_meal__mc_black_tetra": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:black_tetra": 1
        }
    },
    "fish_meal__mc_blackchin": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blackchin": 1
        }
    },
    "fish_meal__mc_blind_goby": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blind_goby": 1
        }
    },
    "fish_meal__mc_blobfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blobfish": 1
        }
    },
    "fish_meal__mc_blue_danio": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blue_danio": 1
        }
    },
    "fish_meal__mc_blue_gourami": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blue_gourami": 1
        }
    },
    "fish_meal__mc_blue_redstripe_danio": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:blue_redstripe_danio": 1
        }
    },
    "fish_meal__mc_boxfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:boxfish": 1
        }
    },
    "fish_meal__mc_bristlemouth": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bristlemouth": 1
        }
    },
    "fish_meal__mc_bronze_corydoras": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bronze_corydoras": 1
        }
    },
    "fish_meal__mc_bumblebee_goby": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:bumblebee_goby": 1
        }
    },
    "fish_meal__mc_burma_danio": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:burma_danio": 1
        }
    },
    "fish_meal__mc_butterflyfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:butterflyfish": 1
        }
    },
    "fish_meal__mc_candiru": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:candiru": 1
        }
    },
    "fish_meal__mc_cardinal_tetra": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cardinal_tetra": 1
        }
    },
    "fish_meal__mc_cavefish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cavefish": 1
        }
    },
    "fish_meal__mc_celebes_rainbowfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:celebes_rainbowfish": 1
        }
    },
    "fish_meal__mc_cherubfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cherubfish": 1
        }
    },
    "fish_meal__mc_clown_loach": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:clown_loach": 1
        }
    },
    "fish_meal__mc_clown_triggerfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:clown_triggerfish": 1
        }
    },
    "fish_meal__mc_clownfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:clownfish": 1
        }
    },
    "fish_meal__mc_coelacanth": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:coelacanth": 1
        }
    },
    "fish_meal__mc_coffinfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:coffinfish": 1
        }
    },
    "fish_meal__mc_convict_cichlid": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:convict_cichlid": 1
        }
    },
    "fish_meal__mc_cookiecutter_shark": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cookiecutter_shark": 1
        }
    },
    "fish_meal__mc_coolie_loach": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:coolie_loach": 1
        }
    },
    "fish_meal__mc_cowfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:cowfish": 1
        }
    },
    "fish_meal__mc_damselfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:damselfish": 1
        }
    },
    "fish_meal__mc_danio": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:danio": 1
        }
    },
    "fish_meal__mc_death_valley_pupfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:death_valley_pupfish": 1
        }
    },
    "fish_meal__mc_desert_pupfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:desert_pupfish": 1
        }
    },
    "fish_meal__mc_devario": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:devario": 1
        }
    },
    "fish_meal__mc_devil_ray": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:devil_ray": 1
        }
    },
    "fish_meal__mc_discus": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:discus": 1
        }
    },
    "fish_meal__mc_dogteeth_tetra": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dogteeth_tetra": 1
        }
    },
    "fish_meal__mc_dottyback": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dottyback": 1
        }
    },
    "fish_meal__mc_dragonfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dragonfish": 1
        }
    },
    "fish_meal__mc_dwarf_gourami": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dwarf_gourami": 1
        }
    },
    "fish_meal__mc_dwarf_loach": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:dwarf_loach": 1
        }
    },
    "fish_meal__mc_electric_eel": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:electric_eel": 1
        }
    },
    "fish_meal__mc_electric_ray": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:electric_ray": 1
        }
    },
    "fish_meal__mc_elephantnose_fish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:elephantnose_fish": 1
        }
    },
    "fish_meal__mc_emperor_angelfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:emperor_angelfish": 1
        }
    },
    "fish_meal__mc_fangtooth": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:fangtooth": 1
        }
    },
    "fish_meal__mc_fire_bar_danio": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:fire_bar_danio": 1
        }
    },
    "fish_meal__mc_fire_goby": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:fire_goby": 1
        }
    },
    "fish_meal__mc_firefish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:firefish": 1
        }
    },
    "fish_meal__mc_flabby_whale_fish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:flabby_whale_fish": 1
        }
    },
    "fish_meal__mc_flashlight_fish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:flashlight_fish": 1
        }
    },
    "fish_meal__mc_footballfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:footballfish": 1
        }
    },
    "fish_meal__mc_four_eyed_fish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:four_eyed_fish": 1
        }
    },
    "fish_meal__mc_french_angelfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:french_angelfish": 1
        }
    },
    "fish_meal__mc_freshwater_hatchetfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:freshwater_hatchetfish": 1
        }
    },
    "fish_meal__mc_frilled_shark": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:frilled_shark": 1
        }
    },
    "fish_meal__mc_garibaldi": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:garibaldi": 1
        }
    },
    "fish_meal__mc_ghost_pipefish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:ghost_pipefish": 1
        }
    },
    "fish_meal__mc_ghoul": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:ghoul": 1
        }
    },
    "fish_meal__mc_giant_danio": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:giant_danio": 1
        }
    },
    "fish_meal__mc_giant_squid": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:giant_squid": 1
        }
    },
    "fish_meal__mc_glass_catfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:glass_catfish": 1
        }
    },
    "fish_meal__mc_glass_knifefish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:glass_knifefish": 1
        }
    },
    "fish_meal__mc_glassfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:glassfish": 1
        }
    },
    "fish_meal__mc_glowlight_danio": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:glowlight_danio": 1
        }
    },
    "fish_meal__mc_goblin_shark": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:goblin_shark": 1
        }
    },
    "fish_meal__mc_golden_dojo": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:golden_dojo": 1
        }
    },
    "fish_meal__mc_golden_loach": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:golden_loach": 1
        }
    },
    "fish_meal__mc_goldfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:goldfish": 1
        }
    },
    "fish_meal__mc_gombessa": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:gombessa": 1
        }
    },
    "fish_meal__mc_great_white_shark": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:great_white_shark": 1
        }
    },
    "fish_meal__mc_green_spotted_puffer": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:green_spotted_puffer": 1
        }
    },
    "fish_meal__mc_green_swordtail": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:green_swordtail": 1
        }
    },
    "fish_meal__mc_gulper": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:gulper": 1
        }
    },
    "fish_meal__mc_gulper_eel": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:gulper_eel": 1
        }
    },
    "fish_meal__mc_guppy": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:guppy": 1
        }
    },
    "fish_meal__mc_handfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:handfish": 1
        }
    },
    "fish_meal__mc_hatchetfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:hatchetfish": 1
        }
    },
    "fish_meal__mc_hawkfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:hawkfish": 1
        }
    },
    "fish_meal__mc_hermit_crab": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:hermit_crab": 1
        }
    },
    "fish_meal__mc_horseshoe_crab": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:horseshoe_crab": 1
        }
    },
    "fish_meal__mc_humuhumunukunukuapua_a": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:humuhumunukunukuapua_a": 1
        }
    },
    "fish_meal__mc_jack_dempsey": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:jack_dempsey": 1
        }
    },
    "fish_meal__mc_jellyfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:jellyfish": 1
        }
    },
    "fish_meal__mc_jewel_tetra": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:jewel_tetra": 1
        }
    },
    "fish_meal__mc_jewelfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:jewelfish": 1
        }
    },
    "fish_meal__mc_koi": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:koi": 1
        }
    },
    "fish_meal__mc_lanternfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:lanternfish": 1
        }
    },
    "fish_meal__mc_leaffish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:leaffish": 1
        }
    },
    "fish_meal__mc_lionfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:lionfish": 1
        }
    },
    "fish_meal__mc_longfin_dragonfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:longfin_dragonfish": 1
        }
    },
    "fish_meal__mc_loosejaw": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:loosejaw": 1
        }
    },
    "fish_meal__mc_manta_ray": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:manta_ray": 1
        }
    },
    "fish_meal__mc_marine_hatchetfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:marine_hatchetfish": 1
        }
    },
    "fish_meal__mc_medaka": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:medaka": 1
        }
    },
    "fish_meal__mc_moorish_idol": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:moorish_idol": 1
        }
    },
    "fish_meal__mc_nautilus": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:nautilus": 1
        }
    },
    "fish_meal__mc_oscar": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:oscar": 1
        }
    },
    "fish_meal__mc_pacific_viperfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:pacific_viperfish": 1
        }
    },
    "fish_meal__mc_pancake_batfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:pancake_batfish": 1
        }
    },
    "fish_meal__mc_paradise_fish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:paradise_fish": 1
        }
    },
    "fish_meal__mc_parasitic_catfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:parasitic_catfish": 1
        }
    },
    "fish_meal__mc_pelican_gulper": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:pelican_gulper": 1
        }
    },
    "fish_meal__mc_peppered_corydoras": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:peppered_corydoras": 1
        }
    },
    "fish_meal__mc_piranha": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:piranha": 1
        }
    },
    "fish_meal__mc_pleco": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:pleco": 1
        }
    },
    "fish_meal__mc_pupfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:pupfish": 1
        }
    },
    "fish_meal__mc_ropefish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:ropefish": 1
        }
    },
    "fish_meal__mc_sand_stargazer": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:sand_stargazer": 1
        }
    },
    "fish_meal__mc_sawfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:sawfish": 1
        }
    },
    "fish_meal__mc_scaly_dragonfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:scaly_dragonfish": 1
        }
    },
    "fish_meal__mc_sea_dragon": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:sea_dragon": 1
        }
    },
    "fish_meal__mc_starfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:starfish": 1
        }
    },
    "fish_meal__mc_viperfish": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:viperfish": 1
        }
    },
    "fish_meal__mc_warty_angler": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:warty_angler": 1
        }
    },
    "fish_meal__mc_whale_shark": {
        "name": "mc:fish_meal",
        "result": {
            "id": "mc:fish_meal",
            "count": 2
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:whale_shark": 1
        }
    },
    "hamburger_patty": {
        "name": "mc:hamburger_patty",
        "result": {
            "id": "mc:hamburger_patty",
            "count": 3
        },
        "requiredLevel": 131,
        "ingredients": {
            "mc:mixed_minced": 2,
            "mc:onion_mizin": 1,
            "mc:breadcrumbs": 1,
            "minecraft:egg": 1
        }
    },
    "beef_patty": {
        "name": "mc:beef_patty",
        "result": {
            "id": "mc:beef_patty",
            "count": 3
        },
        "requiredLevel": 49,
        "ingredients": {
            "mc:beef_minced_meat": 2,
            "mc:salt": 1,
            "mc:pepper": 1
        }
    },
    "fried_chicken_fillet": {
        "name": "mc:fried_chicken_fillet",
        "result": "mc:fried_chicken_fillet",
        "requiredLevel": 112,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:flour": 1,
            "mc:egg_beaten": 1,
            "mc:breadcrumbs": 1
        }
    },
    "daikon_strip": {
        "name": "mc:daikon_strip",
        "result": {
            "id": "mc:daikon_strip",
            "count": 4
        },
        "requiredLevel": 1,
        "ingredients": {
            "mc:daikon": 1
        }
    },
    "hiyayakko": {
        "name": "mc:hiyayakko",
        "result": "mc:hiyayakko",
        "requiredLevel": 82,
        "ingredients": {
            "mc:tofu": 1,
            "mc:syoyu": 1,
            "mc:green_onion": 1,
            "minecraft:bowl": 1
        }
    },
    "natto_gohan": {
        "name": "mc:natto_gohan",
        "result": "mc:natto_gohan",
        "requiredLevel": 102,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:natto": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        }
    },
    "tamago_kake_gohan": {
        "name": "mc:tamago_kake_gohan",
        "result": "mc:tamago_kake_gohan",
        "requiredLevel": 86,
        "ingredients": {
            "mc:cooked_rice": 1,
            "minecraft:egg": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        }
    },
    "horenso_ohitashi": {
        "name": "mc:horenso_ohitashi",
        "result": {
            "id": "mc:horenso_ohitashi",
            "count": 2
        },
        "requiredLevel": 78,
        "ingredients": {
            "mc:spinach_chopped": 1,
            "mc:awase_dashi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        }
    },
    "daikon_salad": {
        "name": "mc:daikon_salad",
        "result": {
            "id": "mc:daikon_salad",
            "count": 2
        },
        "requiredLevel": 84,
        "ingredients": {
            "mc:daikon": 1,
            "mc:mizuna": 1,
            "mc:ponzu": 1,
            "mc:plate": 1
        }
    },
    "yamaimo_tanzaku": {
        "name": "mc:yamaimo_tanzaku",
        "result": {
            "id": "mc:yamaimo_tanzaku",
            "count": 2
        },
        "requiredLevel": 29,
        "ingredients": {
            "mc:nagaimo": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        }
    },
    "onigiri_ume": {
        "name": "mc:onigiri_ume",
        "result": "mc:onigiri_ume",
        "requiredLevel": 87,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1,
            "mc:nori": 1,
            "mc:salt": 1
        }
    },
    "onigiri_sake": {
        "name": "mc:onigiri_sake",
        "result": {
            "id": "mc:onigiri_sake",
            "count": 2
        },
        "requiredLevel": 98,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:sake_shioyaki": 1,
            "mc:nori": 1,
            "mc:salt": 1
        }
    },
    "onigiri_konbu": {
        "name": "mc:onigiri_konbu",
        "result": {
            "id": "mc:onigiri_konbu",
            "count": 2
        },
        "requiredLevel": 87,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:kombu": 1,
            "mc:syoyu": 1,
            "mc:nori": 1
        }
    },
    "onigiri_okaka": {
        "name": "mc:onigiri_okaka",
        "result": {
            "id": "mc:onigiri_okaka",
            "count": 2
        },
        "requiredLevel": 98,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:katsuobushi": 1,
            "mc:syoyu": 1,
            "mc:nori": 1
        }
    },
    "onigiri_tuna_mayo": {
        "name": "mc:onigiri_tuna_mayo",
        "result": {
            "id": "mc:onigiri_tuna_mayo",
            "count": 2
        },
        "requiredLevel": 87,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:tuna_fillet": 1,
            "mc:mayonnaise": 1,
            "mc:nori": 1
        }
    },
    "onigiri_mentaiko": {
        "name": "mc:onigiri_mentaiko",
        "result": {
            "id": "mc:onigiri_mentaiko",
            "count": 2
        },
        "requiredLevel": 79,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:mentaiko": 1,
            "mc:nori": 1
        }
    },
    "onigiri_tarako": {
        "name": "mc:onigiri_tarako",
        "result": {
            "id": "mc:onigiri_tarako",
            "count": 2
        },
        "requiredLevel": 69,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:tarako": 1,
            "mc:nori": 1
        }
    },
    "shio_musubi": {
        "name": "mc:shio_musubi",
        "result": "mc:shio_musubi",
        "requiredLevel": 34,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:salt": 1
        }
    },
    "tenmusu": {
        "name": "mc:tenmusu",
        "result": "mc:tenmusu",
        "requiredLevel": 88,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:shrimp_tempra": 1,
            "mc:nori": 1
        }
    },
    "chazuke_sake": {
        "name": "mc:chazuke_sake",
        "result": [
            {
                "id": "mc:chazuke_sake",
                "count": 1
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 99,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:sake_shioyaki": 1,
            "mc:green_tea": 1,
            "minecraft:bowl": 1
        }
    },
    "chazuke_ume": {
        "name": "mc:chazuke_ume",
        "result": [
            {
                "id": "mc:chazuke_ume",
                "count": 1
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 74,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1,
            "mc:green_tea": 1,
            "minecraft:bowl": 1
        }
    },
    "inari_sushi": {
        "name": "mc:inari_sushi",
        "result": {
            "id": "mc:inari_sushi",
            "count": 3
        },
        "requiredLevel": 114,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:aburaage": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        }
    },
    "chirashi_sushi": {
        "name": "mc:chirashi_sushi",
        "result": {
            "id": "mc:chirashi_sushi",
            "count": 2
        },
        "requiredLevel": 198,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:egg_beaten": 1,
            "mc:peeled_shrimp": 1,
            "mc:salmon_roe": 1,
            "mc:snow_peas": 1,
            "mc:lotus_root_slice": 1,
            "minecraft:bowl": 1
        }
    },
    "saba_bozushi": {
        "name": "mc:saba_bozushi",
        "result": {
            "id": "mc:saba_bozushi",
            "count": 3
        },
        "requiredLevel": 134,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:blue_fish_fillet": 1,
            "mc:rice_vinegar": 1,
            "mc:kombu": 1,
            "mc:plate": 1
        }
    },
    "masu_zushi": {
        "name": "mc:masu_zushi",
        "result": {
            "id": "mc:masu_zushi",
            "count": 3
        },
        "requiredLevel": 115,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:cherry_salmon": 1,
            "mc:rice_vinegar": 1,
            "mc:plate": 1
        }
    },
    "temari_sushi": {
        "name": "mc:temari_sushi",
        "result": {
            "id": "mc:temari_sushi",
            "count": 3
        },
        "requiredLevel": 117,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:salmon_fillet": 1,
            "mc:tuna_fillet": 1,
            "mc:egg_beaten": 1,
            "mc:plate": 1
        }
    },
    "sasa_sushi": {
        "name": "mc:sasa_sushi",
        "result": {
            "id": "mc:sasa_sushi",
            "count": 3
        },
        "requiredLevel": 117,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:salmon_fillet": 1,
            "mc:shiitake": 1,
            "mc:bamboo_shoot": 1,
            "mc:plate": 1
        }
    },
    "kakinoha_sushi": {
        "name": "mc:kakinoha_sushi",
        "result": {
            "id": "mc:kakinoha_sushi",
            "count": 3
        },
        "requiredLevel": 98,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:blue_fish_fillet": 1,
            "mc:persimmon": 1,
            "mc:plate": 1
        }
    },
    "tako_wasa": {
        "name": "mc:tako_wasa",
        "result": {
            "id": "mc:tako_wasa",
            "count": 2
        },
        "requiredLevel": 50,
        "ingredients": {
            "mc:boiled_octopus": 1,
            "mc:grated_wasabi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        }
    },
    "hiyashi_tomato": {
        "name": "mc:hiyashi_tomato",
        "result": "mc:hiyashi_tomato",
        "requiredLevel": 13,
        "ingredients": {
            "mc:tomato": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "moro_kyu": {
        "name": "mc:moro_kyu",
        "result": "mc:moro_kyu",
        "requiredLevel": 13,
        "ingredients": {
            "mc:cucumber": 1,
            "mc:miso": 1,
            "mc:plate": 1
        }
    },
    "kohaku_namasu": {
        "name": "mc:kohaku_namasu",
        "result": {
            "id": "mc:kohaku_namasu",
            "count": 3
        },
        "requiredLevel": 57,
        "ingredients": {
            "mc:daikon": 1,
            "minecraft:carrot": 1,
            "mc:sweet_vinegar": 1,
            "minecraft:bowl": 1
        }
    },
    "chirashi_hinamatsuri": {
        "name": "mc:chirashi_hinamatsuri",
        "result": {
            "id": "mc:chirashi_hinamatsuri",
            "count": 2
        },
        "requiredLevel": 178,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:egg_beaten": 1,
            "mc:salmon_roe": 1,
            "mc:snow_peas": 1,
            "mc:boiled_octopus": 1,
            "minecraft:bowl": 1
        }
    },
    "yakisoba_bread": {
        "name": "mc:yakisoba_bread",
        "result": "mc:yakisoba_bread",
        "requiredLevel": 89,
        "ingredients": {
            "mc:circle_bread": 1,
            "mc:yakisoba": 1
        }
    },
    "caprese": {
        "name": "mc:caprese",
        "result": {
            "id": "mc:caprese",
            "count": 2
        },
        "requiredLevel": 90,
        "ingredients": {
            "mc:tomato_slice": 1,
            "mc:mozzarella": 1,
            "mc:basil": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        }
    },
    "caesar_salad": {
        "name": "mc:caesar_salad",
        "result": {
            "id": "mc:caesar_salad",
            "count": 2
        },
        "requiredLevel": 128,
        "ingredients": {
            "mc:lettuce_leaf": 2,
            "mc:parmesan": 1,
            "mc:bacon": 1,
            "mc:mayonnaise": 1,
            "mc:bread_crouton": 1,
            "minecraft:bowl": 1
        }
    },
    "cucumber_salad": {
        "name": "mc:cucumber_salad",
        "result": {
            "id": "mc:cucumber_salad",
            "count": 2
        },
        "requiredLevel": 102,
        "ingredients": {
            "mc:cucumber_slice": 1,
            "mc:tomato_cut": 1,
            "mc:onion_slice": 1,
            "mc:rice_vinegar": 1,
            "minecraft:bowl": 1
        }
    },
    "gyudon_egg": {
        "name": "mc:gyudon_egg",
        "result": "mc:gyudon_egg",
        "requiredLevel": 128,
        "ingredients": {
            "mc:gyudon": 1,
            "minecraft:egg": 1,
            "minecraft:bowl": 1
        }
    },
    "karaagedon": {
        "name": "mc:karaagedon",
        "result": "mc:karaagedon",
        "requiredLevel": 153,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:karaage": 1,
            "mc:teriyaki_sauce": 1,
            "minecraft:bowl": 1
        }
    },
    "shiso_onigiri": {
        "name": "mc:shiso_onigiri",
        "result": {
            "id": "mc:shiso_onigiri",
            "count": 2
        },
        "requiredLevel": 66,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:shiso_leaf": 1,
            "mc:salt": 1
        }
    },
    "tuna_sushi": {
        "name": "mc:tuna_sushi",
        "result": {
            "id": "mc:tuna_sushi",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:tuna_fillet": 1,
            "mc:plate": 1
        }
    },
    "salmon_sushi": {
        "name": "mc:salmon_sushi",
        "result": {
            "id": "mc:salmon_sushi",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:salmon_fillet": 1,
            "mc:plate": 1
        }
    },
    "tai_sushi": {
        "name": "mc:tai_sushi",
        "result": {
            "id": "mc:tai_sushi",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:tai": 1,
            "mc:plate": 1
        }
    },
    "ikura_sushi": {
        "name": "mc:ikura_sushi",
        "result": {
            "id": "mc:ikura_sushi",
            "count": 2
        },
        "requiredLevel": 95,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:salmon_roe": 1,
            "mc:nori": 1,
            "mc:plate": 1
        }
    },
    "shrimp_tempra_sushi": {
        "name": "mc:shrimp_tempra_sushi",
        "result": {
            "id": "mc:shrimp_tempra_sushi",
            "count": 2
        },
        "requiredLevel": 104,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:shrimp_tempra": 1,
            "mc:nori": 1,
            "mc:plate": 1
        }
    },
    "tekka_sushi": {
        "name": "mc:tekka_sushi",
        "result": {
            "id": "mc:tekka_sushi",
            "count": 2
        },
        "requiredLevel": 95,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:tuna_fillet": 1,
            "mc:nori": 1,
            "mc:plate": 1
        }
    },
    "fruit_parfait": {
        "name": "mc:fruit_parfait",
        "result": "mc:fruit_parfait",
        "requiredLevel": 117,
        "ingredients": {
            "mc:whipped_cream": 1,
            "mc:straw_berry": 1,
            "mc:banana_slice": 1,
            "mc:softcream": 1,
            "mc:cup": 1
        }
    },
    "daifuku": {
        "name": "mc:daifuku",
        "result": {
            "id": "mc:daifuku",
            "count": 2
        },
        "requiredLevel": 59,
        "ingredients": {
            "mc:mochi_dough": 1,
            "mc:anko": 1,
            "mc:plate": 1
        }
    },
    "straw_berry_daifuku": {
        "name": "mc:straw_berry_daifuku",
        "result": {
            "id": "mc:straw_berry_daifuku",
            "count": 2
        },
        "requiredLevel": 85,
        "ingredients": {
            "mc:mochi_dough": 1,
            "mc:koshian": 1,
            "mc:straw_berry": 1,
            "mc:plate": 1
        }
    },
    "chocolate_banana": {
        "name": "mc:chocolate_banana",
        "result": "mc:chocolate_banana",
        "requiredLevel": 71,
        "ingredients": {
            "mc:banana": 1,
            "mc:black_chocolate": 1,
            "minecraft:stick": 2
        }
    },
    "blt_sandwich": {
        "name": "mc:blt_sandwich",
        "result": {
            "id": "mc:blt_sandwich",
            "count": 2
        },
        "requiredLevel": 138,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:bacon": 1,
            "mc:lettuce_leaf": 1,
            "mc:tomato_slice": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        }
    },
    "club_sandwich": {
        "name": "mc:club_sandwich",
        "result": {
            "id": "mc:club_sandwich",
            "count": 2
        },
        "requiredLevel": 191,
        "ingredients": {
            "mc:shokupan": 2,
            "mc:chicken_breast": 1,
            "mc:bacon": 1,
            "mc:lettuce_leaf": 1,
            "mc:tomato_slice": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        }
    },
    "egg_sandwich": {
        "name": "mc:egg_sandwich",
        "result": {
            "id": "mc:egg_sandwich",
            "count": 2
        },
        "requiredLevel": 96,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:boiled_egg": 2,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        }
    },
    "ham_cheese_sandwich": {
        "name": "mc:ham_cheese_sandwich",
        "result": {
            "id": "mc:ham_cheese_sandwich",
            "count": 2
        },
        "requiredLevel": 110,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:ham": 1,
            "mc:cheese": 1,
            "mc:butter": 1,
            "mc:plate": 1
        }
    },
    "katsu_sando": {
        "name": "mc:katsu_sando",
        "result": {
            "id": "mc:katsu_sando",
            "count": 2
        },
        "requiredLevel": 167,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:tonkatsu": 1,
            "mc:cabbage_shredded": 1,
            "mc:tonkatsu_sauce": 1,
            "mc:plate": 1
        }
    },
    "tuna_sandwich": {
        "name": "mc:tuna_sandwich",
        "result": {
            "id": "mc:tuna_sandwich",
            "count": 2
        },
        "requiredLevel": 110,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:tuna_fillet": 1,
            "mc:mayonnaise": 1,
            "mc:onion_mizin": 1,
            "mc:plate": 1
        }
    },
    "fruit_sando": {
        "name": "mc:fruit_sando",
        "result": {
            "id": "mc:fruit_sando",
            "count": 2
        },
        "requiredLevel": 117,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:whipped_cream": 1,
            "mc:straw_berry": 1,
            "mc:kiwi": 1,
            "mc:plate": 1
        }
    },
    "lobster_roll": {
        "name": "mc:lobster_roll",
        "result": "mc:lobster_roll",
        "requiredLevel": 151,
        "ingredients": {
            "mc:circle_bread": 1,
            "mc:lobster": 1,
            "mc:mayonnaise": 1,
            "mc:butter": 1,
            "mc:plate": 1
        }
    },
    "cobb_salad": {
        "name": "mc:cobb_salad",
        "result": {
            "id": "mc:cobb_salad",
            "count": 2
        },
        "requiredLevel": 148,
        "ingredients": {
            "mc:lettuce_leaf": 2,
            "mc:chicken_breast": 1,
            "mc:bacon": 1,
            "mc:boiled_egg": 1,
            "mc:avocado_slice": 1,
            "mc:tomato_cut": 1,
            "minecraft:bowl": 1
        }
    },
    "tai_sashimi": {
        "name": "mc:tai_sashimi",
        "result": {
            "id": "mc:tai_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:tai": 1,
            "mc:plate": 1
        }
    },
    "tai_kaisendon": {
        "name": "mc:tai_kaisendon",
        "result": "mc:tai_kaisendon",
        "requiredLevel": 131,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:tai": 1,
            "minecraft:bowl": 1
        }
    },
    "tai_carpaccio": {
        "name": "mc:tai_carpaccio",
        "result": {
            "id": "mc:tai_carpaccio",
            "count": 2
        },
        "requiredLevel": 80,
        "ingredients": {
            "mc:tai": 1,
            "mc:ovlive_oil": 1,
            "mc:lemon_juice": 1,
            "mc:plate": 1
        }
    },
    "tai_ochazuke": {
        "name": "mc:tai_ochazuke",
        "result": "mc:tai_ochazuke",
        "requiredLevel": 78,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:tai": 1,
            "mc:green_tea_leaves": 1,
            "minecraft:bowl": 1
        }
    },
    "tai_chirashi": {
        "name": "mc:tai_chirashi",
        "result": "mc:tai_chirashi",
        "requiredLevel": 158,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:tai": 1,
            "mc:egg_beaten": 1,
            "mc:nori": 1,
            "minecraft:bowl": 1
        }
    },
    "buri_sashimi": {
        "name": "mc:buri_sashimi",
        "result": {
            "id": "mc:buri_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:buri": 1,
            "mc:plate": 1
        }
    },
    "buri_nigiri": {
        "name": "mc:buri_nigiri",
        "result": {
            "id": "mc:buri_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:buri": 1,
            "mc:plate": 1
        }
    },
    "buri_kaisendon": {
        "name": "mc:buri_kaisendon",
        "result": "mc:buri_kaisendon",
        "requiredLevel": 131,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:buri": 1,
            "minecraft:bowl": 1
        }
    },
    "buri_ochazuke": {
        "name": "mc:buri_ochazuke",
        "result": "mc:buri_ochazuke",
        "requiredLevel": 78,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:buri": 1,
            "mc:green_tea_leaves": 1,
            "minecraft:bowl": 1
        }
    },
    "buri_carpaccio": {
        "name": "mc:buri_carpaccio",
        "result": {
            "id": "mc:buri_carpaccio",
            "count": 2
        },
        "requiredLevel": 80,
        "ingredients": {
            "mc:buri": 1,
            "mc:ovlive_oil": 1,
            "mc:lemon_juice": 1,
            "mc:plate": 1
        }
    },
    "tuna_sashimi": {
        "name": "mc:tuna_sashimi",
        "result": {
            "id": "mc:tuna_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:tuna": 1,
            "mc:plate": 1
        }
    },
    "tuna_kaisendon": {
        "name": "mc:tuna_kaisendon",
        "result": "mc:tuna_kaisendon",
        "requiredLevel": 131,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:tuna": 1,
            "minecraft:bowl": 1
        }
    },
    "tuna_ochazuke": {
        "name": "mc:tuna_ochazuke",
        "result": "mc:tuna_ochazuke",
        "requiredLevel": 78,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:tuna": 1,
            "mc:green_tea_leaves": 1,
            "minecraft:bowl": 1
        }
    },
    "tuna_chirashi": {
        "name": "mc:tuna_chirashi",
        "result": "mc:tuna_chirashi",
        "requiredLevel": 158,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:tuna": 1,
            "mc:egg_beaten": 1,
            "mc:nori": 1,
            "minecraft:bowl": 1
        }
    },
    "tuna_onigiri": {
        "name": "mc:tuna_onigiri",
        "result": "mc:tuna_onigiri",
        "requiredLevel": 87,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:tuna": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "tuna_yukhoe": {
        "name": "mc:tuna_yukhoe",
        "result": "mc:tuna_yukhoe",
        "requiredLevel": 109,
        "ingredients": {
            "mc:tuna": 1,
            "mc:gochujang": 1,
            "mc:sesame_oil": 1,
            "minecraft:egg": 1,
            "minecraft:bowl": 1
        }
    },
    "tuna_carpaccio": {
        "name": "mc:tuna_carpaccio",
        "result": {
            "id": "mc:tuna_carpaccio",
            "count": 2
        },
        "requiredLevel": 80,
        "ingredients": {
            "mc:tuna": 1,
            "mc:ovlive_oil": 1,
            "mc:lemon_juice": 1,
            "mc:plate": 1
        }
    },
    "skipjack_tuna_sashimi": {
        "name": "mc:skipjack_tuna_sashimi",
        "result": {
            "id": "mc:skipjack_tuna_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:skipjack_tuna": 1,
            "mc:plate": 1
        }
    },
    "skipjack_tuna_nigiri": {
        "name": "mc:skipjack_tuna_nigiri",
        "result": {
            "id": "mc:skipjack_tuna_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:skipjack_tuna": 1,
            "mc:plate": 1
        }
    },
    "skipjack_tuna_kaisendon": {
        "name": "mc:skipjack_tuna_kaisendon",
        "result": "mc:skipjack_tuna_kaisendon",
        "requiredLevel": 131,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:skipjack_tuna": 1,
            "minecraft:bowl": 1
        }
    },
    "skipjack_tuna_namerou": {
        "name": "mc:skipjack_tuna_namerou",
        "result": "mc:skipjack_tuna_namerou",
        "requiredLevel": 92,
        "ingredients": {
            "mc:skipjack_tuna": 1,
            "mc:miso": 1,
            "mc:green_onion": 1,
            "mc:grated_ginger": 1,
            "minecraft:bowl": 1
        }
    },
    "skipjack_tuna_onigiri": {
        "name": "mc:skipjack_tuna_onigiri",
        "result": "mc:skipjack_tuna_onigiri",
        "requiredLevel": 87,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:skipjack_tuna": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "skipjack_tuna_yukhoe": {
        "name": "mc:skipjack_tuna_yukhoe",
        "result": "mc:skipjack_tuna_yukhoe",
        "requiredLevel": 109,
        "ingredients": {
            "mc:skipjack_tuna": 1,
            "mc:gochujang": 1,
            "mc:sesame_oil": 1,
            "minecraft:egg": 1,
            "minecraft:bowl": 1
        }
    },
    "mackerel_nigiri": {
        "name": "mc:mackerel_nigiri",
        "result": {
            "id": "mc:mackerel_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:mackerel": 1,
            "mc:plate": 1
        }
    },
    "mackerel_namerou": {
        "name": "mc:mackerel_namerou",
        "result": "mc:mackerel_namerou",
        "requiredLevel": 92,
        "ingredients": {
            "mc:mackerel": 1,
            "mc:miso": 1,
            "mc:green_onion": 1,
            "mc:grated_ginger": 1,
            "minecraft:bowl": 1
        }
    },
    "mackerel_ochazuke": {
        "name": "mc:mackerel_ochazuke",
        "result": "mc:mackerel_ochazuke",
        "requiredLevel": 78,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:mackerel": 1,
            "mc:green_tea_leaves": 1,
            "minecraft:bowl": 1
        }
    },
    "mackerel_onigiri": {
        "name": "mc:mackerel_onigiri",
        "result": "mc:mackerel_onigiri",
        "requiredLevel": 87,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:mackerel": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "mackerel_sashimi": {
        "name": "mc:mackerel_sashimi",
        "result": {
            "id": "mc:mackerel_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:mackerel": 1,
            "mc:plate": 1
        }
    },
    "horse_mackerel_sashimi": {
        "name": "mc:horse_mackerel_sashimi",
        "result": {
            "id": "mc:horse_mackerel_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:horse_mackerel": 1,
            "mc:plate": 1
        }
    },
    "horse_mackerel_nigiri": {
        "name": "mc:horse_mackerel_nigiri",
        "result": {
            "id": "mc:horse_mackerel_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:horse_mackerel": 1,
            "mc:plate": 1
        }
    },
    "horse_mackerel_namerou": {
        "name": "mc:horse_mackerel_namerou",
        "result": "mc:horse_mackerel_namerou",
        "requiredLevel": 92,
        "ingredients": {
            "mc:horse_mackerel": 1,
            "mc:miso": 1,
            "mc:green_onion": 1,
            "mc:grated_ginger": 1,
            "minecraft:bowl": 1
        }
    },
    "saury_nigiri": {
        "name": "mc:saury_nigiri",
        "result": {
            "id": "mc:saury_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:saury": 1,
            "mc:plate": 1
        }
    },
    "saury_sashimi": {
        "name": "mc:saury_sashimi",
        "result": {
            "id": "mc:saury_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:saury": 1,
            "mc:plate": 1
        }
    },
    "saury_namerou": {
        "name": "mc:saury_namerou",
        "result": "mc:saury_namerou",
        "requiredLevel": 92,
        "ingredients": {
            "mc:saury": 1,
            "mc:miso": 1,
            "mc:green_onion": 1,
            "mc:grated_ginger": 1,
            "minecraft:bowl": 1
        }
    },
    "sardine_sashimi": {
        "name": "mc:sardine_sashimi",
        "result": {
            "id": "mc:sardine_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:sardine": 1,
            "mc:plate": 1
        }
    },
    "sardine_nigiri": {
        "name": "mc:sardine_nigiri",
        "result": {
            "id": "mc:sardine_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:sardine": 1,
            "mc:plate": 1
        }
    },
    "sardine_namerou": {
        "name": "mc:sardine_namerou",
        "result": "mc:sardine_namerou",
        "requiredLevel": 92,
        "ingredients": {
            "mc:sardine": 1,
            "mc:miso": 1,
            "mc:green_onion": 1,
            "mc:grated_ginger": 1,
            "minecraft:bowl": 1
        }
    },
    "sardine_onigiri": {
        "name": "mc:sardine_onigiri",
        "result": "mc:sardine_onigiri",
        "requiredLevel": 87,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:sardine": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "flounder_sashimi": {
        "name": "mc:flounder_sashimi",
        "result": {
            "id": "mc:flounder_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:flounder": 1,
            "mc:plate": 1
        }
    },
    "flounder_nigiri": {
        "name": "mc:flounder_nigiri",
        "result": {
            "id": "mc:flounder_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:flounder": 1,
            "mc:plate": 1
        }
    },
    "flounder_carpaccio": {
        "name": "mc:flounder_carpaccio",
        "result": {
            "id": "mc:flounder_carpaccio",
            "count": 2
        },
        "requiredLevel": 80,
        "ingredients": {
            "mc:flounder": 1,
            "mc:ovlive_oil": 1,
            "mc:lemon_juice": 1,
            "mc:plate": 1
        }
    },
    "spanish_mackerel_sashimi": {
        "name": "mc:spanish_mackerel_sashimi",
        "result": {
            "id": "mc:spanish_mackerel_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:spanish_mackerel": 1,
            "mc:plate": 1
        }
    },
    "spanish_mackerel_nigiri": {
        "name": "mc:spanish_mackerel_nigiri",
        "result": {
            "id": "mc:spanish_mackerel_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:spanish_mackerel": 1,
            "mc:plate": 1
        }
    },
    "amberjack_sashimi": {
        "name": "mc:amberjack_sashimi",
        "result": {
            "id": "mc:amberjack_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:amberjack": 1,
            "mc:plate": 1
        }
    },
    "amberjack_nigiri": {
        "name": "mc:amberjack_nigiri",
        "result": {
            "id": "mc:amberjack_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:amberjack": 1,
            "mc:plate": 1
        }
    },
    "amberjack_kaisendon": {
        "name": "mc:amberjack_kaisendon",
        "result": "mc:amberjack_kaisendon",
        "requiredLevel": 131,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:amberjack": 1,
            "minecraft:bowl": 1
        }
    },
    "amberjack_carpaccio": {
        "name": "mc:amberjack_carpaccio",
        "result": {
            "id": "mc:amberjack_carpaccio",
            "count": 2
        },
        "requiredLevel": 80,
        "ingredients": {
            "mc:amberjack": 1,
            "mc:ovlive_oil": 1,
            "mc:lemon_juice": 1,
            "mc:plate": 1
        }
    },
    "yellowtail_amberjack_sashimi": {
        "name": "mc:yellowtail_amberjack_sashimi",
        "result": {
            "id": "mc:yellowtail_amberjack_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:yellowtail_amberjack": 1,
            "mc:plate": 1
        }
    },
    "yellowtail_amberjack_nigiri": {
        "name": "mc:yellowtail_amberjack_nigiri",
        "result": {
            "id": "mc:yellowtail_amberjack_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:yellowtail_amberjack": 1,
            "mc:plate": 1
        }
    },
    "yellowtail_amberjack_kaisendon": {
        "name": "mc:yellowtail_amberjack_kaisendon",
        "result": "mc:yellowtail_amberjack_kaisendon",
        "requiredLevel": 131,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:yellowtail_amberjack": 1,
            "minecraft:bowl": 1
        }
    },
    "yellowtail_amberjack_carpaccio": {
        "name": "mc:yellowtail_amberjack_carpaccio",
        "result": {
            "id": "mc:yellowtail_amberjack_carpaccio",
            "count": 2
        },
        "requiredLevel": 80,
        "ingredients": {
            "mc:yellowtail_amberjack": 1,
            "mc:ovlive_oil": 1,
            "mc:lemon_juice": 1,
            "mc:plate": 1
        }
    },
    "sea_bass_sashimi": {
        "name": "mc:sea_bass_sashimi",
        "result": {
            "id": "mc:sea_bass_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:sea_bass": 1,
            "mc:plate": 1
        }
    },
    "sea_bass_nigiri": {
        "name": "mc:sea_bass_nigiri",
        "result": {
            "id": "mc:sea_bass_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:sea_bass": 1,
            "mc:plate": 1
        }
    },
    "sea_bass_carpaccio": {
        "name": "mc:sea_bass_carpaccio",
        "result": {
            "id": "mc:sea_bass_carpaccio",
            "count": 2
        },
        "requiredLevel": 80,
        "ingredients": {
            "mc:sea_bass": 1,
            "mc:ovlive_oil": 1,
            "mc:lemon_juice": 1,
            "mc:plate": 1
        }
    },
    "sea_bass_ceviche": {
        "name": "mc:sea_bass_ceviche",
        "result": {
            "id": "mc:sea_bass_ceviche",
            "count": 2
        },
        "requiredLevel": 98,
        "ingredients": {
            "mc:sea_bass": 1,
            "mc:lime": 1,
            "mc:onion_slice": 1,
            "mc:cilantro": 1,
            "minecraft:bowl": 1
        }
    },
    "rockfish_sashimi": {
        "name": "mc:rockfish_sashimi",
        "result": {
            "id": "mc:rockfish_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:rockfish": 1,
            "mc:plate": 1
        }
    },
    "conger_eel_nigiri": {
        "name": "mc:conger_eel_nigiri",
        "result": {
            "id": "mc:conger_eel_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:conger_eel": 1,
            "mc:plate": 1
        }
    },
    "conger_eel_ochazuke": {
        "name": "mc:conger_eel_ochazuke",
        "result": "mc:conger_eel_ochazuke",
        "requiredLevel": 78,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:conger_eel": 1,
            "mc:green_tea_leaves": 1,
            "minecraft:bowl": 1
        }
    },
    "eel_nigiri": {
        "name": "mc:eel_nigiri",
        "result": {
            "id": "mc:eel_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:eel": 1,
            "mc:plate": 1
        }
    },
    "eel_ochazuke": {
        "name": "mc:eel_ochazuke",
        "result": "mc:eel_ochazuke",
        "requiredLevel": 78,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:eel": 1,
            "mc:green_tea_leaves": 1,
            "minecraft:bowl": 1
        }
    },
    "rainbow_trout_carpaccio": {
        "name": "mc:rainbow_trout_carpaccio",
        "result": {
            "id": "mc:rainbow_trout_carpaccio",
            "count": 2
        },
        "requiredLevel": 80,
        "ingredients": {
            "mc:rainbow_trout": 1,
            "mc:ovlive_oil": 1,
            "mc:lemon_juice": 1,
            "mc:plate": 1
        }
    },
    "cherry_salmon_nigiri": {
        "name": "mc:cherry_salmon_nigiri",
        "result": {
            "id": "mc:cherry_salmon_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:cherry_salmon": 1,
            "mc:plate": 1
        }
    },
    "cherry_salmon_ochazuke": {
        "name": "mc:cherry_salmon_ochazuke",
        "result": "mc:cherry_salmon_ochazuke",
        "requiredLevel": 78,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:cherry_salmon": 1,
            "mc:green_tea_leaves": 1,
            "minecraft:bowl": 1
        }
    },
    "cherry_salmon_chirashi": {
        "name": "mc:cherry_salmon_chirashi",
        "result": "mc:cherry_salmon_chirashi",
        "requiredLevel": 158,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:cherry_salmon": 1,
            "mc:egg_beaten": 1,
            "mc:nori": 1,
            "minecraft:bowl": 1
        }
    },
    "cherry_salmon_onigiri": {
        "name": "mc:cherry_salmon_onigiri",
        "result": "mc:cherry_salmon_onigiri",
        "requiredLevel": 87,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:cherry_salmon": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "cherry_salmon_sashimi": {
        "name": "mc:cherry_salmon_sashimi",
        "result": {
            "id": "mc:cherry_salmon_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:cherry_salmon": 1,
            "mc:plate": 1
        }
    },
    "cherry_salmon_carpaccio": {
        "name": "mc:cherry_salmon_carpaccio",
        "result": {
            "id": "mc:cherry_salmon_carpaccio",
            "count": 2
        },
        "requiredLevel": 80,
        "ingredients": {
            "mc:cherry_salmon": 1,
            "mc:ovlive_oil": 1,
            "mc:lemon_juice": 1,
            "mc:plate": 1
        }
    },
    "anchovy_sashimi": {
        "name": "mc:anchovy_sashimi",
        "result": {
            "id": "mc:anchovy_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:anchovy": 1,
            "mc:plate": 1
        }
    },
    "anchovy_namerou": {
        "name": "mc:anchovy_namerou",
        "result": "mc:anchovy_namerou",
        "requiredLevel": 92,
        "ingredients": {
            "mc:anchovy": 1,
            "mc:miso": 1,
            "mc:green_onion": 1,
            "mc:grated_ginger": 1,
            "minecraft:bowl": 1
        }
    },
    "anchovy_onigiri": {
        "name": "mc:anchovy_onigiri",
        "result": "mc:anchovy_onigiri",
        "requiredLevel": 87,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:anchovy": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "filefish_sashimi": {
        "name": "mc:filefish_sashimi",
        "result": {
            "id": "mc:filefish_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:filefish": 1,
            "mc:plate": 1
        }
    },
    "halfbeak_sashimi": {
        "name": "mc:halfbeak_sashimi",
        "result": {
            "id": "mc:halfbeak_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:halfbeak": 1,
            "mc:plate": 1
        }
    },
    "halfbeak_nigiri": {
        "name": "mc:halfbeak_nigiri",
        "result": {
            "id": "mc:halfbeak_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:halfbeak": 1,
            "mc:plate": 1
        }
    },
    "blowfish_sashimi": {
        "name": "mc:blowfish_sashimi",
        "result": {
            "id": "mc:blowfish_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:blowfish": 1,
            "mc:plate": 1
        }
    },
    "octopus_sashimi": {
        "name": "mc:octopus_sashimi",
        "result": {
            "id": "mc:octopus_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:octopus": 1,
            "mc:plate": 1
        }
    },
    "octopus_nigiri": {
        "name": "mc:octopus_nigiri",
        "result": {
            "id": "mc:octopus_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:octopus": 1,
            "mc:plate": 1
        }
    },
    "octopus_carpaccio": {
        "name": "mc:octopus_carpaccio",
        "result": {
            "id": "mc:octopus_carpaccio",
            "count": 2
        },
        "requiredLevel": 80,
        "ingredients": {
            "mc:octopus": 1,
            "mc:ovlive_oil": 1,
            "mc:lemon_juice": 1,
            "mc:plate": 1
        }
    },
    "octopus_karashi_su_miso": {
        "name": "mc:octopus_karashi_su_miso",
        "result": {
            "id": "mc:octopus_karashi_su_miso",
            "count": 2
        },
        "requiredLevel": 111,
        "ingredients": {
            "mc:octopus": 1,
            "mc:sweet_miso": 1,
            "mc:rice_vinegar": 1,
            "mc:karashi": 1,
            "minecraft:bowl": 1
        }
    },
    "octopus_sunomono": {
        "name": "mc:octopus_sunomono",
        "result": {
            "id": "mc:octopus_sunomono",
            "count": 2
        },
        "requiredLevel": 84,
        "ingredients": {
            "mc:octopus": 1,
            "mc:cucumber_slice": 1,
            "mc:sweet_vinegar": 1,
            "minecraft:bowl": 1
        }
    },
    "octopus_chirashi": {
        "name": "mc:octopus_chirashi",
        "result": "mc:octopus_chirashi",
        "requiredLevel": 158,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:octopus": 1,
            "mc:egg_beaten": 1,
            "mc:nori": 1,
            "minecraft:bowl": 1
        }
    },
    "octopus_ceviche": {
        "name": "mc:octopus_ceviche",
        "result": {
            "id": "mc:octopus_ceviche",
            "count": 2
        },
        "requiredLevel": 98,
        "ingredients": {
            "mc:octopus": 1,
            "mc:lime": 1,
            "mc:onion_slice": 1,
            "mc:cilantro": 1,
            "minecraft:bowl": 1
        }
    },
    "shrimp_nigiri": {
        "name": "mc:shrimp_nigiri",
        "result": {
            "id": "mc:shrimp_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:shrimp": 1,
            "mc:plate": 1
        }
    },
    "shrimp_sashimi": {
        "name": "mc:shrimp_sashimi",
        "result": {
            "id": "mc:shrimp_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:shrimp": 1,
            "mc:plate": 1
        }
    },
    "shrimp_ceviche": {
        "name": "mc:shrimp_ceviche",
        "result": {
            "id": "mc:shrimp_ceviche",
            "count": 2
        },
        "requiredLevel": 98,
        "ingredients": {
            "mc:shrimp": 1,
            "mc:lime": 1,
            "mc:onion_slice": 1,
            "mc:cilantro": 1,
            "minecraft:bowl": 1
        }
    },
    "shrimp_chirashi": {
        "name": "mc:shrimp_chirashi",
        "result": "mc:shrimp_chirashi",
        "requiredLevel": 158,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:shrimp": 1,
            "mc:egg_beaten": 1,
            "mc:nori": 1,
            "minecraft:bowl": 1
        }
    },
    "crab_sunomono": {
        "name": "mc:crab_sunomono",
        "result": {
            "id": "mc:crab_sunomono",
            "count": 2
        },
        "requiredLevel": 84,
        "ingredients": {
            "mc:crab": 1,
            "mc:cucumber_slice": 1,
            "mc:sweet_vinegar": 1,
            "minecraft:bowl": 1
        }
    },
    "crab_chirashi": {
        "name": "mc:crab_chirashi",
        "result": "mc:crab_chirashi",
        "requiredLevel": 158,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:crab": 1,
            "mc:egg_beaten": 1,
            "mc:nori": 1,
            "minecraft:bowl": 1
        }
    },
    "scallop_sashimi": {
        "name": "mc:scallop_sashimi",
        "result": {
            "id": "mc:scallop_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:scallop": 1,
            "mc:plate": 1
        }
    },
    "scallop_nigiri": {
        "name": "mc:scallop_nigiri",
        "result": {
            "id": "mc:scallop_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:scallop": 1,
            "mc:plate": 1
        }
    },
    "scallop_carpaccio": {
        "name": "mc:scallop_carpaccio",
        "result": {
            "id": "mc:scallop_carpaccio",
            "count": 2
        },
        "requiredLevel": 80,
        "ingredients": {
            "mc:scallop": 1,
            "mc:ovlive_oil": 1,
            "mc:lemon_juice": 1,
            "mc:plate": 1
        }
    },
    "scallop_chirashi": {
        "name": "mc:scallop_chirashi",
        "result": "mc:scallop_chirashi",
        "requiredLevel": 158,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:scallop": 1,
            "mc:egg_beaten": 1,
            "mc:nori": 1,
            "minecraft:bowl": 1
        }
    },
    "scallop_ceviche": {
        "name": "mc:scallop_ceviche",
        "result": {
            "id": "mc:scallop_ceviche",
            "count": 2
        },
        "requiredLevel": 98,
        "ingredients": {
            "mc:scallop": 1,
            "mc:lime": 1,
            "mc:onion_slice": 1,
            "mc:cilantro": 1,
            "minecraft:bowl": 1
        }
    },
    "abalone_sashimi": {
        "name": "mc:abalone_sashimi",
        "result": {
            "id": "mc:abalone_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:abalone": 1,
            "mc:plate": 1
        }
    },
    "abalone_nigiri": {
        "name": "mc:abalone_nigiri",
        "result": {
            "id": "mc:abalone_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:abalone": 1,
            "mc:plate": 1
        }
    },
    "sea_urchin_gunkan": {
        "name": "mc:sea_urchin_gunkan",
        "result": {
            "id": "mc:sea_urchin_gunkan",
            "count": 2
        },
        "requiredLevel": 95,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:sea_urchin": 1,
            "mc:nori": 1,
            "mc:plate": 1
        }
    },
    "sea_urchin_kaisendon": {
        "name": "mc:sea_urchin_kaisendon",
        "result": "mc:sea_urchin_kaisendon",
        "requiredLevel": 131,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:sea_urchin": 1,
            "minecraft:bowl": 1
        }
    },
    "mantis_shrimp_nigiri": {
        "name": "mc:mantis_shrimp_nigiri",
        "result": {
            "id": "mc:mantis_shrimp_nigiri",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:mantis_shrimp": 1,
            "mc:plate": 1
        }
    },
    "mahi_mahi_ceviche": {
        "name": "mc:mahi_mahi_ceviche",
        "result": {
            "id": "mc:mahi_mahi_ceviche",
            "count": 2
        },
        "requiredLevel": 98,
        "ingredients": {
            "mc:mahi_mahi": 1,
            "mc:lime": 1,
            "mc:onion_slice": 1,
            "mc:cilantro": 1,
            "minecraft:bowl": 1
        }
    },
    "snapper_ceviche": {
        "name": "mc:snapper_ceviche",
        "result": {
            "id": "mc:snapper_ceviche",
            "count": 2
        },
        "requiredLevel": 98,
        "ingredients": {
            "mc:snapper": 1,
            "mc:lime": 1,
            "mc:onion_slice": 1,
            "mc:cilantro": 1,
            "minecraft:bowl": 1
        }
    },
    "grouper_sashimi": {
        "name": "mc:grouper_sashimi",
        "result": {
            "id": "mc:grouper_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:grouper": 1,
            "mc:plate": 1
        }
    },
    "carp_sashimi": {
        "name": "mc:carp_sashimi",
        "result": {
            "id": "mc:carp_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:carp": 1,
            "mc:plate": 1
        }
    },
    "tilapia_ceviche": {
        "name": "mc:tilapia_ceviche",
        "result": {
            "id": "mc:tilapia_ceviche",
            "count": 2
        },
        "requiredLevel": 98,
        "ingredients": {
            "mc:tilapia": 1,
            "mc:lime": 1,
            "mc:onion_slice": 1,
            "mc:cilantro": 1,
            "minecraft:bowl": 1
        }
    },
    "halibut_sashimi": {
        "name": "mc:halibut_sashimi",
        "result": {
            "id": "mc:halibut_sashimi",
            "count": 2
        },
        "requiredLevel": 40,
        "ingredients": {
            "mc:halibut": 1,
            "mc:plate": 1
        }
    },
    "veg_cabbage_salad": {
        "name": "mc:veg_cabbage_salad",
        "result": {
            "id": "mc:veg_cabbage_salad",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:cabbage": 1,
            "mc:lettuce_leaf": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_cabbage_shiokombu": {
        "name": "mc:veg_cabbage_shiokombu",
        "result": {
            "id": "mc:veg_cabbage_shiokombu",
            "count": 2
        },
        "requiredLevel": 60,
        "ingredients": {
            "mc:cabbage": 1,
            "mc:kombu": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_napa_shiokombu": {
        "name": "mc:veg_napa_shiokombu",
        "result": {
            "id": "mc:veg_napa_shiokombu",
            "count": 2
        },
        "requiredLevel": 60,
        "ingredients": {
            "mc:napa_cabbage": 1,
            "mc:kombu": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_onion_salad": {
        "name": "mc:veg_onion_salad",
        "result": {
            "id": "mc:veg_onion_salad",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:onion": 1,
            "mc:lettuce_leaf": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_onion_marinade": {
        "name": "mc:veg_onion_marinade",
        "result": {
            "id": "mc:veg_onion_marinade",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:onion": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        }
    },
    "veg_tomato_salad": {
        "name": "mc:veg_tomato_salad",
        "result": {
            "id": "mc:veg_tomato_salad",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:tomato": 1,
            "mc:lettuce_leaf": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_tomato_marinade": {
        "name": "mc:veg_tomato_marinade",
        "result": {
            "id": "mc:veg_tomato_marinade",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:tomato": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        }
    },
    "veg_carrot_salad": {
        "name": "mc:veg_carrot_salad",
        "result": {
            "id": "mc:veg_carrot_salad",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "minecraft:carrot": 1,
            "mc:lettuce_leaf": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_carrot_shiraae": {
        "name": "mc:veg_carrot_shiraae",
        "result": {
            "id": "mc:veg_carrot_shiraae",
            "count": 2
        },
        "requiredLevel": 91,
        "ingredients": {
            "minecraft:carrot": 1,
            "mc:tofu": 1,
            "mc:sesame_paste": 1,
            "minecraft:sugar": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_carrot_marinade": {
        "name": "mc:veg_carrot_marinade",
        "result": {
            "id": "mc:veg_carrot_marinade",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "minecraft:carrot": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        }
    },
    "veg_daikon_sunomono": {
        "name": "mc:veg_daikon_sunomono",
        "result": {
            "id": "mc:veg_daikon_sunomono",
            "count": 2
        },
        "requiredLevel": 62,
        "ingredients": {
            "mc:daikon": 1,
            "mc:sweet_vinegar": 1,
            "mc:wakame": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_daikon_shiokombu": {
        "name": "mc:veg_daikon_shiokombu",
        "result": {
            "id": "mc:veg_daikon_shiokombu",
            "count": 2
        },
        "requiredLevel": 60,
        "ingredients": {
            "mc:daikon": 1,
            "mc:kombu": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_eggplant_marinade": {
        "name": "mc:veg_eggplant_marinade",
        "result": {
            "id": "mc:veg_eggplant_marinade",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:eggplant": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        }
    },
    "veg_cucumber_salad": {
        "name": "mc:veg_cucumber_salad",
        "result": {
            "id": "mc:veg_cucumber_salad",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:cucumber": 1,
            "mc:lettuce_leaf": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_cucumber_sumiso": {
        "name": "mc:veg_cucumber_sumiso",
        "result": {
            "id": "mc:veg_cucumber_sumiso",
            "count": 2
        },
        "requiredLevel": 70,
        "ingredients": {
            "mc:cucumber": 1,
            "mc:sweet_miso": 1,
            "mc:rice_vinegar": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_cucumber_sunomono": {
        "name": "mc:veg_cucumber_sunomono",
        "result": {
            "id": "mc:veg_cucumber_sunomono",
            "count": 2
        },
        "requiredLevel": 62,
        "ingredients": {
            "mc:cucumber": 1,
            "mc:sweet_vinegar": 1,
            "mc:wakame": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_cucumber_shiokombu": {
        "name": "mc:veg_cucumber_shiokombu",
        "result": {
            "id": "mc:veg_cucumber_shiokombu",
            "count": 2
        },
        "requiredLevel": 60,
        "ingredients": {
            "mc:cucumber": 1,
            "mc:kombu": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_spinach_shiraae": {
        "name": "mc:veg_spinach_shiraae",
        "result": {
            "id": "mc:veg_spinach_shiraae",
            "count": 2
        },
        "requiredLevel": 91,
        "ingredients": {
            "mc:spinach": 1,
            "mc:tofu": 1,
            "mc:sesame_paste": 1,
            "minecraft:sugar": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_pumpkin_mayo_salad": {
        "name": "mc:veg_pumpkin_mayo_salad",
        "result": {
            "id": "mc:veg_pumpkin_mayo_salad",
            "count": 2
        },
        "requiredLevel": 63,
        "ingredients": {
            "minecraft:pumpkin": 1,
            "mc:mayonnaise": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_corn_salad": {
        "name": "mc:veg_corn_salad",
        "result": {
            "id": "mc:veg_corn_salad",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:lettuce_leaf": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_bell_pepper_shiokombu": {
        "name": "mc:veg_bell_pepper_shiokombu",
        "result": {
            "id": "mc:veg_bell_pepper_shiokombu",
            "count": 2
        },
        "requiredLevel": 60,
        "ingredients": {
            "mc:bell_pepper": 1,
            "mc:kombu": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_lettuce_salad": {
        "name": "mc:veg_lettuce_salad",
        "result": {
            "id": "mc:veg_lettuce_salad",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:lettuce": 1,
            "mc:lettuce_leaf": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_leek_sumiso": {
        "name": "mc:veg_leek_sumiso",
        "result": {
            "id": "mc:veg_leek_sumiso",
            "count": 2
        },
        "requiredLevel": 70,
        "ingredients": {
            "mc:leek": 1,
            "mc:sweet_miso": 1,
            "mc:rice_vinegar": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_burdock_mayo_salad": {
        "name": "mc:veg_burdock_mayo_salad",
        "result": {
            "id": "mc:veg_burdock_mayo_salad",
            "count": 2
        },
        "requiredLevel": 63,
        "ingredients": {
            "mc:burdock": 1,
            "mc:mayonnaise": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_lotus_mayo_salad": {
        "name": "mc:veg_lotus_mayo_salad",
        "result": {
            "id": "mc:veg_lotus_mayo_salad",
            "count": 2
        },
        "requiredLevel": 63,
        "ingredients": {
            "mc:lotus_root": 1,
            "mc:mayonnaise": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_lotus_sunomono": {
        "name": "mc:veg_lotus_sunomono",
        "result": {
            "id": "mc:veg_lotus_sunomono",
            "count": 2
        },
        "requiredLevel": 62,
        "ingredients": {
            "mc:lotus_root": 1,
            "mc:sweet_vinegar": 1,
            "mc:wakame": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_asparagus_shiraae": {
        "name": "mc:veg_asparagus_shiraae",
        "result": {
            "id": "mc:veg_asparagus_shiraae",
            "count": 2
        },
        "requiredLevel": 91,
        "ingredients": {
            "mc:asparagus": 1,
            "mc:tofu": 1,
            "mc:sesame_paste": 1,
            "minecraft:sugar": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_zucchini_marinade": {
        "name": "mc:veg_zucchini_marinade",
        "result": {
            "id": "mc:veg_zucchini_marinade",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:zucchini": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        }
    },
    "veg_broccoli_mayo_salad": {
        "name": "mc:veg_broccoli_mayo_salad",
        "result": {
            "id": "mc:veg_broccoli_mayo_salad",
            "count": 2
        },
        "requiredLevel": 63,
        "ingredients": {
            "mc:broccoli": 1,
            "mc:mayonnaise": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_broccoli_shiraae": {
        "name": "mc:veg_broccoli_shiraae",
        "result": {
            "id": "mc:veg_broccoli_shiraae",
            "count": 2
        },
        "requiredLevel": 91,
        "ingredients": {
            "mc:broccoli": 1,
            "mc:tofu": 1,
            "mc:sesame_paste": 1,
            "minecraft:sugar": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_cauliflower_marinade": {
        "name": "mc:veg_cauliflower_marinade",
        "result": {
            "id": "mc:veg_cauliflower_marinade",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:cauliflower": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        }
    },
    "veg_komatsuna_shiraae": {
        "name": "mc:veg_komatsuna_shiraae",
        "result": {
            "id": "mc:veg_komatsuna_shiraae",
            "count": 2
        },
        "requiredLevel": 91,
        "ingredients": {
            "mc:komatsuna": 1,
            "mc:tofu": 1,
            "mc:sesame_paste": 1,
            "minecraft:sugar": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_mizuna_salad": {
        "name": "mc:veg_mizuna_salad",
        "result": {
            "id": "mc:veg_mizuna_salad",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:mizuna": 1,
            "mc:lettuce_leaf": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_mizuna_shiraae": {
        "name": "mc:veg_mizuna_shiraae",
        "result": {
            "id": "mc:veg_mizuna_shiraae",
            "count": 2
        },
        "requiredLevel": 91,
        "ingredients": {
            "mc:mizuna": 1,
            "mc:tofu": 1,
            "mc:sesame_paste": 1,
            "minecraft:sugar": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_mizuna_sunomono": {
        "name": "mc:veg_mizuna_sunomono",
        "result": {
            "id": "mc:veg_mizuna_sunomono",
            "count": 2
        },
        "requiredLevel": 62,
        "ingredients": {
            "mc:mizuna": 1,
            "mc:sweet_vinegar": 1,
            "mc:wakame": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_mizuna_shiokombu": {
        "name": "mc:veg_mizuna_shiokombu",
        "result": {
            "id": "mc:veg_mizuna_shiokombu",
            "count": 2
        },
        "requiredLevel": 60,
        "ingredients": {
            "mc:mizuna": 1,
            "mc:kombu": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_shungiku_salad": {
        "name": "mc:veg_shungiku_salad",
        "result": {
            "id": "mc:veg_shungiku_salad",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:shungiku": 1,
            "mc:lettuce_leaf": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_shungiku_shiraae": {
        "name": "mc:veg_shungiku_shiraae",
        "result": {
            "id": "mc:veg_shungiku_shiraae",
            "count": 2
        },
        "requiredLevel": 91,
        "ingredients": {
            "mc:shungiku": 1,
            "mc:tofu": 1,
            "mc:sesame_paste": 1,
            "minecraft:sugar": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_okra_shiraae": {
        "name": "mc:veg_okra_shiraae",
        "result": {
            "id": "mc:veg_okra_shiraae",
            "count": 2
        },
        "requiredLevel": 91,
        "ingredients": {
            "mc:okra": 1,
            "mc:tofu": 1,
            "mc:sesame_paste": 1,
            "minecraft:sugar": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_okra_sunomono": {
        "name": "mc:veg_okra_sunomono",
        "result": {
            "id": "mc:veg_okra_sunomono",
            "count": 2
        },
        "requiredLevel": 62,
        "ingredients": {
            "mc:okra": 1,
            "mc:sweet_vinegar": 1,
            "mc:wakame": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_snow_peas_shiraae": {
        "name": "mc:veg_snow_peas_shiraae",
        "result": {
            "id": "mc:veg_snow_peas_shiraae",
            "count": 2
        },
        "requiredLevel": 91,
        "ingredients": {
            "mc:snow_peas": 1,
            "mc:tofu": 1,
            "mc:sesame_paste": 1,
            "minecraft:sugar": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_green_beans_shiraae": {
        "name": "mc:veg_green_beans_shiraae",
        "result": {
            "id": "mc:veg_green_beans_shiraae",
            "count": 2
        },
        "requiredLevel": 91,
        "ingredients": {
            "mc:green_beans": 1,
            "mc:tofu": 1,
            "mc:sesame_paste": 1,
            "minecraft:sugar": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_paprika_salad": {
        "name": "mc:veg_paprika_salad",
        "result": {
            "id": "mc:veg_paprika_salad",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:paprika": 1,
            "mc:lettuce_leaf": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_paprika_marinade": {
        "name": "mc:veg_paprika_marinade",
        "result": {
            "id": "mc:veg_paprika_marinade",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:paprika": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        }
    },
    "veg_turnip_sunomono": {
        "name": "mc:veg_turnip_sunomono",
        "result": {
            "id": "mc:veg_turnip_sunomono",
            "count": 2
        },
        "requiredLevel": 62,
        "ingredients": {
            "mc:turnip": 1,
            "mc:sweet_vinegar": 1,
            "mc:wakame": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_turnip_shiokombu": {
        "name": "mc:veg_turnip_shiokombu",
        "result": {
            "id": "mc:veg_turnip_shiokombu",
            "count": 2
        },
        "requiredLevel": 60,
        "ingredients": {
            "mc:turnip": 1,
            "mc:kombu": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_turnip_marinade": {
        "name": "mc:veg_turnip_marinade",
        "result": {
            "id": "mc:veg_turnip_marinade",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:turnip": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        }
    },
    "veg_sweet_potato_mayo_salad": {
        "name": "mc:veg_sweet_potato_mayo_salad",
        "result": {
            "id": "mc:veg_sweet_potato_mayo_salad",
            "count": 2
        },
        "requiredLevel": 63,
        "ingredients": {
            "mc:sweet_potato": 1,
            "mc:mayonnaise": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_taro_mayo_salad": {
        "name": "mc:veg_taro_mayo_salad",
        "result": {
            "id": "mc:veg_taro_mayo_salad",
            "count": 2
        },
        "requiredLevel": 63,
        "ingredients": {
            "mc:taro": 1,
            "mc:mayonnaise": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_celery_salad": {
        "name": "mc:veg_celery_salad",
        "result": {
            "id": "mc:veg_celery_salad",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:celery": 1,
            "mc:lettuce_leaf": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_celery_sunomono": {
        "name": "mc:veg_celery_sunomono",
        "result": {
            "id": "mc:veg_celery_sunomono",
            "count": 2
        },
        "requiredLevel": 62,
        "ingredients": {
            "mc:celery": 1,
            "mc:sweet_vinegar": 1,
            "mc:wakame": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_celery_shiokombu": {
        "name": "mc:veg_celery_shiokombu",
        "result": {
            "id": "mc:veg_celery_shiokombu",
            "count": 2
        },
        "requiredLevel": 60,
        "ingredients": {
            "mc:celery": 1,
            "mc:kombu": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_shiitake_shiraae": {
        "name": "mc:veg_shiitake_shiraae",
        "result": {
            "id": "mc:veg_shiitake_shiraae",
            "count": 2
        },
        "requiredLevel": 91,
        "ingredients": {
            "mc:shiitake": 1,
            "mc:tofu": 1,
            "mc:sesame_paste": 1,
            "minecraft:sugar": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_mushroom_salad": {
        "name": "mc:veg_mushroom_salad",
        "result": {
            "id": "mc:veg_mushroom_salad",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "minecraft:brown_mushroom": 1,
            "mc:lettuce_leaf": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_mushroom_marinade": {
        "name": "mc:veg_mushroom_marinade",
        "result": {
            "id": "mc:veg_mushroom_marinade",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "minecraft:brown_mushroom": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        }
    },
    "veg_beet_salad": {
        "name": "mc:veg_beet_salad",
        "result": {
            "id": "mc:veg_beet_salad",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "minecraft:beetroot": 1,
            "mc:lettuce_leaf": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "veg_beet_marinade": {
        "name": "mc:veg_beet_marinade",
        "result": {
            "id": "mc:veg_beet_marinade",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "minecraft:beetroot": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        }
    },
    "veg_avocado_salad": {
        "name": "mc:veg_avocado_salad",
        "result": {
            "id": "mc:veg_avocado_salad",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:avocado": 1,
            "mc:lettuce_leaf": 1,
            "mc:ovlive_oil": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "fruit_strawberry_sando": {
        "name": "mc:fruit_strawberry_sando",
        "result": {
            "id": "mc:fruit_strawberry_sando",
            "count": 2
        },
        "requiredLevel": 71,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:whipped_cream": 1,
            "mc:straw_berry": 1,
            "mc:plate": 1
        }
    },
    "fruit_strawberry_cut": {
        "name": "mc:fruit_strawberry_cut",
        "result": "mc:fruit_strawberry_cut",
        "requiredLevel": 1,
        "ingredients": {
            "mc:straw_berry": 1,
            "mc:plate": 1
        }
    },
    "fruit_mikan_cut": {
        "name": "mc:fruit_mikan_cut",
        "result": "mc:fruit_mikan_cut",
        "requiredLevel": 1,
        "ingredients": {
            "mc:mikan": 1,
            "mc:plate": 1
        }
    },
    "fruit_mikan_sando": {
        "name": "mc:fruit_mikan_sando",
        "result": {
            "id": "mc:fruit_mikan_sando",
            "count": 2
        },
        "requiredLevel": 71,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:whipped_cream": 1,
            "mc:mikan": 1,
            "mc:plate": 1
        }
    },
    "fruit_pineapple_cut": {
        "name": "mc:fruit_pineapple_cut",
        "result": "mc:fruit_pineapple_cut",
        "requiredLevel": 1,
        "ingredients": {
            "mc:pineapple": 1,
            "mc:plate": 1
        }
    },
    "fruit_pineapple_sando": {
        "name": "mc:fruit_pineapple_sando",
        "result": {
            "id": "mc:fruit_pineapple_sando",
            "count": 2
        },
        "requiredLevel": 71,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:whipped_cream": 1,
            "mc:pineapple": 1,
            "mc:plate": 1
        }
    },
    "fruit_apple_cut": {
        "name": "mc:fruit_apple_cut",
        "result": "mc:fruit_apple_cut",
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:apple": 1,
            "mc:plate": 1
        }
    },
    "fruit_melon_cut": {
        "name": "mc:fruit_melon_cut",
        "result": "mc:fruit_melon_cut",
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:melon_slice": 1,
            "mc:plate": 1
        }
    },
    "fruit_melon_sando": {
        "name": "mc:fruit_melon_sando",
        "result": {
            "id": "mc:fruit_melon_sando",
            "count": 2
        },
        "requiredLevel": 71,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:whipped_cream": 1,
            "minecraft:melon_slice": 1,
            "mc:plate": 1
        }
    },
    "fruit_peach_cut": {
        "name": "mc:fruit_peach_cut",
        "result": "mc:fruit_peach_cut",
        "requiredLevel": 1,
        "ingredients": {
            "mc:peach": 1,
            "mc:plate": 1
        }
    },
    "fruit_peach_sando": {
        "name": "mc:fruit_peach_sando",
        "result": {
            "id": "mc:fruit_peach_sando",
            "count": 2
        },
        "requiredLevel": 71,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:whipped_cream": 1,
            "mc:peach": 1,
            "mc:plate": 1
        }
    },
    "fruit_grape_cut": {
        "name": "mc:fruit_grape_cut",
        "result": "mc:fruit_grape_cut",
        "requiredLevel": 1,
        "ingredients": {
            "mc:grape": 1,
            "mc:plate": 1
        }
    },
    "fruit_grape_sando": {
        "name": "mc:fruit_grape_sando",
        "result": {
            "id": "mc:fruit_grape_sando",
            "count": 2
        },
        "requiredLevel": 71,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:whipped_cream": 1,
            "mc:grape": 1,
            "mc:plate": 1
        }
    },
    "fruit_banana_cut": {
        "name": "mc:fruit_banana_cut",
        "result": "mc:fruit_banana_cut",
        "requiredLevel": 1,
        "ingredients": {
            "mc:banana": 1,
            "mc:plate": 1
        }
    },
    "fruit_banana_sando": {
        "name": "mc:fruit_banana_sando",
        "result": {
            "id": "mc:fruit_banana_sando",
            "count": 2
        },
        "requiredLevel": 71,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:whipped_cream": 1,
            "mc:banana": 1,
            "mc:plate": 1
        }
    },
    "fruit_coconut_cut": {
        "name": "mc:fruit_coconut_cut",
        "result": "mc:fruit_coconut_cut",
        "requiredLevel": 1,
        "ingredients": {
            "mc:coconut": 1,
            "mc:plate": 1
        }
    },
    "fruit_mango_cut": {
        "name": "mc:fruit_mango_cut",
        "result": "mc:fruit_mango_cut",
        "requiredLevel": 1,
        "ingredients": {
            "mc:mango": 1,
            "mc:plate": 1
        }
    },
    "fruit_mango_sando": {
        "name": "mc:fruit_mango_sando",
        "result": {
            "id": "mc:fruit_mango_sando",
            "count": 2
        },
        "requiredLevel": 71,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:whipped_cream": 1,
            "mc:mango": 1,
            "mc:plate": 1
        }
    },
    "fruit_kiwi_cut": {
        "name": "mc:fruit_kiwi_cut",
        "result": "mc:fruit_kiwi_cut",
        "requiredLevel": 1,
        "ingredients": {
            "mc:kiwi": 1,
            "mc:plate": 1
        }
    },
    "fruit_kiwi_sando": {
        "name": "mc:fruit_kiwi_sando",
        "result": {
            "id": "mc:fruit_kiwi_sando",
            "count": 2
        },
        "requiredLevel": 71,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:whipped_cream": 1,
            "mc:kiwi": 1,
            "mc:plate": 1
        }
    },
    "fruit_cherry_cut": {
        "name": "mc:fruit_cherry_cut",
        "result": "mc:fruit_cherry_cut",
        "requiredLevel": 1,
        "ingredients": {
            "mc:cherry": 1,
            "mc:plate": 1
        }
    },
    "fruit_persimmon_cut": {
        "name": "mc:fruit_persimmon_cut",
        "result": "mc:fruit_persimmon_cut",
        "requiredLevel": 1,
        "ingredients": {
            "mc:persimmon": 1,
            "mc:plate": 1
        }
    },
    "fruit_pear_cut": {
        "name": "mc:fruit_pear_cut",
        "result": "mc:fruit_pear_cut",
        "requiredLevel": 1,
        "ingredients": {
            "mc:pear": 1,
            "mc:plate": 1
        }
    },
    "fruit_chestnut_cut": {
        "name": "mc:fruit_chestnut_cut",
        "result": "mc:fruit_chestnut_cut",
        "requiredLevel": 1,
        "ingredients": {
            "mc:chestnut": 1,
            "mc:plate": 1
        }
    },
    "fruit_papaya_cut": {
        "name": "mc:fruit_papaya_cut",
        "result": "mc:fruit_papaya_cut",
        "requiredLevel": 1,
        "ingredients": {
            "mc:papaya": 1,
            "mc:plate": 1
        }
    },
    "fruit_sweet_berry_cut": {
        "name": "mc:fruit_sweet_berry_cut",
        "result": "mc:fruit_sweet_berry_cut",
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:sweet_berries": 1,
            "mc:plate": 1
        }
    },
    "fruit_watermelon_cut": {
        "name": "mc:fruit_watermelon_cut",
        "result": "mc:fruit_watermelon_cut",
        "requiredLevel": 1,
        "ingredients": {
            "minecraft:melon_slice": 1,
            "mc:plate": 1
        }
    },
    "meat_beef_thin_onigiri": {
        "name": "mc:meat_beef_thin_onigiri",
        "result": "mc:meat_beef_thin_onigiri",
        "requiredLevel": 87,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:beef_thin_slices": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "meat_beef_loin_sandwich": {
        "name": "mc:meat_beef_loin_sandwich",
        "result": {
            "id": "mc:meat_beef_loin_sandwich",
            "count": 2
        },
        "requiredLevel": 110,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:beef_loin": 1,
            "mc:lettuce_leaf": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        }
    },
    "meat_pork_loin_sandwich": {
        "name": "mc:meat_pork_loin_sandwich",
        "result": {
            "id": "mc:meat_pork_loin_sandwich",
            "count": 2
        },
        "requiredLevel": 110,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:pork_loin": 1,
            "mc:lettuce_leaf": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        }
    },
    "meat_chicken_breast_sandwich": {
        "name": "mc:meat_chicken_breast_sandwich",
        "result": {
            "id": "mc:meat_chicken_breast_sandwich",
            "count": 2
        },
        "requiredLevel": 110,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:chicken_breast": 1,
            "mc:lettuce_leaf": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        }
    },
    "meat_bacon_sandwich": {
        "name": "mc:meat_bacon_sandwich",
        "result": {
            "id": "mc:meat_bacon_sandwich",
            "count": 2
        },
        "requiredLevel": 110,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:bacon": 1,
            "mc:lettuce_leaf": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        }
    },
    "meat_ham_sandwich": {
        "name": "mc:meat_ham_sandwich",
        "result": {
            "id": "mc:meat_ham_sandwich",
            "count": 2
        },
        "requiredLevel": 110,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:ham": 1,
            "mc:lettuce_leaf": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        }
    },
    "meat_tofu_hiyayakko": {
        "name": "mc:meat_tofu_hiyayakko",
        "result": "mc:meat_tofu_hiyayakko",
        "requiredLevel": 65,
        "ingredients": {
            "mc:tofu": 1,
            "mc:syoyu": 1,
            "mc:grated_ginger": 1,
            "minecraft:bowl": 1
        }
    },
    "onigiri_ikura": {
        "name": "mc:onigiri_ikura",
        "result": "mc:onigiri_ikura",
        "requiredLevel": 87,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:salmon_roe": 1,
            "mc:plate": 1
        }
    },
    "onigiri_takana": {
        "name": "mc:onigiri_takana",
        "result": "mc:onigiri_takana",
        "requiredLevel": 87,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:nozawana_pickle": 1,
            "mc:plate": 1
        }
    },
    "onigiri_shigure": {
        "name": "mc:onigiri_shigure",
        "result": "mc:onigiri_shigure",
        "requiredLevel": 125,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:beef_thin_slices": 1,
            "mc:syoyu": 1,
            "mc:grated_ginger": 1,
            "mc:plate": 1
        }
    },
    "onigiri_karaage": {
        "name": "mc:onigiri_karaage",
        "result": "mc:onigiri_karaage",
        "requiredLevel": 125,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:chicken_thigh": 1,
            "mc:potato_starch": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        }
    },
    "onigiri_egg_yolk_miso": {
        "name": "mc:onigiri_egg_yolk_miso",
        "result": "mc:onigiri_egg_yolk_miso",
        "requiredLevel": 106,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "minecraft:egg": 1,
            "mc:miso": 1,
            "mc:plate": 1
        }
    },
    "onigiri_wakame": {
        "name": "mc:onigiri_wakame",
        "result": "mc:onigiri_wakame",
        "requiredLevel": 87,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:wakame": 1,
            "mc:plate": 1
        }
    },
    "onigiri_spam": {
        "name": "mc:onigiri_spam",
        "result": "mc:onigiri_spam",
        "requiredLevel": 106,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:ham": 1,
            "minecraft:egg": 1,
            "mc:plate": 1
        }
    },
    "onigiri_kimchi": {
        "name": "mc:onigiri_kimchi",
        "result": "mc:onigiri_kimchi",
        "requiredLevel": 98,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:kimchi": 1,
            "mc:plate": 1
        }
    },
    "onigiri_natto": {
        "name": "mc:onigiri_natto",
        "result": "mc:onigiri_natto",
        "requiredLevel": 87,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:natto": 1,
            "mc:plate": 1
        }
    },
    "onigiri_cheese_okaka": {
        "name": "mc:onigiri_cheese_okaka",
        "result": "mc:onigiri_cheese_okaka",
        "requiredLevel": 116,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:cheese": 1,
            "mc:katsuobushi": 1,
            "mc:plate": 1
        }
    },
    "onigiri_shirasu": {
        "name": "mc:onigiri_shirasu",
        "result": "mc:onigiri_shirasu",
        "requiredLevel": 87,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:shirasu": 1,
            "mc:plate": 1
        }
    },
    "onigiri_tsukudani": {
        "name": "mc:onigiri_tsukudani",
        "result": "mc:onigiri_tsukudani",
        "requiredLevel": 127,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 2,
            "mc:salt": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        }
    },
    "sw_monaka_anko": {
        "name": "mc:sw_monaka_anko",
        "result": {
            "id": "mc:sw_monaka_anko",
            "count": 2
        },
        "requiredLevel": 55,
        "ingredients": {
            "mc:mochi_dough": 1,
            "minecraft:sugar": 1,
            "mc:koshian": 1,
            "mc:plate": 1
        }
    },
    "sw_monaka_matcha": {
        "name": "mc:sw_monaka_matcha",
        "result": {
            "id": "mc:sw_monaka_matcha",
            "count": 2
        },
        "requiredLevel": 55,
        "ingredients": {
            "mc:mochi_dough": 1,
            "minecraft:sugar": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        }
    },
    "sw_monaka_chestnut": {
        "name": "mc:sw_monaka_chestnut",
        "result": {
            "id": "mc:sw_monaka_chestnut",
            "count": 2
        },
        "requiredLevel": 55,
        "ingredients": {
            "mc:mochi_dough": 1,
            "minecraft:sugar": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        }
    },
    "sw_monaka_black_sesame": {
        "name": "mc:sw_monaka_black_sesame",
        "result": {
            "id": "mc:sw_monaka_black_sesame",
            "count": 2
        },
        "requiredLevel": 55,
        "ingredients": {
            "mc:mochi_dough": 1,
            "minecraft:sugar": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        }
    },
    "sw_monaka_yuzu": {
        "name": "mc:sw_monaka_yuzu",
        "result": {
            "id": "mc:sw_monaka_yuzu",
            "count": 2
        },
        "requiredLevel": 55,
        "ingredients": {
            "mc:mochi_dough": 1,
            "minecraft:sugar": 1,
            "mc:yuzu_peel": 1,
            "mc:plate": 1
        }
    },
    "sw_monaka_vanilla": {
        "name": "mc:sw_monaka_vanilla",
        "result": {
            "id": "mc:sw_monaka_vanilla",
            "count": 2
        },
        "requiredLevel": 55,
        "ingredients": {
            "mc:mochi_dough": 1,
            "minecraft:sugar": 1,
            "mc:vanilla": 1,
            "mc:plate": 1
        }
    },
    "sw_monaka_hojicha": {
        "name": "mc:sw_monaka_hojicha",
        "result": {
            "id": "mc:sw_monaka_hojicha",
            "count": 2
        },
        "requiredLevel": 55,
        "ingredients": {
            "mc:mochi_dough": 1,
            "minecraft:sugar": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        }
    },
    "sw_monaka_sweet_potato": {
        "name": "mc:sw_monaka_sweet_potato",
        "result": {
            "id": "mc:sw_monaka_sweet_potato",
            "count": 2
        },
        "requiredLevel": 55,
        "ingredients": {
            "mc:mochi_dough": 1,
            "minecraft:sugar": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        }
    },
    "sw_monaka_brown_sugar": {
        "name": "mc:sw_monaka_brown_sugar",
        "result": {
            "id": "mc:sw_monaka_brown_sugar",
            "count": 2
        },
        "requiredLevel": 55,
        "ingredients": {
            "mc:mochi_dough": 1,
            "minecraft:sugar": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        }
    },
    "sw_monaka_kinako": {
        "name": "mc:sw_monaka_kinako",
        "result": {
            "id": "mc:sw_monaka_kinako",
            "count": 2
        },
        "requiredLevel": 55,
        "ingredients": {
            "mc:mochi_dough": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:plate": 1
        }
    },
    "sw_monaka_pumpkin": {
        "name": "mc:sw_monaka_pumpkin",
        "result": {
            "id": "mc:sw_monaka_pumpkin",
            "count": 2
        },
        "requiredLevel": 55,
        "ingredients": {
            "mc:mochi_dough": 1,
            "minecraft:sugar": 1,
            "mc:pumpkin_dice": 1,
            "mc:plate": 1
        }
    },
    "maki_kappa": {
        "name": "mc:maki_kappa",
        "result": {
            "id": "mc:maki_kappa",
            "count": 2
        },
        "requiredLevel": 98,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:nori": 1,
            "mc:cucumber": 1,
            "mc:plate": 1
        }
    },
    "maki_kanpyo": {
        "name": "mc:maki_kanpyo",
        "result": {
            "id": "mc:maki_kanpyo",
            "count": 2
        },
        "requiredLevel": 136,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:nori": 1,
            "mc:bitter_melon": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        }
    },
    "maki_natto": {
        "name": "mc:maki_natto",
        "result": {
            "id": "mc:maki_natto",
            "count": 2
        },
        "requiredLevel": 117,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:nori": 1,
            "mc:natto": 1,
            "mc:green_onion": 1,
            "mc:plate": 1
        }
    },
    "maki_negitoro": {
        "name": "mc:maki_negitoro",
        "result": {
            "id": "mc:maki_negitoro",
            "count": 2
        },
        "requiredLevel": 117,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:nori": 1,
            "mc:tuna_fillet": 1,
            "mc:green_onion": 1,
            "mc:plate": 1
        }
    },
    "maki_salmon": {
        "name": "mc:maki_salmon",
        "result": {
            "id": "mc:maki_salmon",
            "count": 2
        },
        "requiredLevel": 98,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:nori": 1,
            "mc:salmon_fillet": 1,
            "mc:plate": 1
        }
    },
    "maki_tamago": {
        "name": "mc:maki_tamago",
        "result": {
            "id": "mc:maki_tamago",
            "count": 2
        },
        "requiredLevel": 117,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:nori": 1,
            "mc:egg_beaten": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        }
    },
    "maki_oshinko": {
        "name": "mc:maki_oshinko",
        "result": {
            "id": "mc:maki_oshinko",
            "count": 2
        },
        "requiredLevel": 98,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:nori": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "maki_ume_shiso": {
        "name": "mc:maki_ume_shiso",
        "result": {
            "id": "mc:maki_ume_shiso",
            "count": 2
        },
        "requiredLevel": 117,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:nori": 1,
            "mc:umeboshi": 1,
            "mc:shiso_leaf": 1,
            "mc:plate": 1
        }
    },
    "maki_california": {
        "name": "mc:maki_california",
        "result": {
            "id": "mc:maki_california",
            "count": 2
        },
        "requiredLevel": 156,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:nori": 1,
            "mc:crab_meat": 1,
            "mc:avocado_slice": 1,
            "mc:mayonnaise": 1,
            "mc:roasted_sesame": 1,
            "mc:plate": 1
        }
    },
    "maki_spicy_tuna": {
        "name": "mc:maki_spicy_tuna",
        "result": {
            "id": "mc:maki_spicy_tuna",
            "count": 2
        },
        "requiredLevel": 136,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:nori": 1,
            "mc:tuna_fillet": 1,
            "mc:chili_oil": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        }
    },
    "maki_salmon_avocado": {
        "name": "mc:maki_salmon_avocado",
        "result": {
            "id": "mc:maki_salmon_avocado",
            "count": 2
        },
        "requiredLevel": 117,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:nori": 1,
            "mc:salmon_fillet": 1,
            "mc:avocado_slice": 1,
            "mc:plate": 1
        }
    },
    "maki_dragon": {
        "name": "mc:maki_dragon",
        "result": {
            "id": "mc:maki_dragon",
            "count": 2
        },
        "requiredLevel": 136,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:nori": 1,
            "mc:shrimp_tempra": 1,
            "mc:avocado_slice": 2,
            "mc:eel_fillet": 1,
            "mc:plate": 1
        }
    },
    "maki_philadelphia": {
        "name": "mc:maki_philadelphia",
        "result": {
            "id": "mc:maki_philadelphia",
            "count": 2
        },
        "requiredLevel": 136,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:nori": 1,
            "mc:salmon_fillet": 1,
            "mc:cream_cheese": 1,
            "mc:cucumber": 1,
            "mc:plate": 1
        }
    },
    "maki_futomaki": {
        "name": "mc:maki_futomaki",
        "result": {
            "id": "mc:maki_futomaki",
            "count": 2
        },
        "requiredLevel": 176,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:nori": 1,
            "mc:egg_beaten": 1,
            "mc:cucumber": 1,
            "mc:conger_fillet": 1,
            "mc:shiitake": 1,
            "mc:kamaboko": 1,
            "mc:plate": 1
        }
    },
    "maki_tekka_ikura": {
        "name": "mc:maki_tekka_ikura",
        "result": {
            "id": "mc:maki_tekka_ikura",
            "count": 2
        },
        "requiredLevel": 117,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:nori": 1,
            "mc:salmon_fillet": 1,
            "mc:salmon_roe": 1,
            "mc:plate": 1
        }
    },
    "set_karaage_teishoku": {
        "name": "mc:set_karaage_teishoku",
        "result": "mc:set_karaage_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:karaage": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_karaage_bento": {
        "name": "mc:set_karaage_bento",
        "result": "mc:set_karaage_bento",
        "requiredLevel": 157,
        "ingredients": {
            "mc:karaage": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_ginger_pork_teishoku": {
        "name": "mc:set_ginger_pork_teishoku",
        "result": "mc:set_ginger_pork_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:ginger_pork": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_ginger_pork_bento": {
        "name": "mc:set_ginger_pork_bento",
        "result": "mc:set_ginger_pork_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:ginger_pork": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_tori_teriyaki_teishoku": {
        "name": "mc:set_tori_teriyaki_teishoku",
        "result": "mc:set_tori_teriyaki_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:tori_teriyaki": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_tori_teriyaki_bento": {
        "name": "mc:set_tori_teriyaki_bento",
        "result": "mc:set_tori_teriyaki_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:tori_teriyaki": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_chicken_nanban_teishoku": {
        "name": "mc:set_chicken_nanban_teishoku",
        "result": "mc:set_chicken_nanban_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:chicken_nanban": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_chicken_nanban_bento": {
        "name": "mc:set_chicken_nanban_bento",
        "result": "mc:set_chicken_nanban_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:chicken_nanban": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_tonkatsu_teishoku": {
        "name": "mc:set_tonkatsu_teishoku",
        "result": "mc:set_tonkatsu_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:tonkatsu": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_tonkatsu_bento": {
        "name": "mc:set_tonkatsu_bento",
        "result": "mc:set_tonkatsu_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:tonkatsu": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_hirekatsu_teishoku": {
        "name": "mc:set_hirekatsu_teishoku",
        "result": "mc:set_hirekatsu_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:hirekatsu": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_hirekatsu_bento": {
        "name": "mc:set_hirekatsu_bento",
        "result": "mc:set_hirekatsu_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:hirekatsu": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_menchi_katsu_teishoku": {
        "name": "mc:set_menchi_katsu_teishoku",
        "result": "mc:set_menchi_katsu_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:menchi_katsu": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_menchi_katsu_bento": {
        "name": "mc:set_menchi_katsu_bento",
        "result": "mc:set_menchi_katsu_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:menchi_katsu": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_croquette_teishoku": {
        "name": "mc:set_croquette_teishoku",
        "result": "mc:set_croquette_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:croquette": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_croquette_bento": {
        "name": "mc:set_croquette_bento",
        "result": "mc:set_croquette_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:croquette": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_hamburg_japanese_teishoku": {
        "name": "mc:set_hamburg_japanese_teishoku",
        "result": "mc:set_hamburg_japanese_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:hamburg_japanese": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_hamburg_japanese_bento": {
        "name": "mc:set_hamburg_japanese_bento",
        "result": "mc:set_hamburg_japanese_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:hamburg_japanese": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_ebi_fry_teishoku": {
        "name": "mc:set_ebi_fry_teishoku",
        "result": "mc:set_ebi_fry_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:ebi_fry": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_ebi_fry_bento": {
        "name": "mc:set_ebi_fry_bento",
        "result": "mc:set_ebi_fry_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:ebi_fry": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_aji_fry_teishoku": {
        "name": "mc:set_aji_fry_teishoku",
        "result": "mc:set_aji_fry_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:aji_fry": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_aji_fry_bento": {
        "name": "mc:set_aji_fry_bento",
        "result": "mc:set_aji_fry_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:aji_fry": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_kaki_fry_teishoku": {
        "name": "mc:set_kaki_fry_teishoku",
        "result": "mc:set_kaki_fry_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:kaki_fry": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_saba_misoni_teishoku": {
        "name": "mc:set_saba_misoni_teishoku",
        "result": "mc:set_saba_misoni_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:saba_misoni": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_saba_misoni_bento": {
        "name": "mc:set_saba_misoni_bento",
        "result": "mc:set_saba_misoni_bento",
        "requiredLevel": 157,
        "ingredients": {
            "mc:saba_misoni": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_saba_shioyaki_teishoku": {
        "name": "mc:set_saba_shioyaki_teishoku",
        "result": "mc:set_saba_shioyaki_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:saba_shioyaki": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_saba_shioyaki_bento": {
        "name": "mc:set_saba_shioyaki_bento",
        "result": "mc:set_saba_shioyaki_bento",
        "requiredLevel": 146,
        "ingredients": {
            "mc:saba_shioyaki": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_sake_shioyaki_teishoku": {
        "name": "mc:set_sake_shioyaki_teishoku",
        "result": "mc:set_sake_shioyaki_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:sake_shioyaki": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_sake_shioyaki_bento": {
        "name": "mc:set_sake_shioyaki_bento",
        "result": "mc:set_sake_shioyaki_bento",
        "requiredLevel": 157,
        "ingredients": {
            "mc:sake_shioyaki": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_buri_teriyaki_teishoku": {
        "name": "mc:set_buri_teriyaki_teishoku",
        "result": "mc:set_buri_teriyaki_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:buri_teriyaki": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_buri_teriyaki_bento": {
        "name": "mc:set_buri_teriyaki_bento",
        "result": "mc:set_buri_teriyaki_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:buri_teriyaki": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_karei_nitsuke_teishoku": {
        "name": "mc:set_karei_nitsuke_teishoku",
        "result": "mc:set_karei_nitsuke_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:karei_nitsuke": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_hokke_hiraki_teishoku": {
        "name": "mc:set_hokke_hiraki_teishoku",
        "result": "mc:set_hokke_hiraki_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:hokke_hiraki": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_sanma_shioyaki_teishoku": {
        "name": "mc:set_sanma_shioyaki_teishoku",
        "result": "mc:set_sanma_shioyaki_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:sanma_shioyaki": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_yasai_itame_teishoku": {
        "name": "mc:set_yasai_itame_teishoku",
        "result": "mc:set_yasai_itame_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:yasai_itame": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_yasai_itame_bento": {
        "name": "mc:set_yasai_itame_bento",
        "result": "mc:set_yasai_itame_bento",
        "requiredLevel": 157,
        "ingredients": {
            "mc:yasai_itame": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_nira_reba_teishoku": {
        "name": "mc:set_nira_reba_teishoku",
        "result": "mc:set_nira_reba_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:nira_reba": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_hoikoro_teishoku": {
        "name": "mc:set_hoikoro_teishoku",
        "result": "mc:set_hoikoro_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:hoikoro": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_hoikoro_bento": {
        "name": "mc:set_hoikoro_bento",
        "result": "mc:set_hoikoro_bento",
        "requiredLevel": 157,
        "ingredients": {
            "mc:hoikoro": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_mapo_tofu_teishoku": {
        "name": "mc:set_mapo_tofu_teishoku",
        "result": "mc:set_mapo_tofu_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:mapo_tofu": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_kakuni_teishoku": {
        "name": "mc:set_kakuni_teishoku",
        "result": "mc:set_kakuni_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:kakuni": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_kakuni_bento": {
        "name": "mc:set_kakuni_bento",
        "result": "mc:set_kakuni_bento",
        "requiredLevel": 157,
        "ingredients": {
            "mc:kakuni": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_nikujaga_teishoku": {
        "name": "mc:set_nikujaga_teishoku",
        "result": "mc:set_nikujaga_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:nikujaga": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_nikujaga_bento": {
        "name": "mc:set_nikujaga_bento",
        "result": "mc:set_nikujaga_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:nikujaga": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_tonteki_teishoku": {
        "name": "mc:set_tonteki_teishoku",
        "result": "mc:set_tonteki_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:tonteki": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_tonteki_bento": {
        "name": "mc:set_tonteki_bento",
        "result": "mc:set_tonteki_bento",
        "requiredLevel": 157,
        "ingredients": {
            "mc:tonteki": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_gyutan_shioyaki_bento": {
        "name": "mc:set_gyutan_shioyaki_bento",
        "result": "mc:set_gyutan_shioyaki_bento",
        "requiredLevel": 157,
        "ingredients": {
            "mc:gyutan_shioyaki": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_yakiniku_karubi_teishoku": {
        "name": "mc:set_yakiniku_karubi_teishoku",
        "result": "mc:set_yakiniku_karubi_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:yakiniku_karubi": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_yakiniku_karubi_bento": {
        "name": "mc:set_yakiniku_karubi_bento",
        "result": "mc:set_yakiniku_karubi_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:yakiniku_karubi": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_buta_kimchi_teishoku": {
        "name": "mc:set_buta_kimchi_teishoku",
        "result": "mc:set_buta_kimchi_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:buta_kimchi": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_buta_kimchi_bento": {
        "name": "mc:set_buta_kimchi_bento",
        "result": "mc:set_buta_kimchi_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:buta_kimchi": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_ebi_chili_teishoku": {
        "name": "mc:set_ebi_chili_teishoku",
        "result": "mc:set_ebi_chili_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:ebi_chili": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_ebi_chili_bento": {
        "name": "mc:set_ebi_chili_bento",
        "result": "mc:set_ebi_chili_bento",
        "requiredLevel": 157,
        "ingredients": {
            "mc:ebi_chili": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_sweet_sour_pork_teishoku": {
        "name": "mc:set_sweet_sour_pork_teishoku",
        "result": "mc:set_sweet_sour_pork_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:sweet_sour_pork": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_sweet_sour_pork_bento": {
        "name": "mc:set_sweet_sour_pork_bento",
        "result": "mc:set_sweet_sour_pork_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:sweet_sour_pork": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_chinjao_rosu_teishoku": {
        "name": "mc:set_chinjao_rosu_teishoku",
        "result": "mc:set_chinjao_rosu_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:chinjao_rosu": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_chinjao_rosu_bento": {
        "name": "mc:set_chinjao_rosu_bento",
        "result": "mc:set_chinjao_rosu_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:chinjao_rosu": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_yurinchi_teishoku": {
        "name": "mc:set_yurinchi_teishoku",
        "result": "mc:set_yurinchi_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:yurinchi": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_yurinchi_bento": {
        "name": "mc:set_yurinchi_bento",
        "result": "mc:set_yurinchi_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:yurinchi": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_goya_champuru_teishoku": {
        "name": "mc:set_goya_champuru_teishoku",
        "result": "mc:set_goya_champuru_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:goya_champuru": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_goya_champuru_bento": {
        "name": "mc:set_goya_champuru_bento",
        "result": "mc:set_goya_champuru_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:goya_champuru": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_gyoza_teishoku": {
        "name": "mc:set_gyoza_teishoku",
        "result": "mc:set_gyoza_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:gyoza": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_gyoza_bento": {
        "name": "mc:set_gyoza_bento",
        "result": "mc:set_gyoza_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:gyoza": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_eel_kabayaki_teishoku": {
        "name": "mc:set_eel_kabayaki_teishoku",
        "result": "mc:set_eel_kabayaki_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:eel_kabayaki": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_eel_kabayaki_bento": {
        "name": "mc:set_eel_kabayaki_bento",
        "result": "mc:set_eel_kabayaki_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:eel_kabayaki": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_jingisukan_teishoku": {
        "name": "mc:set_jingisukan_teishoku",
        "result": "mc:set_jingisukan_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:jingisukan": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_zangi_teishoku": {
        "name": "mc:set_zangi_teishoku",
        "result": "mc:set_zangi_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:zangi": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_zangi_bento": {
        "name": "mc:set_zangi_bento",
        "result": "mc:set_zangi_bento",
        "requiredLevel": 157,
        "ingredients": {
            "mc:zangi": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_miso_katsu_teishoku": {
        "name": "mc:set_miso_katsu_teishoku",
        "result": "mc:set_miso_katsu_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:miso_katsu": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "set_miso_katsu_bento": {
        "name": "mc:set_miso_katsu_bento",
        "result": "mc:set_miso_katsu_bento",
        "requiredLevel": 169,
        "ingredients": {
            "mc:miso_katsu": 1,
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "set_sukiyaki_teishoku": {
        "name": "mc:set_sukiyaki_teishoku",
        "result": "mc:set_sukiyaki_teishoku",
        "requiredLevel": 198,
        "ingredients": {
            "mc:sukiyaki": 1,
            "mc:cooked_rice": 1,
            "mc:miso_soup_base": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "nori_bento": {
        "name": "mc:nori_bento",
        "result": "mc:nori_bento",
        "requiredLevel": 230,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:katsuobushi": 1,
            "mc:white_fish_fillet": 1,
            "mc:chikuwa": 1,
            "mc:food_oil": 1
        }
    },
    "makunouchi": {
        "name": "mc:makunouchi",
        "result": "mc:makunouchi",
        "requiredLevel": 209,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:salmon_fillet": 1,
            "mc:egg_beaten": 1,
            "mc:kamaboko": 1,
            "mc:shrimp_tempra": 1
        }
    },
    "sanshoku_bento": {
        "name": "mc:sanshoku_bento",
        "result": "mc:sanshoku_bento",
        "requiredLevel": 198,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:chicken_minced": 1,
            "mc:egg_beaten": 1,
            "mc:snow_peas": 1,
            "mc:syoyu": 1
        }
    },
    "shumai_bento": {
        "name": "mc:shumai_bento",
        "result": "mc:shumai_bento",
        "requiredLevel": 189,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:shumai": 1,
            "mc:satsuma_age": 1,
            "mc:egg_beaten": 1
        }
    },
    "ekiben_gyumeshi": {
        "name": "mc:ekiben_gyumeshi",
        "result": "mc:ekiben_gyumeshi",
        "requiredLevel": 166,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:beef_thin_slices": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1
        }
    },
    "kamameshi_ekiben": {
        "name": "mc:kamameshi_ekiben",
        "result": "mc:kamameshi_ekiben",
        "requiredLevel": 230,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:chicken_thigh": 1,
            "mc:shiitake": 1,
            "mc:bamboo_shoot": 1,
            "mc:roasted_chestnut": 1,
            "mc:awase_dashi": 1
        }
    },
    "hinomaru_bento": {
        "name": "mc:hinomaru_bento",
        "result": "mc:hinomaru_bento",
        "requiredLevel": 127,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:umeboshi": 1
        }
    },
    "sandwich_box": {
        "name": "mc:sandwich_box",
        "result": "mc:sandwich_box",
        "requiredLevel": 186,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:ham": 1,
            "mc:boiled_egg": 1,
            "mc:lettuce_leaf": 1,
            "mc:mayonnaise": 1
        }
    },
    "kyaraben": {
        "name": "mc:kyaraben",
        "result": "mc:kyaraben",
        "requiredLevel": 198,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:sausage": 1,
            "mc:egg_beaten": 1,
            "mc:cheese": 1
        }
    },
    "onigiri_set": {
        "name": "mc:onigiri_set",
        "result": "mc:onigiri_set",
        "requiredLevel": 186,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:umeboshi": 1,
            "mc:salmon_fillet": 1,
            "mc:egg_beaten": 1
        }
    },
    "salad_nicoise": {
        "name": "mc:salad_nicoise",
        "result": "mc:salad_nicoise",
        "requiredLevel": 107,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:tuna_fillet": 1,
            "mc:boiled_egg": 1,
            "mc:green_beans": 1,
            "minecraft:potato": 1,
            "mc:tomato": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_greek": {
        "name": "mc:salad_greek",
        "result": "mc:salad_greek",
        "requiredLevel": 107,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:cucumber": 1,
            "mc:tomato": 1,
            "mc:cheese": 1,
            "mc:onion_slice": 1,
            "mc:ovlive_oil": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_potato_german": {
        "name": "mc:salad_potato_german",
        "result": "mc:salad_potato_german",
        "requiredLevel": 129,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "minecraft:potato": 1,
            "mc:bacon": 1,
            "mc:onion_slice": 1,
            "mc:rice_vinegar": 1,
            "mc:mustard": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_chicken_sesame": {
        "name": "mc:salad_chicken_sesame",
        "result": "mc:salad_chicken_sesame",
        "requiredLevel": 91,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:chicken_breast": 1,
            "mc:goma_dare": 1,
            "mc:cucumber": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_tofu": {
        "name": "mc:salad_tofu",
        "result": "mc:salad_tofu",
        "requiredLevel": 110,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:tofu": 1,
            "mc:wakame": 1,
            "mc:ponzu": 1,
            "mc:green_onion": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_seaweed": {
        "name": "mc:salad_seaweed",
        "result": "mc:salad_seaweed",
        "requiredLevel": 110,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:wakame": 1,
            "mc:hijiki": 1,
            "mc:roasted_sesame": 1,
            "mc:ponzu": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_salmon_carpaccio": {
        "name": "mc:salad_salmon_carpaccio",
        "result": "mc:salad_salmon_carpaccio",
        "requiredLevel": 89,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:salmon_fillet": 1,
            "mc:onion_slice": 1,
            "mc:ovlive_oil": 1,
            "mc:lemon": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_shrimp_avocado": {
        "name": "mc:salad_shrimp_avocado",
        "result": "mc:salad_shrimp_avocado",
        "requiredLevel": 70,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:peeled_shrimp": 1,
            "mc:avocado_slice": 1,
            "mc:mayonnaise": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_chef": {
        "name": "mc:salad_chef",
        "result": "mc:salad_chef",
        "requiredLevel": 107,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:ham": 1,
            "mc:cheese": 1,
            "mc:boiled_egg": 1,
            "mc:tomato": 1,
            "mc:cucumber": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_waldorf": {
        "name": "mc:salad_waldorf",
        "result": "mc:salad_waldorf",
        "requiredLevel": 89,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "minecraft:apple": 1,
            "mc:celery": 1,
            "mc:chopped_walnuts": 1,
            "mc:mayonnaise": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_taco": {
        "name": "mc:salad_taco",
        "result": "mc:salad_taco",
        "requiredLevel": 110,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:beef_minced_meat": 1,
            "mc:tortilla_chips": 1,
            "mc:cheese": 1,
            "mc:salsa": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_quinoa_bean": {
        "name": "mc:salad_quinoa_bean",
        "result": "mc:salad_quinoa_bean",
        "requiredLevel": 107,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:chickpeas": 1,
            "mc:lentils": 1,
            "minecraft:wheat": 1,
            "mc:lemon": 1,
            "mc:parsley": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_tabbouleh": {
        "name": "mc:salad_tabbouleh",
        "result": "mc:salad_tabbouleh",
        "requiredLevel": 107,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:parsley": 2,
            "mc:mint": 1,
            "mc:tomato": 1,
            "minecraft:wheat": 1,
            "mc:lemon": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_som_tam": {
        "name": "mc:salad_som_tam",
        "result": "mc:salad_som_tam",
        "requiredLevel": 107,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:papaya": 1,
            "mc:fish_sauce": 1,
            "mc:lime": 1,
            "mc:peanut": 1,
            "mc:tomato": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_yam_woon_sen": {
        "name": "mc:salad_yam_woon_sen",
        "result": "mc:salad_yam_woon_sen",
        "requiredLevel": 118,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:harusame": 1,
            "mc:peeled_shrimp": 1,
            "mc:pork_minced": 1,
            "mc:fish_sauce": 1,
            "mc:lime": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_lotus_root": {
        "name": "mc:salad_lotus_root",
        "result": "mc:salad_lotus_root",
        "requiredLevel": 70,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:lotus_root_slice": 1,
            "mc:mayonnaise": 1,
            "mc:roasted_sesame": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_burdock": {
        "name": "mc:salad_burdock",
        "result": "mc:salad_burdock",
        "requiredLevel": 89,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:burdock_shaved": 1,
            "minecraft:carrot": 1,
            "mc:mayonnaise": 1,
            "mc:roasted_sesame": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_pumpkin": {
        "name": "mc:salad_pumpkin",
        "result": "mc:salad_pumpkin",
        "requiredLevel": 70,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:pumpkin_dice": 1,
            "mc:raisin": 1,
            "mc:mayonnaise": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_mimosa": {
        "name": "mc:salad_mimosa",
        "result": "mc:salad_mimosa",
        "requiredLevel": 70,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:boiled_egg": 1,
            "mc:broccoli_florets": 1,
            "mc:mayonnaise": 1,
            "minecraft:bowl": 1
        }
    },
    "salad_radish": {
        "name": "mc:salad_radish",
        "result": "mc:salad_radish",
        "requiredLevel": 89,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:turnip": 1,
            "mc:mint": 1,
            "mc:lemon": 1,
            "mc:ovlive_oil": 1,
            "minecraft:bowl": 1
        }
    },
    "sando_dashimaki": {
        "name": "mc:sando_dashimaki",
        "result": "mc:sando_dashimaki",
        "requiredLevel": 117,
        "ingredients": {
            "mc:shokupan": 1,
            "minecraft:egg": 2,
            "mc:awase_dashi": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        }
    },
    "sando_monte_cristo": {
        "name": "mc:sando_monte_cristo",
        "result": "mc:sando_monte_cristo",
        "requiredLevel": 133,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:ham": 1,
            "mc:cheese": 1,
            "mc:egg_beaten": 1,
            "mc:food_oil": 1,
            "mc:fruit_jam": 1,
            "mc:plate": 1
        }
    },
    "sando_cucumber": {
        "name": "mc:sando_cucumber",
        "result": "mc:sando_cucumber",
        "requiredLevel": 106,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:cucumber": 1,
            "mc:butter": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        }
    },
    "sando_teriyaki_chicken": {
        "name": "mc:sando_teriyaki_chicken",
        "result": "mc:sando_teriyaki_chicken",
        "requiredLevel": 136,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:chicken_thigh": 1,
            "mc:teriyaki_sauce": 1,
            "mc:lettuce_leaf": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        }
    },
    "sando_ebi_katsu": {
        "name": "mc:sando_ebi_katsu",
        "result": "mc:sando_ebi_katsu",
        "requiredLevel": 144,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:peeled_shrimp": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:tartar_sauce": 1,
            "mc:cabbage_shredded": 1,
            "mc:plate": 1
        }
    },
    "sando_menchi": {
        "name": "mc:sando_menchi",
        "result": "mc:sando_menchi",
        "requiredLevel": 117,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:menchi_katsu": 1,
            "mc:tonkatsu_sauce": 1,
            "mc:cabbage_shredded": 1,
            "mc:plate": 1
        }
    },
    "sando_avocado_shrimp": {
        "name": "mc:sando_avocado_shrimp",
        "result": "mc:sando_avocado_shrimp",
        "requiredLevel": 95,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:peeled_shrimp": 1,
            "mc:avocado_slice": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        }
    },
    "sando_smoked_salmon": {
        "name": "mc:sando_smoked_salmon",
        "result": "mc:sando_smoked_salmon",
        "requiredLevel": 106,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:salmon_fillet": 1,
            "mc:cream_cheese": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        }
    },
    "sando_pb_jelly": {
        "name": "mc:sando_pb_jelly",
        "result": "mc:sando_pb_jelly",
        "requiredLevel": 77,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:peanut_butter": 1,
            "mc:fruit_jam": 1,
            "mc:plate": 1
        }
    },
    "sando_anko_butter": {
        "name": "mc:sando_anko_butter",
        "result": "mc:sando_anko_butter",
        "requiredLevel": 77,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:koshian": 1,
            "mc:butter": 1,
            "mc:plate": 1
        }
    },
    "bang_bang_chicken": {
        "name": "mc:bang_bang_chicken",
        "result": {
            "id": "mc:bang_bang_chicken",
            "count": 2
        },
        "requiredLevel": 117,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:cucumber": 1,
            "mc:sesame_paste": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        }
    },
    "kurage_salad": {
        "name": "mc:kurage_salad",
        "result": {
            "id": "mc:kurage_salad",
            "count": 2
        },
        "requiredLevel": 105,
        "ingredients": {
            "mc:kurage": 1,
            "mc:cucumber": 1,
            "mc:sesame_oil": 1,
            "mc:rice_vinegar": 1,
            "minecraft:bowl": 1
        }
    },
    "century_egg_tofu": {
        "name": "mc:century_egg_tofu",
        "result": {
            "id": "mc:century_egg_tofu",
            "count": 2
        },
        "requiredLevel": 95,
        "ingredients": {
            "mc:tofu": 1,
            "mc:century_egg": 1,
            "mc:syoyu": 1,
            "mc:sesame_oil": 1,
            "mc:plate": 1
        }
    },
    "smashed_cucumber": {
        "name": "mc:smashed_cucumber",
        "result": {
            "id": "mc:smashed_cucumber",
            "count": 2
        },
        "requiredLevel": 88,
        "ingredients": {
            "mc:cucumber": 2,
            "mc:garlic": 1,
            "mc:rice_vinegar": 1,
            "mc:sesame_oil": 1,
            "minecraft:bowl": 1
        }
    },
    "kimbap": {
        "name": "mc:kimbap",
        "result": {
            "id": "mc:kimbap",
            "count": 2
        },
        "requiredLevel": 195,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:spinach_chopped": 1,
            "mc:carrot_julienne": 1,
            "mc:takuan": 1,
            "mc:egg_beaten": 1,
            "mc:sesame_oil": 1,
            "mc:plate": 1
        }
    },
    "tuna_kimbap": {
        "name": "mc:tuna_kimbap",
        "result": {
            "id": "mc:tuna_kimbap",
            "count": 2
        },
        "requiredLevel": 172,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:tuna_fillet": 1,
            "mc:mayonnaise": 1,
            "mc:shiso_leaf": 1,
            "mc:takuan": 1,
            "mc:plate": 1
        }
    },
    "sigeumchi_namul": {
        "name": "mc:sigeumchi_namul",
        "result": {
            "id": "mc:sigeumchi_namul",
            "count": 2
        },
        "requiredLevel": 78,
        "ingredients": {
            "mc:spinach_chopped": 1,
            "mc:sesame_oil": 1,
            "mc:garlic": 1,
            "mc:salt": 1,
            "minecraft:bowl": 1
        }
    },
    "som_tam": {
        "name": "mc:som_tam",
        "result": {
            "id": "mc:som_tam",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:papaya": 1,
            "mc:green_beans": 1,
            "mc:tomato_cut": 1,
            "mc:fish_sauce": 1,
            "mc:lime": 1,
            "mc:peanut": 1,
            "mc:plate": 1
        }
    },
    "banh_mi": {
        "name": "mc:banh_mi",
        "result": "mc:banh_mi",
        "requiredLevel": 204,
        "ingredients": {
            "mc:francepan": 1,
            "mc:liver_pate": 1,
            "mc:ham": 1,
            "mc:carrot_julienne": 1,
            "mc:daikon_strip": 1,
            "mc:cilantro": 1,
            "mc:fish_sauce": 1,
            "minecraft:paper": 1
        }
    },
    "goi_cuon": {
        "name": "mc:goi_cuon",
        "result": {
            "id": "mc:goi_cuon",
            "count": 2
        },
        "requiredLevel": 122,
        "ingredients": {
            "mc:rice_paper": 1,
            "mc:peeled_shrimp": 1,
            "mc:rice_noodle": 1,
            "mc:lettuce_leaf": 1,
            "mc:mint": 1,
            "mc:plate": 1
        }
    },
    "tabbouleh": {
        "name": "mc:tabbouleh",
        "result": {
            "id": "mc:tabbouleh",
            "count": 2
        },
        "requiredLevel": 107,
        "ingredients": {
            "minecraft:wheat": 1,
            "mc:parsley": 2,
            "mc:tomato_cut": 1,
            "mc:mint": 1,
            "mc:lemon_juice": 1,
            "mc:ovlive_oil": 1,
            "minecraft:bowl": 1
        }
    },
    "guacamole": {
        "name": "mc:guacamole",
        "result": {
            "id": "mc:guacamole",
            "count": 2
        },
        "requiredLevel": 84,
        "ingredients": {
            "mc:avocado": 2,
            "mc:lime": 1,
            "mc:onion_mizin": 1,
            "mc:tomato_cut": 1,
            "mc:cilantro": 1,
            "minecraft:bowl": 1
        }
    },
    "ceviche_peru": {
        "name": "mc:ceviche_peru",
        "result": {
            "id": "mc:ceviche_peru",
            "count": 2
        },
        "requiredLevel": 117,
        "ingredients": {
            "mc:white_fish_fillet": 1,
            "mc:lime": 2,
            "mc:onion_slice": 1,
            "mc:chili_pepper": 1,
            "mc:cilantro": 1,
            "minecraft:bowl": 1
        }
    },
    "poke_bowl": {
        "name": "mc:poke_bowl",
        "result": "mc:poke_bowl",
        "requiredLevel": 193,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:tuna_fillet": 1,
            "mc:syoyu": 1,
            "mc:sesame_oil": 1,
            "mc:onion_slice": 1,
            "mc:avocado_slice": 1,
            "minecraft:bowl": 1
        }
    },
    "sea2_larb": {
        "name": "mc:sea2_larb",
        "result": "mc:sea2_larb",
        "requiredLevel": 150,
        "ingredients": {
            "mc:pork_minced": 1,
            "mc:lime": 1,
            "mc:fish_sauce": 1,
            "mc:mint": 1,
            "mc:rice_polished": 1,
            "mc:plate": 1
        }
    },
    "latam2_ceviche": {
        "name": "mc:latam2_ceviche",
        "result": "mc:latam2_ceviche",
        "requiredLevel": 141,
        "ingredients": {
            "mc:white_fish_fillet": 1,
            "mc:lime": 2,
            "mc:onion_slice": 1,
            "mc:cilantro": 1,
            "mc:chili_powder": 1,
            "mc:plate": 1
        }
    },
    "eu2_vitello_tonnato": {
        "name": "mc:eu2_vitello_tonnato",
        "result": "mc:eu2_vitello_tonnato",
        "requiredLevel": 121,
        "ingredients": {
            "mc:beef_loin": 1,
            "mc:tuna_fillet": 1,
            "mc:mayonnaise": 1,
            "mc:anchovy_fillet": 1,
            "mc:plate": 1
        }
    },
    "w3_unohana": {
        "name": "mc:w3_unohana",
        "result": {
            "id": "mc:w3_unohana",
            "count": 2
        },
        "requiredLevel": 83,
        "ingredients": {
            "mc:okara": 1,
            "mc:cucumber_slice": 1,
            "mc:rice_vinegar": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        }
    },
    "w3_mentai_don": {
        "name": "mc:w3_mentai_don",
        "result": "mc:w3_mentai_don",
        "requiredLevel": 88,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:mentaiko": 1,
            "mc:nori": 1,
            "minecraft:bowl": 1
        }
    },
    "w3_temaki": {
        "name": "mc:w3_temaki",
        "result": {
            "id": "mc:w3_temaki",
            "count": 2
        },
        "requiredLevel": 123,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:nori": 1,
            "mc:tuna_fillet": 1,
            "mc:cucumber_slice": 1,
            "mc:plate": 1
        }
    },
    "w3_chakin": {
        "name": "mc:w3_chakin",
        "result": {
            "id": "mc:w3_chakin",
            "count": 2
        },
        "requiredLevel": 108,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:egg_beaten": 1,
            "mc:shiitake": 1,
            "minecraft:carrot": 1,
            "mc:plate": 1
        }
    },
    "w3_oshizushi": {
        "name": "mc:w3_oshizushi",
        "result": {
            "id": "mc:w3_oshizushi",
            "count": 2
        },
        "requiredLevel": 126,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:blue_fish_fillet": 1,
            "mc:rice_vinegar": 1,
            "mc:kombu": 1,
            "mc:plate": 1
        }
    },
    "w3_masuzushi": {
        "name": "mc:w3_masuzushi",
        "result": {
            "id": "mc:w3_masuzushi",
            "count": 3
        },
        "requiredLevel": 115,
        "ingredients": {
            "mc:sushi_rice": 1,
            "mc:river_fish_fillet": 1,
            "mc:rice_vinegar": 1,
            "mc:plate": 1
        }
    },
    "w3_neko_manma": {
        "name": "mc:w3_neko_manma",
        "result": "mc:w3_neko_manma",
        "requiredLevel": 79,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:katsuobushi": 1,
            "mc:syoyu": 1,
            "minecraft:bowl": 1
        }
    },
    "w3_aji_tataki": {
        "name": "mc:w3_aji_tataki",
        "result": "mc:w3_aji_tataki",
        "requiredLevel": 92,
        "ingredients": {
            "mc:horse_mackerel": 1,
            "mc:grated_ginger": 1,
            "mc:green_onion": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        }
    },
    "w3_ika_somen": {
        "name": "mc:w3_ika_somen",
        "result": "mc:w3_ika_somen",
        "requiredLevel": 66,
        "ingredients": {
            "mc:squid_rings": 1,
            "mc:grated_ginger": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        }
    },
    "w3_fattoush": {
        "name": "mc:w3_fattoush",
        "result": {
            "id": "mc:w3_fattoush",
            "count": 2
        },
        "requiredLevel": 138,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:tomato": 1,
            "mc:cucumber_slice": 1,
            "mc:naan": 1,
            "mc:lemon_juice": 1,
            "mc:mint": 1,
            "minecraft:bowl": 1
        }
    },
    "w3_salade_nicoise": {
        "name": "mc:w3_salade_nicoise",
        "result": "mc:w3_salade_nicoise",
        "requiredLevel": 142,
        "ingredients": {
            "mc:lettuce_leaf": 1,
            "mc:tuna_fillet": 1,
            "mc:boiled_egg": 1,
            "mc:green_beans": 1,
            "mc:tomato": 1,
            "mc:anchovy_fillet": 1,
            "minecraft:bowl": 1
        }
    },
    "w3_tzatziki": {
        "name": "mc:w3_tzatziki",
        "result": {
            "id": "mc:w3_tzatziki",
            "count": 2
        },
        "requiredLevel": 62,
        "ingredients": {
            "mc:yogurt": 1,
            "mc:cucumber_slice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "minecraft:bowl": 1
        }
    },
    "w3_guacamole": {
        "name": "mc:w3_guacamole",
        "result": {
            "id": "mc:w3_guacamole",
            "count": 2
        },
        "requiredLevel": 147,
        "ingredients": {
            "mc:avocado_slice": 2,
            "mc:lime": 1,
            "mc:onion_slice": 1,
            "mc:tomato": 1,
            "mc:cilantro": 1,
            "mc:tortilla_chips": 1,
            "minecraft:bowl": 1
        }
    },
    "w3_causa": {
        "name": "mc:w3_causa",
        "result": {
            "id": "mc:w3_causa",
            "count": 2
        },
        "requiredLevel": 151,
        "ingredients": {
            "minecraft:potato": 2,
            "mc:lime": 1,
            "mc:chili_pepper": 1,
            "mc:chicken_breast": 1,
            "mc:mayonnaise": 1,
            "mc:avocado_slice": 1,
            "mc:plate": 1
        }
    },
    "w3_spam_musubi": {
        "name": "mc:w3_spam_musubi",
        "result": {
            "id": "mc:w3_spam_musubi",
            "count": 2
        },
        "requiredLevel": 117,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:ham": 1,
            "mc:nori": 1,
            "mc:teriyaki_sauce": 1,
            "mc:plate": 1
        }
    },
    "onigiri2_shigure": {
        "name": "mc:onigiri2_shigure",
        "result": "mc:onigiri2_shigure",
        "requiredLevel": 116,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:clam_meat": 1,
            "mc:syoyu": 1,
            "mc:grated_ginger": 1,
            "minecraft:paper": 1
        }
    },
    "onigiri2_nozawana": {
        "name": "mc:onigiri2_nozawana",
        "result": "mc:onigiri2_nozawana",
        "requiredLevel": 79,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:nozawana_pickle": 1,
            "minecraft:paper": 1
        }
    },
    "onigiri2_shiso_konbu": {
        "name": "mc:onigiri2_shiso_konbu",
        "result": "mc:onigiri2_shiso_konbu",
        "requiredLevel": 116,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:kombu": 1,
            "mc:syoyu": 1,
            "mc:shiso_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "onigiri2_ebi_mayo": {
        "name": "mc:onigiri2_ebi_mayo",
        "result": "mc:onigiri2_ebi_mayo",
        "requiredLevel": 97,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:peeled_shrimp": 1,
            "mc:mayonnaise": 1,
            "minecraft:paper": 1
        }
    },
    "onigiri2_spam_egg": {
        "name": "mc:onigiri2_spam_egg",
        "result": "mc:onigiri2_spam_egg",
        "requiredLevel": 97,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:ham": 1,
            "mc:egg_beaten": 1,
            "minecraft:paper": 1
        }
    },
    "onigiri2_chirimen_sansho": {
        "name": "mc:onigiri2_chirimen_sansho",
        "result": "mc:onigiri2_chirimen_sansho",
        "requiredLevel": 116,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:shirasu": 1,
            "mc:sansho": 1,
            "mc:syoyu": 1,
            "minecraft:paper": 1
        }
    },
    "onigiri2_kombu_tsukudani": {
        "name": "mc:onigiri2_kombu_tsukudani",
        "result": "mc:onigiri2_kombu_tsukudani",
        "requiredLevel": 138,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:kombu": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:paper": 1
        }
    },
    "onigiri2_salmon_flake": {
        "name": "mc:onigiri2_salmon_flake",
        "result": "mc:onigiri2_salmon_flake",
        "requiredLevel": 79,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 2,
            "mc:salmon_fillet": 1,
            "minecraft:paper": 1
        }
    },
    "onigiri2_bonito_butter": {
        "name": "mc:onigiri2_bonito_butter",
        "result": "mc:onigiri2_bonito_butter",
        "requiredLevel": 127,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:katsuobushi": 1,
            "mc:butter": 1,
            "mc:syoyu": 1,
            "minecraft:paper": 1
        }
    },
    "onigiri2_mentaiko_mayo": {
        "name": "mc:onigiri2_mentaiko_mayo",
        "result": "mc:onigiri2_mentaiko_mayo",
        "requiredLevel": 108,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:mentaiko": 1,
            "mc:mayonnaise": 1,
            "minecraft:paper": 1
        }
    },
    "onigiri2_wasabi_nori": {
        "name": "mc:onigiri2_wasabi_nori",
        "result": "mc:onigiri2_wasabi_nori",
        "requiredLevel": 97,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 2,
            "mc:salt": 1,
            "mc:grated_wasabi": 1,
            "mc:syoyu": 1,
            "minecraft:paper": 1
        }
    },
    "onigiri2_sake_lees": {
        "name": "mc:onigiri2_sake_lees",
        "result": "mc:onigiri2_sake_lees",
        "requiredLevel": 119,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:sake_lees": 1,
            "mc:salmon_fillet": 1,
            "minecraft:paper": 1
        }
    },
    "onigiri2_tai": {
        "name": "mc:onigiri2_tai",
        "result": "mc:onigiri2_tai",
        "requiredLevel": 127,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:tai": 1,
            "mc:sesame_paste": 1,
            "mc:syoyu": 1,
            "minecraft:paper": 1
        }
    },
    "onigiri2_una": {
        "name": "mc:onigiri2_una",
        "result": "mc:onigiri2_una",
        "requiredLevel": 138,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:eel_fillet": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:paper": 1
        }
    },
    "onigiri2_tsunamayo_kimchi": {
        "name": "mc:onigiri2_tsunamayo_kimchi",
        "result": "mc:onigiri2_tsunamayo_kimchi",
        "requiredLevel": 127,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:nori": 1,
            "mc:salt": 1,
            "mc:tuna_fillet": 1,
            "mc:mayonnaise": 1,
            "mc:kimchi": 1,
            "minecraft:paper": 1
        }
    }
    // Food catalog end
};
