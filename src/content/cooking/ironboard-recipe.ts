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
    "squid_roast": {
        name: "mc:squid_roast",
        result: "mc:squid_roast",
        requiredLevel: 100,
        ingredients: { "mc:syoyu": 1, "mc:sake": 1, "minecraft:sugar": 1, "mc:food_oil": 1, "mc:squid": 1, "minecraft:stick": 1 },
    },
    "frankfurt": {
        name: "mc:frankfurt",
        result: "mc:frankfurt",
        requiredLevel: 100,
        ingredients: { "minecraft:porkchop": 2, "minecraft:stick": 1 },
    },
    "octopus_dumplings": {
        name: "mc:octopus_dumplings",
        result: "mc:octopus_dumplings",
        requiredLevel: 100,
        ingredients: { "minecraft:wheat": 7, "mc:food_oil": 1, "mc:octopus": 1 },
    },
    "yakisoba": {
        name: "mc:yakisoba",
        result: "mc:yakisoba",
        requiredLevel: 100,
        ingredients: { "minecraft:porkchop": 1, "minecraft:beetroot": 1, "mc:food_oil": 1, "mc:noodle": 1, "minecraft:carrot": 1, "minecraft:potato": 1 },
    },
    "yakitori": {
        name: "mc:yakitori",
        result: "mc:yakitori",
        requiredLevel: 100,
        ingredients: { "minecraft:cooked_chicken": 2, "minecraft:stick": 1 },
    },
    // Generated food expansion start
    "griddle_bell_pepper_griddle_toast": {
            "name": "mc:griddle_bell_pepper_griddle_toast",
            "result": "mc:griddle_bell_pepper_griddle_toast",
            "requiredLevel": 284,
            "ingredients": {
                    "mc:bell_pepper_slice": 1,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_cabbage_sauce_finish": {
            "name": "mc:griddle_cabbage_sauce_finish",
            "result": "mc:griddle_cabbage_sauce_finish",
            "requiredLevel": 284,
            "ingredients": {
                    "mc:cabbage_chopped": 1,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_chicken_teppanyaki": {
            "name": "mc:griddle_chicken_teppanyaki",
            "result": "mc:griddle_chicken_teppanyaki",
            "requiredLevel": 284,
            "ingredients": {
                    "minecraft:chicken": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_chili_okonomiyaki": {
            "name": "mc:griddle_chili_okonomiyaki",
            "result": "mc:griddle_chili_okonomiyaki",
            "requiredLevel": 284,
            "ingredients": {
                    "mc:chili_powder": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_eggplant_hash": {
            "name": "mc:griddle_eggplant_hash",
            "result": "mc:griddle_eggplant_hash",
            "requiredLevel": 284,
            "ingredients": {
                    "mc:eggplant_slice": 1,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_garlic_yakisoba": {
            "name": "mc:griddle_garlic_yakisoba",
            "result": "mc:griddle_garlic_yakisoba",
            "requiredLevel": 284,
            "ingredients": {
                    "mc:garlic_mizin": 1,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_ginger_skewer": {
            "name": "mc:griddle_ginger_skewer",
            "result": "mc:griddle_ginger_skewer",
            "requiredLevel": 284,
            "ingredients": {
                    "mc:grated_ginger": 1,
                    "minecraft:stick": 1
            }
    },
    "griddle_tomato_teppanyaki": {
            "name": "mc:griddle_tomato_teppanyaki",
            "result": "mc:griddle_tomato_teppanyaki",
            "requiredLevel": 284,
            "ingredients": {
                    "mc:tomato_sauce": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_curry_teppanyaki": {
            "name": "mc:griddle_curry_teppanyaki",
            "result": "mc:griddle_curry_teppanyaki",
            "requiredLevel": 285,
            "ingredients": {
                    "mc:curry_powder": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_garlic_skewer": {
            "name": "mc:griddle_garlic_skewer",
            "result": "mc:griddle_garlic_skewer",
            "requiredLevel": 285,
            "ingredients": {
                    "mc:garlic_mizin": 1,
                    "minecraft:stick": 1
            }
    },
    "griddle_leek_pancake": {
            "name": "mc:griddle_leek_pancake",
            "result": "mc:griddle_leek_pancake",
            "requiredLevel": 285,
            "ingredients": {
                    "mc:leek_chopped": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_onion_festival_grill": {
            "name": "mc:griddle_onion_festival_grill",
            "result": "mc:griddle_onion_festival_grill",
            "requiredLevel": 285,
            "ingredients": {
                    "mc:onion": 1,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_pork_teppanyaki": {
            "name": "mc:griddle_pork_teppanyaki",
            "result": "mc:griddle_pork_teppanyaki",
            "requiredLevel": 285,
            "ingredients": {
                    "mc:pork_chop": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_spinach_steak_plate": {
            "name": "mc:griddle_spinach_steak_plate",
            "result": "mc:griddle_spinach_steak_plate",
            "requiredLevel": 285,
            "ingredients": {
                    "mc:spinach_chopped": 1,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_beef_teppanyaki": {
            "name": "mc:griddle_beef_teppanyaki",
            "result": "mc:griddle_beef_teppanyaki",
            "requiredLevel": 286,
            "ingredients": {
                    "mc:beef_loin": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_bell_pepper_hash": {
            "name": "mc:griddle_bell_pepper_hash",
            "result": "mc:griddle_bell_pepper_hash",
            "requiredLevel": 286,
            "ingredients": {
                    "mc:bell_pepper_slice": 1,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_cabbage_festival_grill": {
            "name": "mc:griddle_cabbage_festival_grill",
            "result": "mc:griddle_cabbage_festival_grill",
            "requiredLevel": 286,
            "ingredients": {
                    "mc:cabbage_chopped": 1,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_chicken_okonomiyaki": {
            "name": "mc:griddle_chicken_okonomiyaki",
            "result": "mc:griddle_chicken_okonomiyaki",
            "requiredLevel": 286,
            "ingredients": {
                    "minecraft:chicken": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_chili_skewer": {
            "name": "mc:griddle_chili_skewer",
            "result": "mc:griddle_chili_skewer",
            "requiredLevel": 286,
            "ingredients": {
                    "mc:chili_powder": 1,
                    "minecraft:stick": 1
            }
    },
    "griddle_chili_yakisoba": {
            "name": "mc:griddle_chili_yakisoba",
            "result": "mc:griddle_chili_yakisoba",
            "requiredLevel": 286,
            "ingredients": {
                    "mc:chili_powder": 1,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_eggplant_steak_plate": {
            "name": "mc:griddle_eggplant_steak_plate",
            "result": "mc:griddle_eggplant_steak_plate",
            "requiredLevel": 286,
            "ingredients": {
                    "mc:eggplant_slice": 1,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_ginger_pancake": {
            "name": "mc:griddle_ginger_pancake",
            "result": "mc:griddle_ginger_pancake",
            "requiredLevel": 286,
            "ingredients": {
                    "mc:grated_ginger": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_leek_griddle_toast": {
            "name": "mc:griddle_leek_griddle_toast",
            "result": "mc:griddle_leek_griddle_toast",
            "requiredLevel": 286,
            "ingredients": {
                    "mc:leek_chopped": 1,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_spinach_sauce_finish": {
            "name": "mc:griddle_spinach_sauce_finish",
            "result": "mc:griddle_spinach_sauce_finish",
            "requiredLevel": 286,
            "ingredients": {
                    "mc:spinach_chopped": 1,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_tomato_okonomiyaki": {
            "name": "mc:griddle_tomato_okonomiyaki",
            "result": "mc:griddle_tomato_okonomiyaki",
            "requiredLevel": 286,
            "ingredients": {
                    "mc:tomato_sauce": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_bell_pepper_steak_plate": {
            "name": "mc:griddle_bell_pepper_steak_plate",
            "result": "mc:griddle_bell_pepper_steak_plate",
            "requiredLevel": 287,
            "ingredients": {
                    "mc:bell_pepper_slice": 1,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_chicken_yakisoba": {
            "name": "mc:griddle_chicken_yakisoba",
            "result": "mc:griddle_chicken_yakisoba",
            "requiredLevel": 287,
            "ingredients": {
                    "minecraft:chicken": 1,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_curry_okonomiyaki": {
            "name": "mc:griddle_curry_okonomiyaki",
            "result": "mc:griddle_curry_okonomiyaki",
            "requiredLevel": 287,
            "ingredients": {
                    "mc:curry_powder": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_eggplant_sauce_finish": {
            "name": "mc:griddle_eggplant_sauce_finish",
            "result": "mc:griddle_eggplant_sauce_finish",
            "requiredLevel": 287,
            "ingredients": {
                    "mc:eggplant_slice": 1,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_garlic_pancake": {
            "name": "mc:griddle_garlic_pancake",
            "result": "mc:griddle_garlic_pancake",
            "requiredLevel": 287,
            "ingredients": {
                    "mc:garlic_mizin": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_ginger_griddle_toast": {
            "name": "mc:griddle_ginger_griddle_toast",
            "result": "mc:griddle_ginger_griddle_toast",
            "requiredLevel": 287,
            "ingredients": {
                    "mc:grated_ginger": 1,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_leek_hash": {
            "name": "mc:griddle_leek_hash",
            "result": "mc:griddle_leek_hash",
            "requiredLevel": 287,
            "ingredients": {
                    "mc:leek_chopped": 1,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_pork_okonomiyaki": {
            "name": "mc:griddle_pork_okonomiyaki",
            "result": "mc:griddle_pork_okonomiyaki",
            "requiredLevel": 287,
            "ingredients": {
                    "mc:pork_chop": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_spinach_festival_grill": {
            "name": "mc:griddle_spinach_festival_grill",
            "result": "mc:griddle_spinach_festival_grill",
            "requiredLevel": 287,
            "ingredients": {
                    "mc:spinach_chopped": 1,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_tomato_yakisoba": {
            "name": "mc:griddle_tomato_yakisoba",
            "result": "mc:griddle_tomato_yakisoba",
            "requiredLevel": 287,
            "ingredients": {
                    "mc:tomato_sauce": 1,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_bacon_teppanyaki": {
            "name": "mc:griddle_bacon_teppanyaki",
            "result": "mc:griddle_bacon_teppanyaki",
            "requiredLevel": 288,
            "ingredients": {
                    "mc:bacon": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_beef_okonomiyaki": {
            "name": "mc:griddle_beef_okonomiyaki",
            "result": "mc:griddle_beef_okonomiyaki",
            "requiredLevel": 288,
            "ingredients": {
                    "mc:beef_loin": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_bell_pepper_sauce_finish": {
            "name": "mc:griddle_bell_pepper_sauce_finish",
            "result": "mc:griddle_bell_pepper_sauce_finish",
            "requiredLevel": 288,
            "ingredients": {
                    "mc:bell_pepper_slice": 1,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_chicken_skewer": {
            "name": "mc:griddle_chicken_skewer",
            "result": "mc:griddle_chicken_skewer",
            "requiredLevel": 288,
            "ingredients": {
                    "minecraft:chicken": 1,
                    "minecraft:stick": 1
            }
    },
    "griddle_chili_pancake": {
            "name": "mc:griddle_chili_pancake",
            "result": "mc:griddle_chili_pancake",
            "requiredLevel": 288,
            "ingredients": {
                    "mc:chili_powder": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_curry_yakisoba": {
            "name": "mc:griddle_curry_yakisoba",
            "result": "mc:griddle_curry_yakisoba",
            "requiredLevel": 288,
            "ingredients": {
                    "mc:curry_powder": 1,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_eggplant_festival_grill": {
            "name": "mc:griddle_eggplant_festival_grill",
            "result": "mc:griddle_eggplant_festival_grill",
            "requiredLevel": 288,
            "ingredients": {
                    "mc:eggplant_slice": 1,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_garlic_griddle_toast": {
            "name": "mc:griddle_garlic_griddle_toast",
            "result": "mc:griddle_garlic_griddle_toast",
            "requiredLevel": 288,
            "ingredients": {
                    "mc:garlic_mizin": 1,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_ginger_hash": {
            "name": "mc:griddle_ginger_hash",
            "result": "mc:griddle_ginger_hash",
            "requiredLevel": 288,
            "ingredients": {
                    "mc:grated_ginger": 1,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_tomato_skewer": {
            "name": "mc:griddle_tomato_skewer",
            "result": "mc:griddle_tomato_skewer",
            "requiredLevel": 288,
            "ingredients": {
                    "mc:tomato_sauce": 1,
                    "minecraft:stick": 1
            }
    },
    "griddle_bacon_okonomiyaki": {
            "name": "mc:griddle_bacon_okonomiyaki",
            "result": "mc:griddle_bacon_okonomiyaki",
            "requiredLevel": 289,
            "ingredients": {
                    "mc:bacon": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_curry_skewer": {
            "name": "mc:griddle_curry_skewer",
            "result": "mc:griddle_curry_skewer",
            "requiredLevel": 289,
            "ingredients": {
                    "mc:curry_powder": 1,
                    "minecraft:stick": 1
            }
    },
    "griddle_egg_teppanyaki": {
            "name": "mc:griddle_egg_teppanyaki",
            "result": "mc:griddle_egg_teppanyaki",
            "requiredLevel": 289,
            "ingredients": {
                    "minecraft:egg": 2,
                    "mc:food_oil": 1
            }
    },
    "griddle_leek_steak_plate": {
            "name": "mc:griddle_leek_steak_plate",
            "result": "mc:griddle_leek_steak_plate",
            "requiredLevel": 289,
            "ingredients": {
                    "mc:leek_chopped": 1,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_pork_skewer": {
            "name": "mc:griddle_pork_skewer",
            "result": "mc:griddle_pork_skewer",
            "requiredLevel": 289,
            "ingredients": {
                    "mc:pork_chop": 1,
                    "minecraft:stick": 1
            }
    },
    "griddle_pork_yakisoba": {
            "name": "mc:griddle_pork_yakisoba",
            "result": "mc:griddle_pork_yakisoba",
            "requiredLevel": 289,
            "ingredients": {
                    "mc:pork_chop": 1,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_bacon_skewer": {
            "name": "mc:griddle_bacon_skewer",
            "result": "mc:griddle_bacon_skewer",
            "requiredLevel": 290,
            "ingredients": {
                    "mc:bacon": 1,
                    "minecraft:stick": 1
            }
    },
    "griddle_beef_yakisoba": {
            "name": "mc:griddle_beef_yakisoba",
            "result": "mc:griddle_beef_yakisoba",
            "requiredLevel": 290,
            "ingredients": {
                    "mc:beef_loin": 1,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_bell_pepper_festival_grill": {
            "name": "mc:griddle_bell_pepper_festival_grill",
            "result": "mc:griddle_bell_pepper_festival_grill",
            "requiredLevel": 290,
            "ingredients": {
                    "mc:bell_pepper_slice": 1,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_chicken_pancake": {
            "name": "mc:griddle_chicken_pancake",
            "result": "mc:griddle_chicken_pancake",
            "requiredLevel": 290,
            "ingredients": {
                    "minecraft:chicken": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_chili_griddle_toast": {
            "name": "mc:griddle_chili_griddle_toast",
            "result": "mc:griddle_chili_griddle_toast",
            "requiredLevel": 290,
            "ingredients": {
                    "mc:chili_powder": 1,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_garlic_hash": {
            "name": "mc:griddle_garlic_hash",
            "result": "mc:griddle_garlic_hash",
            "requiredLevel": 290,
            "ingredients": {
                    "mc:garlic_mizin": 1,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_ginger_steak_plate": {
            "name": "mc:griddle_ginger_steak_plate",
            "result": "mc:griddle_ginger_steak_plate",
            "requiredLevel": 290,
            "ingredients": {
                    "mc:grated_ginger": 1,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_leek_sauce_finish": {
            "name": "mc:griddle_leek_sauce_finish",
            "result": "mc:griddle_leek_sauce_finish",
            "requiredLevel": 290,
            "ingredients": {
                    "mc:leek_chopped": 1,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_tomato_pancake": {
            "name": "mc:griddle_tomato_pancake",
            "result": "mc:griddle_tomato_pancake",
            "requiredLevel": 290,
            "ingredients": {
                    "mc:tomato_sauce": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_beef_pancake": {
            "name": "mc:griddle_beef_pancake",
            "result": "mc:griddle_beef_pancake",
            "requiredLevel": 291,
            "ingredients": {
                    "mc:beef_loin": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_cheese_okonomiyaki": {
            "name": "mc:griddle_cheese_okonomiyaki",
            "result": "mc:griddle_cheese_okonomiyaki",
            "requiredLevel": 291,
            "ingredients": {
                    "mc:cheese": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_chicken_hash": {
            "name": "mc:griddle_chicken_hash",
            "result": "mc:griddle_chicken_hash",
            "requiredLevel": 291,
            "ingredients": {
                    "minecraft:chicken": 1,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_chili_steak_plate": {
            "name": "mc:griddle_chili_steak_plate",
            "result": "mc:griddle_chili_steak_plate",
            "requiredLevel": 291,
            "ingredients": {
                    "mc:chili_powder": 1,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_curry_griddle_toast": {
            "name": "mc:griddle_curry_griddle_toast",
            "result": "mc:griddle_curry_griddle_toast",
            "requiredLevel": 291,
            "ingredients": {
                    "mc:curry_powder": 1,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_garlic_sauce_finish": {
            "name": "mc:griddle_garlic_sauce_finish",
            "result": "mc:griddle_garlic_sauce_finish",
            "requiredLevel": 291,
            "ingredients": {
                    "mc:garlic_mizin": 1,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_ginger_festival_grill": {
            "name": "mc:griddle_ginger_festival_grill",
            "result": "mc:griddle_ginger_festival_grill",
            "requiredLevel": 291,
            "ingredients": {
                    "mc:grated_ginger": 1,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_mushroom_teppanyaki": {
            "name": "mc:griddle_mushroom_teppanyaki",
            "result": "mc:griddle_mushroom_teppanyaki",
            "requiredLevel": 291,
            "ingredients": {
                    "minecraft:brown_mushroom": 2,
                    "mc:food_oil": 1
            }
    },
    "griddle_pork_griddle_toast": {
            "name": "mc:griddle_pork_griddle_toast",
            "result": "mc:griddle_pork_griddle_toast",
            "requiredLevel": 291,
            "ingredients": {
                    "mc:pork_chop": 1,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_tomato_hash": {
            "name": "mc:griddle_tomato_hash",
            "result": "mc:griddle_tomato_hash",
            "requiredLevel": 291,
            "ingredients": {
                    "mc:tomato_sauce": 1,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_bacon_yakisoba": {
            "name": "mc:griddle_bacon_yakisoba",
            "result": "mc:griddle_bacon_yakisoba",
            "requiredLevel": 292,
            "ingredients": {
                    "mc:bacon": 1,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_beef_skewer": {
            "name": "mc:griddle_beef_skewer",
            "result": "mc:griddle_beef_skewer",
            "requiredLevel": 292,
            "ingredients": {
                    "mc:beef_loin": 1,
                    "minecraft:stick": 1
            }
    },
    "griddle_cheese_teppanyaki": {
            "name": "mc:griddle_cheese_teppanyaki",
            "result": "mc:griddle_cheese_teppanyaki",
            "requiredLevel": 292,
            "ingredients": {
                    "mc:cheese": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_chicken_griddle_toast": {
            "name": "mc:griddle_chicken_griddle_toast",
            "result": "mc:griddle_chicken_griddle_toast",
            "requiredLevel": 292,
            "ingredients": {
                    "minecraft:chicken": 1,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_chili_hash": {
            "name": "mc:griddle_chili_hash",
            "result": "mc:griddle_chili_hash",
            "requiredLevel": 292,
            "ingredients": {
                    "mc:chili_powder": 1,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_curry_pancake": {
            "name": "mc:griddle_curry_pancake",
            "result": "mc:griddle_curry_pancake",
            "requiredLevel": 292,
            "ingredients": {
                    "mc:curry_powder": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_egg_okonomiyaki": {
            "name": "mc:griddle_egg_okonomiyaki",
            "result": "mc:griddle_egg_okonomiyaki",
            "requiredLevel": 292,
            "ingredients": {
                    "minecraft:egg": 3,
                    "mc:flour": 1
            }
    },
    "griddle_egg_yakisoba": {
            "name": "mc:griddle_egg_yakisoba",
            "result": "mc:griddle_egg_yakisoba",
            "requiredLevel": 292,
            "ingredients": {
                    "minecraft:egg": 2,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_garlic_steak_plate": {
            "name": "mc:griddle_garlic_steak_plate",
            "result": "mc:griddle_garlic_steak_plate",
            "requiredLevel": 292,
            "ingredients": {
                    "mc:garlic_mizin": 1,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_ginger_sauce_finish": {
            "name": "mc:griddle_ginger_sauce_finish",
            "result": "mc:griddle_ginger_sauce_finish",
            "requiredLevel": 292,
            "ingredients": {
                    "mc:grated_ginger": 1,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_leek_festival_grill": {
            "name": "mc:griddle_leek_festival_grill",
            "result": "mc:griddle_leek_festival_grill",
            "requiredLevel": 292,
            "ingredients": {
                    "mc:leek_chopped": 1,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_bacon_pancake": {
            "name": "mc:griddle_bacon_pancake",
            "result": "mc:griddle_bacon_pancake",
            "requiredLevel": 293,
            "ingredients": {
                    "mc:bacon": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_beef_griddle_toast": {
            "name": "mc:griddle_beef_griddle_toast",
            "result": "mc:griddle_beef_griddle_toast",
            "requiredLevel": 293,
            "ingredients": {
                    "mc:beef_loin": 1,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_cheese_yakisoba": {
            "name": "mc:griddle_cheese_yakisoba",
            "result": "mc:griddle_cheese_yakisoba",
            "requiredLevel": 293,
            "ingredients": {
                    "mc:cheese": 1,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_egg_skewer": {
            "name": "mc:griddle_egg_skewer",
            "result": "mc:griddle_egg_skewer",
            "requiredLevel": 293,
            "ingredients": {
                    "minecraft:egg": 2,
                    "minecraft:stick": 1
            }
    },
    "griddle_pork_pancake": {
            "name": "mc:griddle_pork_pancake",
            "result": "mc:griddle_pork_pancake",
            "requiredLevel": 293,
            "ingredients": {
                    "mc:pork_chop": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_potato_teppanyaki": {
            "name": "mc:griddle_potato_teppanyaki",
            "result": "mc:griddle_potato_teppanyaki",
            "requiredLevel": 293,
            "ingredients": {
                    "minecraft:potato": 2,
                    "mc:food_oil": 1
            }
    },
    "griddle_tomato_griddle_toast": {
            "name": "mc:griddle_tomato_griddle_toast",
            "result": "mc:griddle_tomato_griddle_toast",
            "requiredLevel": 293,
            "ingredients": {
                    "mc:tomato_sauce": 1,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_cheese_skewer": {
            "name": "mc:griddle_cheese_skewer",
            "result": "mc:griddle_cheese_skewer",
            "requiredLevel": 294,
            "ingredients": {
                    "mc:cheese": 1,
                    "minecraft:stick": 1
            }
    },
    "griddle_chicken_steak_plate": {
            "name": "mc:griddle_chicken_steak_plate",
            "result": "mc:griddle_chicken_steak_plate",
            "requiredLevel": 294,
            "ingredients": {
                    "minecraft:chicken": 1,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_chili_sauce_finish": {
            "name": "mc:griddle_chili_sauce_finish",
            "result": "mc:griddle_chili_sauce_finish",
            "requiredLevel": 294,
            "ingredients": {
                    "mc:chili_powder": 1,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_curry_hash": {
            "name": "mc:griddle_curry_hash",
            "result": "mc:griddle_curry_hash",
            "requiredLevel": 294,
            "ingredients": {
                    "mc:curry_powder": 1,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_garlic_festival_grill": {
            "name": "mc:griddle_garlic_festival_grill",
            "result": "mc:griddle_garlic_festival_grill",
            "requiredLevel": 294,
            "ingredients": {
                    "mc:garlic_mizin": 1,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_mushroom_okonomiyaki": {
            "name": "mc:griddle_mushroom_okonomiyaki",
            "result": "mc:griddle_mushroom_okonomiyaki",
            "requiredLevel": 294,
            "ingredients": {
                    "minecraft:brown_mushroom": 2,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_pork_hash": {
            "name": "mc:griddle_pork_hash",
            "result": "mc:griddle_pork_hash",
            "requiredLevel": 294,
            "ingredients": {
                    "mc:pork_chop": 1,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_tomato_steak_plate": {
            "name": "mc:griddle_tomato_steak_plate",
            "result": "mc:griddle_tomato_steak_plate",
            "requiredLevel": 294,
            "ingredients": {
                    "mc:tomato_sauce": 1,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_bacon_griddle_toast": {
            "name": "mc:griddle_bacon_griddle_toast",
            "result": "mc:griddle_bacon_griddle_toast",
            "requiredLevel": 295,
            "ingredients": {
                    "mc:bacon": 1,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_beef_hash": {
            "name": "mc:griddle_beef_hash",
            "result": "mc:griddle_beef_hash",
            "requiredLevel": 295,
            "ingredients": {
                    "mc:beef_loin": 1,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_carrot_teppanyaki": {
            "name": "mc:griddle_carrot_teppanyaki",
            "result": "mc:griddle_carrot_teppanyaki",
            "requiredLevel": 295,
            "ingredients": {
                    "minecraft:carrot": 2,
                    "mc:food_oil": 1
            }
    },
    "griddle_chicken_sauce_finish": {
            "name": "mc:griddle_chicken_sauce_finish",
            "result": "mc:griddle_chicken_sauce_finish",
            "requiredLevel": 295,
            "ingredients": {
                    "minecraft:chicken": 1,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_chili_festival_grill": {
            "name": "mc:griddle_chili_festival_grill",
            "result": "mc:griddle_chili_festival_grill",
            "requiredLevel": 295,
            "ingredients": {
                    "mc:chili_powder": 1,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_curry_steak_plate": {
            "name": "mc:griddle_curry_steak_plate",
            "result": "mc:griddle_curry_steak_plate",
            "requiredLevel": 295,
            "ingredients": {
                    "mc:curry_powder": 1,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_egg_pancake": {
            "name": "mc:griddle_egg_pancake",
            "result": "mc:griddle_egg_pancake",
            "requiredLevel": 295,
            "ingredients": {
                    "minecraft:egg": 3,
                    "mc:flour": 1
            }
    },
    "griddle_mushroom_yakisoba": {
            "name": "mc:griddle_mushroom_yakisoba",
            "result": "mc:griddle_mushroom_yakisoba",
            "requiredLevel": 295,
            "ingredients": {
                    "minecraft:brown_mushroom": 2,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_pork_steak_plate": {
            "name": "mc:griddle_pork_steak_plate",
            "result": "mc:griddle_pork_steak_plate",
            "requiredLevel": 295,
            "ingredients": {
                    "mc:pork_chop": 1,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_potato_okonomiyaki": {
            "name": "mc:griddle_potato_okonomiyaki",
            "result": "mc:griddle_potato_okonomiyaki",
            "requiredLevel": 295,
            "ingredients": {
                    "minecraft:potato": 2,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_tomato_sauce_finish": {
            "name": "mc:griddle_tomato_sauce_finish",
            "result": "mc:griddle_tomato_sauce_finish",
            "requiredLevel": 295,
            "ingredients": {
                    "mc:tomato_sauce": 1,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_bacon_hash": {
            "name": "mc:griddle_bacon_hash",
            "result": "mc:griddle_bacon_hash",
            "requiredLevel": 296,
            "ingredients": {
                    "mc:bacon": 1,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_beef_steak_plate": {
            "name": "mc:griddle_beef_steak_plate",
            "result": "mc:griddle_beef_steak_plate",
            "requiredLevel": 296,
            "ingredients": {
                    "mc:beef_loin": 1,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_carrot_okonomiyaki": {
            "name": "mc:griddle_carrot_okonomiyaki",
            "result": "mc:griddle_carrot_okonomiyaki",
            "requiredLevel": 296,
            "ingredients": {
                    "minecraft:carrot": 2,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_cheese_pancake": {
            "name": "mc:griddle_cheese_pancake",
            "result": "mc:griddle_cheese_pancake",
            "requiredLevel": 296,
            "ingredients": {
                    "mc:cheese": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_chicken_festival_grill": {
            "name": "mc:griddle_chicken_festival_grill",
            "result": "mc:griddle_chicken_festival_grill",
            "requiredLevel": 296,
            "ingredients": {
                    "minecraft:chicken": 1,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_curry_sauce_finish": {
            "name": "mc:griddle_curry_sauce_finish",
            "result": "mc:griddle_curry_sauce_finish",
            "requiredLevel": 296,
            "ingredients": {
                    "mc:curry_powder": 1,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_egg_griddle_toast": {
            "name": "mc:griddle_egg_griddle_toast",
            "result": "mc:griddle_egg_griddle_toast",
            "requiredLevel": 296,
            "ingredients": {
                    "minecraft:egg": 2,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_mushroom_skewer": {
            "name": "mc:griddle_mushroom_skewer",
            "result": "mc:griddle_mushroom_skewer",
            "requiredLevel": 296,
            "ingredients": {
                    "minecraft:brown_mushroom": 2,
                    "minecraft:stick": 1
            }
    },
    "griddle_onion_teppanyaki": {
            "name": "mc:griddle_onion_teppanyaki",
            "result": "mc:griddle_onion_teppanyaki",
            "requiredLevel": 296,
            "ingredients": {
                    "mc:onion": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_pork_sauce_finish": {
            "name": "mc:griddle_pork_sauce_finish",
            "result": "mc:griddle_pork_sauce_finish",
            "requiredLevel": 296,
            "ingredients": {
                    "mc:pork_chop": 1,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_tomato_festival_grill": {
            "name": "mc:griddle_tomato_festival_grill",
            "result": "mc:griddle_tomato_festival_grill",
            "requiredLevel": 296,
            "ingredients": {
                    "mc:tomato_sauce": 1,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_bacon_steak_plate": {
            "name": "mc:griddle_bacon_steak_plate",
            "result": "mc:griddle_bacon_steak_plate",
            "requiredLevel": 297,
            "ingredients": {
                    "mc:bacon": 1,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_beef_sauce_finish": {
            "name": "mc:griddle_beef_sauce_finish",
            "result": "mc:griddle_beef_sauce_finish",
            "requiredLevel": 297,
            "ingredients": {
                    "mc:beef_loin": 1,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_cabbage_teppanyaki": {
            "name": "mc:griddle_cabbage_teppanyaki",
            "result": "mc:griddle_cabbage_teppanyaki",
            "requiredLevel": 297,
            "ingredients": {
                    "mc:cabbage_chopped": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_cheese_griddle_toast": {
            "name": "mc:griddle_cheese_griddle_toast",
            "result": "mc:griddle_cheese_griddle_toast",
            "requiredLevel": 297,
            "ingredients": {
                    "mc:cheese": 1,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_curry_festival_grill": {
            "name": "mc:griddle_curry_festival_grill",
            "result": "mc:griddle_curry_festival_grill",
            "requiredLevel": 297,
            "ingredients": {
                    "mc:curry_powder": 1,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_potato_skewer": {
            "name": "mc:griddle_potato_skewer",
            "result": "mc:griddle_potato_skewer",
            "requiredLevel": 297,
            "ingredients": {
                    "minecraft:potato": 2,
                    "minecraft:stick": 1
            }
    },
    "griddle_potato_yakisoba": {
            "name": "mc:griddle_potato_yakisoba",
            "result": "mc:griddle_potato_yakisoba",
            "requiredLevel": 297,
            "ingredients": {
                    "minecraft:potato": 2,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_bacon_festival_grill": {
            "name": "mc:griddle_bacon_festival_grill",
            "result": "mc:griddle_bacon_festival_grill",
            "requiredLevel": 298,
            "ingredients": {
                    "mc:bacon": 1,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_cabbage_yakisoba": {
            "name": "mc:griddle_cabbage_yakisoba",
            "result": "mc:griddle_cabbage_yakisoba",
            "requiredLevel": 298,
            "ingredients": {
                    "mc:cabbage_chopped": 1,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_carrot_yakisoba": {
            "name": "mc:griddle_carrot_yakisoba",
            "result": "mc:griddle_carrot_yakisoba",
            "requiredLevel": 298,
            "ingredients": {
                    "minecraft:carrot": 2,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_egg_hash": {
            "name": "mc:griddle_egg_hash",
            "result": "mc:griddle_egg_hash",
            "requiredLevel": 298,
            "ingredients": {
                    "minecraft:egg": 2,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_eggplant_teppanyaki": {
            "name": "mc:griddle_eggplant_teppanyaki",
            "result": "mc:griddle_eggplant_teppanyaki",
            "requiredLevel": 298,
            "ingredients": {
                    "mc:eggplant_slice": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_mushroom_pancake": {
            "name": "mc:griddle_mushroom_pancake",
            "result": "mc:griddle_mushroom_pancake",
            "requiredLevel": 298,
            "ingredients": {
                    "minecraft:brown_mushroom": 2,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_onion_okonomiyaki": {
            "name": "mc:griddle_onion_okonomiyaki",
            "result": "mc:griddle_onion_okonomiyaki",
            "requiredLevel": 298,
            "ingredients": {
                    "mc:onion": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_onion_skewer": {
            "name": "mc:griddle_onion_skewer",
            "result": "mc:griddle_onion_skewer",
            "requiredLevel": 298,
            "ingredients": {
                    "mc:onion": 1,
                    "minecraft:stick": 1
            }
    },
    "griddle_pork_festival_grill": {
            "name": "mc:griddle_pork_festival_grill",
            "result": "mc:griddle_pork_festival_grill",
            "requiredLevel": 298,
            "ingredients": {
                    "mc:pork_chop": 1,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_carrot_pancake": {
            "name": "mc:griddle_carrot_pancake",
            "result": "mc:griddle_carrot_pancake",
            "requiredLevel": 299,
            "ingredients": {
                    "minecraft:carrot": 2,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_carrot_skewer": {
            "name": "mc:griddle_carrot_skewer",
            "result": "mc:griddle_carrot_skewer",
            "requiredLevel": 299,
            "ingredients": {
                    "minecraft:carrot": 2,
                    "minecraft:stick": 1
            }
    },
    "griddle_cheese_steak_plate": {
            "name": "mc:griddle_cheese_steak_plate",
            "result": "mc:griddle_cheese_steak_plate",
            "requiredLevel": 299,
            "ingredients": {
                    "mc:cheese": 1,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_egg_sauce_finish": {
            "name": "mc:griddle_egg_sauce_finish",
            "result": "mc:griddle_egg_sauce_finish",
            "requiredLevel": 299,
            "ingredients": {
                    "minecraft:egg": 2,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_mushroom_hash": {
            "name": "mc:griddle_mushroom_hash",
            "result": "mc:griddle_mushroom_hash",
            "requiredLevel": 299,
            "ingredients": {
                    "minecraft:brown_mushroom": 2,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_potato_griddle_toast": {
            "name": "mc:griddle_potato_griddle_toast",
            "result": "mc:griddle_potato_griddle_toast",
            "requiredLevel": 299,
            "ingredients": {
                    "minecraft:potato": 2,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_spinach_okonomiyaki": {
            "name": "mc:griddle_spinach_okonomiyaki",
            "result": "mc:griddle_spinach_okonomiyaki",
            "requiredLevel": 299,
            "ingredients": {
                    "mc:spinach_chopped": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_spinach_teppanyaki": {
            "name": "mc:griddle_spinach_teppanyaki",
            "result": "mc:griddle_spinach_teppanyaki",
            "requiredLevel": 299,
            "ingredients": {
                    "mc:spinach_chopped": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_bacon_sauce_finish": {
            "name": "mc:griddle_bacon_sauce_finish",
            "result": "mc:griddle_bacon_sauce_finish",
            "requiredLevel": 300,
            "ingredients": {
                    "mc:bacon": 1,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_beef_festival_grill": {
            "name": "mc:griddle_beef_festival_grill",
            "result": "mc:griddle_beef_festival_grill",
            "requiredLevel": 300,
            "ingredients": {
                    "mc:beef_loin": 1,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_bell_pepper_teppanyaki": {
            "name": "mc:griddle_bell_pepper_teppanyaki",
            "result": "mc:griddle_bell_pepper_teppanyaki",
            "requiredLevel": 300,
            "ingredients": {
                    "mc:bell_pepper_slice": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_cabbage_okonomiyaki": {
            "name": "mc:griddle_cabbage_okonomiyaki",
            "result": "mc:griddle_cabbage_okonomiyaki",
            "requiredLevel": 300,
            "ingredients": {
                    "mc:cabbage_chopped": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_cabbage_skewer": {
            "name": "mc:griddle_cabbage_skewer",
            "result": "mc:griddle_cabbage_skewer",
            "requiredLevel": 300,
            "ingredients": {
                    "mc:cabbage_chopped": 1,
                    "minecraft:stick": 1
            }
    },
    "griddle_cheese_hash": {
            "name": "mc:griddle_cheese_hash",
            "result": "mc:griddle_cheese_hash",
            "requiredLevel": 300,
            "ingredients": {
                    "mc:cheese": 1,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_egg_steak_plate": {
            "name": "mc:griddle_egg_steak_plate",
            "result": "mc:griddle_egg_steak_plate",
            "requiredLevel": 300,
            "ingredients": {
                    "minecraft:egg": 2,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_mushroom_griddle_toast": {
            "name": "mc:griddle_mushroom_griddle_toast",
            "result": "mc:griddle_mushroom_griddle_toast",
            "requiredLevel": 300,
            "ingredients": {
                    "minecraft:brown_mushroom": 2,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_onion_yakisoba": {
            "name": "mc:griddle_onion_yakisoba",
            "result": "mc:griddle_onion_yakisoba",
            "requiredLevel": 300,
            "ingredients": {
                    "mc:onion": 1,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_potato_pancake": {
            "name": "mc:griddle_potato_pancake",
            "result": "mc:griddle_potato_pancake",
            "requiredLevel": 300,
            "ingredients": {
                    "minecraft:potato": 2,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_carrot_griddle_toast": {
            "name": "mc:griddle_carrot_griddle_toast",
            "result": "mc:griddle_carrot_griddle_toast",
            "requiredLevel": 301,
            "ingredients": {
                    "minecraft:carrot": 2,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_cheese_sauce_finish": {
            "name": "mc:griddle_cheese_sauce_finish",
            "result": "mc:griddle_cheese_sauce_finish",
            "requiredLevel": 301,
            "ingredients": {
                    "mc:cheese": 1,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_egg_festival_grill": {
            "name": "mc:griddle_egg_festival_grill",
            "result": "mc:griddle_egg_festival_grill",
            "requiredLevel": 301,
            "ingredients": {
                    "minecraft:egg": 2,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_eggplant_okonomiyaki": {
            "name": "mc:griddle_eggplant_okonomiyaki",
            "result": "mc:griddle_eggplant_okonomiyaki",
            "requiredLevel": 301,
            "ingredients": {
                    "mc:eggplant_slice": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_leek_teppanyaki": {
            "name": "mc:griddle_leek_teppanyaki",
            "result": "mc:griddle_leek_teppanyaki",
            "requiredLevel": 301,
            "ingredients": {
                    "mc:leek_chopped": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_mushroom_steak_plate": {
            "name": "mc:griddle_mushroom_steak_plate",
            "result": "mc:griddle_mushroom_steak_plate",
            "requiredLevel": 301,
            "ingredients": {
                    "minecraft:brown_mushroom": 2,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_onion_pancake": {
            "name": "mc:griddle_onion_pancake",
            "result": "mc:griddle_onion_pancake",
            "requiredLevel": 301,
            "ingredients": {
                    "mc:onion": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_potato_hash": {
            "name": "mc:griddle_potato_hash",
            "result": "mc:griddle_potato_hash",
            "requiredLevel": 301,
            "ingredients": {
                    "minecraft:potato": 3,
                    "mc:food_oil": 1
            }
    },
    "griddle_spinach_skewer": {
            "name": "mc:griddle_spinach_skewer",
            "result": "mc:griddle_spinach_skewer",
            "requiredLevel": 301,
            "ingredients": {
                    "mc:spinach_chopped": 1,
                    "minecraft:stick": 1
            }
    },
    "griddle_spinach_yakisoba": {
            "name": "mc:griddle_spinach_yakisoba",
            "result": "mc:griddle_spinach_yakisoba",
            "requiredLevel": 301,
            "ingredients": {
                    "mc:spinach_chopped": 1,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_bell_pepper_okonomiyaki": {
            "name": "mc:griddle_bell_pepper_okonomiyaki",
            "result": "mc:griddle_bell_pepper_okonomiyaki",
            "requiredLevel": 302,
            "ingredients": {
                    "mc:bell_pepper_slice": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_cabbage_pancake": {
            "name": "mc:griddle_cabbage_pancake",
            "result": "mc:griddle_cabbage_pancake",
            "requiredLevel": 302,
            "ingredients": {
                    "mc:cabbage_chopped": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_carrot_hash": {
            "name": "mc:griddle_carrot_hash",
            "result": "mc:griddle_carrot_hash",
            "requiredLevel": 302,
            "ingredients": {
                    "minecraft:carrot": 2,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_cheese_festival_grill": {
            "name": "mc:griddle_cheese_festival_grill",
            "result": "mc:griddle_cheese_festival_grill",
            "requiredLevel": 302,
            "ingredients": {
                    "mc:cheese": 1,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_eggplant_skewer": {
            "name": "mc:griddle_eggplant_skewer",
            "result": "mc:griddle_eggplant_skewer",
            "requiredLevel": 302,
            "ingredients": {
                    "mc:eggplant_slice": 1,
                    "minecraft:stick": 1
            }
    },
    "griddle_eggplant_yakisoba": {
            "name": "mc:griddle_eggplant_yakisoba",
            "result": "mc:griddle_eggplant_yakisoba",
            "requiredLevel": 302,
            "ingredients": {
                    "mc:eggplant_slice": 1,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_mushroom_sauce_finish": {
            "name": "mc:griddle_mushroom_sauce_finish",
            "result": "mc:griddle_mushroom_sauce_finish",
            "requiredLevel": 302,
            "ingredients": {
                    "minecraft:brown_mushroom": 2,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_onion_griddle_toast": {
            "name": "mc:griddle_onion_griddle_toast",
            "result": "mc:griddle_onion_griddle_toast",
            "requiredLevel": 302,
            "ingredients": {
                    "mc:onion": 1,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_potato_steak_plate": {
            "name": "mc:griddle_potato_steak_plate",
            "result": "mc:griddle_potato_steak_plate",
            "requiredLevel": 302,
            "ingredients": {
                    "minecraft:potato": 2,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_bell_pepper_yakisoba": {
            "name": "mc:griddle_bell_pepper_yakisoba",
            "result": "mc:griddle_bell_pepper_yakisoba",
            "requiredLevel": 303,
            "ingredients": {
                    "mc:bell_pepper_slice": 1,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_cabbage_griddle_toast": {
            "name": "mc:griddle_cabbage_griddle_toast",
            "result": "mc:griddle_cabbage_griddle_toast",
            "requiredLevel": 303,
            "ingredients": {
                    "mc:cabbage_chopped": 1,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_carrot_steak_plate": {
            "name": "mc:griddle_carrot_steak_plate",
            "result": "mc:griddle_carrot_steak_plate",
            "requiredLevel": 303,
            "ingredients": {
                    "minecraft:carrot": 2,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_ginger_teppanyaki": {
            "name": "mc:griddle_ginger_teppanyaki",
            "result": "mc:griddle_ginger_teppanyaki",
            "requiredLevel": 303,
            "ingredients": {
                    "mc:grated_ginger": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_leek_okonomiyaki": {
            "name": "mc:griddle_leek_okonomiyaki",
            "result": "mc:griddle_leek_okonomiyaki",
            "requiredLevel": 303,
            "ingredients": {
                    "mc:leek_chopped": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_mushroom_festival_grill": {
            "name": "mc:griddle_mushroom_festival_grill",
            "result": "mc:griddle_mushroom_festival_grill",
            "requiredLevel": 303,
            "ingredients": {
                    "minecraft:brown_mushroom": 2,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_onion_hash": {
            "name": "mc:griddle_onion_hash",
            "result": "mc:griddle_onion_hash",
            "requiredLevel": 303,
            "ingredients": {
                    "mc:onion": 1,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_potato_sauce_finish": {
            "name": "mc:griddle_potato_sauce_finish",
            "result": "mc:griddle_potato_sauce_finish",
            "requiredLevel": 303,
            "ingredients": {
                    "minecraft:potato": 2,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_spinach_pancake": {
            "name": "mc:griddle_spinach_pancake",
            "result": "mc:griddle_spinach_pancake",
            "requiredLevel": 303,
            "ingredients": {
                    "mc:spinach_chopped": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_bell_pepper_skewer": {
            "name": "mc:griddle_bell_pepper_skewer",
            "result": "mc:griddle_bell_pepper_skewer",
            "requiredLevel": 304,
            "ingredients": {
                    "mc:bell_pepper_slice": 1,
                    "minecraft:stick": 1
            }
    },
    "griddle_cabbage_hash": {
            "name": "mc:griddle_cabbage_hash",
            "result": "mc:griddle_cabbage_hash",
            "requiredLevel": 304,
            "ingredients": {
                    "mc:cabbage_chopped": 1,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_carrot_sauce_finish": {
            "name": "mc:griddle_carrot_sauce_finish",
            "result": "mc:griddle_carrot_sauce_finish",
            "requiredLevel": 304,
            "ingredients": {
                    "minecraft:carrot": 2,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_eggplant_pancake": {
            "name": "mc:griddle_eggplant_pancake",
            "result": "mc:griddle_eggplant_pancake",
            "requiredLevel": 304,
            "ingredients": {
                    "mc:eggplant_slice": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_garlic_teppanyaki": {
            "name": "mc:griddle_garlic_teppanyaki",
            "result": "mc:griddle_garlic_teppanyaki",
            "requiredLevel": 304,
            "ingredients": {
                    "mc:garlic_mizin": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_ginger_okonomiyaki": {
            "name": "mc:griddle_ginger_okonomiyaki",
            "result": "mc:griddle_ginger_okonomiyaki",
            "requiredLevel": 304,
            "ingredients": {
                    "mc:grated_ginger": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_leek_yakisoba": {
            "name": "mc:griddle_leek_yakisoba",
            "result": "mc:griddle_leek_yakisoba",
            "requiredLevel": 304,
            "ingredients": {
                    "mc:leek_chopped": 1,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_onion_steak_plate": {
            "name": "mc:griddle_onion_steak_plate",
            "result": "mc:griddle_onion_steak_plate",
            "requiredLevel": 304,
            "ingredients": {
                    "mc:onion": 1,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_potato_festival_grill": {
            "name": "mc:griddle_potato_festival_grill",
            "result": "mc:griddle_potato_festival_grill",
            "requiredLevel": 304,
            "ingredients": {
                    "minecraft:potato": 2,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_spinach_griddle_toast": {
            "name": "mc:griddle_spinach_griddle_toast",
            "result": "mc:griddle_spinach_griddle_toast",
            "requiredLevel": 304,
            "ingredients": {
                    "mc:spinach_chopped": 1,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_bell_pepper_pancake": {
            "name": "mc:griddle_bell_pepper_pancake",
            "result": "mc:griddle_bell_pepper_pancake",
            "requiredLevel": 305,
            "ingredients": {
                    "mc:bell_pepper_slice": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_cabbage_steak_plate": {
            "name": "mc:griddle_cabbage_steak_plate",
            "result": "mc:griddle_cabbage_steak_plate",
            "requiredLevel": 305,
            "ingredients": {
                    "mc:cabbage_chopped": 1,
                    "mc:food_oil": 1,
                    "mc:pepper": 1
            }
    },
    "griddle_carrot_festival_grill": {
            "name": "mc:griddle_carrot_festival_grill",
            "result": "mc:griddle_carrot_festival_grill",
            "requiredLevel": 305,
            "ingredients": {
                    "minecraft:carrot": 2,
                    "mc:food_oil": 1,
                    "mc:flour": 1
            }
    },
    "griddle_chili_teppanyaki": {
            "name": "mc:griddle_chili_teppanyaki",
            "result": "mc:griddle_chili_teppanyaki",
            "requiredLevel": 305,
            "ingredients": {
                    "mc:chili_powder": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_eggplant_griddle_toast": {
            "name": "mc:griddle_eggplant_griddle_toast",
            "result": "mc:griddle_eggplant_griddle_toast",
            "requiredLevel": 305,
            "ingredients": {
                    "mc:eggplant_slice": 1,
                    "minecraft:bread": 1,
                    "mc:butter": 1
            }
    },
    "griddle_garlic_okonomiyaki": {
            "name": "mc:griddle_garlic_okonomiyaki",
            "result": "mc:griddle_garlic_okonomiyaki",
            "requiredLevel": 305,
            "ingredients": {
                    "mc:garlic_mizin": 1,
                    "mc:flour": 1,
                    "minecraft:egg": 1
            }
    },
    "griddle_ginger_yakisoba": {
            "name": "mc:griddle_ginger_yakisoba",
            "result": "mc:griddle_ginger_yakisoba",
            "requiredLevel": 305,
            "ingredients": {
                    "mc:grated_ginger": 1,
                    "mc:noodle": 1,
                    "mc:food_oil": 1
            }
    },
    "griddle_leek_skewer": {
            "name": "mc:griddle_leek_skewer",
            "result": "mc:griddle_leek_skewer",
            "requiredLevel": 305,
            "ingredients": {
                    "mc:leek_chopped": 1,
                    "minecraft:stick": 1
            }
    },
    "griddle_onion_sauce_finish": {
            "name": "mc:griddle_onion_sauce_finish",
            "result": "mc:griddle_onion_sauce_finish",
            "requiredLevel": 305,
            "ingredients": {
                    "mc:onion": 1,
                    "mc:syoyu": 1,
                    "minecraft:sugar": 1
            }
    },
    "griddle_spinach_hash": {
            "name": "mc:griddle_spinach_hash",
            "result": "mc:griddle_spinach_hash",
            "requiredLevel": 305,
            "ingredients": {
                    "mc:spinach_chopped": 1,
                    "minecraft:potato": 1,
                    "mc:food_oil": 1
            }
    }
    // Generated food expansion end
};
