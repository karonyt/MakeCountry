export const IronBoardRecipes = {
    // 製茶 2: 粗揉。熱い鉄板(焙炉)で熱を当てながら揉んで、表面の水分を飛ばす
    "rough_rolled_tea_leaves": {
        name: "mc:rough_rolled_tea_leaves",
        result: "mc:rough_rolled_tea_leaves",
        requiredLevel: 1,
        ingredients: { "mc:steamed_tea_leaves": 1 },
    },
    // 製茶 5: 精揉。形を整えながら、細い針の形に揉み上げる
    "shaped_tea_leaves": {
        name: "mc:shaped_tea_leaves",
        result: "mc:shaped_tea_leaves",
        requiredLevel: 3,
        ingredients: { "mc:middle_rolled_tea_leaves": 1 },
    },
    // Food catalog start
    "spring_roll_wrapper": {
        "name": "mc:spring_roll_wrapper",
        "result": [
            {
                "id": "mc:spring_roll_wrapper",
                "count": 6
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 61,
        "ingredients": {
            "mc:flour": 2,
            "mc:water_cup": 1
        }
    },
    "tortilla": {
        "name": "mc:tortilla",
        "result": {
            "id": "mc:tortilla",
            "count": 3
        },
        "requiredLevel": 49,
        "ingredients": {
            "mc:tortilla_dough": 1
        }
    },
    "corn_tortilla": {
        "name": "mc:corn_tortilla",
        "result": [
            {
                "id": "mc:corn_tortilla",
                "count": 3
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 78,
        "ingredients": {
            "mc:corn_starch": 2,
            "mc:water_cup": 1
        }
    },
    "rice_bun": {
        "name": "mc:rice_bun",
        "result": "mc:rice_bun",
        "requiredLevel": 70,
        "ingredients": {
            "mc:cooked_rice": 2,
            "mc:syoyu": 1
        }
    },
    "gyutan_shioyaki": {
        "name": "mc:gyutan_shioyaki",
        "result": {
            "id": "mc:gyutan_shioyaki",
            "count": 2
        },
        "requiredLevel": 118,
        "ingredients": {
            "mc:beef_tongue": 1,
            "mc:salt": 1,
            "mc:lemon": 1,
            "mc:plate": 1
        }
    },
    "yakiniku_karubi": {
        "name": "mc:yakiniku_karubi",
        "result": {
            "id": "mc:yakiniku_karubi",
            "count": 2
        },
        "requiredLevel": 133,
        "ingredients": {
            "mc:beef_short_rib": 1,
            "mc:yakiniku_sauce": 1,
            "mc:plate": 1
        }
    },
    "katsuo_tataki": {
        "name": "mc:katsuo_tataki",
        "result": {
            "id": "mc:katsuo_tataki",
            "count": 2
        },
        "requiredLevel": 174,
        "ingredients": {
            "mc:skipjack_fillet": 1,
            "mc:ponzu": 1,
            "mc:garlic": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        }
    },
    "yaki_nasu": {
        "name": "mc:yaki_nasu",
        "result": "mc:yaki_nasu",
        "requiredLevel": 49,
        "ingredients": {
            "mc:eggplant": 1,
            "mc:plate": 1
        }
    },
    "yaki_onigiri": {
        "name": "mc:yaki_onigiri",
        "result": "mc:yaki_onigiri",
        "requiredLevel": 72,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        }
    },
    "yakitori_momo": {
        "name": "mc:yakitori_momo",
        "result": {
            "id": "mc:yakitori_momo",
            "count": 2
        },
        "requiredLevel": 86,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:salt": 1,
            "minecraft:stick": 2
        }
    },
    "negima": {
        "name": "mc:negima",
        "result": {
            "id": "mc:negima",
            "count": 2
        },
        "requiredLevel": 146,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:leek": 1,
            "minecraft:stick": 2,
            "mc:syoyu": 1,
            "mc:mirin": 1
        }
    },
    "kawa": {
        "name": "mc:kawa",
        "result": {
            "id": "mc:kawa",
            "count": 3
        },
        "requiredLevel": 68,
        "ingredients": {
            "minecraft:chicken": 1,
            "minecraft:stick": 2,
            "mc:salt": 1
        }
    },
    "bonjiri": {
        "name": "mc:bonjiri",
        "result": {
            "id": "mc:bonjiri",
            "count": 3
        },
        "requiredLevel": 68,
        "ingredients": {
            "minecraft:chicken": 1,
            "minecraft:stick": 2,
            "mc:salt": 1
        }
    },
    "butabara": {
        "name": "mc:butabara",
        "result": {
            "id": "mc:butabara",
            "count": 2
        },
        "requiredLevel": 82,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "minecraft:stick": 2,
            "mc:salt": 1
        }
    },
    "tsukune_tsukimi": {
        "name": "mc:tsukune_tsukimi",
        "result": {
            "id": "mc:tsukune_tsukimi",
            "count": 2
        },
        "requiredLevel": 164,
        "ingredients": {
            "mc:chicken_minced": 1,
            "mc:leek_chopped": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:egg": 1,
            "mc:plate": 1
        }
    },
    "shime_saba_aburi": {
        "name": "mc:shime_saba_aburi",
        "result": {
            "id": "mc:shime_saba_aburi",
            "count": 2
        },
        "requiredLevel": 122,
        "ingredients": {
            "mc:blue_fish_fillet": 1,
            "mc:rice_vinegar": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "hitsumabushi": {
        "name": "mc:hitsumabushi",
        "result": "mc:hitsumabushi",
        "requiredLevel": 248,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:eel_fillet": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:awase_dashi": 1,
            "minecraft:bowl": 1
        }
    },
    "akashiyaki": {
        "name": "mc:akashiyaki",
        "result": {
            "id": "mc:akashiyaki",
            "count": 2
        },
        "requiredLevel": 144,
        "ingredients": {
            "minecraft:egg": 2,
            "mc:flour": 1,
            "mc:boiled_octopus": 1,
            "mc:awase_dashi": 1,
            "mc:plate": 1
        }
    },
    "takoyaki_sauce": {
        "name": "mc:takoyaki_sauce",
        "result": {
            "id": "mc:takoyaki_sauce",
            "count": 2
        },
        "requiredLevel": 165,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "mc:boiled_octopus": 1,
            "mc:okonomi_sauce": 1,
            "mc:katsuobushi": 1,
            "mc:plate": 1
        }
    },
    "katsuo_tataki_salt": {
        "name": "mc:katsuo_tataki_salt",
        "result": {
            "id": "mc:katsuo_tataki_salt",
            "count": 2
        },
        "requiredLevel": 131,
        "ingredients": {
            "mc:skipjack_fillet": 1,
            "mc:salt": 1,
            "mc:garlic": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        }
    },
    "jingisukan": {
        "name": "mc:jingisukan",
        "result": {
            "id": "mc:jingisukan",
            "count": 2
        },
        "requiredLevel": 191,
        "ingredients": {
            "mc:lamb": 1,
            "mc:bean_sprouts": 1,
            "mc:onion_slice": 1,
            "mc:yakiniku_sauce": 1,
            "mc:plate": 1
        }
    },
    "kiritanpo_miso": {
        "name": "mc:kiritanpo_miso",
        "result": {
            "id": "mc:kiritanpo_miso",
            "count": 2
        },
        "requiredLevel": 125,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:sweet_miso": 1,
            "minecraft:stick": 2
        }
    },
    "gyutan_teishoku": {
        "name": "mc:gyutan_teishoku",
        "result": "mc:gyutan_teishoku",
        "requiredLevel": 201,
        "ingredients": {
            "mc:beef_tongue": 1,
            "mc:salt": 1,
            "mc:cooked_rice": 1,
            "mc:cabbage": 1,
            "mc:plate": 1
        }
    },
    "hamburger": {
        "name": "mc:hamburger",
        "result": "mc:hamburger",
        "requiredLevel": 187,
        "ingredients": {
            "mc:buns": 1,
            "mc:mixed_minced": 1,
            "mc:lettuce_leaf": 1,
            "mc:tomato_slice": 1,
            "minecraft:paper": 1
        }
    },
    "yakisoba": {
        "name": "mc:yakisoba",
        "result": "mc:yakisoba",
        "requiredLevel": 88,
        "ingredients": {
            "mc:noodle": 1,
            "mc:pork_thin_slices": 1,
            "mc:cabbage_chopped": 1,
            "mc:bean_sprouts": 1,
            "mc:worcestershire_sauce": 1,
            "mc:plate": 1
        }
    },
    "okonomiyaki": {
        "name": "mc:okonomiyaki",
        "result": "mc:okonomiyaki",
        "requiredLevel": 214,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "mc:cabbage_chopped": 2,
            "mc:pork_thin_slices": 1,
            "mc:okonomi_sauce": 1,
            "mc:plate": 1
        }
    },
    "octopus_dumplings": {
        "name": "mc:octopus_dumplings",
        "result": {
            "id": "mc:octopus_dumplings",
            "count": 2
        },
        "requiredLevel": 198,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "mc:boiled_octopus": 1,
            "mc:awase_dashi": 1,
            "mc:food_oil": 1
        }
    },
    "squid_roast": {
        "name": "mc:squid_roast",
        "result": "mc:squid_roast",
        "requiredLevel": 85,
        "ingredients": {
            "mc:squid": 1,
            "mc:syoyu": 1,
            "minecraft:stick": 1
        }
    },
    "yakitori": {
        "name": "mc:yakitori",
        "result": {
            "id": "mc:yakitori",
            "count": 2
        },
        "requiredLevel": 106,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:leek": 1,
            "minecraft:stick": 2
        }
    },
    "frankfurt": {
        "name": "mc:frankfurt",
        "result": "mc:frankfurt",
        "requiredLevel": 90,
        "ingredients": {
            "mc:sausage": 1,
            "minecraft:stick": 2
        }
    },
    "roasted_sweet_corn": {
        "name": "mc:roasted_sweet_corn",
        "result": "mc:roasted_sweet_corn",
        "requiredLevel": 64,
        "ingredients": {
            "mc:sweet_corn": 1,
            "mc:syoyu": 1,
            "minecraft:stick": 1
        }
    },
    "omochi": {
        "name": "mc:omochi",
        "result": {
            "id": "mc:omochi",
            "count": 2
        },
        "requiredLevel": 77,
        "ingredients": {
            "mc:mochi_dough": 1,
            "mc:plate": 1
        }
    },
    "cheeseburger": {
        "name": "mc:cheeseburger",
        "result": "mc:cheeseburger",
        "requiredLevel": 193,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:cheese": 1,
            "mc:pickles": 1,
            "minecraft:paper": 1
        }
    },
    "double_cheeseburger": {
        "name": "mc:double_cheeseburger",
        "result": "mc:double_cheeseburger",
        "requiredLevel": 221,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 2,
            "mc:cheese": 2,
            "mc:pickles": 1,
            "minecraft:paper": 1
        }
    },
    "bacon_cheeseburger": {
        "name": "mc:bacon_cheeseburger",
        "result": "mc:bacon_cheeseburger",
        "requiredLevel": 218,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:cheese": 1,
            "mc:bacon": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "teriyaki_burger": {
        "name": "mc:teriyaki_burger",
        "result": "mc:teriyaki_burger",
        "requiredLevel": 210,
        "ingredients": {
            "mc:buns": 1,
            "mc:hamburger_patty": 1,
            "mc:teriyaki_sauce": 1,
            "mc:lettuce_leaf": 1,
            "mc:mayonnaise": 1,
            "minecraft:paper": 1
        }
    },
    "teritama_burger": {
        "name": "mc:teritama_burger",
        "result": "mc:teritama_burger",
        "requiredLevel": 236,
        "ingredients": {
            "mc:buns": 1,
            "mc:hamburger_patty": 1,
            "mc:teriyaki_sauce": 1,
            "minecraft:egg": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "tsukimi_burger": {
        "name": "mc:tsukimi_burger",
        "result": "mc:tsukimi_burger",
        "requiredLevel": 212,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "minecraft:egg": 1,
            "mc:bacon": 1,
            "mc:cheese": 1,
            "minecraft:paper": 1
        }
    },
    "teriyaki_chicken_burger": {
        "name": "mc:teriyaki_chicken_burger",
        "result": "mc:teriyaki_chicken_burger",
        "requiredLevel": 210,
        "ingredients": {
            "mc:buns": 1,
            "mc:chicken_thigh": 1,
            "mc:teriyaki_sauce": 1,
            "mc:lettuce_leaf": 1,
            "mc:mayonnaise": 1,
            "minecraft:paper": 1
        }
    },
    "avocado_burger": {
        "name": "mc:avocado_burger",
        "result": "mc:avocado_burger",
        "requiredLevel": 209,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:avocado_slice": 1,
            "mc:tomato_slice": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "mushroom_burger": {
        "name": "mc:mushroom_burger",
        "result": "mc:mushroom_burger",
        "requiredLevel": 203,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:mushroom_slice": 1,
            "mc:cheese": 1,
            "mc:butter": 1,
            "minecraft:paper": 1
        }
    },
    "pineapple_burger": {
        "name": "mc:pineapple_burger",
        "result": "mc:pineapple_burger",
        "requiredLevel": 226,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:pineapple_cut": 1,
            "mc:teriyaki_sauce": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "bbq_bacon_burger": {
        "name": "mc:bbq_bacon_burger",
        "result": "mc:bbq_bacon_burger",
        "requiredLevel": 245,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:bacon": 1,
            "mc:bbq_sauce": 1,
            "mc:onion_slice": 1,
            "minecraft:paper": 1
        }
    },
    "chili_burger": {
        "name": "mc:chili_burger",
        "result": "mc:chili_burger",
        "requiredLevel": 203,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:chili_con_carne": 1,
            "mc:cheese": 1,
            "minecraft:paper": 1
        }
    },
    "jalapeno_burger": {
        "name": "mc:jalapeno_burger",
        "result": "mc:jalapeno_burger",
        "requiredLevel": 203,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:chili_pepper": 1,
            "mc:cheese": 1,
            "mc:salsa": 1,
            "minecraft:paper": 1
        }
    },
    "rice_burger": {
        "name": "mc:rice_burger",
        "result": "mc:rice_burger",
        "requiredLevel": 170,
        "ingredients": {
            "mc:rice_bun": 2,
            "mc:beef_thin_slices": 1,
            "mc:yakiniku_sauce": 1,
            "minecraft:paper": 1
        }
    },
    "katsu_burger": {
        "name": "mc:katsu_burger",
        "result": "mc:katsu_burger",
        "requiredLevel": 215,
        "ingredients": {
            "mc:buns": 1,
            "mc:tonkatsu": 1,
            "mc:cabbage_shredded": 1,
            "mc:tonkatsu_sauce": 1,
            "minecraft:paper": 1
        }
    },
    "korokke_burger": {
        "name": "mc:korokke_burger",
        "result": "mc:korokke_burger",
        "requiredLevel": 190,
        "ingredients": {
            "mc:buns": 1,
            "mc:croquette": 1,
            "mc:cabbage_shredded": 1,
            "mc:tonkatsu_sauce": 1,
            "minecraft:paper": 1
        }
    },
    "hamburg_steak_burger": {
        "name": "mc:hamburg_steak_burger",
        "result": "mc:hamburg_steak_burger",
        "requiredLevel": 215,
        "ingredients": {
            "mc:buns": 1,
            "mc:hamburger_patty": 1,
            "mc:demi_glace_sauce": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "veggie_burger": {
        "name": "mc:veggie_burger",
        "result": "mc:veggie_burger",
        "requiredLevel": 195,
        "ingredients": {
            "mc:buns": 1,
            "mc:soybeans": 2,
            "mc:okara": 1,
            "mc:onion_mizin": 1,
            "mc:lettuce_leaf": 1,
            "mc:tomato_slice": 1,
            "minecraft:paper": 1
        }
    },
    "salmon_burger": {
        "name": "mc:salmon_burger",
        "result": "mc:salmon_burger",
        "requiredLevel": 191,
        "ingredients": {
            "mc:buns": 1,
            "mc:salmon_fillet": 1,
            "mc:lettuce_leaf": 1,
            "mc:tartar_sauce": 1,
            "minecraft:paper": 1
        }
    },
    "lamb_burger": {
        "name": "mc:lamb_burger",
        "result": "mc:lamb_burger",
        "requiredLevel": 209,
        "ingredients": {
            "mc:buns": 1,
            "mc:lamb": 1,
            "mc:onion_mizin": 1,
            "mc:yogurt": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "slider_set": {
        "name": "mc:slider_set",
        "result": "mc:slider_set",
        "requiredLevel": 236,
        "ingredients": {
            "mc:circle_bread": 3,
            "mc:beef_patty": 1,
            "mc:cheese": 1,
            "mc:bacon": 1,
            "mc:pickles": 1,
            "mc:plate": 1
        }
    },
    "hot_dog": {
        "name": "mc:hot_dog",
        "result": "mc:hot_dog",
        "requiredLevel": 130,
        "ingredients": {
            "mc:circle_bread": 1,
            "mc:sausage": 1,
            "minecraft:paper": 1
        }
    },
    "chili_dog": {
        "name": "mc:chili_dog",
        "result": "mc:chili_dog",
        "requiredLevel": 161,
        "ingredients": {
            "mc:circle_bread": 1,
            "mc:sausage": 1,
            "mc:chili_con_carne": 1,
            "minecraft:paper": 1
        }
    },
    "reuben_sandwich": {
        "name": "mc:reuben_sandwich",
        "result": {
            "id": "mc:reuben_sandwich",
            "count": 2
        },
        "requiredLevel": 173,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:corned_beef": 1,
            "mc:sauerkraut": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        }
    },
    "cuban_sandwich": {
        "name": "mc:cuban_sandwich",
        "result": {
            "id": "mc:cuban_sandwich",
            "count": 2
        },
        "requiredLevel": 217,
        "ingredients": {
            "mc:francepan": 1,
            "mc:roasted_pork_fillet": 1,
            "mc:ham": 1,
            "mc:cheese": 1,
            "mc:pickles": 1,
            "mc:plate": 1
        }
    },
    "pulled_pork_sandwich": {
        "name": "mc:pulled_pork_sandwich",
        "result": "mc:pulled_pork_sandwich",
        "requiredLevel": 179,
        "ingredients": {
            "mc:buns": 1,
            "mc:pulled_pork": 1,
            "mc:coleslaw": 1,
            "minecraft:paper": 1
        }
    },
    "beef_steak": {
        "name": "mc:beef_steak",
        "result": "mc:beef_steak",
        "requiredLevel": 172,
        "ingredients": {
            "mc:beef_loin": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        }
    },
    "t_bone_steak": {
        "name": "mc:t_bone_steak",
        "result": "mc:t_bone_steak",
        "requiredLevel": 184,
        "ingredients": {
            "minecraft:beef": 2,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        }
    },
    "burger_wafu_oroshi": {
        "name": "mc:burger_wafu_oroshi",
        "result": "mc:burger_wafu_oroshi",
        "requiredLevel": 210,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:daikon_grated": 1,
            "mc:ponzu": 1,
            "mc:shiso_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "burger_blue_cheese": {
        "name": "mc:burger_blue_cheese",
        "result": "mc:burger_blue_cheese",
        "requiredLevel": 199,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:blue_cheese_dip": 1,
            "mc:onion_slice": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "burger_triple": {
        "name": "mc:burger_triple",
        "result": "mc:burger_triple",
        "requiredLevel": 210,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 3,
            "mc:cheese": 3,
            "mc:pickles": 1,
            "mc:tomato_catsup": 1,
            "minecraft:paper": 1
        }
    },
    "burger_quarter": {
        "name": "mc:burger_quarter",
        "result": "mc:burger_quarter",
        "requiredLevel": 210,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 2,
            "mc:cheese": 2,
            "mc:onion_mizin": 1,
            "mc:mustard": 1,
            "minecraft:paper": 1
        }
    },
    "burger_egg": {
        "name": "mc:burger_egg",
        "result": "mc:burger_egg",
        "requiredLevel": 187,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "minecraft:egg": 1,
            "mc:cheese": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "burger_onion_ring": {
        "name": "mc:burger_onion_ring",
        "result": "mc:burger_onion_ring",
        "requiredLevel": 231,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:onion": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:bbq_sauce": 1,
            "minecraft:paper": 1
        }
    },
    "burger_garlic": {
        "name": "mc:burger_garlic",
        "result": "mc:burger_garlic",
        "requiredLevel": 187,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:garlic": 2,
            "mc:butter": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "burger_wasabi": {
        "name": "mc:burger_wasabi",
        "result": "mc:burger_wasabi",
        "requiredLevel": 187,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:grated_wasabi": 1,
            "mc:mayonnaise": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "burger_mentai": {
        "name": "mc:burger_mentai",
        "result": "mc:burger_mentai",
        "requiredLevel": 210,
        "ingredients": {
            "mc:buns": 1,
            "mc:fried_chicken_fillet": 1,
            "mc:mentaiko": 1,
            "mc:mayonnaise": 1,
            "mc:cabbage_shredded": 1,
            "minecraft:paper": 1
        }
    },
    "burger_gratin_korokke": {
        "name": "mc:burger_gratin_korokke",
        "result": "mc:burger_gratin_korokke",
        "requiredLevel": 219,
        "ingredients": {
            "mc:buns": 1,
            "mc:bechamel": 1,
            "mc:macaroni": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:cabbage_shredded": 1,
            "minecraft:paper": 1
        }
    },
    "burger_kani_cream": {
        "name": "mc:burger_kani_cream",
        "result": "mc:burger_kani_cream",
        "requiredLevel": 219,
        "ingredients": {
            "mc:buns": 1,
            "mc:crab_meat": 1,
            "mc:bechamel": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:cabbage_shredded": 1,
            "minecraft:paper": 1
        }
    },
    "burger_white_fish": {
        "name": "mc:burger_white_fish",
        "result": "mc:burger_white_fish",
        "requiredLevel": 199,
        "ingredients": {
            "mc:buns": 1,
            "mc:white_fish_fillet": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:tartar_sauce": 1,
            "minecraft:paper": 1
        }
    },
    "burger_ika_fry": {
        "name": "mc:burger_ika_fry",
        "result": "mc:burger_ika_fry",
        "requiredLevel": 219,
        "ingredients": {
            "mc:buns": 1,
            "mc:squid_rings": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:tartar_sauce": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "burger_shogayaki": {
        "name": "mc:burger_shogayaki",
        "result": "mc:burger_shogayaki",
        "requiredLevel": 187,
        "ingredients": {
            "mc:buns": 1,
            "mc:pork_thin_slices": 1,
            "mc:grated_ginger": 1,
            "mc:syoyu": 1,
            "mc:cabbage_shredded": 1,
            "minecraft:paper": 1
        }
    },
    "burger_bulgogi": {
        "name": "mc:burger_bulgogi",
        "result": "mc:burger_bulgogi",
        "requiredLevel": 219,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_thin_slices": 1,
            "mc:syoyu": 1,
            "mc:sesame_oil": 1,
            "mc:lettuce_leaf": 1,
            "mc:mayonnaise": 1,
            "minecraft:paper": 1
        }
    },
    "burger_karubi": {
        "name": "mc:burger_karubi",
        "result": "mc:burger_karubi",
        "requiredLevel": 179,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_short_rib": 1,
            "mc:yakiniku_sauce": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "burger_nanban": {
        "name": "mc:burger_nanban",
        "result": "mc:burger_nanban",
        "requiredLevel": 210,
        "ingredients": {
            "mc:buns": 1,
            "mc:fried_chicken_fillet": 1,
            "mc:sweet_vinegar": 1,
            "mc:tartar_sauce": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "burger_spicy_chicken": {
        "name": "mc:burger_spicy_chicken",
        "result": "mc:burger_spicy_chicken",
        "requiredLevel": 210,
        "ingredients": {
            "mc:buns": 1,
            "mc:fried_chicken_fillet": 1,
            "mc:chili_powder": 1,
            "mc:lettuce_leaf": 1,
            "mc:mayonnaise": 1,
            "minecraft:paper": 1
        }
    },
    "burger_nashville": {
        "name": "mc:burger_nashville",
        "result": "mc:burger_nashville",
        "requiredLevel": 210,
        "ingredients": {
            "mc:buns": 1,
            "mc:fried_chicken_fillet": 1,
            "mc:chili_oil": 1,
            "mc:pickles": 1,
            "mc:cabbage_shredded": 1,
            "minecraft:paper": 1
        }
    },
    "burger_teri_pork": {
        "name": "mc:burger_teri_pork",
        "result": "mc:burger_teri_pork",
        "requiredLevel": 210,
        "ingredients": {
            "mc:buns": 1,
            "mc:pork_minced": 1,
            "mc:teriyaki_sauce": 1,
            "mc:lettuce_leaf": 1,
            "mc:mayonnaise": 1,
            "minecraft:paper": 1
        }
    },
    "burger_tofu": {
        "name": "mc:burger_tofu",
        "result": "mc:burger_tofu",
        "requiredLevel": 231,
        "ingredients": {
            "mc:buns": 1,
            "mc:tofu": 1,
            "mc:okara": 1,
            "mc:potato_starch": 1,
            "mc:teriyaki_sauce": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "burger_portobello": {
        "name": "mc:burger_portobello",
        "result": "mc:burger_portobello",
        "requiredLevel": 187,
        "ingredients": {
            "mc:buns": 1,
            "mc:mushroom_slice": 2,
            "mc:cheese": 1,
            "mc:lettuce_leaf": 1,
            "mc:ovlive_oil": 1,
            "minecraft:paper": 1
        }
    },
    "burger_hawaiian": {
        "name": "mc:burger_hawaiian",
        "result": "mc:burger_hawaiian",
        "requiredLevel": 210,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:teriyaki_sauce": 1,
            "mc:pineapple": 1,
            "mc:cheese": 1,
            "minecraft:paper": 1
        }
    },
    "burger_mexican": {
        "name": "mc:burger_mexican",
        "result": "mc:burger_mexican",
        "requiredLevel": 187,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:salsa": 1,
            "mc:avocado_slice": 1,
            "mc:cheese": 1,
            "minecraft:paper": 1
        }
    },
    "burger_avocado_bacon": {
        "name": "mc:burger_avocado_bacon",
        "result": "mc:burger_avocado_bacon",
        "requiredLevel": 187,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:avocado_slice": 1,
            "mc:bacon": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "burger_patty_melt": {
        "name": "mc:burger_patty_melt",
        "result": "mc:burger_patty_melt",
        "requiredLevel": 187,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:cheese": 2,
            "mc:onion_slice": 1,
            "mc:shokupan": 1,
            "minecraft:paper": 1
        }
    },
    "burger_smash": {
        "name": "mc:burger_smash",
        "result": "mc:burger_smash",
        "requiredLevel": 210,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 2,
            "mc:cheese": 1,
            "mc:onion_mizin": 1,
            "mc:pickles": 1,
            "minecraft:paper": 1
        }
    },
    "burger_sloppy_joe": {
        "name": "mc:burger_sloppy_joe",
        "result": "mc:burger_sloppy_joe",
        "requiredLevel": 187,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_minced_meat": 1,
            "mc:tomato_catsup": 1,
            "mc:onion_slice": 1,
            "mc:worcestershire_sauce": 1,
            "minecraft:paper": 1
        }
    },
    "burger_caesar_chicken": {
        "name": "mc:burger_caesar_chicken",
        "result": "mc:burger_caesar_chicken",
        "requiredLevel": 187,
        "ingredients": {
            "mc:buns": 1,
            "mc:chicken_breast": 1,
            "mc:parmesan": 1,
            "mc:lettuce_leaf": 1,
            "mc:mayonnaise": 1,
            "minecraft:paper": 1
        }
    },
    "burger_gapao": {
        "name": "mc:burger_gapao",
        "result": "mc:burger_gapao",
        "requiredLevel": 199,
        "ingredients": {
            "mc:buns": 1,
            "mc:chicken_minced": 1,
            "mc:basil": 1,
            "mc:fish_sauce": 1,
            "minecraft:egg": 1,
            "minecraft:paper": 1
        }
    },
    "burger_curry": {
        "name": "mc:burger_curry",
        "result": "mc:burger_curry",
        "requiredLevel": 219,
        "ingredients": {
            "mc:buns": 1,
            "minecraft:potato": 1,
            "mc:curry_powder": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "mc:cabbage_shredded": 1,
            "minecraft:paper": 1
        }
    },
    "burger_kimchi": {
        "name": "mc:burger_kimchi",
        "result": "mc:burger_kimchi",
        "requiredLevel": 179,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:kimchi": 1,
            "mc:cheese": 1,
            "minecraft:paper": 1
        }
    },
    "burger_steak": {
        "name": "mc:burger_steak",
        "result": "mc:burger_steak",
        "requiredLevel": 187,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_loin": 1,
            "mc:garlic": 1,
            "mc:lettuce_leaf": 1,
            "mc:onion_slice": 1,
            "minecraft:paper": 1
        }
    },
    "burger_roast_beef": {
        "name": "mc:burger_roast_beef",
        "result": "mc:burger_roast_beef",
        "requiredLevel": 187,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_loin": 1,
            "mc:grated_wasabi": 1,
            "mc:syoyu": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "burger_shrimp_avocado": {
        "name": "mc:burger_shrimp_avocado",
        "result": "mc:burger_shrimp_avocado",
        "requiredLevel": 187,
        "ingredients": {
            "mc:buns": 1,
            "mc:peeled_shrimp": 1,
            "mc:avocado_slice": 1,
            "mc:mayonnaise": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "burger_mos_style": {
        "name": "mc:burger_mos_style",
        "result": "mc:burger_mos_style",
        "requiredLevel": 187,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:meatsauce": 1,
            "mc:onion_slice": 1,
            "mc:tomato": 1,
            "minecraft:paper": 1
        }
    },
    "burger_sasebo": {
        "name": "mc:burger_sasebo",
        "result": "mc:burger_sasebo",
        "requiredLevel": 228,
        "ingredients": {
            "mc:buns": 1,
            "mc:beef_patty": 1,
            "mc:bacon": 1,
            "minecraft:egg": 1,
            "mc:cheese": 1,
            "mc:lettuce_leaf": 1,
            "mc:tomato": 1,
            "minecraft:paper": 1
        }
    },
    "burger_hakodate": {
        "name": "mc:burger_hakodate",
        "result": "mc:burger_hakodate",
        "requiredLevel": 231,
        "ingredients": {
            "mc:buns": 1,
            "mc:fried_chicken_fillet": 1,
            "mc:syoyu": 1,
            "minecraft:sugar": 1,
            "mc:lettuce_leaf": 1,
            "mc:mayonnaise": 1,
            "minecraft:paper": 1
        }
    },
    "burger_kara_age_burger": {
        "name": "mc:burger_kara_age_burger",
        "result": "mc:burger_kara_age_burger",
        "requiredLevel": 199,
        "ingredients": {
            "mc:buns": 1,
            "mc:karaage": 1,
            "mc:cabbage_shredded": 1,
            "mc:mayonnaise": 1,
            "mc:lemon": 1,
            "minecraft:paper": 1
        }
    },
    "burger_breakfast": {
        "name": "mc:burger_breakfast",
        "result": "mc:burger_breakfast",
        "requiredLevel": 179,
        "ingredients": {
            "mc:buns": 1,
            "mc:mixed_minced": 1,
            "minecraft:egg": 1,
            "mc:cheese": 1,
            "minecraft:paper": 1
        }
    },
    "burger_rice_burger_kinpira": {
        "name": "mc:burger_rice_burger_kinpira",
        "result": "mc:burger_rice_burger_kinpira",
        "requiredLevel": 187,
        "ingredients": {
            "mc:rice_bun": 1,
            "mc:burdock_shaved": 1,
            "minecraft:carrot": 1,
            "mc:syoyu": 1,
            "mc:roasted_sesame": 1,
            "minecraft:paper": 1
        }
    },
    "burger_rice_burger_ebi": {
        "name": "mc:burger_rice_burger_ebi",
        "result": "mc:burger_rice_burger_ebi",
        "requiredLevel": 231,
        "ingredients": {
            "mc:rice_bun": 1,
            "mc:peeled_shrimp": 1,
            "mc:squid_rings": 1,
            "mc:tempura_batter": 1,
            "mc:food_oil": 1,
            "mc:mentsuyu": 1,
            "minecraft:paper": 1
        }
    },
    "tai_shioyaki": {
        "name": "mc:tai_shioyaki",
        "result": "mc:tai_shioyaki",
        "requiredLevel": 85,
        "ingredients": {
            "mc:tai": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "tai_yuan": {
        "name": "mc:tai_yuan",
        "result": "mc:tai_yuan",
        "requiredLevel": 159,
        "ingredients": {
            "mc:tai": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:yuzu_peel": 1,
            "mc:plate": 1
        }
    },
    "buri_shioyaki": {
        "name": "mc:buri_shioyaki",
        "result": "mc:buri_shioyaki",
        "requiredLevel": 85,
        "ingredients": {
            "mc:buri": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "buri_yuan": {
        "name": "mc:buri_yuan",
        "result": "mc:buri_yuan",
        "requiredLevel": 159,
        "ingredients": {
            "mc:buri": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:yuzu_peel": 1,
            "mc:plate": 1
        }
    },
    "tuna_tataki": {
        "name": "mc:tuna_tataki",
        "result": {
            "id": "mc:tuna_tataki",
            "count": 2
        },
        "requiredLevel": 165,
        "ingredients": {
            "mc:tuna": 1,
            "mc:ponzu": 1,
            "mc:garlic": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        }
    },
    "horse_mackerel_shioyaki": {
        "name": "mc:horse_mackerel_shioyaki",
        "result": "mc:horse_mackerel_shioyaki",
        "requiredLevel": 85,
        "ingredients": {
            "mc:horse_mackerel": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "horse_mackerel_sanga": {
        "name": "mc:horse_mackerel_sanga",
        "result": {
            "id": "mc:horse_mackerel_sanga",
            "count": 2
        },
        "requiredLevel": 128,
        "ingredients": {
            "mc:horse_mackerel": 1,
            "mc:miso": 1,
            "mc:green_onion": 1,
            "mc:shiso_leaf": 1,
            "mc:plate": 1
        }
    },
    "saury_kabayaki": {
        "name": "mc:saury_kabayaki",
        "result": "mc:saury_kabayaki",
        "requiredLevel": 178,
        "ingredients": {
            "mc:saury": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        }
    },
    "sardine_shioyaki": {
        "name": "mc:sardine_shioyaki",
        "result": "mc:sardine_shioyaki",
        "requiredLevel": 85,
        "ingredients": {
            "mc:sardine": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "sardine_kabayaki": {
        "name": "mc:sardine_kabayaki",
        "result": "mc:sardine_kabayaki",
        "requiredLevel": 178,
        "ingredients": {
            "mc:sardine": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        }
    },
    "sardine_sanga": {
        "name": "mc:sardine_sanga",
        "result": {
            "id": "mc:sardine_sanga",
            "count": 2
        },
        "requiredLevel": 128,
        "ingredients": {
            "mc:sardine": 1,
            "mc:miso": 1,
            "mc:green_onion": 1,
            "mc:shiso_leaf": 1,
            "mc:plate": 1
        }
    },
    "hairtail_kirimi_shioyaki": {
        "name": "mc:hairtail_kirimi_shioyaki",
        "result": {
            "id": "mc:hairtail_kirimi_shioyaki",
            "count": 2
        },
        "requiredLevel": 85,
        "ingredients": {
            "mc:hairtail": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "spanish_mackerel_kirimi_shioyaki": {
        "name": "mc:spanish_mackerel_kirimi_shioyaki",
        "result": {
            "id": "mc:spanish_mackerel_kirimi_shioyaki",
            "count": 2
        },
        "requiredLevel": 85,
        "ingredients": {
            "mc:spanish_mackerel": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "spanish_mackerel_yuan": {
        "name": "mc:spanish_mackerel_yuan",
        "result": "mc:spanish_mackerel_yuan",
        "requiredLevel": 159,
        "ingredients": {
            "mc:spanish_mackerel": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:yuzu_peel": 1,
            "mc:plate": 1
        }
    },
    "sea_bass_shioyaki": {
        "name": "mc:sea_bass_shioyaki",
        "result": "mc:sea_bass_shioyaki",
        "requiredLevel": 85,
        "ingredients": {
            "mc:sea_bass": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "rockfish_shioyaki": {
        "name": "mc:rockfish_shioyaki",
        "result": "mc:rockfish_shioyaki",
        "requiredLevel": 85,
        "ingredients": {
            "mc:rockfish": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "conger_eel_kabayaki": {
        "name": "mc:conger_eel_kabayaki",
        "result": "mc:conger_eel_kabayaki",
        "requiredLevel": 178,
        "ingredients": {
            "mc:conger_eel": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        }
    },
    "conger_eel_jyu": {
        "name": "mc:conger_eel_jyu",
        "result": "mc:conger_eel_jyu",
        "requiredLevel": 221,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:conger_eel": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1
        }
    },
    "eel_kabayaki": {
        "name": "mc:eel_kabayaki",
        "result": "mc:eel_kabayaki",
        "requiredLevel": 168,
        "ingredients": {
            "mc:eel": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        }
    },
    "eel_jyu": {
        "name": "mc:eel_jyu",
        "result": "mc:eel_jyu",
        "requiredLevel": 221,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:eel": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1
        }
    },
    "ayu_shioyaki": {
        "name": "mc:ayu_shioyaki",
        "result": "mc:ayu_shioyaki",
        "requiredLevel": 85,
        "ingredients": {
            "mc:ayu": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "yamame_trout_shioyaki": {
        "name": "mc:yamame_trout_shioyaki",
        "result": "mc:yamame_trout_shioyaki",
        "requiredLevel": 85,
        "ingredients": {
            "mc:yamame_trout": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "rainbow_trout_shioyaki": {
        "name": "mc:rainbow_trout_shioyaki",
        "result": "mc:rainbow_trout_shioyaki",
        "requiredLevel": 85,
        "ingredients": {
            "mc:rainbow_trout": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "cherry_salmon_kirimi_shioyaki": {
        "name": "mc:cherry_salmon_kirimi_shioyaki",
        "result": {
            "id": "mc:cherry_salmon_kirimi_shioyaki",
            "count": 2
        },
        "requiredLevel": 85,
        "ingredients": {
            "mc:cherry_salmon": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "cherry_salmon_yuan": {
        "name": "mc:cherry_salmon_yuan",
        "result": "mc:cherry_salmon_yuan",
        "requiredLevel": 159,
        "ingredients": {
            "mc:cherry_salmon": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:yuzu_peel": 1,
            "mc:plate": 1
        }
    },
    "herring_shioyaki": {
        "name": "mc:herring_shioyaki",
        "result": "mc:herring_shioyaki",
        "requiredLevel": 85,
        "ingredients": {
            "mc:herring": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "capelin_shioyaki": {
        "name": "mc:capelin_shioyaki",
        "result": "mc:capelin_shioyaki",
        "requiredLevel": 85,
        "ingredients": {
            "mc:capelin": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "clam_grill_butter_shell": {
        "name": "mc:clam_grill_butter_shell",
        "result": "mc:clam_grill_butter_shell",
        "requiredLevel": 98,
        "ingredients": {
            "mc:clam": 1,
            "mc:butter": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        }
    },
    "oyster_grill_butter_shell": {
        "name": "mc:oyster_grill_butter_shell",
        "result": "mc:oyster_grill_butter_shell",
        "requiredLevel": 98,
        "ingredients": {
            "mc:oyster": 1,
            "mc:butter": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        }
    },
    "scallop_grill_butter_shell": {
        "name": "mc:scallop_grill_butter_shell",
        "result": "mc:scallop_grill_butter_shell",
        "requiredLevel": 98,
        "ingredients": {
            "mc:scallop": 1,
            "mc:butter": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        }
    },
    "catfish_kabayaki": {
        "name": "mc:catfish_kabayaki",
        "result": "mc:catfish_kabayaki",
        "requiredLevel": 178,
        "ingredients": {
            "mc:catfish": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        }
    },
    "barracuda_shioyaki": {
        "name": "mc:barracuda_shioyaki",
        "result": "mc:barracuda_shioyaki",
        "requiredLevel": 85,
        "ingredients": {
            "mc:barracuda": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "barracuda_yuan": {
        "name": "mc:barracuda_yuan",
        "result": "mc:barracuda_yuan",
        "requiredLevel": 159,
        "ingredients": {
            "mc:barracuda": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "mc:yuzu_peel": 1,
            "mc:plate": 1
        }
    },
    "veg_onion_grilled": {
        "name": "mc:veg_onion_grilled",
        "result": "mc:veg_onion_grilled",
        "requiredLevel": 66,
        "ingredients": {
            "mc:onion": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "veg_onion_kushiyaki": {
        "name": "mc:veg_onion_kushiyaki",
        "result": {
            "id": "mc:veg_onion_kushiyaki",
            "count": 2
        },
        "requiredLevel": 73,
        "ingredients": {
            "mc:onion": 1,
            "minecraft:stick": 2,
            "mc:salt": 1
        }
    },
    "veg_tomato_grilled": {
        "name": "mc:veg_tomato_grilled",
        "result": "mc:veg_tomato_grilled",
        "requiredLevel": 66,
        "ingredients": {
            "mc:tomato": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "veg_eggplant_kushiyaki": {
        "name": "mc:veg_eggplant_kushiyaki",
        "result": {
            "id": "mc:veg_eggplant_kushiyaki",
            "count": 2
        },
        "requiredLevel": 73,
        "ingredients": {
            "mc:eggplant": 1,
            "minecraft:stick": 2,
            "mc:salt": 1
        }
    },
    "veg_corn_kushiyaki": {
        "name": "mc:veg_corn_kushiyaki",
        "result": {
            "id": "mc:veg_corn_kushiyaki",
            "count": 2
        },
        "requiredLevel": 73,
        "ingredients": {
            "mc:sweet_corn": 1,
            "minecraft:stick": 2,
            "mc:salt": 1
        }
    },
    "veg_bell_pepper_grilled": {
        "name": "mc:veg_bell_pepper_grilled",
        "result": "mc:veg_bell_pepper_grilled",
        "requiredLevel": 66,
        "ingredients": {
            "mc:bell_pepper": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "veg_bell_pepper_kushiyaki": {
        "name": "mc:veg_bell_pepper_kushiyaki",
        "result": {
            "id": "mc:veg_bell_pepper_kushiyaki",
            "count": 2
        },
        "requiredLevel": 73,
        "ingredients": {
            "mc:bell_pepper": 1,
            "minecraft:stick": 2,
            "mc:salt": 1
        }
    },
    "veg_leek_grilled": {
        "name": "mc:veg_leek_grilled",
        "result": "mc:veg_leek_grilled",
        "requiredLevel": 66,
        "ingredients": {
            "mc:leek": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "veg_leek_kushiyaki": {
        "name": "mc:veg_leek_kushiyaki",
        "result": {
            "id": "mc:veg_leek_kushiyaki",
            "count": 2
        },
        "requiredLevel": 73,
        "ingredients": {
            "mc:leek": 1,
            "minecraft:stick": 2,
            "mc:salt": 1
        }
    },
    "veg_asparagus_grilled": {
        "name": "mc:veg_asparagus_grilled",
        "result": "mc:veg_asparagus_grilled",
        "requiredLevel": 66,
        "ingredients": {
            "mc:asparagus": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "veg_asparagus_kushiyaki": {
        "name": "mc:veg_asparagus_kushiyaki",
        "result": {
            "id": "mc:veg_asparagus_kushiyaki",
            "count": 2
        },
        "requiredLevel": 73,
        "ingredients": {
            "mc:asparagus": 1,
            "minecraft:stick": 2,
            "mc:salt": 1
        }
    },
    "veg_zucchini_grilled": {
        "name": "mc:veg_zucchini_grilled",
        "result": "mc:veg_zucchini_grilled",
        "requiredLevel": 66,
        "ingredients": {
            "mc:zucchini": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "veg_zucchini_kushiyaki": {
        "name": "mc:veg_zucchini_kushiyaki",
        "result": {
            "id": "mc:veg_zucchini_kushiyaki",
            "count": 2
        },
        "requiredLevel": 73,
        "ingredients": {
            "mc:zucchini": 1,
            "minecraft:stick": 2,
            "mc:salt": 1
        }
    },
    "veg_taro_dengaku": {
        "name": "mc:veg_taro_dengaku",
        "result": {
            "id": "mc:veg_taro_dengaku",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:taro": 1,
            "mc:sweet_miso": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        }
    },
    "veg_nagaimo_grilled": {
        "name": "mc:veg_nagaimo_grilled",
        "result": "mc:veg_nagaimo_grilled",
        "requiredLevel": 66,
        "ingredients": {
            "mc:nagaimo": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "veg_shiitake_grilled": {
        "name": "mc:veg_shiitake_grilled",
        "result": "mc:veg_shiitake_grilled",
        "requiredLevel": 76,
        "ingredients": {
            "mc:shiitake": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "veg_shiitake_kushiyaki": {
        "name": "mc:veg_shiitake_kushiyaki",
        "result": {
            "id": "mc:veg_shiitake_kushiyaki",
            "count": 2
        },
        "requiredLevel": 84,
        "ingredients": {
            "mc:shiitake": 1,
            "minecraft:stick": 2,
            "mc:salt": 1
        }
    },
    "veg_garlic_kushiyaki": {
        "name": "mc:veg_garlic_kushiyaki",
        "result": {
            "id": "mc:veg_garlic_kushiyaki",
            "count": 2
        },
        "requiredLevel": 73,
        "ingredients": {
            "mc:garlic": 1,
            "minecraft:stick": 2,
            "mc:salt": 1
        }
    },
    "veg_bamboo_grilled": {
        "name": "mc:veg_bamboo_grilled",
        "result": "mc:veg_bamboo_grilled",
        "requiredLevel": 87,
        "ingredients": {
            "mc:bamboo_shoot": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "veg_avocado_grilled": {
        "name": "mc:veg_avocado_grilled",
        "result": "mc:veg_avocado_grilled",
        "requiredLevel": 66,
        "ingredients": {
            "mc:avocado": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "meat_beef_thin_yakiniku": {
        "name": "mc:meat_beef_thin_yakiniku",
        "result": {
            "id": "mc:meat_beef_thin_yakiniku",
            "count": 2
        },
        "requiredLevel": 124,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:yakiniku_sauce": 1,
            "mc:plate": 1
        }
    },
    "meat_beef_rib_yakiniku": {
        "name": "mc:meat_beef_rib_yakiniku",
        "result": {
            "id": "mc:meat_beef_rib_yakiniku",
            "count": 2
        },
        "requiredLevel": 124,
        "ingredients": {
            "mc:beef_short_rib": 1,
            "mc:yakiniku_sauce": 1,
            "mc:plate": 1
        }
    },
    "meat_beef_rib_shioyaki": {
        "name": "mc:meat_beef_rib_shioyaki",
        "result": {
            "id": "mc:meat_beef_rib_shioyaki",
            "count": 2
        },
        "requiredLevel": 123,
        "ingredients": {
            "mc:beef_short_rib": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        }
    },
    "meat_beef_tongue_yakitori": {
        "name": "mc:meat_beef_tongue_yakitori",
        "result": {
            "id": "mc:meat_beef_tongue_yakitori",
            "count": 2
        },
        "requiredLevel": 100,
        "ingredients": {
            "mc:beef_tongue": 1,
            "minecraft:stick": 2,
            "mc:salt": 1
        }
    },
    "meat_beef_tongue_tataki": {
        "name": "mc:meat_beef_tongue_tataki",
        "result": {
            "id": "mc:meat_beef_tongue_tataki",
            "count": 2
        },
        "requiredLevel": 146,
        "ingredients": {
            "mc:beef_tongue": 1,
            "mc:ponzu": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        }
    },
    "meat_beef_loin_tataki": {
        "name": "mc:meat_beef_loin_tataki",
        "result": {
            "id": "mc:meat_beef_loin_tataki",
            "count": 2
        },
        "requiredLevel": 146,
        "ingredients": {
            "mc:beef_loin": 1,
            "mc:ponzu": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        }
    },
    "meat_beef_loin_yakiniku": {
        "name": "mc:meat_beef_loin_yakiniku",
        "result": {
            "id": "mc:meat_beef_loin_yakiniku",
            "count": 2
        },
        "requiredLevel": 124,
        "ingredients": {
            "mc:beef_loin": 1,
            "mc:yakiniku_sauce": 1,
            "mc:plate": 1
        }
    },
    "meat_pork_loin_shioyaki": {
        "name": "mc:meat_pork_loin_shioyaki",
        "result": {
            "id": "mc:meat_pork_loin_shioyaki",
            "count": 2
        },
        "requiredLevel": 113,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        }
    },
    "meat_pork_rib_yakiniku": {
        "name": "mc:meat_pork_rib_yakiniku",
        "result": {
            "id": "mc:meat_pork_rib_yakiniku",
            "count": 2
        },
        "requiredLevel": 124,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:yakiniku_sauce": 1,
            "mc:plate": 1
        }
    },
    "meat_pork_shoulder_yakiniku": {
        "name": "mc:meat_pork_shoulder_yakiniku",
        "result": {
            "id": "mc:meat_pork_shoulder_yakiniku",
            "count": 2
        },
        "requiredLevel": 124,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "mc:yakiniku_sauce": 1,
            "mc:plate": 1
        }
    },
    "meat_pork_shoulder_tare_yaki": {
        "name": "mc:meat_pork_shoulder_tare_yaki",
        "result": {
            "id": "mc:meat_pork_shoulder_tare_yaki",
            "count": 2
        },
        "requiredLevel": 141,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "minecraft:stick": 2,
            "mc:syoyu": 1,
            "mc:mirin": 1
        }
    },
    "meat_chicken_thigh_yakitori": {
        "name": "mc:meat_chicken_thigh_yakitori",
        "result": {
            "id": "mc:meat_chicken_thigh_yakitori",
            "count": 2
        },
        "requiredLevel": 100,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "minecraft:stick": 2,
            "mc:salt": 1
        }
    },
    "meat_chicken_thigh_tare_yaki": {
        "name": "mc:meat_chicken_thigh_tare_yaki",
        "result": {
            "id": "mc:meat_chicken_thigh_tare_yaki",
            "count": 2
        },
        "requiredLevel": 141,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "minecraft:stick": 2,
            "mc:syoyu": 1,
            "mc:mirin": 1
        }
    },
    "meat_chicken_thigh_shioyaki": {
        "name": "mc:meat_chicken_thigh_shioyaki",
        "result": {
            "id": "mc:meat_chicken_thigh_shioyaki",
            "count": 2
        },
        "requiredLevel": 123,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        }
    },
    "meat_chicken_breast_shioyaki": {
        "name": "mc:meat_chicken_breast_shioyaki",
        "result": {
            "id": "mc:meat_chicken_breast_shioyaki",
            "count": 2
        },
        "requiredLevel": 123,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        }
    },
    "meat_chicken_breast_yakitori": {
        "name": "mc:meat_chicken_breast_yakitori",
        "result": {
            "id": "mc:meat_chicken_breast_yakitori",
            "count": 2
        },
        "requiredLevel": 100,
        "ingredients": {
            "mc:chicken_breast": 1,
            "minecraft:stick": 2,
            "mc:salt": 1
        }
    },
    "meat_chicken_breast_tataki": {
        "name": "mc:meat_chicken_breast_tataki",
        "result": {
            "id": "mc:meat_chicken_breast_tataki",
            "count": 2
        },
        "requiredLevel": 146,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:ponzu": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        }
    },
    "meat_chicken_wing_shioyaki": {
        "name": "mc:meat_chicken_wing_shioyaki",
        "result": {
            "id": "mc:meat_chicken_wing_shioyaki",
            "count": 2
        },
        "requiredLevel": 123,
        "ingredients": {
            "mc:chicken_wing": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        }
    },
    "meat_chicken_wing_tare_yaki": {
        "name": "mc:meat_chicken_wing_tare_yaki",
        "result": {
            "id": "mc:meat_chicken_wing_tare_yaki",
            "count": 2
        },
        "requiredLevel": 141,
        "ingredients": {
            "mc:chicken_wing": 1,
            "minecraft:stick": 2,
            "mc:syoyu": 1,
            "mc:mirin": 1
        }
    },
    "meat_liver_yakitori": {
        "name": "mc:meat_liver_yakitori",
        "result": {
            "id": "mc:meat_liver_yakitori",
            "count": 2
        },
        "requiredLevel": 100,
        "ingredients": {
            "mc:liver": 1,
            "minecraft:stick": 2,
            "mc:salt": 1
        }
    },
    "meat_liver_tare_yaki": {
        "name": "mc:meat_liver_tare_yaki",
        "result": {
            "id": "mc:meat_liver_tare_yaki",
            "count": 2
        },
        "requiredLevel": 141,
        "ingredients": {
            "mc:liver": 1,
            "minecraft:stick": 2,
            "mc:syoyu": 1,
            "mc:mirin": 1
        }
    },
    "meat_lamb_shioyaki": {
        "name": "mc:meat_lamb_shioyaki",
        "result": {
            "id": "mc:meat_lamb_shioyaki",
            "count": 2
        },
        "requiredLevel": 123,
        "ingredients": {
            "mc:lamb": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        }
    },
    "meat_lamb_yakiniku": {
        "name": "mc:meat_lamb_yakiniku",
        "result": {
            "id": "mc:meat_lamb_yakiniku",
            "count": 2
        },
        "requiredLevel": 124,
        "ingredients": {
            "mc:lamb": 1,
            "mc:yakiniku_sauce": 1,
            "mc:plate": 1
        }
    },
    "meat_lamb_yakitori": {
        "name": "mc:meat_lamb_yakitori",
        "result": {
            "id": "mc:meat_lamb_yakitori",
            "count": 2
        },
        "requiredLevel": 100,
        "ingredients": {
            "mc:lamb": 1,
            "minecraft:stick": 2,
            "mc:salt": 1
        }
    },
    "meat_lamb_tataki": {
        "name": "mc:meat_lamb_tataki",
        "result": {
            "id": "mc:meat_lamb_tataki",
            "count": 2
        },
        "requiredLevel": 146,
        "ingredients": {
            "mc:lamb": 1,
            "mc:ponzu": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        }
    },
    "meat_mutton_yakiniku": {
        "name": "mc:meat_mutton_yakiniku",
        "result": {
            "id": "mc:meat_mutton_yakiniku",
            "count": 2
        },
        "requiredLevel": 124,
        "ingredients": {
            "minecraft:mutton": 1,
            "mc:yakiniku_sauce": 1,
            "mc:plate": 1
        }
    },
    "meat_mince_tsukune": {
        "name": "mc:meat_mince_tsukune",
        "result": {
            "id": "mc:meat_mince_tsukune",
            "count": 2
        },
        "requiredLevel": 190,
        "ingredients": {
            "mc:mixed_minced": 1,
            "mc:leek_chopped": 1,
            "mc:potato_starch": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:stick": 2
        }
    },
    "meat_sausage_grilled_sausage": {
        "name": "mc:meat_sausage_grilled_sausage",
        "result": "mc:meat_sausage_grilled_sausage",
        "requiredLevel": 80,
        "ingredients": {
            "mc:sausage": 1,
            "mc:plate": 1
        }
    },
    "meat_ham_grilled_sausage": {
        "name": "mc:meat_ham_grilled_sausage",
        "result": "mc:meat_ham_grilled_sausage",
        "requiredLevel": 69,
        "ingredients": {
            "mc:ham": 1,
            "mc:plate": 1
        }
    },
    "meat_atsuage_grilled_sausage": {
        "name": "mc:meat_atsuage_grilled_sausage",
        "result": "mc:meat_atsuage_grilled_sausage",
        "requiredLevel": 90,
        "ingredients": {
            "mc:atsuage": 1,
            "mc:plate": 1
        }
    },
    "sw_taiyaki_anko": {
        "name": "mc:sw_taiyaki_anko",
        "result": {
            "id": "mc:sw_taiyaki_anko",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:koshian": 1,
            "mc:plate": 1
        }
    },
    "sw_taiyaki_matcha": {
        "name": "mc:sw_taiyaki_matcha",
        "result": {
            "id": "mc:sw_taiyaki_matcha",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        }
    },
    "sw_taiyaki_choco": {
        "name": "mc:sw_taiyaki_choco",
        "result": {
            "id": "mc:sw_taiyaki_choco",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        }
    },
    "sw_taiyaki_cheese": {
        "name": "mc:sw_taiyaki_cheese",
        "result": {
            "id": "mc:sw_taiyaki_cheese",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        }
    },
    "sw_taiyaki_sweet_potato": {
        "name": "mc:sw_taiyaki_sweet_potato",
        "result": {
            "id": "mc:sw_taiyaki_sweet_potato",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        }
    },
    "sw_taiyaki_caramel": {
        "name": "mc:sw_taiyaki_caramel",
        "result": {
            "id": "mc:sw_taiyaki_caramel",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        }
    },
    "sw_taiyaki_chestnut": {
        "name": "mc:sw_taiyaki_chestnut",
        "result": {
            "id": "mc:sw_taiyaki_chestnut",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        }
    },
    "sw_taiyaki_black_sesame": {
        "name": "mc:sw_taiyaki_black_sesame",
        "result": {
            "id": "mc:sw_taiyaki_black_sesame",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        }
    },
    "sw_taiyaki_pumpkin": {
        "name": "mc:sw_taiyaki_pumpkin",
        "result": {
            "id": "mc:sw_taiyaki_pumpkin",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:pumpkin_dice": 1,
            "mc:plate": 1
        }
    },
    "sw_taiyaki_kinako": {
        "name": "mc:sw_taiyaki_kinako",
        "result": {
            "id": "mc:sw_taiyaki_kinako",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:kinako": 1,
            "mc:plate": 1
        }
    },
    "sw_imagawayaki_anko": {
        "name": "mc:sw_imagawayaki_anko",
        "result": {
            "id": "mc:sw_imagawayaki_anko",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:koshian": 1,
            "minecraft:paper": 1
        }
    },
    "sw_imagawayaki_matcha": {
        "name": "mc:sw_imagawayaki_matcha",
        "result": {
            "id": "mc:sw_imagawayaki_matcha",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:matcha": 1,
            "minecraft:paper": 1
        }
    },
    "sw_imagawayaki_choco": {
        "name": "mc:sw_imagawayaki_choco",
        "result": {
            "id": "mc:sw_imagawayaki_choco",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:cocoa_powder": 1,
            "minecraft:paper": 1
        }
    },
    "sw_imagawayaki_cheese": {
        "name": "mc:sw_imagawayaki_cheese",
        "result": {
            "id": "mc:sw_imagawayaki_cheese",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:cream_cheese": 1,
            "minecraft:paper": 1
        }
    },
    "sw_imagawayaki_black_sesame": {
        "name": "mc:sw_imagawayaki_black_sesame",
        "result": {
            "id": "mc:sw_imagawayaki_black_sesame",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:sesame_seed_powder": 1,
            "minecraft:paper": 1
        }
    },
    "sw_imagawayaki_sweet_potato": {
        "name": "mc:sw_imagawayaki_sweet_potato",
        "result": {
            "id": "mc:sw_imagawayaki_sweet_potato",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:mashed_sweet_potato": 1,
            "minecraft:paper": 1
        }
    },
    "sw_imagawayaki_chestnut": {
        "name": "mc:sw_imagawayaki_chestnut",
        "result": {
            "id": "mc:sw_imagawayaki_chestnut",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:chestnut_paste": 1,
            "minecraft:paper": 1
        }
    },
    "sw_imagawayaki_caramel": {
        "name": "mc:sw_imagawayaki_caramel",
        "result": {
            "id": "mc:sw_imagawayaki_caramel",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:caramel_sauce": 1,
            "minecraft:paper": 1
        }
    },
    "sw_imagawayaki_pumpkin": {
        "name": "mc:sw_imagawayaki_pumpkin",
        "result": {
            "id": "mc:sw_imagawayaki_pumpkin",
            "count": 2
        },
        "requiredLevel": 89,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:pumpkin_dice": 1,
            "minecraft:paper": 1
        }
    },
    "sw_senbei_plain": {
        "name": "mc:sw_senbei_plain",
        "result": {
            "id": "mc:sw_senbei_plain",
            "count": 4
        },
        "requiredLevel": 45,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        }
    },
    "sw_senbei_salt": {
        "name": "mc:sw_senbei_salt",
        "result": {
            "id": "mc:sw_senbei_salt",
            "count": 4
        },
        "requiredLevel": 62,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:syoyu": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "sw_senbei_black_sesame": {
        "name": "mc:sw_senbei_black_sesame",
        "result": {
            "id": "mc:sw_senbei_black_sesame",
            "count": 4
        },
        "requiredLevel": 72,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:syoyu": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        }
    },
    "sw_senbei_miso": {
        "name": "mc:sw_senbei_miso",
        "result": {
            "id": "mc:sw_senbei_miso",
            "count": 4
        },
        "requiredLevel": 82,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:syoyu": 1,
            "mc:sweet_miso": 1,
            "mc:plate": 1
        }
    },
    "sw_senbei_brown_sugar": {
        "name": "mc:sw_senbei_brown_sugar",
        "result": {
            "id": "mc:sw_senbei_brown_sugar",
            "count": 4
        },
        "requiredLevel": 62,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:syoyu": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        }
    },
    "sw_senbei_peanut": {
        "name": "mc:sw_senbei_peanut",
        "result": {
            "id": "mc:sw_senbei_peanut",
            "count": 4
        },
        "requiredLevel": 62,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:syoyu": 1,
            "mc:peanut_butter": 1,
            "mc:plate": 1
        }
    },
    "sw_senbei_cheese": {
        "name": "mc:sw_senbei_cheese",
        "result": {
            "id": "mc:sw_senbei_cheese",
            "count": 4
        },
        "requiredLevel": 72,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:syoyu": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        }
    },
    "sw_senbei_matcha": {
        "name": "mc:sw_senbei_matcha",
        "result": {
            "id": "mc:sw_senbei_matcha",
            "count": 4
        },
        "requiredLevel": 62,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:syoyu": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        }
    },
    "sw_senbei_yuzu": {
        "name": "mc:sw_senbei_yuzu",
        "result": {
            "id": "mc:sw_senbei_yuzu",
            "count": 4
        },
        "requiredLevel": 62,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:syoyu": 1,
            "mc:yuzu_peel": 1,
            "mc:plate": 1
        }
    },
    "sw_senbei_kinako": {
        "name": "mc:sw_senbei_kinako",
        "result": {
            "id": "mc:sw_senbei_kinako",
            "count": 4
        },
        "requiredLevel": 62,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:syoyu": 1,
            "mc:kinako": 1,
            "mc:plate": 1
        }
    },
    "sw_senbei_walnut": {
        "name": "mc:sw_senbei_walnut",
        "result": {
            "id": "mc:sw_senbei_walnut",
            "count": 4
        },
        "requiredLevel": 62,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:syoyu": 1,
            "mc:chopped_walnuts": 1,
            "mc:plate": 1
        }
    },
    "okonomi_buta": {
        "name": "mc:okonomi_buta",
        "result": "mc:okonomi_buta",
        "requiredLevel": 231,
        "ingredients": {
            "mc:flour": 1,
            "mc:cabbage_chopped": 1,
            "minecraft:egg": 1,
            "mc:okonomi_sauce": 1,
            "mc:pork_thin_slices": 1,
            "mc:katsuobushi": 1,
            "mc:nori": 1,
            "mc:plate": 1
        }
    },
    "okonomi_ika": {
        "name": "mc:okonomi_ika",
        "result": "mc:okonomi_ika",
        "requiredLevel": 210,
        "ingredients": {
            "mc:flour": 1,
            "mc:cabbage_chopped": 1,
            "minecraft:egg": 1,
            "mc:okonomi_sauce": 1,
            "mc:squid_rings": 1,
            "mc:katsuobushi": 1,
            "mc:plate": 1
        }
    },
    "okonomi_mix": {
        "name": "mc:okonomi_mix",
        "result": "mc:okonomi_mix",
        "requiredLevel": 231,
        "ingredients": {
            "mc:flour": 1,
            "mc:cabbage_chopped": 1,
            "minecraft:egg": 1,
            "mc:okonomi_sauce": 1,
            "mc:pork_thin_slices": 1,
            "mc:squid_rings": 1,
            "mc:peeled_shrimp": 1,
            "mc:plate": 1
        }
    },
    "okonomi_modan": {
        "name": "mc:okonomi_modan",
        "result": "mc:okonomi_modan",
        "requiredLevel": 210,
        "ingredients": {
            "mc:flour": 1,
            "mc:cabbage_chopped": 1,
            "minecraft:egg": 1,
            "mc:okonomi_sauce": 1,
            "mc:noodle": 1,
            "mc:pork_thin_slices": 1,
            "mc:plate": 1
        }
    },
    "okonomi_hiroshima": {
        "name": "mc:okonomi_hiroshima",
        "result": "mc:okonomi_hiroshima",
        "requiredLevel": 231,
        "ingredients": {
            "mc:flour": 1,
            "mc:cabbage_chopped": 1,
            "minecraft:egg": 1,
            "mc:okonomi_sauce": 1,
            "mc:noodle": 1,
            "mc:pork_thin_slices": 1,
            "mc:bean_sprouts": 1,
            "mc:plate": 1
        }
    },
    "okonomi_negiyaki": {
        "name": "mc:okonomi_negiyaki",
        "result": "mc:okonomi_negiyaki",
        "requiredLevel": 243,
        "ingredients": {
            "mc:flour": 1,
            "mc:cabbage_chopped": 1,
            "minecraft:egg": 1,
            "mc:okonomi_sauce": 1,
            "mc:green_onion": 2,
            "mc:pork_thin_slices": 1,
            "mc:ponzu": 1,
            "mc:plate": 1
        }
    },
    "okonomi_mochi_cheese": {
        "name": "mc:okonomi_mochi_cheese",
        "result": "mc:okonomi_mochi_cheese",
        "requiredLevel": 210,
        "ingredients": {
            "mc:flour": 1,
            "mc:cabbage_chopped": 1,
            "minecraft:egg": 1,
            "mc:okonomi_sauce": 1,
            "mc:mochi_dough": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        }
    },
    "okonomi_kimchi": {
        "name": "mc:okonomi_kimchi",
        "result": "mc:okonomi_kimchi",
        "requiredLevel": 210,
        "ingredients": {
            "mc:flour": 1,
            "mc:cabbage_chopped": 1,
            "minecraft:egg": 1,
            "mc:okonomi_sauce": 1,
            "mc:kimchi": 1,
            "mc:pork_thin_slices": 1,
            "mc:plate": 1
        }
    },
    "okonomi_monja": {
        "name": "mc:okonomi_monja",
        "result": "mc:okonomi_monja",
        "requiredLevel": 252,
        "ingredients": {
            "mc:flour": 1,
            "mc:cabbage_chopped": 1,
            "minecraft:egg": 1,
            "mc:okonomi_sauce": 1,
            "mc:squid_rings": 1,
            "mc:mentaiko": 1,
            "mc:mochi_dough": 1,
            "mc:worcestershire_sauce": 1,
            "mc:plate": 1
        }
    },
    "okonomi_tonpeiyaki": {
        "name": "mc:okonomi_tonpeiyaki",
        "result": "mc:okonomi_tonpeiyaki",
        "requiredLevel": 210,
        "ingredients": {
            "mc:flour": 1,
            "mc:cabbage_chopped": 1,
            "minecraft:egg": 1,
            "mc:okonomi_sauce": 1,
            "mc:pork_thin_slices": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        }
    },
    "yakisoba_shio": {
        "name": "mc:yakisoba_shio",
        "result": "mc:yakisoba_shio",
        "requiredLevel": 189,
        "ingredients": {
            "mc:noodle": 1,
            "mc:cabbage_chopped": 1,
            "mc:food_oil": 1,
            "mc:pork_thin_slices": 1,
            "mc:salt": 1,
            "mc:lemon": 1,
            "mc:plate": 1
        }
    },
    "yakisoba_shoyu": {
        "name": "mc:yakisoba_shoyu",
        "result": "mc:yakisoba_shoyu",
        "requiredLevel": 169,
        "ingredients": {
            "mc:noodle": 1,
            "mc:cabbage_chopped": 1,
            "mc:food_oil": 1,
            "mc:pork_thin_slices": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        }
    },
    "yakisoba_seafood": {
        "name": "mc:yakisoba_seafood",
        "result": "mc:yakisoba_seafood",
        "requiredLevel": 189,
        "ingredients": {
            "mc:noodle": 1,
            "mc:cabbage_chopped": 1,
            "mc:food_oil": 1,
            "mc:peeled_shrimp": 1,
            "mc:squid_rings": 1,
            "mc:oyster_sauce": 1,
            "mc:plate": 1
        }
    },
    "yakisoba_omusoba": {
        "name": "mc:yakisoba_omusoba",
        "result": "mc:yakisoba_omusoba",
        "requiredLevel": 221,
        "ingredients": {
            "mc:noodle": 1,
            "mc:cabbage_chopped": 1,
            "mc:food_oil": 1,
            "mc:pork_thin_slices": 1,
            "minecraft:egg": 2,
            "mc:okonomi_sauce": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        }
    },
    "yakisoba_yokote": {
        "name": "mc:yakisoba_yokote",
        "result": "mc:yakisoba_yokote",
        "requiredLevel": 209,
        "ingredients": {
            "mc:noodle": 1,
            "mc:cabbage_chopped": 1,
            "mc:food_oil": 1,
            "mc:pork_minced": 1,
            "minecraft:egg": 1,
            "mc:worcestershire_sauce": 1,
            "mc:fukujinzuke": 1,
            "mc:plate": 1
        }
    },
    "yakisoba_kata": {
        "name": "mc:yakisoba_kata",
        "result": "mc:yakisoba_kata",
        "requiredLevel": 209,
        "ingredients": {
            "mc:noodle": 1,
            "mc:cabbage_chopped": 1,
            "mc:food_oil": 1,
            "mc:napa_cabbage_chopped": 1,
            "mc:peeled_shrimp": 1,
            "mc:chicken_stock": 1,
            "mc:potato_starch": 1,
            "mc:plate": 1
        }
    },
    "yakisoba_fuji": {
        "name": "mc:yakisoba_fuji",
        "result": "mc:yakisoba_fuji",
        "requiredLevel": 201,
        "ingredients": {
            "mc:noodle": 1,
            "mc:cabbage_chopped": 1,
            "mc:food_oil": 1,
            "mc:pork_thin_slices": 1,
            "mc:worcestershire_sauce": 1,
            "mc:katsuobushi": 1,
            "mc:plate": 1
        }
    },
    "yaki_udon": {
        "name": "mc:yaki_udon",
        "result": "mc:yaki_udon",
        "requiredLevel": 161,
        "ingredients": {
            "mc:udon_noodle": 1,
            "mc:pork_thin_slices": 1,
            "mc:cabbage_chopped": 1,
            "mc:syoyu": 1,
            "mc:plate": 1
        }
    },
    "samgyeopsal": {
        "name": "mc:samgyeopsal",
        "result": {
            "id": "mc:samgyeopsal",
            "count": 2
        },
        "requiredLevel": 181,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:lettuce_leaf": 1,
            "mc:garlic": 1,
            "mc:gochujang": 1,
            "mc:plate": 1
        }
    },
    "dakgalbi": {
        "name": "mc:dakgalbi",
        "result": {
            "id": "mc:dakgalbi",
            "count": 2
        },
        "requiredLevel": 211,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:cabbage_chopped": 1,
            "mc:sweet_potato_dice": 1,
            "mc:gochujang": 1,
            "mc:rice_cake": 1,
            "mc:plate": 1
        }
    },
    "cheese_dakgalbi": {
        "name": "mc:cheese_dakgalbi",
        "result": {
            "id": "mc:cheese_dakgalbi",
            "count": 2
        },
        "requiredLevel": 214,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:cabbage_chopped": 1,
            "mc:gochujang": 1,
            "mc:cheese": 2,
            "mc:rice_cake": 1,
            "mc:plate": 1
        }
    },
    "moo_ping": {
        "name": "mc:moo_ping",
        "result": {
            "id": "mc:moo_ping",
            "count": 2
        },
        "requiredLevel": 157,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "mc:fish_sauce": 1,
            "mc:coconut_milk": 1,
            "mc:garlic": 1,
            "minecraft:stick": 2
        }
    },
    "bun_cha": {
        "name": "mc:bun_cha",
        "result": "mc:bun_cha",
        "requiredLevel": 222,
        "ingredients": {
            "mc:rice_noodle": 1,
            "mc:pork_minced": 1,
            "mc:pork_thin_slices": 1,
            "mc:fish_sauce": 1,
            "mc:lime": 1,
            "mc:lettuce_leaf": 1,
            "mc:plate": 1
        }
    },
    "com_tam": {
        "name": "mc:com_tam",
        "result": "mc:com_tam",
        "requiredLevel": 193,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:pork_chop": 1,
            "mc:fish_sauce": 1,
            "minecraft:egg": 1,
            "mc:cucumber_slice": 1,
            "mc:plate": 1
        }
    },
    "satay_ayam": {
        "name": "mc:satay_ayam",
        "result": {
            "id": "mc:satay_ayam",
            "count": 2
        },
        "requiredLevel": 154,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:turmeric_powder": 1,
            "mc:hoisin_peanut_sauce": 1,
            "minecraft:stick": 2
        }
    },
    "currywurst": {
        "name": "mc:currywurst",
        "result": "mc:currywurst",
        "requiredLevel": 129,
        "ingredients": {
            "mc:sausage": 2,
            "mc:tomato_catsup": 1,
            "mc:curry_powder": 1,
            "mc:plate": 1
        }
    },
    "full_breakfast": {
        "name": "mc:full_breakfast",
        "result": "mc:full_breakfast",
        "requiredLevel": 245,
        "ingredients": {
            "minecraft:egg": 1,
            "mc:bacon": 1,
            "mc:sausage": 1,
            "mc:baked_beans": 1,
            "mc:tomato_slice": 1,
            "mc:shokupan": 1,
            "mc:plate": 1
        }
    },
    "shawarma": {
        "name": "mc:shawarma",
        "result": "mc:shawarma",
        "requiredLevel": 212,
        "ingredients": {
            "mc:pita": 1,
            "mc:chicken_thigh": 1,
            "mc:yogurt": 1,
            "mc:garlic": 1,
            "mc:tomato_slice": 1,
            "mc:lettuce_leaf": 1,
            "minecraft:paper": 1
        }
    },
    "doner_kebab": {
        "name": "mc:doner_kebab",
        "result": "mc:doner_kebab",
        "requiredLevel": 212,
        "ingredients": {
            "mc:pita": 1,
            "mc:lamb": 1,
            "mc:cabbage_shredded": 1,
            "mc:tomato_slice": 1,
            "mc:yogurt": 1,
            "mc:chili_powder": 1,
            "minecraft:paper": 1
        }
    },
    "shish_kebab": {
        "name": "mc:shish_kebab",
        "result": {
            "id": "mc:shish_kebab",
            "count": 2
        },
        "requiredLevel": 151,
        "ingredients": {
            "mc:lamb": 1,
            "mc:bell_pepper": 1,
            "mc:onion": 1,
            "mc:cumin": 1,
            "minecraft:stick": 2
        }
    },
    "tacos_al_pastor": {
        "name": "mc:tacos_al_pastor",
        "result": {
            "id": "mc:tacos_al_pastor",
            "count": 2
        },
        "requiredLevel": 183,
        "ingredients": {
            "mc:corn_tortilla": 1,
            "mc:pork_shoulder_loin": 1,
            "mc:pineapple_cut": 1,
            "mc:chili_powder": 1,
            "mc:onion_mizin": 1,
            "mc:plate": 1
        }
    },
    "beef_tacos": {
        "name": "mc:beef_tacos",
        "result": {
            "id": "mc:beef_tacos",
            "count": 2
        },
        "requiredLevel": 171,
        "ingredients": {
            "mc:corn_tortilla": 1,
            "mc:beef_minced_meat": 1,
            "mc:cheese": 1,
            "mc:lettuce_leaf": 1,
            "mc:salsa": 1,
            "mc:plate": 1
        }
    },
    "burrito": {
        "name": "mc:burrito",
        "result": "mc:burrito",
        "requiredLevel": 226,
        "ingredients": {
            "mc:tortilla": 1,
            "mc:cooked_rice": 1,
            "mc:beef_minced_meat": 1,
            "mc:adzuki_beans": 1,
            "mc:cheese": 1,
            "mc:salsa": 1,
            "minecraft:paper": 1
        }
    },
    "churrasco": {
        "name": "mc:churrasco",
        "result": {
            "id": "mc:churrasco",
            "count": 2
        },
        "requiredLevel": 151,
        "ingredients": {
            "mc:beef_loin": 1,
            "mc:salt": 1,
            "minecraft:stick": 2
        }
    },
    "arepa": {
        "name": "mc:arepa",
        "result": {
            "id": "mc:arepa",
            "count": 2
        },
        "requiredLevel": 131,
        "ingredients": {
            "mc:cornmeal": 1,
            "mc:cheese": 1,
            "mc:avocado_slice": 1,
            "mc:chicken_thigh": 1,
            "mc:plate": 1
        }
    },
    "sea2_moo_ping": {
        "name": "mc:sea2_moo_ping",
        "result": "mc:sea2_moo_ping",
        "requiredLevel": 158,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "mc:fish_sauce": 1,
            "mc:coconut_milk": 1,
            "minecraft:stick": 2
        }
    },
    "sea2_satay": {
        "name": "mc:sea2_satay",
        "result": "mc:sea2_satay",
        "requiredLevel": 158,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:turmeric_powder": 1,
            "mc:peanut_butter": 1,
            "minecraft:stick": 2
        }
    },
    "me2_kofta": {
        "name": "mc:me2_kofta",
        "result": "mc:me2_kofta",
        "requiredLevel": 140,
        "ingredients": {
            "mc:lamb": 1,
            "mc:onion_slice": 1,
            "mc:cumin": 1,
            "mc:parsley": 1,
            "minecraft:stick": 1
        }
    },
    "latam2_picanha": {
        "name": "mc:latam2_picanha",
        "result": "mc:latam2_picanha",
        "requiredLevel": 119,
        "ingredients": {
            "mc:beef_loin": 1,
            "mc:salt": 1,
            "minecraft:stick": 2
        }
    },
    "eu2_souvlaki": {
        "name": "mc:eu2_souvlaki",
        "result": "mc:eu2_souvlaki",
        "requiredLevel": 149,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "mc:lemon": 1,
            "minecraft:stick": 2,
            "mc:yogurt": 1
        }
    },
    "w3_hot_sando": {
        "name": "mc:w3_hot_sando",
        "result": "mc:w3_hot_sando",
        "requiredLevel": 131,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:ham": 1,
            "mc:cheese": 1,
            "mc:butter": 1,
            "mc:plate": 1
        }
    },
    "w3_yaki_onigiri": {
        "name": "mc:w3_yaki_onigiri",
        "result": {
            "id": "mc:w3_yaki_onigiri",
            "count": 2
        },
        "requiredLevel": 116,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:miso": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        }
    },
    "w3_sanma_kabayaki_don": {
        "name": "mc:w3_sanma_kabayaki_don",
        "result": "mc:w3_sanma_kabayaki_don",
        "requiredLevel": 217,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:saury": 1,
            "mc:syoyu": 1,
            "mc:mirin": 1,
            "minecraft:sugar": 1,
            "minecraft:bowl": 1
        }
    },
    "w3_hamachi_kama": {
        "name": "mc:w3_hamachi_kama",
        "result": "mc:w3_hamachi_kama",
        "requiredLevel": 94,
        "ingredients": {
            "mc:buri": 1,
            "mc:salt": 1,
            "mc:plate": 1
        }
    },
    "w3_roujiamo": {
        "name": "mc:w3_roujiamo",
        "result": "mc:w3_roujiamo",
        "requiredLevel": 138,
        "ingredients": {
            "mc:flour": 1,
            "mc:pork_shoulder_loin": 1,
            "mc:syoyu": 1,
            "mc:star_anise": 1,
            "mc:plate": 1
        }
    },
    "w3_bungeoppang": {
        "name": "mc:w3_bungeoppang",
        "result": {
            "id": "mc:w3_bungeoppang",
            "count": 2
        },
        "requiredLevel": 86,
        "ingredients": {
            "mc:flour": 1,
            "mc:koshian": 1,
            "minecraft:egg": 1,
            "mc:plate": 1
        }
    },
    "w3_roti_canai": {
        "name": "mc:w3_roti_canai",
        "result": {
            "id": "mc:w3_roti_canai",
            "count": 2
        },
        "requiredLevel": 98,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        }
    },
    "w3_seekh_kebab": {
        "name": "mc:w3_seekh_kebab",
        "result": {
            "id": "mc:w3_seekh_kebab",
            "count": 2
        },
        "requiredLevel": 169,
        "ingredients": {
            "mc:lamb": 1,
            "mc:onion_mizin": 1,
            "mc:garam_masala": 1,
            "mc:cilantro": 1,
            "minecraft:stick": 2
        }
    },
    "w3_kottu": {
        "name": "mc:w3_kottu",
        "result": "mc:w3_kottu",
        "requiredLevel": 199,
        "ingredients": {
            "mc:flour": 1,
            "mc:chicken_thigh": 1,
            "mc:cabbage_chopped": 1,
            "minecraft:egg": 1,
            "mc:curry_powder": 1,
            "mc:plate": 1
        }
    },
    "w3_iskender": {
        "name": "mc:w3_iskender",
        "result": "mc:w3_iskender",
        "requiredLevel": 220,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:naan": 1,
            "mc:tomato_sauce": 1,
            "mc:yogurt": 1,
            "mc:butter": 1,
            "mc:plate": 1
        }
    },
    "w3_suya": {
        "name": "mc:w3_suya",
        "result": {
            "id": "mc:w3_suya",
            "count": 2
        },
        "requiredLevel": 146,
        "ingredients": {
            "mc:beef_thin_slices": 1,
            "mc:peanut": 1,
            "mc:chili_powder": 1,
            "minecraft:stick": 2
        }
    },
    "w3_peri_peri": {
        "name": "mc:w3_peri_peri",
        "result": {
            "id": "mc:w3_peri_peri",
            "count": 2
        },
        "requiredLevel": 178,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:chili_pepper": 2,
            "mc:lemon_juice": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        }
    },
    "w3_bratwurst_sauer": {
        "name": "mc:w3_bratwurst_sauer",
        "result": "mc:w3_bratwurst_sauer",
        "requiredLevel": 161,
        "ingredients": {
            "mc:sausage": 2,
            "mc:sauerkraut": 1,
            "mc:mustard": 1,
            "mc:plate": 1
        }
    },
    "w3_gyros": {
        "name": "mc:w3_gyros",
        "result": "mc:w3_gyros",
        "requiredLevel": 222,
        "ingredients": {
            "mc:pork_thin_slices": 1,
            "mc:naan": 1,
            "mc:tomato": 1,
            "mc:onion_slice": 1,
            "mc:yogurt": 1,
            "mc:cucumber_slice": 1,
            "minecraft:paper": 1
        }
    },
    "w3_crumpet": {
        "name": "mc:w3_crumpet",
        "result": {
            "id": "mc:w3_crumpet",
            "count": 3
        },
        "requiredLevel": 116,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "mc:butter": 1,
            "mc:plate": 1
        }
    },
    "w3_philly_cheesesteak": {
        "name": "mc:w3_philly_cheesesteak",
        "result": "mc:w3_philly_cheesesteak",
        "requiredLevel": 196,
        "ingredients": {
            "mc:francepan": 1,
            "mc:beef_thin_slices": 1,
            "mc:cheese": 1,
            "mc:onion_slice": 1,
            "mc:bell_pepper_slice": 1,
            "mc:plate": 1
        }
    },
    "w3_pancake_stack": {
        "name": "mc:w3_pancake_stack",
        "result": "mc:w3_pancake_stack",
        "requiredLevel": 181,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:maple_syrup": 1,
            "mc:bacon": 1,
            "mc:butter": 1,
            "mc:plate": 1
        }
    },
    "w3_anticuchos": {
        "name": "mc:w3_anticuchos",
        "result": {
            "id": "mc:w3_anticuchos",
            "count": 2
        },
        "requiredLevel": 173,
        "ingredients": {
            "mc:liver": 1,
            "mc:chili_powder": 1,
            "mc:rice_vinegar": 1,
            "mc:cumin": 1,
            "minecraft:stick": 2
        }
    },
    "w3_pupusa": {
        "name": "mc:w3_pupusa",
        "result": {
            "id": "mc:w3_pupusa",
            "count": 2
        },
        "requiredLevel": 173,
        "ingredients": {
            "mc:cornmeal": 1,
            "mc:cheese": 1,
            "mc:adzuki_beans": 1,
            "mc:cabbage_shredded": 1,
            "mc:rice_vinegar": 1,
            "mc:plate": 1
        }
    }
    // Food catalog end
};
