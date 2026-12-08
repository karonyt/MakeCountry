export const OvenRecipes = {
    // 製茶 6: 低い温度でゆっくり乾かしきると、緑茶の茶葉(荒茶)ができる
    "green_tea_leaves": {
        name: "mc:green_tea_leaves",
        result: { id: "mc:green_tea_leaves", count: 4 },
        requiredLevel: 3,
        needTemp: [60, 80],
        baseActions: 8,
        ingredients: {
            "mc:shaped_tea_leaves": 1,
        },
        toppings: {},
        maxToppings: 0,
        baseMoney: 6,
        baseXp: 8
    },
    // 紅茶 1: 萎凋。ぬるい風で新芽をしおれさせ、水分を飛ばす
    "withered_tea_leaves": {
        name: "mc:withered_tea_leaves",
        result: "mc:withered_tea_leaves",
        requiredLevel: 4,
        needTemp: [20, 40],
        baseActions: 8,
        ingredients: {
            "mc:tea_shoot": 4,
        },
        toppings: {},
        maxToppings: 0,
        baseMoney: 3,
        baseXp: 4
    },
    // 紅茶 4: 高めの温度で乾かして発酵を止めると、紅茶の茶葉ができる
    "black_tea_leaves": {
        name: "mc:black_tea_leaves",
        result: { id: "mc:black_tea_leaves", count: 4 },
        requiredLevel: 5,
        needTemp: [90, 110],
        baseActions: 8,
        ingredients: {
            "mc:oxidized_tea_leaves": 1,
        },
        toppings: {},
        maxToppings: 0,
        baseMoney: 8,
        baseXp: 10
    },
    // 黒茶 2: 渥堆した葉を乾かすと、黒茶の茶葉ができる
    "dark_tea_leaves": {
        name: "mc:dark_tea_leaves",
        result: { id: "mc:dark_tea_leaves", count: 4 },
        requiredLevel: 10,
        needTemp: [60, 80],
        baseActions: 8,
        ingredients: {
            "mc:piled_tea_leaves": 1,
        },
        toppings: {},
        maxToppings: 0,
        baseMoney: 10,
        baseXp: 12
    },
    "dissolved_sugar": {
        name: "mc:dissolved_sugar",
        result: "mc:dissolved_sugar",
        requiredLevel: 1,
        needTemp: [100, 120],
        baseActions: 6,
        ingredients: {
            "minecraft:sugar": 1,
            "mc:water_cup": 1,
        },
        toppings: {},
        maxToppings: 0,
        baseMoney: 10,
        baseXp: 10
    },
    "canned_coffee": {
        name: "mc:canned_coffee",
        result: "mc:canned_coffee",
        requiredLevel: 1,
        needTemp: [150, 170],
        baseActions: 8,
        ingredients: {
            "mc:coffee_beans": 5,
            "mc:water_can": 1,
        },
        toppings: {},
        maxToppings: 0,
        baseMoney: 20,
        baseXp: 15
    },
    "bread": {
        name: "minecraft:bread",
        ingredients: {
            "mc:bread_material": 1,
            "mc:milk": 1,
            "mc:cheese": 1
        },
        toppings: {},
        needTemp: [150, 170],
        requiredLevel: 6,
        baseActions: 8,
        maxToppings: 0,
        result: {
            id: "minecraft:bread",
            count: 2
        },
        baseMoney: 40,
        baseXp: 15
    },
    // Food catalog start
    "kombu": {
        "name": "mc:kombu",
        "result": "mc:kombu",
        "requiredLevel": 59,
        "needTemp": [
            40,
            60
        ],
        "baseActions": 7,
        "ingredients": {
            "minecraft:kelp": 3
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 156.6,
        "baseXp": 104.4
    },
    "nori": {
        "name": "mc:nori",
        "result": {
            "id": "mc:nori",
            "count": 2
        },
        "requiredLevel": 68,
        "needTemp": [
            60,
            80
        ],
        "baseActions": 7,
        "ingredients": {
            "minecraft:kelp": 2
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 178.2,
        "baseXp": 118.8
    },
    "hijiki": {
        "name": "mc:hijiki",
        "result": "mc:hijiki",
        "requiredLevel": 95,
        "needTemp": [
            40,
            60
        ],
        "baseActions": 7,
        "ingredients": {
            "minecraft:seagrass": 3
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 243.0,
        "baseXp": 162.0
    },
    "niboshi": {
        "name": "mc:niboshi",
        "result": {
            "id": "mc:niboshi",
            "count": 3
        },
        "requiredLevel": 92,
        "needTemp": [
            50,
            70
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:sardine": 2
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 235.8,
        "baseXp": 157.2
    },
    "chikuwa": {
        "name": "mc:chikuwa",
        "result": {
            "id": "mc:chikuwa",
            "count": 2
        },
        "requiredLevel": 130,
        "needTemp": [
            150,
            180
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:fish_paste": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 327.0,
        "baseXp": 218.0
    },
    "roasted_chestnut": {
        "name": "mc:roasted_chestnut",
        "result": {
            "id": "mc:roasted_chestnut",
            "count": 2
        },
        "requiredLevel": 95,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 7,
        "ingredients": {
            "mc:chestnut": 2
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 243.0,
        "baseXp": 162.0
    },
    "sponge_cake": {
        "name": "mc:sponge_cake",
        "result": {
            "id": "mc:sponge_cake",
            "count": 2
        },
        "requiredLevel": 94,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:butter": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 240.6,
        "baseXp": 160.4
    },
    "tart_shell": {
        "name": "mc:tart_shell",
        "result": {
            "id": "mc:tart_shell",
            "count": 2
        },
        "requiredLevel": 137,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:flour": 2,
            "mc:butter": 1,
            "minecraft:sugar": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 343.8,
        "baseXp": 229.2
    },
    "choux_shell": {
        "name": "mc:choux_shell",
        "result": [
            {
                "id": "mc:choux_shell",
                "count": 4
            },
            {
                "id": "mc:cup",
                "count": 1
            }
        ],
        "requiredLevel": 67,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 2,
            "mc:water_cup": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 175.8,
        "baseXp": 117.2
    },
    "cone": {
        "name": "mc:cone",
        "result": {
            "id": "mc:cone",
            "count": 4
        },
        "requiredLevel": 88,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:sugar": 1,
            "minecraft:egg": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "naan": {
        "name": "mc:naan",
        "result": {
            "id": "mc:naan",
            "count": 2
        },
        "requiredLevel": 137,
        "needTemp": [
            210,
            230
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:flour": 2,
            "mc:yogurt": 1,
            "mc:baking_powder": 1,
            "mc:butter": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 343.8,
        "baseXp": 229.2
    },
    "saba_shioyaki": {
        "name": "mc:saba_shioyaki",
        "result": {
            "id": "mc:saba_shioyaki",
            "count": 2
        },
        "requiredLevel": 143,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:mackerel": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:daikon_grated": 1,
            "mc:lemon": 1
        },
        "maxToppings": 2,
        "baseMoney": 358.2,
        "baseXp": 238.8
    },
    "sanma_shioyaki": {
        "name": "mc:sanma_shioyaki",
        "result": "mc:sanma_shioyaki",
        "requiredLevel": 143,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:saury": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:daikon_grated": 1,
            "mc:yuzu": 1
        },
        "maxToppings": 2,
        "baseMoney": 358.2,
        "baseXp": 238.8
    },
    "sake_shioyaki": {
        "name": "mc:sake_shioyaki",
        "result": {
            "id": "mc:sake_shioyaki",
            "count": 2
        },
        "requiredLevel": 97,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:salmon_fillet": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:daikon_grated": 1
        },
        "maxToppings": 1,
        "baseMoney": 247.8,
        "baseXp": 165.2
    },
    "sawara_saikyoyaki": {
        "name": "mc:sawara_saikyoyaki",
        "result": {
            "id": "mc:sawara_saikyoyaki",
            "count": 2
        },
        "requiredLevel": 181,
        "needTemp": [
            180,
            210
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:spanish_mackerel": 1,
            "mc:sweet_miso": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:pickled_ginger": 1
        },
        "maxToppings": 1,
        "baseMoney": 449.4,
        "baseXp": 299.6
    },
    "hokke_hiraki": {
        "name": "mc:hokke_hiraki",
        "result": "mc:hokke_hiraki",
        "requiredLevel": 138,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:atka_mackerel": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:daikon_grated": 1
        },
        "maxToppings": 1,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "datemaki": {
        "name": "mc:datemaki",
        "result": {
            "id": "mc:datemaki",
            "count": 3
        },
        "requiredLevel": 160,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:egg": 2,
            "mc:fish_paste": 1,
            "minecraft:sugar": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 399.0,
        "baseXp": 266.0
    },
    "shokupan": {
        "name": "mc:shokupan",
        "result": {
            "id": "mc:shokupan",
            "count": 2
        },
        "requiredLevel": 11,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:bread_material": 2,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1
        },
        "toppings": {
            "minecraft:sugar": 1
        },
        "maxToppings": 1,
        "baseMoney": 41.4,
        "baseXp": 27.6
    },
    "circle_bread": {
        "name": "mc:circle_bread",
        "result": {
            "id": "mc:circle_bread",
            "count": 3
        },
        "requiredLevel": 88,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:bread_material": 1,
            "mc:butter": 1
        },
        "toppings": {
            "minecraft:egg": 1
        },
        "maxToppings": 1,
        "baseMoney": 226.2,
        "baseXp": 150.8
    },
    "francepan": {
        "name": "mc:francepan",
        "result": {
            "id": "mc:francepan",
            "count": 2
        },
        "requiredLevel": 130,
        "needTemp": [
            210,
            230
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:flour": 2,
            "mc:yeast": 1,
            "mc:salt": 1
        },
        "toppings": {
            "minecraft:water_bucket": 1
        },
        "maxToppings": 1,
        "baseMoney": 327.0,
        "baseXp": 218.0
    },
    "croissant": {
        "name": "mc:croissant",
        "result": {
            "id": "mc:croissant",
            "count": 3
        },
        "requiredLevel": 103,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:bread_material": 1,
            "mc:butter": 2
        },
        "toppings": {
            "minecraft:egg": 1
        },
        "maxToppings": 1,
        "baseMoney": 262.2,
        "baseXp": 174.8
    },
    "focaccia": {
        "name": "mc:focaccia",
        "result": {
            "id": "mc:focaccia",
            "count": 2
        },
        "requiredLevel": 130,
        "needTemp": [
            200,
            220
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:bread_material": 1,
            "mc:ovlive_oil": 1,
            "mc:salt": 1
        },
        "toppings": {
            "mc:basil": 1
        },
        "maxToppings": 1,
        "baseMoney": 327.0,
        "baseXp": 218.0
    },
    "melon_bread": {
        "name": "mc:melon_bread",
        "result": {
            "id": "mc:melon_bread",
            "count": 2
        },
        "requiredLevel": 122,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:bread_material": 1,
            "mc:cookie_dough": 1
        },
        "toppings": {
            "minecraft:sugar": 1
        },
        "maxToppings": 1,
        "baseMoney": 307.8,
        "baseXp": 205.2
    },
    "anpan": {
        "name": "mc:anpan",
        "result": {
            "id": "mc:anpan",
            "count": 2
        },
        "requiredLevel": 111,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:bread_material": 1,
            "mc:anko": 1
        },
        "toppings": {
            "mc:roasted_sesame": 1
        },
        "maxToppings": 1,
        "baseMoney": 281.4,
        "baseXp": 187.6
    },
    "apple_pie": {
        "name": "mc:apple_pie",
        "result": {
            "id": "mc:apple_pie",
            "count": 4
        },
        "requiredLevel": 168,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 2,
            "mc:apple_compote": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cinnamon_powder": 1,
            "minecraft:egg": 1
        },
        "maxToppings": 2,
        "baseMoney": 418.2,
        "baseXp": 278.8
    },
    "pizza": {
        "name": "mc:pizza",
        "result": "mc:pizza",
        "requiredLevel": 271,
        "needTemp": [
            210,
            230
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:sausage": 1,
            "mc:bell_pepper_slice": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:mushroom_slice": 1
        },
        "maxToppings": 1,
        "baseMoney": 665.4,
        "baseXp": 443.6
    },
    "margherita_pizza": {
        "name": "mc:margherita_pizza",
        "result": "mc:margherita_pizza",
        "requiredLevel": 207,
        "needTemp": [
            210,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:mozzarella": 1,
            "mc:basil": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:ovlive_oil": 1
        },
        "maxToppings": 1,
        "baseMoney": 511.8,
        "baseXp": 341.2
    },
    "hawaiian_pizza": {
        "name": "mc:hawaiian_pizza",
        "result": "mc:hawaiian_pizza",
        "requiredLevel": 228,
        "needTemp": [
            210,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:ham": 1,
            "mc:pineapple_cut": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:pepper": 1
        },
        "maxToppings": 1,
        "baseMoney": 562.2,
        "baseXp": 374.8
    },
    "meatlovers_pizza": {
        "name": "mc:meatlovers_pizza",
        "result": "mc:meatlovers_pizza",
        "requiredLevel": 280,
        "needTemp": [
            210,
            230
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:sausage": 1,
            "mc:bacon": 1,
            "mc:ham": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:mixed_minced": 1
        },
        "maxToppings": 1,
        "baseMoney": 687.0,
        "baseXp": 458.0
    },
    "vegetable_pizza": {
        "name": "mc:vegetable_pizza",
        "result": "mc:vegetable_pizza",
        "requiredLevel": 246,
        "needTemp": [
            210,
            230
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:bell_pepper_slice": 1,
            "mc:tomato_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:zucchini_slice": 1,
            "mc:ovlive": 1
        },
        "maxToppings": 2,
        "baseMoney": 605.4,
        "baseXp": 403.6
    },
    "gratin": {
        "name": "mc:gratin",
        "result": "mc:gratin",
        "requiredLevel": 195,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:macaroni": 1,
            "mc:bechamel": 1,
            "mc:chicken_breast": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:breadcrumbs": 1,
            "mc:onion_slice": 1
        },
        "maxToppings": 2,
        "baseMoney": 483.0,
        "baseXp": 322.0
    },
    "zucchini_gratin": {
        "name": "mc:zucchini_gratin",
        "result": "mc:zucchini_gratin",
        "requiredLevel": 156,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:zucchini_slice": 2,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:breadcrumbs": 1,
            "mc:tomato_slice": 1
        },
        "maxToppings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "roasted_pork_fillet": {
        "name": "mc:roasted_pork_fillet",
        "result": {
            "id": "mc:roasted_pork_fillet",
            "count": 3
        },
        "requiredLevel": 165,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "mc:syoyu": 1,
            "minecraft:honey_bottle": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:grated_ginger": 1,
            "mc:green_onion": 1
        },
        "maxToppings": 2,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "peanut_cookie": {
        "name": "mc:peanut_cookie",
        "result": {
            "id": "mc:peanut_cookie",
            "count": 4
        },
        "requiredLevel": 105,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:peanut_butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:peanut": 1
        },
        "maxToppings": 1,
        "baseMoney": 267.0,
        "baseXp": 178.0
    },
    "bbq_ribs": {
        "name": "mc:bbq_ribs",
        "result": "mc:bbq_ribs",
        "requiredLevel": 224,
        "needTemp": [
            140,
            170
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pork_boned_rib": 2,
            "mc:bbq_sauce": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:honey_mustard": 1,
            "mc:coleslaw": 1
        },
        "maxToppings": 2,
        "baseMoney": 552.6,
        "baseXp": 368.4
    },
    "pulled_pork": {
        "name": "mc:pulled_pork",
        "result": {
            "id": "mc:pulled_pork",
            "count": 3
        },
        "requiredLevel": 178,
        "needTemp": [
            120,
            150
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pork_shoulder_loin": 2,
            "mc:bbq_sauce": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:chili_powder": 1
        },
        "maxToppings": 1,
        "baseMoney": 442.2,
        "baseXp": 294.8
    },
    "meatloaf": {
        "name": "mc:meatloaf",
        "result": {
            "id": "mc:meatloaf",
            "count": 3
        },
        "requiredLevel": 226,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:hamburger_patty": 2,
            "mc:tomato_catsup": 1,
            "mc:onion_mizin": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:boiled_egg": 1,
            "mc:carrot_julienne": 1
        },
        "maxToppings": 2,
        "baseMoney": 557.4,
        "baseXp": 371.6
    },
    "mac_and_cheese": {
        "name": "mc:mac_and_cheese",
        "result": {
            "id": "mc:mac_and_cheese",
            "count": 2
        },
        "requiredLevel": 177,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:macaroni": 1,
            "mc:cheese": 2,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:breadcrumbs": 1
        },
        "maxToppings": 1,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "baked_beans": {
        "name": "mc:baked_beans",
        "result": {
            "id": "mc:baked_beans",
            "count": 3
        },
        "requiredLevel": 161,
        "needTemp": [
            150,
            170
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:soybeans": 2,
            "mc:tomato_sauce": 1,
            "mc:brown_sugar": 1,
            "mc:bacon": 1,
            "minecraft:bowl": 1
        },
        "toppings": {
            "mc:onion_mizin": 1
        },
        "maxToppings": 1,
        "baseMoney": 401.4,
        "baseXp": 267.6
    },
    "cornbread": {
        "name": "mc:cornbread",
        "result": {
            "id": "mc:cornbread",
            "count": 4
        },
        "requiredLevel": 181,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cornmeal": 1,
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:milk_bucket": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "minecraft:honey_bottle": 1
        },
        "maxToppings": 1,
        "baseMoney": 449.4,
        "baseXp": 299.6
    },
    "nachos": {
        "name": "mc:nachos",
        "result": {
            "id": "mc:nachos",
            "count": 2
        },
        "requiredLevel": 194,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tortilla_chips": 1,
            "mc:cheese": 1,
            "mc:salsa": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:chili_pepper": 1,
            "mc:avocado_slice": 1,
            "mc:sour_cream": 1
        },
        "maxToppings": 3,
        "baseMoney": 480.6,
        "baseXp": 320.4
    },
    "biscuits_gravy": {
        "name": "mc:biscuits_gravy",
        "result": {
            "id": "mc:biscuits_gravy",
            "count": 2
        },
        "requiredLevel": 235,
        "needTemp": [
            200,
            220
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "mc:gravy": 1,
            "mc:sausage": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 579.0,
        "baseXp": 386.0
    },
    "tai_saikyo": {
        "name": "mc:tai_saikyo",
        "result": {
            "id": "mc:tai_saikyo",
            "count": 2
        },
        "requiredLevel": 182,
        "needTemp": [
            180,
            210
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tai": 1,
            "mc:sweet_miso": 1,
            "mc:mirin": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:pickled_ginger": 1
        },
        "maxToppings": 1,
        "baseMoney": 451.8,
        "baseXp": 301.2
    },
    "tai_foil_yaki": {
        "name": "mc:tai_foil_yaki",
        "result": "mc:tai_foil_yaki",
        "requiredLevel": 185,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tai": 1,
            "mc:butter": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:lemon": 1,
            "mc:ponzu": 1
        },
        "maxToppings": 2,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "buri_kasuzuke": {
        "name": "mc:buri_kasuzuke",
        "result": {
            "id": "mc:buri_kasuzuke",
            "count": 2
        },
        "requiredLevel": 162,
        "needTemp": [
            180,
            210
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:buri": 1,
            "mc:sake_lees": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:pickled_ginger": 1
        },
        "maxToppings": 1,
        "baseMoney": 403.8,
        "baseXp": 269.2
    },
    "flounder_foil_yaki": {
        "name": "mc:flounder_foil_yaki",
        "result": "mc:flounder_foil_yaki",
        "requiredLevel": 185,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flounder": 1,
            "mc:butter": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:lemon": 1,
            "mc:ponzu": 1
        },
        "maxToppings": 2,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "spanish_mackerel_foil_yaki": {
        "name": "mc:spanish_mackerel_foil_yaki",
        "result": "mc:spanish_mackerel_foil_yaki",
        "requiredLevel": 185,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spanish_mackerel": 1,
            "mc:butter": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:lemon": 1,
            "mc:ponzu": 1
        },
        "maxToppings": 2,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "sea_bass_foil_yaki": {
        "name": "mc:sea_bass_foil_yaki",
        "result": "mc:sea_bass_foil_yaki",
        "requiredLevel": 185,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sea_bass": 1,
            "mc:butter": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:lemon": 1,
            "mc:ponzu": 1
        },
        "maxToppings": 2,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "rainbow_trout_foil_yaki": {
        "name": "mc:rainbow_trout_foil_yaki",
        "result": "mc:rainbow_trout_foil_yaki",
        "requiredLevel": 185,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:rainbow_trout": 1,
            "mc:butter": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:lemon": 1,
            "mc:ponzu": 1
        },
        "maxToppings": 2,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "cherry_salmon_kasuzuke": {
        "name": "mc:cherry_salmon_kasuzuke",
        "result": {
            "id": "mc:cherry_salmon_kasuzuke",
            "count": 2
        },
        "requiredLevel": 162,
        "needTemp": [
            180,
            210
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cherry_salmon": 1,
            "mc:sake_lees": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:pickled_ginger": 1
        },
        "maxToppings": 1,
        "baseMoney": 403.8,
        "baseXp": 269.2
    },
    "cherry_salmon_foil_yaki": {
        "name": "mc:cherry_salmon_foil_yaki",
        "result": "mc:cherry_salmon_foil_yaki",
        "requiredLevel": 185,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cherry_salmon": 1,
            "mc:butter": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:lemon": 1,
            "mc:ponzu": 1
        },
        "maxToppings": 2,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "cherry_salmon_gratin": {
        "name": "mc:cherry_salmon_gratin",
        "result": "mc:cherry_salmon_gratin",
        "requiredLevel": 174,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cherry_salmon": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:onion_slice": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "pollock_foil_yaki": {
        "name": "mc:pollock_foil_yaki",
        "result": "mc:pollock_foil_yaki",
        "requiredLevel": 185,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pollock": 1,
            "mc:butter": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:lemon": 1,
            "mc:ponzu": 1
        },
        "maxToppings": 2,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "pollock_gratin": {
        "name": "mc:pollock_gratin",
        "result": "mc:pollock_gratin",
        "requiredLevel": 174,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pollock": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:onion_slice": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "shrimp_gratin": {
        "name": "mc:shrimp_gratin",
        "result": "mc:shrimp_gratin",
        "requiredLevel": 174,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shrimp": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:onion_slice": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "shrimp_foil_yaki": {
        "name": "mc:shrimp_foil_yaki",
        "result": "mc:shrimp_foil_yaki",
        "requiredLevel": 185,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:shrimp": 1,
            "mc:butter": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:lemon": 1,
            "mc:ponzu": 1
        },
        "maxToppings": 2,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "crab_gratin": {
        "name": "mc:crab_gratin",
        "result": "mc:crab_gratin",
        "requiredLevel": 174,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:crab": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:onion_slice": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "lobster_thermidor": {
        "name": "mc:lobster_thermidor",
        "result": "mc:lobster_thermidor",
        "requiredLevel": 280,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:lobster": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:mustard": 1,
            "mc:white_wine": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:parsley": 1
        },
        "maxToppings": 1,
        "baseMoney": 687.0,
        "baseXp": 458.0
    },
    "clam_gratin": {
        "name": "mc:clam_gratin",
        "result": "mc:clam_gratin",
        "requiredLevel": 174,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:clam": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:onion_slice": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "oyster_gratin": {
        "name": "mc:oyster_gratin",
        "result": "mc:oyster_gratin",
        "requiredLevel": 174,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:oyster": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:onion_slice": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "scallop_gratin": {
        "name": "mc:scallop_gratin",
        "result": "mc:scallop_gratin",
        "requiredLevel": 174,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:scallop": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:onion_slice": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "scallop_foil_yaki": {
        "name": "mc:scallop_foil_yaki",
        "result": "mc:scallop_foil_yaki",
        "requiredLevel": 185,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:scallop": 1,
            "mc:butter": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:lemon": 1,
            "mc:ponzu": 1
        },
        "maxToppings": 2,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "sea_urchin_gratin": {
        "name": "mc:sea_urchin_gratin",
        "result": "mc:sea_urchin_gratin",
        "requiredLevel": 174,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sea_urchin": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:onion_slice": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "mahi_mahi_foil_yaki": {
        "name": "mc:mahi_mahi_foil_yaki",
        "result": "mc:mahi_mahi_foil_yaki",
        "requiredLevel": 185,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:mahi_mahi": 1,
            "mc:butter": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:lemon": 1,
            "mc:ponzu": 1
        },
        "maxToppings": 2,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "tilapia_foil_yaki": {
        "name": "mc:tilapia_foil_yaki",
        "result": "mc:tilapia_foil_yaki",
        "requiredLevel": 185,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tilapia": 1,
            "mc:butter": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:lemon": 1,
            "mc:ponzu": 1
        },
        "maxToppings": 2,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "mussel_gratin": {
        "name": "mc:mussel_gratin",
        "result": "mc:mussel_gratin",
        "requiredLevel": 174,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:mussel": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:onion_slice": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "haddock_foil_yaki": {
        "name": "mc:haddock_foil_yaki",
        "result": "mc:haddock_foil_yaki",
        "requiredLevel": 185,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:haddock": 1,
            "mc:butter": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:lemon": 1,
            "mc:ponzu": 1
        },
        "maxToppings": 2,
        "baseMoney": 459.0,
        "baseXp": 306.0
    },
    "haddock_gratin": {
        "name": "mc:haddock_gratin",
        "result": "mc:haddock_gratin",
        "requiredLevel": 174,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:haddock": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:onion_slice": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 432.6,
        "baseXp": 288.4
    },
    "barracuda_kasuzuke": {
        "name": "mc:barracuda_kasuzuke",
        "result": {
            "id": "mc:barracuda_kasuzuke",
            "count": 2
        },
        "requiredLevel": 162,
        "needTemp": [
            180,
            210
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:barracuda": 1,
            "mc:sake_lees": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:pickled_ginger": 1
        },
        "maxToppings": 1,
        "baseMoney": 403.8,
        "baseXp": 269.2
    },
    "veg_onion_gratin": {
        "name": "mc:veg_onion_gratin",
        "result": "mc:veg_onion_gratin",
        "requiredLevel": 156,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:onion": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "veg_onion_quiche": {
        "name": "mc:veg_onion_quiche",
        "result": {
            "id": "mc:veg_onion_quiche",
            "count": 2
        },
        "requiredLevel": 190,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:onion": 1,
            "mc:pie_dough": 1,
            "mc:egg_beaten": 1,
            "mc:fresh_cream": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1
        },
        "maxToppings": 1,
        "baseMoney": 471.0,
        "baseXp": 314.0
    },
    "veg_tomato_roasted": {
        "name": "mc:veg_tomato_roasted",
        "result": {
            "id": "mc:veg_tomato_roasted",
            "count": 2
        },
        "requiredLevel": 132,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tomato": 1,
            "mc:ovlive_oil": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:garlic": 1
        },
        "maxToppings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "veg_tomato_quiche": {
        "name": "mc:veg_tomato_quiche",
        "result": {
            "id": "mc:veg_tomato_quiche",
            "count": 2
        },
        "requiredLevel": 190,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tomato": 1,
            "mc:pie_dough": 1,
            "mc:egg_beaten": 1,
            "mc:fresh_cream": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1
        },
        "maxToppings": 1,
        "baseMoney": 471.0,
        "baseXp": 314.0
    },
    "veg_potato_roasted": {
        "name": "mc:veg_potato_roasted",
        "result": {
            "id": "mc:veg_potato_roasted",
            "count": 2
        },
        "requiredLevel": 132,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:ovlive_oil": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:garlic": 1
        },
        "maxToppings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "veg_potato_gratin": {
        "name": "mc:veg_potato_gratin",
        "result": "mc:veg_potato_gratin",
        "requiredLevel": 156,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "veg_potato_jaga_butter": {
        "name": "mc:veg_potato_jaga_butter",
        "result": "mc:veg_potato_jaga_butter",
        "requiredLevel": 125,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:potato": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 315.0,
        "baseXp": 210.0
    },
    "veg_carrot_roasted": {
        "name": "mc:veg_carrot_roasted",
        "result": {
            "id": "mc:veg_carrot_roasted",
            "count": 2
        },
        "requiredLevel": 132,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:carrot": 1,
            "mc:ovlive_oil": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:garlic": 1
        },
        "maxToppings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "veg_eggplant_gratin": {
        "name": "mc:veg_eggplant_gratin",
        "result": "mc:veg_eggplant_gratin",
        "requiredLevel": 156,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:eggplant": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "veg_spinach_gratin": {
        "name": "mc:veg_spinach_gratin",
        "result": "mc:veg_spinach_gratin",
        "requiredLevel": 156,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:spinach": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "veg_spinach_quiche": {
        "name": "mc:veg_spinach_quiche",
        "result": {
            "id": "mc:veg_spinach_quiche",
            "count": 2
        },
        "requiredLevel": 190,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:spinach": 1,
            "mc:pie_dough": 1,
            "mc:egg_beaten": 1,
            "mc:fresh_cream": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1
        },
        "maxToppings": 1,
        "baseMoney": 471.0,
        "baseXp": 314.0
    },
    "veg_pumpkin_gratin": {
        "name": "mc:veg_pumpkin_gratin",
        "result": "mc:veg_pumpkin_gratin",
        "requiredLevel": 156,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:pumpkin": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "veg_pumpkin_roasted": {
        "name": "mc:veg_pumpkin_roasted",
        "result": {
            "id": "mc:veg_pumpkin_roasted",
            "count": 2
        },
        "requiredLevel": 132,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:pumpkin": 1,
            "mc:ovlive_oil": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:garlic": 1
        },
        "maxToppings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "veg_leek_gratin": {
        "name": "mc:veg_leek_gratin",
        "result": "mc:veg_leek_gratin",
        "requiredLevel": 156,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:leek": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "veg_leek_quiche": {
        "name": "mc:veg_leek_quiche",
        "result": {
            "id": "mc:veg_leek_quiche",
            "count": 2
        },
        "requiredLevel": 190,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:leek": 1,
            "mc:pie_dough": 1,
            "mc:egg_beaten": 1,
            "mc:fresh_cream": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1
        },
        "maxToppings": 1,
        "baseMoney": 471.0,
        "baseXp": 314.0
    },
    "veg_asparagus_roasted": {
        "name": "mc:veg_asparagus_roasted",
        "result": {
            "id": "mc:veg_asparagus_roasted",
            "count": 2
        },
        "requiredLevel": 132,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:asparagus": 1,
            "mc:ovlive_oil": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:garlic": 1
        },
        "maxToppings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "veg_asparagus_quiche": {
        "name": "mc:veg_asparagus_quiche",
        "result": {
            "id": "mc:veg_asparagus_quiche",
            "count": 2
        },
        "requiredLevel": 190,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:asparagus": 1,
            "mc:pie_dough": 1,
            "mc:egg_beaten": 1,
            "mc:fresh_cream": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1
        },
        "maxToppings": 1,
        "baseMoney": 471.0,
        "baseXp": 314.0
    },
    "veg_zucchini_roasted": {
        "name": "mc:veg_zucchini_roasted",
        "result": {
            "id": "mc:veg_zucchini_roasted",
            "count": 2
        },
        "requiredLevel": 132,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:zucchini": 1,
            "mc:ovlive_oil": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:garlic": 1
        },
        "maxToppings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "veg_zucchini_quiche": {
        "name": "mc:veg_zucchini_quiche",
        "result": {
            "id": "mc:veg_zucchini_quiche",
            "count": 2
        },
        "requiredLevel": 190,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:zucchini": 1,
            "mc:pie_dough": 1,
            "mc:egg_beaten": 1,
            "mc:fresh_cream": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1
        },
        "maxToppings": 1,
        "baseMoney": 471.0,
        "baseXp": 314.0
    },
    "veg_broccoli_gratin": {
        "name": "mc:veg_broccoli_gratin",
        "result": "mc:veg_broccoli_gratin",
        "requiredLevel": 156,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:broccoli": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "veg_broccoli_roasted": {
        "name": "mc:veg_broccoli_roasted",
        "result": {
            "id": "mc:veg_broccoli_roasted",
            "count": 2
        },
        "requiredLevel": 132,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:broccoli": 1,
            "mc:ovlive_oil": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:garlic": 1
        },
        "maxToppings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "veg_broccoli_quiche": {
        "name": "mc:veg_broccoli_quiche",
        "result": {
            "id": "mc:veg_broccoli_quiche",
            "count": 2
        },
        "requiredLevel": 190,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:broccoli": 1,
            "mc:pie_dough": 1,
            "mc:egg_beaten": 1,
            "mc:fresh_cream": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1
        },
        "maxToppings": 1,
        "baseMoney": 471.0,
        "baseXp": 314.0
    },
    "veg_cauliflower_roasted": {
        "name": "mc:veg_cauliflower_roasted",
        "result": {
            "id": "mc:veg_cauliflower_roasted",
            "count": 2
        },
        "requiredLevel": 132,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cauliflower": 1,
            "mc:ovlive_oil": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:garlic": 1
        },
        "maxToppings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "veg_cauliflower_gratin": {
        "name": "mc:veg_cauliflower_gratin",
        "result": "mc:veg_cauliflower_gratin",
        "requiredLevel": 156,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cauliflower": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "veg_paprika_roasted": {
        "name": "mc:veg_paprika_roasted",
        "result": {
            "id": "mc:veg_paprika_roasted",
            "count": 2
        },
        "requiredLevel": 132,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:paprika": 1,
            "mc:ovlive_oil": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:garlic": 1
        },
        "maxToppings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "veg_turnip_roasted": {
        "name": "mc:veg_turnip_roasted",
        "result": {
            "id": "mc:veg_turnip_roasted",
            "count": 2
        },
        "requiredLevel": 132,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:turnip": 1,
            "mc:ovlive_oil": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:garlic": 1
        },
        "maxToppings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "veg_sweet_potato_roasted": {
        "name": "mc:veg_sweet_potato_roasted",
        "result": {
            "id": "mc:veg_sweet_potato_roasted",
            "count": 2
        },
        "requiredLevel": 132,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sweet_potato": 1,
            "mc:ovlive_oil": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:garlic": 1
        },
        "maxToppings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "veg_mushroom_roasted": {
        "name": "mc:veg_mushroom_roasted",
        "result": {
            "id": "mc:veg_mushroom_roasted",
            "count": 2
        },
        "requiredLevel": 132,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:brown_mushroom": 1,
            "mc:ovlive_oil": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:garlic": 1
        },
        "maxToppings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "veg_mushroom_gratin": {
        "name": "mc:veg_mushroom_gratin",
        "result": "mc:veg_mushroom_gratin",
        "requiredLevel": 156,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:brown_mushroom": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "veg_mushroom_quiche": {
        "name": "mc:veg_mushroom_quiche",
        "result": {
            "id": "mc:veg_mushroom_quiche",
            "count": 2
        },
        "requiredLevel": 190,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:brown_mushroom": 1,
            "mc:pie_dough": 1,
            "mc:egg_beaten": 1,
            "mc:fresh_cream": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1
        },
        "maxToppings": 1,
        "baseMoney": 471.0,
        "baseXp": 314.0
    },
    "veg_garlic_roasted": {
        "name": "mc:veg_garlic_roasted",
        "result": {
            "id": "mc:veg_garlic_roasted",
            "count": 2
        },
        "requiredLevel": 126,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 317.4,
        "baseXp": 211.6
    },
    "veg_beet_roasted": {
        "name": "mc:veg_beet_roasted",
        "result": {
            "id": "mc:veg_beet_roasted",
            "count": 2
        },
        "requiredLevel": 132,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:beetroot": 1,
            "mc:ovlive_oil": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:garlic": 1
        },
        "maxToppings": 1,
        "baseMoney": 331.8,
        "baseXp": 221.2
    },
    "veg_avocado_gratin": {
        "name": "mc:veg_avocado_gratin",
        "result": "mc:veg_avocado_gratin",
        "requiredLevel": 156,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:avocado": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:bacon": 1,
            "mc:breadcrumbs": 1
        },
        "maxToppings": 2,
        "baseMoney": 389.4,
        "baseXp": 259.6
    },
    "fruit_strawberry_jam_toast": {
        "name": "mc:fruit_strawberry_jam_toast",
        "result": "mc:fruit_strawberry_jam_toast",
        "requiredLevel": 133,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:straw_berry": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:butter": 1
        },
        "maxToppings": 1,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "fruit_strawberry_tart": {
        "name": "mc:fruit_strawberry_tart",
        "result": {
            "id": "mc:fruit_strawberry_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:straw_berry": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_strawberry_roll_cake": {
        "name": "mc:fruit_strawberry_roll_cake",
        "result": {
            "id": "mc:fruit_strawberry_roll_cake",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:straw_berry": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "fruit_strawberry_cheesecake": {
        "name": "mc:fruit_strawberry_cheesecake",
        "result": {
            "id": "mc:fruit_strawberry_cheesecake",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "mc:straw_berry": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "fruit_strawberry_muffin": {
        "name": "mc:fruit_strawberry_muffin",
        "result": {
            "id": "mc:fruit_strawberry_muffin",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:straw_berry": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "fruit_strawberry_pie": {
        "name": "mc:fruit_strawberry_pie",
        "result": {
            "id": "mc:fruit_strawberry_pie",
            "count": 4
        },
        "requiredLevel": 170,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:straw_berry": 2,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cinnamon_powder": 1
        },
        "maxToppings": 1,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "fruit_mikan_tart": {
        "name": "mc:fruit_mikan_tart",
        "result": {
            "id": "mc:fruit_mikan_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:mikan": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_mikan_jam_toast": {
        "name": "mc:fruit_mikan_jam_toast",
        "result": "mc:fruit_mikan_jam_toast",
        "requiredLevel": 133,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:mikan": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:butter": 1
        },
        "maxToppings": 1,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "fruit_mikan_cheesecake": {
        "name": "mc:fruit_mikan_cheesecake",
        "result": {
            "id": "mc:fruit_mikan_cheesecake",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "mc:mikan": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "fruit_mikan_roll_cake": {
        "name": "mc:fruit_mikan_roll_cake",
        "result": {
            "id": "mc:fruit_mikan_roll_cake",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:mikan": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "fruit_pineapple_tart": {
        "name": "mc:fruit_pineapple_tart",
        "result": {
            "id": "mc:fruit_pineapple_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:pineapple": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_pineapple_pie": {
        "name": "mc:fruit_pineapple_pie",
        "result": {
            "id": "mc:fruit_pineapple_pie",
            "count": 4
        },
        "requiredLevel": 170,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:pineapple": 2,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cinnamon_powder": 1
        },
        "maxToppings": 1,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "fruit_pineapple_cheesecake": {
        "name": "mc:fruit_pineapple_cheesecake",
        "result": {
            "id": "mc:fruit_pineapple_cheesecake",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "mc:pineapple": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "fruit_apple_tart": {
        "name": "mc:fruit_apple_tart",
        "result": {
            "id": "mc:fruit_apple_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "minecraft:apple": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_apple_muffin": {
        "name": "mc:fruit_apple_muffin",
        "result": {
            "id": "mc:fruit_apple_muffin",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:apple": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "fruit_apple_jam_toast": {
        "name": "mc:fruit_apple_jam_toast",
        "result": "mc:fruit_apple_jam_toast",
        "requiredLevel": 133,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:shokupan": 1,
            "minecraft:apple": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:butter": 1
        },
        "maxToppings": 1,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "fruit_apple_cheesecake": {
        "name": "mc:fruit_apple_cheesecake",
        "result": {
            "id": "mc:fruit_apple_cheesecake",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:apple": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "fruit_apple_roll_cake": {
        "name": "mc:fruit_apple_roll_cake",
        "result": {
            "id": "mc:fruit_apple_roll_cake",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:apple": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "fruit_melon_roll_cake": {
        "name": "mc:fruit_melon_roll_cake",
        "result": {
            "id": "mc:fruit_melon_roll_cake",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:melon_slice": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "fruit_melon_tart": {
        "name": "mc:fruit_melon_tart",
        "result": {
            "id": "mc:fruit_melon_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "minecraft:melon_slice": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_lemon_tart": {
        "name": "mc:fruit_lemon_tart",
        "result": {
            "id": "mc:fruit_lemon_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:lemon": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_lemon_pie": {
        "name": "mc:fruit_lemon_pie",
        "result": {
            "id": "mc:fruit_lemon_pie",
            "count": 4
        },
        "requiredLevel": 170,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:lemon": 2,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cinnamon_powder": 1
        },
        "maxToppings": 1,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "fruit_lemon_cheesecake": {
        "name": "mc:fruit_lemon_cheesecake",
        "result": {
            "id": "mc:fruit_lemon_cheesecake",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "mc:lemon": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "fruit_lemon_muffin": {
        "name": "mc:fruit_lemon_muffin",
        "result": {
            "id": "mc:fruit_lemon_muffin",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:lemon": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "fruit_lemon_roll_cake": {
        "name": "mc:fruit_lemon_roll_cake",
        "result": {
            "id": "mc:fruit_lemon_roll_cake",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:lemon": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "fruit_lime_pie": {
        "name": "mc:fruit_lime_pie",
        "result": {
            "id": "mc:fruit_lime_pie",
            "count": 4
        },
        "requiredLevel": 170,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:lime": 2,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cinnamon_powder": 1
        },
        "maxToppings": 1,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "fruit_lime_cheesecake": {
        "name": "mc:fruit_lime_cheesecake",
        "result": {
            "id": "mc:fruit_lime_cheesecake",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "mc:lime": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "fruit_lime_tart": {
        "name": "mc:fruit_lime_tart",
        "result": {
            "id": "mc:fruit_lime_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:lime": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_yuzu_tart": {
        "name": "mc:fruit_yuzu_tart",
        "result": {
            "id": "mc:fruit_yuzu_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:yuzu": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_yuzu_muffin": {
        "name": "mc:fruit_yuzu_muffin",
        "result": {
            "id": "mc:fruit_yuzu_muffin",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:yuzu": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "fruit_peach_tart": {
        "name": "mc:fruit_peach_tart",
        "result": {
            "id": "mc:fruit_peach_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:peach": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_peach_roll_cake": {
        "name": "mc:fruit_peach_roll_cake",
        "result": {
            "id": "mc:fruit_peach_roll_cake",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:peach": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "fruit_peach_pie": {
        "name": "mc:fruit_peach_pie",
        "result": {
            "id": "mc:fruit_peach_pie",
            "count": 4
        },
        "requiredLevel": 170,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:peach": 2,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cinnamon_powder": 1
        },
        "maxToppings": 1,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "fruit_peach_cheesecake": {
        "name": "mc:fruit_peach_cheesecake",
        "result": {
            "id": "mc:fruit_peach_cheesecake",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "mc:peach": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "fruit_grape_tart": {
        "name": "mc:fruit_grape_tart",
        "result": {
            "id": "mc:fruit_grape_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:grape": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_grape_cheesecake": {
        "name": "mc:fruit_grape_cheesecake",
        "result": {
            "id": "mc:fruit_grape_cheesecake",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "mc:grape": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "fruit_grape_muffin": {
        "name": "mc:fruit_grape_muffin",
        "result": {
            "id": "mc:fruit_grape_muffin",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:grape": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "fruit_banana_muffin": {
        "name": "mc:fruit_banana_muffin",
        "result": {
            "id": "mc:fruit_banana_muffin",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:banana": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "fruit_banana_pie": {
        "name": "mc:fruit_banana_pie",
        "result": {
            "id": "mc:fruit_banana_pie",
            "count": 4
        },
        "requiredLevel": 170,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:banana": 2,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cinnamon_powder": 1
        },
        "maxToppings": 1,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "fruit_banana_roll_cake": {
        "name": "mc:fruit_banana_roll_cake",
        "result": {
            "id": "mc:fruit_banana_roll_cake",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:banana": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "fruit_banana_tart": {
        "name": "mc:fruit_banana_tart",
        "result": {
            "id": "mc:fruit_banana_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:banana": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_banana_cheesecake": {
        "name": "mc:fruit_banana_cheesecake",
        "result": {
            "id": "mc:fruit_banana_cheesecake",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "mc:banana": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "fruit_coconut_pie": {
        "name": "mc:fruit_coconut_pie",
        "result": {
            "id": "mc:fruit_coconut_pie",
            "count": 4
        },
        "requiredLevel": 170,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:coconut": 2,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cinnamon_powder": 1
        },
        "maxToppings": 1,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "fruit_coconut_tart": {
        "name": "mc:fruit_coconut_tart",
        "result": {
            "id": "mc:fruit_coconut_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:coconut": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_coconut_muffin": {
        "name": "mc:fruit_coconut_muffin",
        "result": {
            "id": "mc:fruit_coconut_muffin",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:coconut": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "fruit_coconut_cheesecake": {
        "name": "mc:fruit_coconut_cheesecake",
        "result": {
            "id": "mc:fruit_coconut_cheesecake",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "mc:coconut": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "fruit_mango_tart": {
        "name": "mc:fruit_mango_tart",
        "result": {
            "id": "mc:fruit_mango_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:mango": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_mango_cheesecake": {
        "name": "mc:fruit_mango_cheesecake",
        "result": {
            "id": "mc:fruit_mango_cheesecake",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "mc:mango": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "fruit_mango_roll_cake": {
        "name": "mc:fruit_mango_roll_cake",
        "result": {
            "id": "mc:fruit_mango_roll_cake",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:mango": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "fruit_mango_pie": {
        "name": "mc:fruit_mango_pie",
        "result": {
            "id": "mc:fruit_mango_pie",
            "count": 4
        },
        "requiredLevel": 170,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:mango": 2,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cinnamon_powder": 1
        },
        "maxToppings": 1,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "fruit_kiwi_tart": {
        "name": "mc:fruit_kiwi_tart",
        "result": {
            "id": "mc:fruit_kiwi_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:kiwi": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_kiwi_cheesecake": {
        "name": "mc:fruit_kiwi_cheesecake",
        "result": {
            "id": "mc:fruit_kiwi_cheesecake",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "mc:kiwi": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "fruit_kiwi_jam_toast": {
        "name": "mc:fruit_kiwi_jam_toast",
        "result": "mc:fruit_kiwi_jam_toast",
        "requiredLevel": 133,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:kiwi": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:butter": 1
        },
        "maxToppings": 1,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "fruit_cherry_pie": {
        "name": "mc:fruit_cherry_pie",
        "result": {
            "id": "mc:fruit_cherry_pie",
            "count": 4
        },
        "requiredLevel": 170,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:cherry": 2,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cinnamon_powder": 1
        },
        "maxToppings": 1,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "fruit_cherry_tart": {
        "name": "mc:fruit_cherry_tart",
        "result": {
            "id": "mc:fruit_cherry_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:cherry": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_cherry_cheesecake": {
        "name": "mc:fruit_cherry_cheesecake",
        "result": {
            "id": "mc:fruit_cherry_cheesecake",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "mc:cherry": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "fruit_cherry_muffin": {
        "name": "mc:fruit_cherry_muffin",
        "result": {
            "id": "mc:fruit_cherry_muffin",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:cherry": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "fruit_blueberry_muffin": {
        "name": "mc:fruit_blueberry_muffin",
        "result": {
            "id": "mc:fruit_blueberry_muffin",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:blueberry": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "fruit_blueberry_cheesecake": {
        "name": "mc:fruit_blueberry_cheesecake",
        "result": {
            "id": "mc:fruit_blueberry_cheesecake",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "mc:blueberry": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "fruit_blueberry_tart": {
        "name": "mc:fruit_blueberry_tart",
        "result": {
            "id": "mc:fruit_blueberry_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:blueberry": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_blueberry_pie": {
        "name": "mc:fruit_blueberry_pie",
        "result": {
            "id": "mc:fruit_blueberry_pie",
            "count": 4
        },
        "requiredLevel": 170,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:blueberry": 2,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cinnamon_powder": 1
        },
        "maxToppings": 1,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "fruit_blueberry_jam_toast": {
        "name": "mc:fruit_blueberry_jam_toast",
        "result": "mc:fruit_blueberry_jam_toast",
        "requiredLevel": 133,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:blueberry": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:butter": 1
        },
        "maxToppings": 1,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "fruit_blueberry_roll_cake": {
        "name": "mc:fruit_blueberry_roll_cake",
        "result": {
            "id": "mc:fruit_blueberry_roll_cake",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:blueberry": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "fruit_persimmon_tart": {
        "name": "mc:fruit_persimmon_tart",
        "result": {
            "id": "mc:fruit_persimmon_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:persimmon": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_persimmon_jam_toast": {
        "name": "mc:fruit_persimmon_jam_toast",
        "result": "mc:fruit_persimmon_jam_toast",
        "requiredLevel": 133,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:persimmon": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:butter": 1
        },
        "maxToppings": 1,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "fruit_persimmon_cheesecake": {
        "name": "mc:fruit_persimmon_cheesecake",
        "result": {
            "id": "mc:fruit_persimmon_cheesecake",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "mc:persimmon": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "fruit_persimmon_pie": {
        "name": "mc:fruit_persimmon_pie",
        "result": {
            "id": "mc:fruit_persimmon_pie",
            "count": 4
        },
        "requiredLevel": 170,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:persimmon": 2,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cinnamon_powder": 1
        },
        "maxToppings": 1,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "fruit_pear_tart": {
        "name": "mc:fruit_pear_tart",
        "result": {
            "id": "mc:fruit_pear_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:pear": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_pear_pie": {
        "name": "mc:fruit_pear_pie",
        "result": {
            "id": "mc:fruit_pear_pie",
            "count": 4
        },
        "requiredLevel": 170,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:pear": 2,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cinnamon_powder": 1
        },
        "maxToppings": 1,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "fruit_pear_muffin": {
        "name": "mc:fruit_pear_muffin",
        "result": {
            "id": "mc:fruit_pear_muffin",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:pear": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "fruit_chestnut_tart": {
        "name": "mc:fruit_chestnut_tart",
        "result": {
            "id": "mc:fruit_chestnut_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:chestnut": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_chestnut_muffin": {
        "name": "mc:fruit_chestnut_muffin",
        "result": {
            "id": "mc:fruit_chestnut_muffin",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:chestnut": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "fruit_chestnut_pie": {
        "name": "mc:fruit_chestnut_pie",
        "result": {
            "id": "mc:fruit_chestnut_pie",
            "count": 4
        },
        "requiredLevel": 170,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:chestnut": 2,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cinnamon_powder": 1
        },
        "maxToppings": 1,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "fruit_raspberry_tart": {
        "name": "mc:fruit_raspberry_tart",
        "result": {
            "id": "mc:fruit_raspberry_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "mc:raspberry": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_raspberry_cheesecake": {
        "name": "mc:fruit_raspberry_cheesecake",
        "result": {
            "id": "mc:fruit_raspberry_cheesecake",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "mc:raspberry": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "fruit_raspberry_muffin": {
        "name": "mc:fruit_raspberry_muffin",
        "result": {
            "id": "mc:fruit_raspberry_muffin",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:raspberry": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "fruit_raspberry_pie": {
        "name": "mc:fruit_raspberry_pie",
        "result": {
            "id": "mc:fruit_raspberry_pie",
            "count": 4
        },
        "requiredLevel": 170,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:raspberry": 2,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cinnamon_powder": 1
        },
        "maxToppings": 1,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "fruit_raspberry_roll_cake": {
        "name": "mc:fruit_raspberry_roll_cake",
        "result": {
            "id": "mc:fruit_raspberry_roll_cake",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:raspberry": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "fruit_sweet_berry_pie": {
        "name": "mc:fruit_sweet_berry_pie",
        "result": {
            "id": "mc:fruit_sweet_berry_pie",
            "count": 4
        },
        "requiredLevel": 170,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "minecraft:sweet_berries": 2,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cinnamon_powder": 1
        },
        "maxToppings": 1,
        "baseMoney": 423.0,
        "baseXp": 282.0
    },
    "fruit_sweet_berry_tart": {
        "name": "mc:fruit_sweet_berry_tart",
        "result": {
            "id": "mc:fruit_sweet_berry_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "minecraft:sweet_berries": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "fruit_sweet_berry_muffin": {
        "name": "mc:fruit_sweet_berry_muffin",
        "result": {
            "id": "mc:fruit_sweet_berry_muffin",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:sweet_berries": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "fruit_sweet_berry_jam_toast": {
        "name": "mc:fruit_sweet_berry_jam_toast",
        "result": "mc:fruit_sweet_berry_jam_toast",
        "requiredLevel": 133,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:shokupan": 1,
            "minecraft:sweet_berries": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:butter": 1
        },
        "maxToppings": 1,
        "baseMoney": 334.2,
        "baseXp": 222.8
    },
    "fruit_sweet_berry_cheesecake": {
        "name": "mc:fruit_sweet_berry_cheesecake",
        "result": {
            "id": "mc:fruit_sweet_berry_cheesecake",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:sweet_berries": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "fruit_glow_berry_tart": {
        "name": "mc:fruit_glow_berry_tart",
        "result": {
            "id": "mc:fruit_glow_berry_tart",
            "count": 4
        },
        "requiredLevel": 141,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:custard_cream": 1,
            "minecraft:glow_berries": 2,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gelatin": 1
        },
        "maxToppings": 1,
        "baseMoney": 353.4,
        "baseXp": 235.6
    },
    "meat_beef_loin_roast": {
        "name": "mc:meat_beef_loin_roast",
        "result": {
            "id": "mc:meat_beef_loin_roast",
            "count": 2
        },
        "requiredLevel": 202,
        "needTemp": [
            170,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_loin": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gravy": 1,
            "minecraft:potato": 1
        },
        "maxToppings": 2,
        "baseMoney": 499.8,
        "baseXp": 333.2
    },
    "meat_beef_leg_roast": {
        "name": "mc:meat_beef_leg_roast",
        "result": {
            "id": "mc:meat_beef_leg_roast",
            "count": 2
        },
        "requiredLevel": 202,
        "needTemp": [
            170,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gravy": 1,
            "minecraft:potato": 1
        },
        "maxToppings": 2,
        "baseMoney": 499.8,
        "baseXp": 333.2
    },
    "meat_pork_loin_roast": {
        "name": "mc:meat_pork_loin_roast",
        "result": {
            "id": "mc:meat_pork_loin_roast",
            "count": 2
        },
        "requiredLevel": 202,
        "needTemp": [
            170,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gravy": 1,
            "minecraft:potato": 1
        },
        "maxToppings": 2,
        "baseMoney": 499.8,
        "baseXp": 333.2
    },
    "meat_pork_rib_roast": {
        "name": "mc:meat_pork_rib_roast",
        "result": {
            "id": "mc:meat_pork_rib_roast",
            "count": 2
        },
        "requiredLevel": 202,
        "needTemp": [
            170,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gravy": 1,
            "minecraft:potato": 1
        },
        "maxToppings": 2,
        "baseMoney": 499.8,
        "baseXp": 333.2
    },
    "meat_pork_rib_confit": {
        "name": "mc:meat_pork_rib_confit",
        "result": "mc:meat_pork_rib_confit",
        "requiredLevel": 186,
        "needTemp": [
            90,
            120
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:salt": 1,
            "mc:food_oil": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "minecraft:potato": 1
        },
        "maxToppings": 1,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "meat_pork_shoulder_roast": {
        "name": "mc:meat_pork_shoulder_roast",
        "result": {
            "id": "mc:meat_pork_shoulder_roast",
            "count": 2
        },
        "requiredLevel": 202,
        "needTemp": [
            170,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gravy": 1,
            "minecraft:potato": 1
        },
        "maxToppings": 2,
        "baseMoney": 499.8,
        "baseXp": 333.2
    },
    "meat_pork_shoulder_confit": {
        "name": "mc:meat_pork_shoulder_confit",
        "result": "mc:meat_pork_shoulder_confit",
        "requiredLevel": 186,
        "needTemp": [
            90,
            120
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "mc:salt": 1,
            "mc:food_oil": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "minecraft:potato": 1
        },
        "maxToppings": 1,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "meat_chicken_thigh_roast": {
        "name": "mc:meat_chicken_thigh_roast",
        "result": {
            "id": "mc:meat_chicken_thigh_roast",
            "count": 2
        },
        "requiredLevel": 213,
        "needTemp": [
            170,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gravy": 1,
            "minecraft:potato": 1
        },
        "maxToppings": 2,
        "baseMoney": 526.2,
        "baseXp": 350.8
    },
    "meat_chicken_thigh_confit": {
        "name": "mc:meat_chicken_thigh_confit",
        "result": "mc:meat_chicken_thigh_confit",
        "requiredLevel": 198,
        "needTemp": [
            90,
            120
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:salt": 1,
            "mc:food_oil": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "minecraft:potato": 1
        },
        "maxToppings": 1,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "meat_chicken_breast_tandoori": {
        "name": "mc:meat_chicken_breast_tandoori",
        "result": {
            "id": "mc:meat_chicken_breast_tandoori",
            "count": 2
        },
        "requiredLevel": 210,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:yogurt": 1,
            "mc:curry_powder": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:lemon": 1
        },
        "maxToppings": 1,
        "baseMoney": 519.0,
        "baseXp": 346.0
    },
    "meat_chicken_breast_roast": {
        "name": "mc:meat_chicken_breast_roast",
        "result": {
            "id": "mc:meat_chicken_breast_roast",
            "count": 2
        },
        "requiredLevel": 213,
        "needTemp": [
            170,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gravy": 1,
            "minecraft:potato": 1
        },
        "maxToppings": 2,
        "baseMoney": 526.2,
        "baseXp": 350.8
    },
    "meat_chicken_wing_roast": {
        "name": "mc:meat_chicken_wing_roast",
        "result": {
            "id": "mc:meat_chicken_wing_roast",
            "count": 2
        },
        "requiredLevel": 213,
        "needTemp": [
            170,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_wing": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gravy": 1,
            "minecraft:potato": 1
        },
        "maxToppings": 2,
        "baseMoney": 526.2,
        "baseXp": 350.8
    },
    "meat_chicken_wing_tandoori": {
        "name": "mc:meat_chicken_wing_tandoori",
        "result": {
            "id": "mc:meat_chicken_wing_tandoori",
            "count": 2
        },
        "requiredLevel": 210,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_wing": 1,
            "mc:yogurt": 1,
            "mc:curry_powder": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:lemon": 1
        },
        "maxToppings": 1,
        "baseMoney": 519.0,
        "baseXp": 346.0
    },
    "meat_chicken_wing_confit": {
        "name": "mc:meat_chicken_wing_confit",
        "result": "mc:meat_chicken_wing_confit",
        "requiredLevel": 198,
        "needTemp": [
            90,
            120
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_wing": 1,
            "mc:salt": 1,
            "mc:food_oil": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "minecraft:potato": 1
        },
        "maxToppings": 1,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "meat_lamb_roast": {
        "name": "mc:meat_lamb_roast",
        "result": {
            "id": "mc:meat_lamb_roast",
            "count": 2
        },
        "requiredLevel": 213,
        "needTemp": [
            170,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:lamb": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gravy": 1,
            "minecraft:potato": 1
        },
        "maxToppings": 2,
        "baseMoney": 526.2,
        "baseXp": 350.8
    },
    "meat_lamb_confit": {
        "name": "mc:meat_lamb_confit",
        "result": "mc:meat_lamb_confit",
        "requiredLevel": 198,
        "needTemp": [
            90,
            120
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lamb": 1,
            "mc:salt": 1,
            "mc:food_oil": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "minecraft:potato": 1
        },
        "maxToppings": 1,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "meat_lamb_tandoori": {
        "name": "mc:meat_lamb_tandoori",
        "result": {
            "id": "mc:meat_lamb_tandoori",
            "count": 2
        },
        "requiredLevel": 210,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lamb": 1,
            "mc:yogurt": 1,
            "mc:curry_powder": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:lemon": 1
        },
        "maxToppings": 1,
        "baseMoney": 519.0,
        "baseXp": 346.0
    },
    "meat_mutton_roast": {
        "name": "mc:meat_mutton_roast",
        "result": {
            "id": "mc:meat_mutton_roast",
            "count": 2
        },
        "requiredLevel": 202,
        "needTemp": [
            170,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:mutton": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gravy": 1,
            "minecraft:potato": 1
        },
        "maxToppings": 2,
        "baseMoney": 499.8,
        "baseXp": 333.2
    },
    "meat_rabbit_roast": {
        "name": "mc:meat_rabbit_roast",
        "result": {
            "id": "mc:meat_rabbit_roast",
            "count": 2
        },
        "requiredLevel": 202,
        "needTemp": [
            170,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:rabbit": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:gravy": 1,
            "minecraft:potato": 1
        },
        "maxToppings": 2,
        "baseMoney": 499.8,
        "baseXp": 333.2
    },
    "meat_rabbit_confit": {
        "name": "mc:meat_rabbit_confit",
        "result": "mc:meat_rabbit_confit",
        "requiredLevel": 186,
        "needTemp": [
            90,
            120
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:rabbit": 1,
            "mc:salt": 1,
            "mc:food_oil": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "minecraft:potato": 1
        },
        "maxToppings": 1,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "meat_sausage_quiche": {
        "name": "mc:meat_sausage_quiche",
        "result": {
            "id": "mc:meat_sausage_quiche",
            "count": 4
        },
        "requiredLevel": 211,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:sausage": 1,
            "minecraft:egg": 1,
            "mc:fresh_cream": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:spinach_chopped": 1
        },
        "maxToppings": 1,
        "baseMoney": 521.4,
        "baseXp": 347.6
    },
    "meat_bacon_quiche": {
        "name": "mc:meat_bacon_quiche",
        "result": {
            "id": "mc:meat_bacon_quiche",
            "count": 4
        },
        "requiredLevel": 200,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:bacon": 1,
            "minecraft:egg": 1,
            "mc:fresh_cream": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:spinach_chopped": 1
        },
        "maxToppings": 1,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "meat_ham_quiche": {
        "name": "mc:meat_ham_quiche",
        "result": {
            "id": "mc:meat_ham_quiche",
            "count": 4
        },
        "requiredLevel": 200,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:ham": 1,
            "minecraft:egg": 1,
            "mc:fresh_cream": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:spinach_chopped": 1
        },
        "maxToppings": 1,
        "baseMoney": 495.0,
        "baseXp": 330.0
    },
    "pizza_pepperoni": {
        "name": "mc:pizza_pepperoni",
        "result": "mc:pizza_pepperoni",
        "requiredLevel": 213,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:salami": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 526.2,
        "baseXp": 350.8
    },
    "pizza_mushroom": {
        "name": "mc:pizza_mushroom",
        "result": "mc:pizza_mushroom",
        "requiredLevel": 222,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:mushroom_slice": 1,
            "mc:shimeji": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 547.8,
        "baseXp": 365.2
    },
    "pizza_mayo_potato": {
        "name": "mc:pizza_mayo_potato",
        "result": "mc:pizza_mayo_potato",
        "requiredLevel": 243,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "minecraft:potato": 1,
            "mc:mayonnaise": 1,
            "mc:bacon": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 598.2,
        "baseXp": 398.8
    },
    "pizza_bulgogi": {
        "name": "mc:pizza_bulgogi",
        "result": "mc:pizza_bulgogi",
        "requiredLevel": 255,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:beef_thin_slices": 1,
            "mc:yakiniku_sauce": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 627.0,
        "baseXp": 418.0
    },
    "pizza_genovese": {
        "name": "mc:pizza_genovese",
        "result": "mc:pizza_genovese",
        "requiredLevel": 234,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:pesto": 1,
            "mc:peeled_shrimp": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 576.6,
        "baseXp": 384.4
    },
    "pizza_corn_mayo": {
        "name": "mc:pizza_corn_mayo",
        "result": "mc:pizza_corn_mayo",
        "requiredLevel": 222,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:sweet_corn": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 547.8,
        "baseXp": 365.2
    },
    "pizza_tuna_onion": {
        "name": "mc:pizza_tuna_onion",
        "result": "mc:pizza_tuna_onion",
        "requiredLevel": 222,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:tuna_fillet": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 547.8,
        "baseXp": 365.2
    },
    "pizza_bbq_chicken": {
        "name": "mc:pizza_bbq_chicken",
        "result": "mc:pizza_bbq_chicken",
        "requiredLevel": 267,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:chicken_thigh": 1,
            "mc:bbq_sauce": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 655.8,
        "baseXp": 437.2
    },
    "pizza_veggie": {
        "name": "mc:pizza_veggie",
        "result": "mc:pizza_veggie",
        "requiredLevel": 264,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:bell_pepper_slice": 1,
            "mc:onion_slice": 1,
            "mc:mushroom_slice": 1,
            "mc:tomato_slice": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 648.6,
        "baseXp": 432.4
    },
    "pizza_anchovy": {
        "name": "mc:pizza_anchovy",
        "result": "mc:pizza_anchovy",
        "requiredLevel": 222,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:anchovy_fillet": 1,
            "mc:ovlive": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 547.8,
        "baseXp": 365.2
    },
    "pizza_mentai_potato": {
        "name": "mc:pizza_mentai_potato",
        "result": "mc:pizza_mentai_potato",
        "requiredLevel": 255,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:mentaiko": 1,
            "minecraft:potato": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 627.0,
        "baseXp": 418.0
    },
    "pizza_sausage": {
        "name": "mc:pizza_sausage",
        "result": "mc:pizza_sausage",
        "requiredLevel": 234,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:sausage": 1,
            "mc:bell_pepper_slice": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 576.6,
        "baseXp": 384.4
    },
    "pizza_shirasu": {
        "name": "mc:pizza_shirasu",
        "result": "mc:pizza_shirasu",
        "requiredLevel": 222,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:shirasu": 1,
            "mc:green_onion": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 547.8,
        "baseXp": 365.2
    },
    "toast_butter": {
        "name": "mc:toast_butter",
        "result": "mc:toast_butter",
        "requiredLevel": 116,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 293.4,
        "baseXp": 195.6
    },
    "toast_pizza": {
        "name": "mc:toast_pizza",
        "result": "mc:toast_pizza",
        "requiredLevel": 166,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:salami": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "toast_cheese": {
        "name": "mc:toast_cheese",
        "result": "mc:toast_cheese",
        "requiredLevel": 116,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 293.4,
        "baseXp": 195.6
    },
    "toast_cinnamon": {
        "name": "mc:toast_cinnamon",
        "result": "mc:toast_cinnamon",
        "requiredLevel": 155,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:cinnamon_powder": 1,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "toast_ogura": {
        "name": "mc:toast_ogura",
        "result": "mc:toast_ogura",
        "requiredLevel": 136,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:koshian": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 341.4,
        "baseXp": 227.6
    },
    "toast_honey": {
        "name": "mc:toast_honey",
        "result": "mc:toast_honey",
        "requiredLevel": 136,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:shokupan": 1,
            "minecraft:honey_bottle": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 341.4,
        "baseXp": 227.6
    },
    "toast_egg_mayo": {
        "name": "mc:toast_egg_mayo",
        "result": "mc:toast_egg_mayo",
        "requiredLevel": 136,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:boiled_egg": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 341.4,
        "baseXp": 227.6
    },
    "toast_garlic": {
        "name": "mc:toast_garlic",
        "result": "mc:toast_garlic",
        "requiredLevel": 155,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:garlic": 1,
            "mc:butter": 1,
            "mc:parsley": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "toast_avocado": {
        "name": "mc:toast_avocado",
        "result": "mc:toast_avocado",
        "requiredLevel": 155,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:avocado_slice": 1,
            "mc:lemon_juice": 1,
            "mc:pepper": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "toast_croque_monsieur": {
        "name": "mc:toast_croque_monsieur",
        "result": "mc:toast_croque_monsieur",
        "requiredLevel": 155,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:ham": 1,
            "mc:cheese": 1,
            "mc:bechamel": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "toast_matcha": {
        "name": "mc:toast_matcha",
        "result": "mc:toast_matcha",
        "requiredLevel": 155,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:matcha": 1,
            "mc:condensed_milk": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "toast_chocolate": {
        "name": "mc:toast_chocolate",
        "result": "mc:toast_chocolate",
        "requiredLevel": 138,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:chocolate_ganache": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "toast_kinako": {
        "name": "mc:toast_kinako",
        "result": "mc:toast_kinako",
        "requiredLevel": 155,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:kinako": 1,
            "minecraft:sugar": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "toast_tamago_cheese": {
        "name": "mc:toast_tamago_cheese",
        "result": "mc:toast_tamago_cheese",
        "requiredLevel": 136,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:shokupan": 1,
            "minecraft:egg": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 341.4,
        "baseXp": 227.6
    },
    "sw_roll_plain": {
        "name": "mc:sw_roll_plain",
        "result": {
            "id": "mc:sw_roll_plain",
            "count": 4
        },
        "requiredLevel": 127,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "sw_roll_choco": {
        "name": "mc:sw_roll_choco",
        "result": {
            "id": "mc:sw_roll_choco",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_roll_matcha": {
        "name": "mc:sw_roll_matcha",
        "result": {
            "id": "mc:sw_roll_matcha",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_roll_hojicha": {
        "name": "mc:sw_roll_hojicha",
        "result": {
            "id": "mc:sw_roll_hojicha",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_roll_coffee": {
        "name": "mc:sw_roll_coffee",
        "result": {
            "id": "mc:sw_roll_coffee",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_roll_caramel": {
        "name": "mc:sw_roll_caramel",
        "result": {
            "id": "mc:sw_roll_caramel",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_roll_earl_grey": {
        "name": "mc:sw_roll_earl_grey",
        "result": {
            "id": "mc:sw_roll_earl_grey",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_roll_chestnut": {
        "name": "mc:sw_roll_chestnut",
        "result": {
            "id": "mc:sw_roll_chestnut",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_roll_sweet_potato": {
        "name": "mc:sw_roll_sweet_potato",
        "result": {
            "id": "mc:sw_roll_sweet_potato",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_roll_kinako": {
        "name": "mc:sw_roll_kinako",
        "result": {
            "id": "mc:sw_roll_kinako",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:kinako": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_roll_black_sesame": {
        "name": "mc:sw_roll_black_sesame",
        "result": {
            "id": "mc:sw_roll_black_sesame",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_roll_pumpkin": {
        "name": "mc:sw_roll_pumpkin",
        "result": {
            "id": "mc:sw_roll_pumpkin",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:pumpkin_dice": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_roll_white_choco": {
        "name": "mc:sw_roll_white_choco",
        "result": {
            "id": "mc:sw_roll_white_choco",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:cocoa_butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_roll_cheese": {
        "name": "mc:sw_roll_cheese",
        "result": {
            "id": "mc:sw_roll_cheese",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_roll_yuzu": {
        "name": "mc:sw_roll_yuzu",
        "result": {
            "id": "mc:sw_roll_yuzu",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:yuzu_peel": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_roll_honey": {
        "name": "mc:sw_roll_honey",
        "result": {
            "id": "mc:sw_roll_honey",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "minecraft:honey_bottle": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_roll_coconut": {
        "name": "mc:sw_roll_coconut",
        "result": {
            "id": "mc:sw_roll_coconut",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:coconut": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_roll_cinnamon": {
        "name": "mc:sw_roll_cinnamon",
        "result": {
            "id": "mc:sw_roll_cinnamon",
            "count": 4
        },
        "requiredLevel": 147,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:whipped_cream": 1,
            "mc:cinnamon_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 367.8,
        "baseXp": 245.2
    },
    "sw_chiffon_plain": {
        "name": "mc:sw_chiffon_plain",
        "result": {
            "id": "mc:sw_chiffon_plain",
            "count": 4
        },
        "requiredLevel": 144,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "sw_chiffon_matcha": {
        "name": "mc:sw_chiffon_matcha",
        "result": {
            "id": "mc:sw_chiffon_matcha",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_chiffon_earl_grey": {
        "name": "mc:sw_chiffon_earl_grey",
        "result": {
            "id": "mc:sw_chiffon_earl_grey",
            "count": 4
        },
        "requiredLevel": 164,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_chiffon_coffee": {
        "name": "mc:sw_chiffon_coffee",
        "result": {
            "id": "mc:sw_chiffon_coffee",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_chiffon_choco": {
        "name": "mc:sw_chiffon_choco",
        "result": {
            "id": "mc:sw_chiffon_choco",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_chiffon_hojicha": {
        "name": "mc:sw_chiffon_hojicha",
        "result": {
            "id": "mc:sw_chiffon_hojicha",
            "count": 4
        },
        "requiredLevel": 164,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_chiffon_black_sesame": {
        "name": "mc:sw_chiffon_black_sesame",
        "result": {
            "id": "mc:sw_chiffon_black_sesame",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_chiffon_yuzu": {
        "name": "mc:sw_chiffon_yuzu",
        "result": {
            "id": "mc:sw_chiffon_yuzu",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:yuzu_peel": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_chiffon_pumpkin": {
        "name": "mc:sw_chiffon_pumpkin",
        "result": {
            "id": "mc:sw_chiffon_pumpkin",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:pumpkin_dice": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_chiffon_brown_sugar": {
        "name": "mc:sw_chiffon_brown_sugar",
        "result": {
            "id": "mc:sw_chiffon_brown_sugar",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_chiffon_cinnamon": {
        "name": "mc:sw_chiffon_cinnamon",
        "result": {
            "id": "mc:sw_chiffon_cinnamon",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:cinnamon_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_chiffon_vanilla": {
        "name": "mc:sw_chiffon_vanilla",
        "result": {
            "id": "mc:sw_chiffon_vanilla",
            "count": 4
        },
        "requiredLevel": 164,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:vanilla": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_chiffon_caramel": {
        "name": "mc:sw_chiffon_caramel",
        "result": {
            "id": "mc:sw_chiffon_caramel",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_chiffon_kinako": {
        "name": "mc:sw_chiffon_kinako",
        "result": {
            "id": "mc:sw_chiffon_kinako",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:kinako": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_chiffon_sweet_potato": {
        "name": "mc:sw_chiffon_sweet_potato",
        "result": {
            "id": "mc:sw_chiffon_sweet_potato",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_chiffon_chestnut": {
        "name": "mc:sw_chiffon_chestnut",
        "result": {
            "id": "mc:sw_chiffon_chestnut",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_chiffon_milk": {
        "name": "mc:sw_chiffon_milk",
        "result": {
            "id": "mc:sw_chiffon_milk",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:condensed_milk": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_chiffon_coconut": {
        "name": "mc:sw_chiffon_coconut",
        "result": {
            "id": "mc:sw_chiffon_coconut",
            "count": 4
        },
        "requiredLevel": 164,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "mc:coconut": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_chiffon_honey": {
        "name": "mc:sw_chiffon_honey",
        "result": {
            "id": "mc:sw_chiffon_honey",
            "count": 4
        },
        "requiredLevel": 164,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:food_oil": 1,
            "minecraft:honey_bottle": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_pound_plain": {
        "name": "mc:sw_pound_plain",
        "result": {
            "id": "mc:sw_pound_plain",
            "count": 4
        },
        "requiredLevel": 144,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 360.6,
        "baseXp": 240.4
    },
    "sw_pound_choco": {
        "name": "mc:sw_pound_choco",
        "result": {
            "id": "mc:sw_pound_choco",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_pound_matcha": {
        "name": "mc:sw_pound_matcha",
        "result": {
            "id": "mc:sw_pound_matcha",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_pound_earl_grey": {
        "name": "mc:sw_pound_earl_grey",
        "result": {
            "id": "mc:sw_pound_earl_grey",
            "count": 4
        },
        "requiredLevel": 164,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_pound_brown_sugar": {
        "name": "mc:sw_pound_brown_sugar",
        "result": {
            "id": "mc:sw_pound_brown_sugar",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_pound_walnut": {
        "name": "mc:sw_pound_walnut",
        "result": {
            "id": "mc:sw_pound_walnut",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:chopped_walnuts": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_pound_almond": {
        "name": "mc:sw_pound_almond",
        "result": {
            "id": "mc:sw_pound_almond",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sliced_almonds": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_pound_cinnamon": {
        "name": "mc:sw_pound_cinnamon",
        "result": {
            "id": "mc:sw_pound_cinnamon",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cinnamon_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_pound_coffee": {
        "name": "mc:sw_pound_coffee",
        "result": {
            "id": "mc:sw_pound_coffee",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_pound_yuzu": {
        "name": "mc:sw_pound_yuzu",
        "result": {
            "id": "mc:sw_pound_yuzu",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:yuzu_peel": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_pound_caramel": {
        "name": "mc:sw_pound_caramel",
        "result": {
            "id": "mc:sw_pound_caramel",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_pound_hojicha": {
        "name": "mc:sw_pound_hojicha",
        "result": {
            "id": "mc:sw_pound_hojicha",
            "count": 4
        },
        "requiredLevel": 164,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_pound_kinako": {
        "name": "mc:sw_pound_kinako",
        "result": {
            "id": "mc:sw_pound_kinako",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_pound_black_sesame": {
        "name": "mc:sw_pound_black_sesame",
        "result": {
            "id": "mc:sw_pound_black_sesame",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_pound_chestnut": {
        "name": "mc:sw_pound_chestnut",
        "result": {
            "id": "mc:sw_pound_chestnut",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_pound_sweet_potato": {
        "name": "mc:sw_pound_sweet_potato",
        "result": {
            "id": "mc:sw_pound_sweet_potato",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "sw_pound_honey": {
        "name": "mc:sw_pound_honey",
        "result": {
            "id": "mc:sw_pound_honey",
            "count": 4
        },
        "requiredLevel": 164,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_pound_coconut": {
        "name": "mc:sw_pound_coconut",
        "result": {
            "id": "mc:sw_pound_coconut",
            "count": 4
        },
        "requiredLevel": 164,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:coconut": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_cheesecake_plain": {
        "name": "mc:sw_cheesecake_plain",
        "result": {
            "id": "mc:sw_cheesecake_plain",
            "count": 4
        },
        "requiredLevel": 166,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_cheesecake_choco": {
        "name": "mc:sw_cheesecake_choco",
        "result": {
            "id": "mc:sw_cheesecake_choco",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_cheesecake_matcha": {
        "name": "mc:sw_cheesecake_matcha",
        "result": {
            "id": "mc:sw_cheesecake_matcha",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_cheesecake_caramel": {
        "name": "mc:sw_cheesecake_caramel",
        "result": {
            "id": "mc:sw_cheesecake_caramel",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_cheesecake_pumpkin": {
        "name": "mc:sw_cheesecake_pumpkin",
        "result": {
            "id": "mc:sw_cheesecake_pumpkin",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:pumpkin_dice": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_cheesecake_sweet_potato": {
        "name": "mc:sw_cheesecake_sweet_potato",
        "result": {
            "id": "mc:sw_cheesecake_sweet_potato",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_cheesecake_coffee": {
        "name": "mc:sw_cheesecake_coffee",
        "result": {
            "id": "mc:sw_cheesecake_coffee",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_cheesecake_yuzu": {
        "name": "mc:sw_cheesecake_yuzu",
        "result": {
            "id": "mc:sw_cheesecake_yuzu",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:yuzu_peel": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_cheesecake_black_sesame": {
        "name": "mc:sw_cheesecake_black_sesame",
        "result": {
            "id": "mc:sw_cheesecake_black_sesame",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_cheesecake_hojicha": {
        "name": "mc:sw_cheesecake_hojicha",
        "result": {
            "id": "mc:sw_cheesecake_hojicha",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_cheesecake_honey": {
        "name": "mc:sw_cheesecake_honey",
        "result": {
            "id": "mc:sw_cheesecake_honey",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "minecraft:honey_bottle": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_cheesecake_white_choco": {
        "name": "mc:sw_cheesecake_white_choco",
        "result": {
            "id": "mc:sw_cheesecake_white_choco",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:cocoa_butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_cheesecake_earl_grey": {
        "name": "mc:sw_cheesecake_earl_grey",
        "result": {
            "id": "mc:sw_cheesecake_earl_grey",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_cheesecake_chestnut": {
        "name": "mc:sw_cheesecake_chestnut",
        "result": {
            "id": "mc:sw_cheesecake_chestnut",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_cheesecake_kinako": {
        "name": "mc:sw_cheesecake_kinako",
        "result": {
            "id": "mc:sw_cheesecake_kinako",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:kinako": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_cheesecake_cinnamon": {
        "name": "mc:sw_cheesecake_cinnamon",
        "result": {
            "id": "mc:sw_cheesecake_cinnamon",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:cinnamon_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_cheesecake_salt": {
        "name": "mc:sw_cheesecake_salt",
        "result": {
            "id": "mc:sw_cheesecake_salt",
            "count": 4
        },
        "requiredLevel": 187,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cream_cheese": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "sw_gateau_plain": {
        "name": "mc:sw_gateau_plain",
        "result": {
            "id": "mc:sw_gateau_plain",
            "count": 4
        },
        "requiredLevel": 164,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "sw_gateau_matcha": {
        "name": "mc:sw_gateau_matcha",
        "result": {
            "id": "mc:sw_gateau_matcha",
            "count": 4
        },
        "requiredLevel": 184,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "sw_gateau_hojicha": {
        "name": "mc:sw_gateau_hojicha",
        "result": {
            "id": "mc:sw_gateau_hojicha",
            "count": 4
        },
        "requiredLevel": 184,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "sw_gateau_earl_grey": {
        "name": "mc:sw_gateau_earl_grey",
        "result": {
            "id": "mc:sw_gateau_earl_grey",
            "count": 4
        },
        "requiredLevel": 184,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "sw_gateau_coffee": {
        "name": "mc:sw_gateau_coffee",
        "result": {
            "id": "mc:sw_gateau_coffee",
            "count": 4
        },
        "requiredLevel": 184,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "sw_gateau_white_choco": {
        "name": "mc:sw_gateau_white_choco",
        "result": {
            "id": "mc:sw_gateau_white_choco",
            "count": 4
        },
        "requiredLevel": 184,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cocoa_butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "sw_gateau_caramel": {
        "name": "mc:sw_gateau_caramel",
        "result": {
            "id": "mc:sw_gateau_caramel",
            "count": 4
        },
        "requiredLevel": 196,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "sw_gateau_walnut": {
        "name": "mc:sw_gateau_walnut",
        "result": {
            "id": "mc:sw_gateau_walnut",
            "count": 4
        },
        "requiredLevel": 184,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:chopped_walnuts": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "sw_gateau_mint": {
        "name": "mc:sw_gateau_mint",
        "result": {
            "id": "mc:sw_gateau_mint",
            "count": 4
        },
        "requiredLevel": 184,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:mint": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "sw_gateau_black_sesame": {
        "name": "mc:sw_gateau_black_sesame",
        "result": {
            "id": "mc:sw_gateau_black_sesame",
            "count": 4
        },
        "requiredLevel": 196,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "sw_gateau_kinako": {
        "name": "mc:sw_gateau_kinako",
        "result": {
            "id": "mc:sw_gateau_kinako",
            "count": 4
        },
        "requiredLevel": 184,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "sw_gateau_chestnut": {
        "name": "mc:sw_gateau_chestnut",
        "result": {
            "id": "mc:sw_gateau_chestnut",
            "count": 4
        },
        "requiredLevel": 184,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "sw_gateau_sweet_potato": {
        "name": "mc:sw_gateau_sweet_potato",
        "result": {
            "id": "mc:sw_gateau_sweet_potato",
            "count": 4
        },
        "requiredLevel": 184,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "sw_gateau_cheese": {
        "name": "mc:sw_gateau_cheese",
        "result": {
            "id": "mc:sw_gateau_cheese",
            "count": 4
        },
        "requiredLevel": 196,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 485.4,
        "baseXp": 323.6
    },
    "sw_gateau_salt": {
        "name": "mc:sw_gateau_salt",
        "result": {
            "id": "mc:sw_gateau_salt",
            "count": 4
        },
        "requiredLevel": 184,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "sw_macaron_vanilla": {
        "name": "mc:sw_macaron_vanilla",
        "result": {
            "id": "mc:sw_macaron_vanilla",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:vanilla": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_choco": {
        "name": "mc:sw_macaron_choco",
        "result": {
            "id": "mc:sw_macaron_choco",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_matcha": {
        "name": "mc:sw_macaron_matcha",
        "result": {
            "id": "mc:sw_macaron_matcha",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_caramel": {
        "name": "mc:sw_macaron_caramel",
        "result": {
            "id": "mc:sw_macaron_caramel",
            "count": 3
        },
        "requiredLevel": 139,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 348.6,
        "baseXp": 232.4
    },
    "sw_macaron_earl_grey": {
        "name": "mc:sw_macaron_earl_grey",
        "result": {
            "id": "mc:sw_macaron_earl_grey",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_coffee": {
        "name": "mc:sw_macaron_coffee",
        "result": {
            "id": "mc:sw_macaron_coffee",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_hojicha": {
        "name": "mc:sw_macaron_hojicha",
        "result": {
            "id": "mc:sw_macaron_hojicha",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_black_sesame": {
        "name": "mc:sw_macaron_black_sesame",
        "result": {
            "id": "mc:sw_macaron_black_sesame",
            "count": 3
        },
        "requiredLevel": 139,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 348.6,
        "baseXp": 232.4
    },
    "sw_macaron_coconut": {
        "name": "mc:sw_macaron_coconut",
        "result": {
            "id": "mc:sw_macaron_coconut",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:coconut": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_almond": {
        "name": "mc:sw_macaron_almond",
        "result": {
            "id": "mc:sw_macaron_almond",
            "count": 3
        },
        "requiredLevel": 109,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 276.6,
        "baseXp": 184.4
    },
    "sw_macaron_chestnut": {
        "name": "mc:sw_macaron_chestnut",
        "result": {
            "id": "mc:sw_macaron_chestnut",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_yuzu": {
        "name": "mc:sw_macaron_yuzu",
        "result": {
            "id": "mc:sw_macaron_yuzu",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:yuzu_peel": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_mint": {
        "name": "mc:sw_macaron_mint",
        "result": {
            "id": "mc:sw_macaron_mint",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:mint": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_salt": {
        "name": "mc:sw_macaron_salt",
        "result": {
            "id": "mc:sw_macaron_salt",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_white_choco": {
        "name": "mc:sw_macaron_white_choco",
        "result": {
            "id": "mc:sw_macaron_white_choco",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cocoa_butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_cheese": {
        "name": "mc:sw_macaron_cheese",
        "result": {
            "id": "mc:sw_macaron_cheese",
            "count": 3
        },
        "requiredLevel": 139,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 348.6,
        "baseXp": 232.4
    },
    "sw_macaron_kinako": {
        "name": "mc:sw_macaron_kinako",
        "result": {
            "id": "mc:sw_macaron_kinako",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_sweet_potato": {
        "name": "mc:sw_macaron_sweet_potato",
        "result": {
            "id": "mc:sw_macaron_sweet_potato",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_pumpkin": {
        "name": "mc:sw_macaron_pumpkin",
        "result": {
            "id": "mc:sw_macaron_pumpkin",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:pumpkin_dice": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_honey": {
        "name": "mc:sw_macaron_honey",
        "result": {
            "id": "mc:sw_macaron_honey",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_cinnamon": {
        "name": "mc:sw_macaron_cinnamon",
        "result": {
            "id": "mc:sw_macaron_cinnamon",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cinnamon_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_walnut": {
        "name": "mc:sw_macaron_walnut",
        "result": {
            "id": "mc:sw_macaron_walnut",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:chopped_walnuts": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_peanut": {
        "name": "mc:sw_macaron_peanut",
        "result": {
            "id": "mc:sw_macaron_peanut",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:peanut_butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_macaron_brown_sugar": {
        "name": "mc:sw_macaron_brown_sugar",
        "result": {
            "id": "mc:sw_macaron_brown_sugar",
            "count": 3
        },
        "requiredLevel": 128,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_cookie_plain": {
        "name": "mc:sw_cookie_plain",
        "result": {
            "id": "mc:sw_cookie_plain",
            "count": 4
        },
        "requiredLevel": 73,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 8,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 190.2,
        "baseXp": 126.8
    },
    "sw_cookie_choco": {
        "name": "mc:sw_cookie_choco",
        "result": {
            "id": "mc:sw_cookie_choco",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_cookie_matcha": {
        "name": "mc:sw_cookie_matcha",
        "result": {
            "id": "mc:sw_cookie_matcha",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_cookie_coffee": {
        "name": "mc:sw_cookie_coffee",
        "result": {
            "id": "mc:sw_cookie_coffee",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_cookie_earl_grey": {
        "name": "mc:sw_cookie_earl_grey",
        "result": {
            "id": "mc:sw_cookie_earl_grey",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_cookie_black_sesame": {
        "name": "mc:sw_cookie_black_sesame",
        "result": {
            "id": "mc:sw_cookie_black_sesame",
            "count": 4
        },
        "requiredLevel": 101,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_cookie_walnut": {
        "name": "mc:sw_cookie_walnut",
        "result": {
            "id": "mc:sw_cookie_walnut",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:chopped_walnuts": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_cookie_almond": {
        "name": "mc:sw_cookie_almond",
        "result": {
            "id": "mc:sw_cookie_almond",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:sliced_almonds": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_cookie_coconut": {
        "name": "mc:sw_cookie_coconut",
        "result": {
            "id": "mc:sw_cookie_coconut",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:coconut": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_cookie_cinnamon": {
        "name": "mc:sw_cookie_cinnamon",
        "result": {
            "id": "mc:sw_cookie_cinnamon",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:cinnamon_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_cookie_white_choco": {
        "name": "mc:sw_cookie_white_choco",
        "result": {
            "id": "mc:sw_cookie_white_choco",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:cocoa_butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_cookie_brown_sugar": {
        "name": "mc:sw_cookie_brown_sugar",
        "result": {
            "id": "mc:sw_cookie_brown_sugar",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_cookie_cheese": {
        "name": "mc:sw_cookie_cheese",
        "result": {
            "id": "mc:sw_cookie_cheese",
            "count": 4
        },
        "requiredLevel": 101,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_cookie_kinako": {
        "name": "mc:sw_cookie_kinako",
        "result": {
            "id": "mc:sw_cookie_kinako",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:kinako": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_cookie_miso": {
        "name": "mc:sw_cookie_miso",
        "result": {
            "id": "mc:sw_cookie_miso",
            "count": 4
        },
        "requiredLevel": 112,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:sweet_miso": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 283.8,
        "baseXp": 189.2
    },
    "sw_cookie_caramel": {
        "name": "mc:sw_cookie_caramel",
        "result": {
            "id": "mc:sw_cookie_caramel",
            "count": 4
        },
        "requiredLevel": 101,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 257.4,
        "baseXp": 171.6
    },
    "sw_cookie_hojicha": {
        "name": "mc:sw_cookie_hojicha",
        "result": {
            "id": "mc:sw_cookie_hojicha",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_cookie_mint": {
        "name": "mc:sw_cookie_mint",
        "result": {
            "id": "mc:sw_cookie_mint",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:mint": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_cookie_salt": {
        "name": "mc:sw_cookie_salt",
        "result": {
            "id": "mc:sw_cookie_salt",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_cookie_honey": {
        "name": "mc:sw_cookie_honey",
        "result": {
            "id": "mc:sw_cookie_honey",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "minecraft:honey_bottle": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_cookie_chestnut": {
        "name": "mc:sw_cookie_chestnut",
        "result": {
            "id": "mc:sw_cookie_chestnut",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_cookie_sweet_potato": {
        "name": "mc:sw_cookie_sweet_potato",
        "result": {
            "id": "mc:sw_cookie_sweet_potato",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_cookie_pumpkin": {
        "name": "mc:sw_cookie_pumpkin",
        "result": {
            "id": "mc:sw_cookie_pumpkin",
            "count": 4
        },
        "requiredLevel": 91,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:pumpkin_dice": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 233.4,
        "baseXp": 155.6
    },
    "sw_muffin_plain": {
        "name": "mc:sw_muffin_plain",
        "result": {
            "id": "mc:sw_muffin_plain",
            "count": 3
        },
        "requiredLevel": 177,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_muffin_choco": {
        "name": "mc:sw_muffin_choco",
        "result": {
            "id": "mc:sw_muffin_choco",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_muffin_matcha": {
        "name": "mc:sw_muffin_matcha",
        "result": {
            "id": "mc:sw_muffin_matcha",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_muffin_coffee": {
        "name": "mc:sw_muffin_coffee",
        "result": {
            "id": "mc:sw_muffin_coffee",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_muffin_walnut": {
        "name": "mc:sw_muffin_walnut",
        "result": {
            "id": "mc:sw_muffin_walnut",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:chopped_walnuts": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_muffin_cinnamon": {
        "name": "mc:sw_muffin_cinnamon",
        "result": {
            "id": "mc:sw_muffin_cinnamon",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:cinnamon_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_muffin_sweet_potato": {
        "name": "mc:sw_muffin_sweet_potato",
        "result": {
            "id": "mc:sw_muffin_sweet_potato",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_muffin_pumpkin": {
        "name": "mc:sw_muffin_pumpkin",
        "result": {
            "id": "mc:sw_muffin_pumpkin",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:pumpkin_dice": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_muffin_cheese": {
        "name": "mc:sw_muffin_cheese",
        "result": {
            "id": "mc:sw_muffin_cheese",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_muffin_earl_grey": {
        "name": "mc:sw_muffin_earl_grey",
        "result": {
            "id": "mc:sw_muffin_earl_grey",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_muffin_caramel": {
        "name": "mc:sw_muffin_caramel",
        "result": {
            "id": "mc:sw_muffin_caramel",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_muffin_hojicha": {
        "name": "mc:sw_muffin_hojicha",
        "result": {
            "id": "mc:sw_muffin_hojicha",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_muffin_black_sesame": {
        "name": "mc:sw_muffin_black_sesame",
        "result": {
            "id": "mc:sw_muffin_black_sesame",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_muffin_kinako": {
        "name": "mc:sw_muffin_kinako",
        "result": {
            "id": "mc:sw_muffin_kinako",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:kinako": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_muffin_white_choco": {
        "name": "mc:sw_muffin_white_choco",
        "result": {
            "id": "mc:sw_muffin_white_choco",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "mc:cocoa_butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_muffin_honey": {
        "name": "mc:sw_muffin_honey",
        "result": {
            "id": "mc:sw_muffin_honey",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:baking_powder": 1,
            "minecraft:honey_bottle": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_scone_plain": {
        "name": "mc:sw_scone_plain",
        "result": {
            "id": "mc:sw_scone_plain",
            "count": 3
        },
        "requiredLevel": 157,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 391.8,
        "baseXp": 261.2
    },
    "sw_scone_choco": {
        "name": "mc:sw_scone_choco",
        "result": {
            "id": "mc:sw_scone_choco",
            "count": 3
        },
        "requiredLevel": 177,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_scone_matcha": {
        "name": "mc:sw_scone_matcha",
        "result": {
            "id": "mc:sw_scone_matcha",
            "count": 3
        },
        "requiredLevel": 177,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_scone_earl_grey": {
        "name": "mc:sw_scone_earl_grey",
        "result": {
            "id": "mc:sw_scone_earl_grey",
            "count": 3
        },
        "requiredLevel": 177,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_scone_walnut": {
        "name": "mc:sw_scone_walnut",
        "result": {
            "id": "mc:sw_scone_walnut",
            "count": 3
        },
        "requiredLevel": 177,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "mc:chopped_walnuts": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_scone_cheese": {
        "name": "mc:sw_scone_cheese",
        "result": {
            "id": "mc:sw_scone_cheese",
            "count": 3
        },
        "requiredLevel": 177,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_scone_coffee": {
        "name": "mc:sw_scone_coffee",
        "result": {
            "id": "mc:sw_scone_coffee",
            "count": 3
        },
        "requiredLevel": 177,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_scone_pumpkin": {
        "name": "mc:sw_scone_pumpkin",
        "result": {
            "id": "mc:sw_scone_pumpkin",
            "count": 3
        },
        "requiredLevel": 177,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "mc:pumpkin_dice": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_scone_cinnamon": {
        "name": "mc:sw_scone_cinnamon",
        "result": {
            "id": "mc:sw_scone_cinnamon",
            "count": 3
        },
        "requiredLevel": 177,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "mc:cinnamon_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_scone_white_choco": {
        "name": "mc:sw_scone_white_choco",
        "result": {
            "id": "mc:sw_scone_white_choco",
            "count": 3
        },
        "requiredLevel": 177,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "mc:cocoa_butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_scone_hojicha": {
        "name": "mc:sw_scone_hojicha",
        "result": {
            "id": "mc:sw_scone_hojicha",
            "count": 3
        },
        "requiredLevel": 177,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_scone_caramel": {
        "name": "mc:sw_scone_caramel",
        "result": {
            "id": "mc:sw_scone_caramel",
            "count": 3
        },
        "requiredLevel": 177,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_scone_black_sesame": {
        "name": "mc:sw_scone_black_sesame",
        "result": {
            "id": "mc:sw_scone_black_sesame",
            "count": 3
        },
        "requiredLevel": 177,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_scone_sweet_potato": {
        "name": "mc:sw_scone_sweet_potato",
        "result": {
            "id": "mc:sw_scone_sweet_potato",
            "count": 3
        },
        "requiredLevel": 177,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_scone_chestnut": {
        "name": "mc:sw_scone_chestnut",
        "result": {
            "id": "mc:sw_scone_chestnut",
            "count": 3
        },
        "requiredLevel": 177,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_scone_honey": {
        "name": "mc:sw_scone_honey",
        "result": {
            "id": "mc:sw_scone_honey",
            "count": 3
        },
        "requiredLevel": 177,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:milk_bucket": 1,
            "mc:baking_powder": 1,
            "minecraft:honey_bottle": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_castella_plain": {
        "name": "mc:sw_castella_plain",
        "result": {
            "id": "mc:sw_castella_plain",
            "count": 4
        },
        "requiredLevel": 135,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 339.0,
        "baseXp": 226.0
    },
    "sw_castella_matcha": {
        "name": "mc:sw_castella_matcha",
        "result": {
            "id": "mc:sw_castella_matcha",
            "count": 4
        },
        "requiredLevel": 166,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_castella_choco": {
        "name": "mc:sw_castella_choco",
        "result": {
            "id": "mc:sw_castella_choco",
            "count": 4
        },
        "requiredLevel": 166,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_castella_brown_sugar": {
        "name": "mc:sw_castella_brown_sugar",
        "result": {
            "id": "mc:sw_castella_brown_sugar",
            "count": 4
        },
        "requiredLevel": 166,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_castella_honey": {
        "name": "mc:sw_castella_honey",
        "result": {
            "id": "mc:sw_castella_honey",
            "count": 4
        },
        "requiredLevel": 135,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 339.0,
        "baseXp": 226.0
    },
    "sw_castella_hojicha": {
        "name": "mc:sw_castella_hojicha",
        "result": {
            "id": "mc:sw_castella_hojicha",
            "count": 4
        },
        "requiredLevel": 155,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "sw_castella_cheese": {
        "name": "mc:sw_castella_cheese",
        "result": {
            "id": "mc:sw_castella_cheese",
            "count": 4
        },
        "requiredLevel": 177,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_castella_black_sesame": {
        "name": "mc:sw_castella_black_sesame",
        "result": {
            "id": "mc:sw_castella_black_sesame",
            "count": 4
        },
        "requiredLevel": 177,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_castella_coffee": {
        "name": "mc:sw_castella_coffee",
        "result": {
            "id": "mc:sw_castella_coffee",
            "count": 4
        },
        "requiredLevel": 166,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_castella_chestnut": {
        "name": "mc:sw_castella_chestnut",
        "result": {
            "id": "mc:sw_castella_chestnut",
            "count": 4
        },
        "requiredLevel": 166,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_castella_earl_grey": {
        "name": "mc:sw_castella_earl_grey",
        "result": {
            "id": "mc:sw_castella_earl_grey",
            "count": 4
        },
        "requiredLevel": 155,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "sw_castella_sweet_potato": {
        "name": "mc:sw_castella_sweet_potato",
        "result": {
            "id": "mc:sw_castella_sweet_potato",
            "count": 4
        },
        "requiredLevel": 166,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_biscotti_plain": {
        "name": "mc:sw_biscotti_plain",
        "result": {
            "id": "mc:sw_biscotti_plain",
            "count": 4
        },
        "requiredLevel": 128,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sliced_almonds": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_biscotti_choco": {
        "name": "mc:sw_biscotti_choco",
        "result": {
            "id": "mc:sw_biscotti_choco",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sliced_almonds": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_biscotti_almond": {
        "name": "mc:sw_biscotti_almond",
        "result": {
            "id": "mc:sw_biscotti_almond",
            "count": 4
        },
        "requiredLevel": 128,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sliced_almonds": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_biscotti_coffee": {
        "name": "mc:sw_biscotti_coffee",
        "result": {
            "id": "mc:sw_biscotti_coffee",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sliced_almonds": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_biscotti_matcha": {
        "name": "mc:sw_biscotti_matcha",
        "result": {
            "id": "mc:sw_biscotti_matcha",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sliced_almonds": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_biscotti_walnut": {
        "name": "mc:sw_biscotti_walnut",
        "result": {
            "id": "mc:sw_biscotti_walnut",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sliced_almonds": 1,
            "mc:chopped_walnuts": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_biscotti_earl_grey": {
        "name": "mc:sw_biscotti_earl_grey",
        "result": {
            "id": "mc:sw_biscotti_earl_grey",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sliced_almonds": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_biscotti_hojicha": {
        "name": "mc:sw_biscotti_hojicha",
        "result": {
            "id": "mc:sw_biscotti_hojicha",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sliced_almonds": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_biscotti_black_sesame": {
        "name": "mc:sw_biscotti_black_sesame",
        "result": {
            "id": "mc:sw_biscotti_black_sesame",
            "count": 4
        },
        "requiredLevel": 159,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sliced_almonds": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 396.6,
        "baseXp": 264.4
    },
    "sw_biscotti_cinnamon": {
        "name": "mc:sw_biscotti_cinnamon",
        "result": {
            "id": "mc:sw_biscotti_cinnamon",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sliced_almonds": 1,
            "mc:cinnamon_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_biscotti_chestnut": {
        "name": "mc:sw_biscotti_chestnut",
        "result": {
            "id": "mc:sw_biscotti_chestnut",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            160,
            180
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sliced_almonds": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_financier_plain": {
        "name": "mc:sw_financier_plain",
        "result": {
            "id": "mc:sw_financier_plain",
            "count": 4
        },
        "requiredLevel": 128,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_financier_choco": {
        "name": "mc:sw_financier_choco",
        "result": {
            "id": "mc:sw_financier_choco",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_financier_matcha": {
        "name": "mc:sw_financier_matcha",
        "result": {
            "id": "mc:sw_financier_matcha",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_financier_caramel": {
        "name": "mc:sw_financier_caramel",
        "result": {
            "id": "mc:sw_financier_caramel",
            "count": 4
        },
        "requiredLevel": 159,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 396.6,
        "baseXp": 264.4
    },
    "sw_financier_hojicha": {
        "name": "mc:sw_financier_hojicha",
        "result": {
            "id": "mc:sw_financier_hojicha",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_financier_earl_grey": {
        "name": "mc:sw_financier_earl_grey",
        "result": {
            "id": "mc:sw_financier_earl_grey",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_financier_coffee": {
        "name": "mc:sw_financier_coffee",
        "result": {
            "id": "mc:sw_financier_coffee",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_financier_brown_sugar": {
        "name": "mc:sw_financier_brown_sugar",
        "result": {
            "id": "mc:sw_financier_brown_sugar",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_financier_black_sesame": {
        "name": "mc:sw_financier_black_sesame",
        "result": {
            "id": "mc:sw_financier_black_sesame",
            "count": 4
        },
        "requiredLevel": 159,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 396.6,
        "baseXp": 264.4
    },
    "sw_financier_honey": {
        "name": "mc:sw_financier_honey",
        "result": {
            "id": "mc:sw_financier_honey",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_financier_chestnut": {
        "name": "mc:sw_financier_chestnut",
        "result": {
            "id": "mc:sw_financier_chestnut",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_financier_sweet_potato": {
        "name": "mc:sw_financier_sweet_potato",
        "result": {
            "id": "mc:sw_financier_sweet_potato",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_financier_almond": {
        "name": "mc:sw_financier_almond",
        "result": {
            "id": "mc:sw_financier_almond",
            "count": 4
        },
        "requiredLevel": 128,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 322.2,
        "baseXp": 214.8
    },
    "sw_financier_walnut": {
        "name": "mc:sw_financier_walnut",
        "result": {
            "id": "mc:sw_financier_walnut",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:sliced_almonds": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:chopped_walnuts": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_madeleine_plain": {
        "name": "mc:sw_madeleine_plain",
        "result": {
            "id": "mc:sw_madeleine_plain",
            "count": 4
        },
        "requiredLevel": 117,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 295.8,
        "baseXp": 197.2
    },
    "sw_madeleine_choco": {
        "name": "mc:sw_madeleine_choco",
        "result": {
            "id": "mc:sw_madeleine_choco",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cocoa_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_madeleine_matcha": {
        "name": "mc:sw_madeleine_matcha",
        "result": {
            "id": "mc:sw_madeleine_matcha",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_madeleine_earl_grey": {
        "name": "mc:sw_madeleine_earl_grey",
        "result": {
            "id": "mc:sw_madeleine_earl_grey",
            "count": 4
        },
        "requiredLevel": 137,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 343.8,
        "baseXp": 229.2
    },
    "sw_madeleine_honey": {
        "name": "mc:sw_madeleine_honey",
        "result": {
            "id": "mc:sw_madeleine_honey",
            "count": 4
        },
        "requiredLevel": 137,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 343.8,
        "baseXp": 229.2
    },
    "sw_madeleine_yuzu": {
        "name": "mc:sw_madeleine_yuzu",
        "result": {
            "id": "mc:sw_madeleine_yuzu",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:yuzu_peel": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_madeleine_hojicha": {
        "name": "mc:sw_madeleine_hojicha",
        "result": {
            "id": "mc:sw_madeleine_hojicha",
            "count": 4
        },
        "requiredLevel": 137,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 343.8,
        "baseXp": 229.2
    },
    "sw_madeleine_coffee": {
        "name": "mc:sw_madeleine_coffee",
        "result": {
            "id": "mc:sw_madeleine_coffee",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_madeleine_caramel": {
        "name": "mc:sw_madeleine_caramel",
        "result": {
            "id": "mc:sw_madeleine_caramel",
            "count": 4
        },
        "requiredLevel": 159,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 396.6,
        "baseXp": 264.4
    },
    "sw_madeleine_black_sesame": {
        "name": "mc:sw_madeleine_black_sesame",
        "result": {
            "id": "mc:sw_madeleine_black_sesame",
            "count": 4
        },
        "requiredLevel": 159,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 396.6,
        "baseXp": 264.4
    },
    "sw_madeleine_brown_sugar": {
        "name": "mc:sw_madeleine_brown_sugar",
        "result": {
            "id": "mc:sw_madeleine_brown_sugar",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:brown_sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_madeleine_chestnut": {
        "name": "mc:sw_madeleine_chestnut",
        "result": {
            "id": "mc:sw_madeleine_chestnut",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_madeleine_sweet_potato": {
        "name": "mc:sw_madeleine_sweet_potato",
        "result": {
            "id": "mc:sw_madeleine_sweet_potato",
            "count": 4
        },
        "requiredLevel": 148,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:mashed_sweet_potato": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "sw_brownie_plain": {
        "name": "mc:sw_brownie_plain",
        "result": {
            "id": "mc:sw_brownie_plain",
            "count": 4
        },
        "requiredLevel": 166,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_brownie_walnut": {
        "name": "mc:sw_brownie_walnut",
        "result": {
            "id": "mc:sw_brownie_walnut",
            "count": 4
        },
        "requiredLevel": 186,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:chopped_walnuts": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "sw_brownie_matcha": {
        "name": "mc:sw_brownie_matcha",
        "result": {
            "id": "mc:sw_brownie_matcha",
            "count": 4
        },
        "requiredLevel": 186,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "sw_brownie_peanut": {
        "name": "mc:sw_brownie_peanut",
        "result": {
            "id": "mc:sw_brownie_peanut",
            "count": 4
        },
        "requiredLevel": 186,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:peanut_butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "sw_brownie_cheese": {
        "name": "mc:sw_brownie_cheese",
        "result": {
            "id": "mc:sw_brownie_cheese",
            "count": 4
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_brownie_white_choco": {
        "name": "mc:sw_brownie_white_choco",
        "result": {
            "id": "mc:sw_brownie_white_choco",
            "count": 4
        },
        "requiredLevel": 186,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cocoa_butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "sw_brownie_mint": {
        "name": "mc:sw_brownie_mint",
        "result": {
            "id": "mc:sw_brownie_mint",
            "count": 4
        },
        "requiredLevel": 186,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:mint": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "sw_brownie_coffee": {
        "name": "mc:sw_brownie_coffee",
        "result": {
            "id": "mc:sw_brownie_coffee",
            "count": 4
        },
        "requiredLevel": 186,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "sw_brownie_caramel": {
        "name": "mc:sw_brownie_caramel",
        "result": {
            "id": "mc:sw_brownie_caramel",
            "count": 4
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:caramel_sauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_brownie_almond": {
        "name": "mc:sw_brownie_almond",
        "result": {
            "id": "mc:sw_brownie_almond",
            "count": 4
        },
        "requiredLevel": 186,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sliced_almonds": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "sw_brownie_hojicha": {
        "name": "mc:sw_brownie_hojicha",
        "result": {
            "id": "mc:sw_brownie_hojicha",
            "count": 4
        },
        "requiredLevel": 186,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:green_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "sw_brownie_earl_grey": {
        "name": "mc:sw_brownie_earl_grey",
        "result": {
            "id": "mc:sw_brownie_earl_grey",
            "count": 4
        },
        "requiredLevel": 186,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:black_tea_leaves": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "sw_brownie_chestnut": {
        "name": "mc:sw_brownie_chestnut",
        "result": {
            "id": "mc:sw_brownie_chestnut",
            "count": 4
        },
        "requiredLevel": 186,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:chestnut_paste": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 461.4,
        "baseXp": 307.6
    },
    "sw_brownie_black_sesame": {
        "name": "mc:sw_brownie_black_sesame",
        "result": {
            "id": "mc:sw_brownie_black_sesame",
            "count": 4
        },
        "requiredLevel": 198,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:cocoa_paste": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sesame_seed_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "sw_melonpan_choco": {
        "name": "mc:sw_melonpan_choco",
        "result": {
            "id": "mc:sw_melonpan_choco",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:cocoa_powder": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_melonpan_matcha": {
        "name": "mc:sw_melonpan_matcha",
        "result": {
            "id": "mc:sw_melonpan_matcha",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:matcha": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_melonpan_caramel": {
        "name": "mc:sw_melonpan_caramel",
        "result": {
            "id": "mc:sw_melonpan_caramel",
            "count": 2
        },
        "requiredLevel": 177,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:caramel_sauce": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_melonpan_coffee": {
        "name": "mc:sw_melonpan_coffee",
        "result": {
            "id": "mc:sw_melonpan_coffee",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:roasted_coffee_beans": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_melonpan_hojicha": {
        "name": "mc:sw_melonpan_hojicha",
        "result": {
            "id": "mc:sw_melonpan_hojicha",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:green_tea_leaves": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_melonpan_earl_grey": {
        "name": "mc:sw_melonpan_earl_grey",
        "result": {
            "id": "mc:sw_melonpan_earl_grey",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:black_tea_leaves": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_melonpan_black_sesame": {
        "name": "mc:sw_melonpan_black_sesame",
        "result": {
            "id": "mc:sw_melonpan_black_sesame",
            "count": 2
        },
        "requiredLevel": 177,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:sesame_seed_powder": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_melonpan_cheese": {
        "name": "mc:sw_melonpan_cheese",
        "result": {
            "id": "mc:sw_melonpan_cheese",
            "count": 2
        },
        "requiredLevel": 177,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:cream_cheese": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_melonpan_sweet_potato": {
        "name": "mc:sw_melonpan_sweet_potato",
        "result": {
            "id": "mc:sw_melonpan_sweet_potato",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:mashed_sweet_potato": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_melonpan_chestnut": {
        "name": "mc:sw_melonpan_chestnut",
        "result": {
            "id": "mc:sw_melonpan_chestnut",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:chestnut_paste": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_melonpan_coconut": {
        "name": "mc:sw_melonpan_coconut",
        "result": {
            "id": "mc:sw_melonpan_coconut",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:coconut": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_melonpan_kinako": {
        "name": "mc:sw_melonpan_kinako",
        "result": {
            "id": "mc:sw_melonpan_kinako",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:sugar": 1,
            "mc:cookie_dough": 1,
            "mc:kinako": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_roll_bread_choco": {
        "name": "mc:sw_roll_bread_choco",
        "result": {
            "id": "mc:sw_roll_bread_choco",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cocoa_powder": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_roll_bread_matcha": {
        "name": "mc:sw_roll_bread_matcha",
        "result": {
            "id": "mc:sw_roll_bread_matcha",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:matcha": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_roll_bread_cinnamon": {
        "name": "mc:sw_roll_bread_cinnamon",
        "result": {
            "id": "mc:sw_roll_bread_cinnamon",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cinnamon_powder": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_roll_bread_cheese": {
        "name": "mc:sw_roll_bread_cheese",
        "result": {
            "id": "mc:sw_roll_bread_cheese",
            "count": 2
        },
        "requiredLevel": 177,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cream_cheese": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_roll_bread_walnut": {
        "name": "mc:sw_roll_bread_walnut",
        "result": {
            "id": "mc:sw_roll_bread_walnut",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:chopped_walnuts": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_roll_bread_anko": {
        "name": "mc:sw_roll_bread_anko",
        "result": {
            "id": "mc:sw_roll_bread_anko",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:koshian": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_roll_bread_caramel": {
        "name": "mc:sw_roll_bread_caramel",
        "result": {
            "id": "mc:sw_roll_bread_caramel",
            "count": 2
        },
        "requiredLevel": 177,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:caramel_sauce": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_roll_bread_coffee": {
        "name": "mc:sw_roll_bread_coffee",
        "result": {
            "id": "mc:sw_roll_bread_coffee",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:roasted_coffee_beans": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_roll_bread_chestnut": {
        "name": "mc:sw_roll_bread_chestnut",
        "result": {
            "id": "mc:sw_roll_bread_chestnut",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:chestnut_paste": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_roll_bread_sweet_potato": {
        "name": "mc:sw_roll_bread_sweet_potato",
        "result": {
            "id": "mc:sw_roll_bread_sweet_potato",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:mashed_sweet_potato": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_roll_bread_kinako": {
        "name": "mc:sw_roll_bread_kinako",
        "result": {
            "id": "mc:sw_roll_bread_kinako",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:kinako": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_roll_bread_honey": {
        "name": "mc:sw_roll_bread_honey",
        "result": {
            "id": "mc:sw_roll_bread_honey",
            "count": 2
        },
        "requiredLevel": 155,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "minecraft:honey_bottle": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "sw_roll_bread_black_sesame": {
        "name": "mc:sw_roll_bread_black_sesame",
        "result": {
            "id": "mc:sw_roll_bread_black_sesame",
            "count": 2
        },
        "requiredLevel": 177,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:sesame_seed_powder": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "sw_roll_bread_brown_sugar": {
        "name": "mc:sw_roll_bread_brown_sugar",
        "result": {
            "id": "mc:sw_roll_bread_brown_sugar",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:brown_sugar": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_roll_bread_white_choco": {
        "name": "mc:sw_roll_bread_white_choco",
        "result": {
            "id": "mc:sw_roll_bread_white_choco",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:cocoa_butter": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "sw_roll_bread_peanut": {
        "name": "mc:sw_roll_bread_peanut",
        "result": {
            "id": "mc:sw_roll_bread_peanut",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:peanut_butter": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "bun_curry": {
        "name": "mc:bun_curry",
        "result": {
            "id": "mc:bun_curry",
            "count": 2
        },
        "requiredLevel": 240,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:curry_roux": 1,
            "mc:mixed_minced": 1,
            "mc:breadcrumbs": 1,
            "mc:food_oil": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 591.0,
        "baseXp": 394.0
    },
    "bun_cream": {
        "name": "mc:bun_cream",
        "result": {
            "id": "mc:bun_cream",
            "count": 2
        },
        "requiredLevel": 175,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:custard_cream": 1,
            "minecraft:sugar": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "bun_jam": {
        "name": "mc:bun_jam",
        "result": {
            "id": "mc:bun_jam",
            "count": 2
        },
        "requiredLevel": 175,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:fruit_jam": 1,
            "minecraft:sugar": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "bun_uguisu": {
        "name": "mc:bun_uguisu",
        "result": {
            "id": "mc:bun_uguisu",
            "count": 2
        },
        "requiredLevel": 164,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:green_peas": 2,
            "minecraft:sugar": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "bun_sausage": {
        "name": "mc:bun_sausage",
        "result": {
            "id": "mc:bun_sausage",
            "count": 2
        },
        "requiredLevel": 187,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:sausage": 1,
            "mc:tomato_catsup": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "bun_corn_mayo": {
        "name": "mc:bun_corn_mayo",
        "result": {
            "id": "mc:bun_corn_mayo",
            "count": 2
        },
        "requiredLevel": 175,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:sweet_corn": 1,
            "mc:mayonnaise": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "bun_tuna": {
        "name": "mc:bun_tuna",
        "result": {
            "id": "mc:bun_tuna",
            "count": 2
        },
        "requiredLevel": 195,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:tuna_fillet": 1,
            "mc:mayonnaise": 1,
            "mc:onion_mizin": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 483.0,
        "baseXp": 322.0
    },
    "bun_teriyaki": {
        "name": "mc:bun_teriyaki",
        "result": {
            "id": "mc:bun_teriyaki",
            "count": 2
        },
        "requiredLevel": 219,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:chicken_thigh": 1,
            "mc:teriyaki_sauce": 1,
            "mc:mayonnaise": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 540.6,
        "baseXp": 360.4
    },
    "bun_ham_cheese": {
        "name": "mc:bun_ham_cheese",
        "result": {
            "id": "mc:bun_ham_cheese",
            "count": 2
        },
        "requiredLevel": 175,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:ham": 1,
            "mc:cheese": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "bun_bacon_epi": {
        "name": "mc:bun_bacon_epi",
        "result": {
            "id": "mc:bun_bacon_epi",
            "count": 2
        },
        "requiredLevel": 164,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:bacon": 1,
            "mc:pepper": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "bun_mentai_france": {
        "name": "mc:bun_mentai_france",
        "result": {
            "id": "mc:bun_mentai_france",
            "count": 2
        },
        "requiredLevel": 207,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:francepan": 1,
            "mc:mentaiko": 1,
            "mc:mayonnaise": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 511.8,
        "baseXp": 341.2
    },
    "bun_garlic_france": {
        "name": "mc:bun_garlic_france",
        "result": {
            "id": "mc:bun_garlic_france",
            "count": 2
        },
        "requiredLevel": 195,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:francepan": 1,
            "mc:garlic": 1,
            "mc:parsley": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 483.0,
        "baseXp": 322.0
    },
    "bun_chocolate_croissant": {
        "name": "mc:bun_chocolate_croissant",
        "result": {
            "id": "mc:bun_chocolate_croissant",
            "count": 2
        },
        "requiredLevel": 175,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:pie_dough": 1,
            "mc:cocoa_paste": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "bun_danish": {
        "name": "mc:bun_danish",
        "result": {
            "id": "mc:bun_danish",
            "count": 2
        },
        "requiredLevel": 195,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:pie_dough": 1,
            "mc:custard_cream": 1,
            "mc:fruit_jam": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 483.0,
        "baseXp": 322.0
    },
    "bun_kare_nan": {
        "name": "mc:bun_kare_nan",
        "result": {
            "id": "mc:bun_kare_nan",
            "count": 2
        },
        "requiredLevel": 219,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:naan_dough": 1,
            "mc:sausage": 1,
            "mc:curry_roux": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 540.6,
        "baseXp": 360.4
    },
    "bun_korokke": {
        "name": "mc:bun_korokke",
        "result": {
            "id": "mc:bun_korokke",
            "count": 2
        },
        "requiredLevel": 219,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:croquette": 1,
            "mc:tonkatsu_sauce": 1,
            "mc:cabbage_shredded": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 540.6,
        "baseXp": 360.4
    },
    "bun_egg": {
        "name": "mc:bun_egg",
        "result": {
            "id": "mc:bun_egg",
            "count": 2
        },
        "requiredLevel": 175,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:boiled_egg": 1,
            "mc:mayonnaise": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "bun_bagel": {
        "name": "mc:bun_bagel",
        "result": {
            "id": "mc:bun_bagel",
            "count": 2
        },
        "requiredLevel": 187,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:cream_cheese": 1,
            "mc:salt": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "bun_english_muffin": {
        "name": "mc:bun_english_muffin",
        "result": {
            "id": "mc:bun_english_muffin",
            "count": 2
        },
        "requiredLevel": 175,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:cornmeal": 1,
            "mc:salt": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "bun_focaccia_rosemary": {
        "name": "mc:bun_focaccia_rosemary",
        "result": {
            "id": "mc:bun_focaccia_rosemary",
            "count": 2
        },
        "requiredLevel": 184,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:ovlive_oil": 1,
            "mc:salt": 1,
            "mc:sage": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "bun_raisin": {
        "name": "mc:bun_raisin",
        "result": {
            "id": "mc:bun_raisin",
            "count": 2
        },
        "requiredLevel": 175,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:raisin": 1,
            "minecraft:sugar": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "bun_brioche": {
        "name": "mc:bun_brioche",
        "result": {
            "id": "mc:bun_brioche",
            "count": 2
        },
        "requiredLevel": 164,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "bun_rye": {
        "name": "mc:bun_rye",
        "result": {
            "id": "mc:bun_rye",
            "count": 2
        },
        "requiredLevel": 164,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:wheat": 1,
            "mc:salt": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "bun_whole_wheat": {
        "name": "mc:bun_whole_wheat",
        "result": {
            "id": "mc:bun_whole_wheat",
            "count": 2
        },
        "requiredLevel": 164,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "minecraft:wheat": 2,
            "mc:salt": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "bun_cornet": {
        "name": "mc:bun_cornet",
        "result": {
            "id": "mc:bun_cornet",
            "count": 2
        },
        "requiredLevel": 155,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:custard_cream": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "wagashi_mizu_yokan": {
        "name": "mc:wagashi_mizu_yokan",
        "result": {
            "id": "mc:wagashi_mizu_yokan",
            "count": 2
        },
        "requiredLevel": 118,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:koshian": 1,
            "mc:kanten": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "wagashi_imagawayaki": {
        "name": "mc:wagashi_imagawayaki",
        "result": {
            "id": "mc:wagashi_imagawayaki",
            "count": 2
        },
        "requiredLevel": 121,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:pancake_batter": 1,
            "mc:koshian": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 305.4,
        "baseXp": 203.6
    },
    "wagashi_monaka_ice": {
        "name": "mc:wagashi_monaka_ice",
        "result": {
            "id": "mc:wagashi_monaka_ice",
            "count": 2
        },
        "requiredLevel": 137,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:koshian": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 343.8,
        "baseXp": 229.2
    },
    "wagashi_uiro": {
        "name": "mc:wagashi_uiro",
        "result": {
            "id": "mc:wagashi_uiro",
            "count": 2
        },
        "requiredLevel": 118,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:joshinko": 1,
            "minecraft:sugar": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "wagashi_yatsuhashi_baked": {
        "name": "mc:wagashi_yatsuhashi_baked",
        "result": {
            "id": "mc:wagashi_yatsuhashi_baked",
            "count": 2
        },
        "requiredLevel": 118,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:joshinko": 1,
            "mc:cinnamon_powder": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 298.2,
        "baseXp": 198.8
    },
    "wagashi_rakugan": {
        "name": "mc:wagashi_rakugan",
        "result": {
            "id": "mc:wagashi_rakugan",
            "count": 2
        },
        "requiredLevel": 99,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 9,
        "ingredients": {
            "minecraft:sugar": 1,
            "mc:joshinko": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 252.6,
        "baseXp": 168.4
    },
    "yogashi_mont_blanc": {
        "name": "mc:yogashi_mont_blanc",
        "result": {
            "id": "mc:yogashi_mont_blanc",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:chestnut_paste": 1,
            "mc:whipped_cream": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "yogashi_opera": {
        "name": "mc:yogashi_opera",
        "result": {
            "id": "mc:yogashi_opera",
            "count": 2
        },
        "requiredLevel": 169,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:roasted_coffee_beans": 1,
            "mc:chocolate_ganache": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 420.6,
        "baseXp": 280.4
    },
    "yogashi_sachertorte": {
        "name": "mc:yogashi_sachertorte",
        "result": {
            "id": "mc:yogashi_sachertorte",
            "count": 2
        },
        "requiredLevel": 127,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:cocoa_paste": 1,
            "mc:fruit_jam": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "yogashi_black_forest": {
        "name": "mc:yogashi_black_forest",
        "result": {
            "id": "mc:yogashi_black_forest",
            "count": 2
        },
        "requiredLevel": 157,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:cocoa_powder": 1,
            "mc:cherry": 1,
            "mc:whipped_cream": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 391.8,
        "baseXp": 261.2
    },
    "yogashi_carrot_cake": {
        "name": "mc:yogashi_carrot_cake",
        "result": {
            "id": "mc:yogashi_carrot_cake",
            "count": 2
        },
        "requiredLevel": 157,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:carrot": 1,
            "mc:chopped_walnuts": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 391.8,
        "baseXp": 261.2
    },
    "yogashi_red_velvet": {
        "name": "mc:yogashi_red_velvet",
        "result": {
            "id": "mc:yogashi_red_velvet",
            "count": 2
        },
        "requiredLevel": 157,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:cocoa_powder": 1,
            "minecraft:beetroot": 1,
            "mc:cream_cheese": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 391.8,
        "baseXp": 261.2
    },
    "yogashi_pecan_pie": {
        "name": "mc:yogashi_pecan_pie",
        "result": {
            "id": "mc:yogashi_pecan_pie",
            "count": 2
        },
        "requiredLevel": 146,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:chopped_walnuts": 1,
            "mc:brown_sugar": 1,
            "minecraft:egg": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "yogashi_pumpkin_pie": {
        "name": "mc:yogashi_pumpkin_pie",
        "result": {
            "id": "mc:yogashi_pumpkin_pie",
            "count": 2
        },
        "requiredLevel": 146,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:pumpkin_dice": 2,
            "minecraft:egg": 1,
            "mc:cinnamon_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "yogashi_lemon_meringue": {
        "name": "mc:yogashi_lemon_meringue",
        "result": {
            "id": "mc:yogashi_lemon_meringue",
            "count": 2
        },
        "requiredLevel": 146,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:lemon": 2,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "yogashi_tarte_tatin": {
        "name": "mc:yogashi_tarte_tatin",
        "result": {
            "id": "mc:yogashi_tarte_tatin",
            "count": 2
        },
        "requiredLevel": 157,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "minecraft:apple": 2,
            "mc:caramel_sauce": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 391.8,
        "baseXp": 261.2
    },
    "yogashi_clafoutis": {
        "name": "mc:yogashi_clafoutis",
        "result": {
            "id": "mc:yogashi_clafoutis",
            "count": 2
        },
        "requiredLevel": 135,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:egg": 1,
            "minecraft:milk_bucket": 1,
            "mc:cherry": 1,
            "mc:flour": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 339.0,
        "baseXp": 226.0
    },
    "yogashi_paris_brest": {
        "name": "mc:yogashi_paris_brest",
        "result": {
            "id": "mc:yogashi_paris_brest",
            "count": 2
        },
        "requiredLevel": 127,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:choux_shell": 1,
            "mc:almond": 1,
            "mc:custard_cream": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "yogashi_baumkuchen": {
        "name": "mc:yogashi_baumkuchen",
        "result": {
            "id": "mc:yogashi_baumkuchen",
            "count": 2
        },
        "requiredLevel": 135,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:egg": 2,
            "mc:butter": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 339.0,
        "baseXp": 226.0
    },
    "yogashi_stollen": {
        "name": "mc:yogashi_stollen",
        "result": {
            "id": "mc:yogashi_stollen",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:raisin": 1,
            "mc:almond": 1,
            "mc:butter": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "yogashi_panettone": {
        "name": "mc:yogashi_panettone",
        "result": {
            "id": "mc:yogashi_panettone",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:raisin": 1,
            "mc:mikan": 1,
            "minecraft:egg": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "yogashi_scone_cream": {
        "name": "mc:yogashi_scone_cream",
        "result": {
            "id": "mc:yogashi_scone_cream",
            "count": 2
        },
        "requiredLevel": 146,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:fresh_cream": 1,
            "mc:fruit_jam": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "yogashi_macaron_raspberry": {
        "name": "mc:yogashi_macaron_raspberry",
        "result": {
            "id": "mc:yogashi_macaron_raspberry",
            "count": 2
        },
        "requiredLevel": 135,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:almond": 1,
            "minecraft:egg": 1,
            "mc:raspberry": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 339.0,
        "baseXp": 226.0
    },
    "yogashi_galette_rois": {
        "name": "mc:yogashi_galette_rois",
        "result": {
            "id": "mc:yogashi_galette_rois",
            "count": 2
        },
        "requiredLevel": 146,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:almond": 1,
            "mc:butter": 1,
            "minecraft:egg": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "yogashi_kouign_amann": {
        "name": "mc:yogashi_kouign_amann",
        "result": {
            "id": "mc:yogashi_kouign_amann",
            "count": 2
        },
        "requiredLevel": 127,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:butter": 1,
            "minecraft:sugar": 2,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 319.8,
        "baseXp": 213.2
    },
    "yogashi_smores": {
        "name": "mc:yogashi_smores",
        "result": {
            "id": "mc:yogashi_smores",
            "count": 2
        },
        "requiredLevel": 146,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:cocoa_paste": 1,
            "mc:gelatin": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "yogashi_baked_alaska": {
        "name": "mc:yogashi_baked_alaska",
        "result": {
            "id": "mc:yogashi_baked_alaska",
            "count": 2
        },
        "requiredLevel": 146,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "minecraft:milk_bucket": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "yogashi_semifreddo": {
        "name": "mc:yogashi_semifreddo",
        "result": {
            "id": "mc:yogashi_semifreddo",
            "count": 2
        },
        "requiredLevel": 146,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:egg": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:raspberry": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "yogashi_trifle": {
        "name": "mc:yogashi_trifle",
        "result": {
            "id": "mc:yogashi_trifle",
            "count": 2
        },
        "requiredLevel": 157,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:custard_cream": 1,
            "mc:fruit_jam": 1,
            "mc:whipped_cream": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 391.8,
        "baseXp": 261.2
    },
    "yogashi_gelato_pistachio": {
        "name": "mc:yogashi_gelato_pistachio",
        "result": {
            "id": "mc:yogashi_gelato_pistachio",
            "count": 2
        },
        "requiredLevel": 146,
        "needTemp": [
            170,
            200
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:milk_bucket": 1,
            "mc:almond": 1,
            "minecraft:sugar": 1,
            "mc:matcha": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "gratin_shrimp_mac": {
        "name": "mc:gratin_shrimp_mac",
        "result": "mc:gratin_shrimp_mac",
        "requiredLevel": 224,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:white_sauce": 1,
            "mc:cheese": 1,
            "mc:peeled_shrimp": 1,
            "mc:macaroni": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 552.6,
        "baseXp": 368.4
    },
    "gratin_dauphinois": {
        "name": "mc:gratin_dauphinois",
        "result": "mc:gratin_dauphinois",
        "requiredLevel": 224,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:white_sauce": 1,
            "mc:cheese": 1,
            "minecraft:potato": 2,
            "mc:fresh_cream": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 552.6,
        "baseXp": 368.4
    },
    "gratin_pumpkin": {
        "name": "mc:gratin_pumpkin",
        "result": "mc:gratin_pumpkin",
        "requiredLevel": 203,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:white_sauce": 1,
            "mc:cheese": 1,
            "mc:pumpkin_dice": 2,
            "mc:chicken_thigh": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 502.2,
        "baseXp": 334.8
    },
    "gratin_mochi": {
        "name": "mc:gratin_mochi",
        "result": "mc:gratin_mochi",
        "requiredLevel": 203,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:white_sauce": 1,
            "mc:cheese": 1,
            "mc:mochi_dough": 1,
            "mc:mentaiko": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 502.2,
        "baseXp": 334.8
    },
    "gratin_eggplant_meat": {
        "name": "mc:gratin_eggplant_meat",
        "result": "mc:gratin_eggplant_meat",
        "requiredLevel": 203,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:white_sauce": 1,
            "mc:cheese": 1,
            "mc:eggplant_slice": 1,
            "mc:meatsauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 502.2,
        "baseXp": 334.8
    },
    "gratin_doria_shrimp": {
        "name": "mc:gratin_doria_shrimp",
        "result": "mc:gratin_doria_shrimp",
        "requiredLevel": 245,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:white_sauce": 1,
            "mc:cheese": 1,
            "mc:cooked_rice": 1,
            "mc:peeled_shrimp": 1,
            "mc:squid_rings": 1,
            "mc:clam_meat": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 603.0,
        "baseXp": 402.0
    },
    "gratin_doria_meat": {
        "name": "mc:gratin_doria_meat",
        "result": "mc:gratin_doria_meat",
        "requiredLevel": 203,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:white_sauce": 1,
            "mc:cheese": 1,
            "mc:cooked_rice": 1,
            "mc:meatsauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 502.2,
        "baseXp": 334.8
    },
    "gratin_doria_chicken": {
        "name": "mc:gratin_doria_chicken",
        "result": "mc:gratin_doria_chicken",
        "requiredLevel": 245,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:white_sauce": 1,
            "mc:cheese": 1,
            "mc:cooked_rice": 1,
            "mc:chicken_thigh": 1,
            "mc:mushroom_slice": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 603.0,
        "baseXp": 402.0
    },
    "gratin_doria_curry": {
        "name": "mc:gratin_doria_curry",
        "result": "mc:gratin_doria_curry",
        "requiredLevel": 236,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:white_sauce": 1,
            "mc:cheese": 1,
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "minecraft:egg": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 581.4,
        "baseXp": 387.6
    },
    "gratin_moussaka": {
        "name": "mc:gratin_moussaka",
        "result": "mc:gratin_moussaka",
        "requiredLevel": 224,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:white_sauce": 1,
            "mc:cheese": 1,
            "mc:eggplant_slice": 2,
            "mc:lamb": 1,
            "mc:tomato_sauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 552.6,
        "baseXp": 368.4
    },
    "gratin_parmigiana": {
        "name": "mc:gratin_parmigiana",
        "result": "mc:gratin_parmigiana",
        "requiredLevel": 245,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:white_sauce": 1,
            "mc:cheese": 1,
            "mc:eggplant_slice": 2,
            "mc:tomato_sauce": 1,
            "mc:parmesan": 1,
            "mc:basil": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 603.0,
        "baseXp": 402.0
    },
    "gratin_cannelloni": {
        "name": "mc:gratin_cannelloni",
        "result": "mc:gratin_cannelloni",
        "requiredLevel": 245,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:white_sauce": 1,
            "mc:cheese": 1,
            "mc:lasagna_sheet": 1,
            "mc:ricotta": 1,
            "mc:spinach_chopped": 1,
            "mc:tomato_sauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 603.0,
        "baseXp": 402.0
    },
    "lasagna": {
        "name": "mc:lasagna",
        "result": {
            "id": "mc:lasagna",
            "count": 2
        },
        "requiredLevel": 223,
        "needTemp": [
            180,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:lasagna_sheet": 2,
            "mc:meatsauce": 1,
            "mc:bechamel": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:parmesan": 1,
            "mc:basil": 1
        },
        "maxToppings": 2,
        "baseMoney": 550.2,
        "baseXp": 366.8
    },
    "quattro_formaggi": {
        "name": "mc:quattro_formaggi",
        "result": "mc:quattro_formaggi",
        "requiredLevel": 240,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:mozzarella": 1,
            "mc:parmesan": 1,
            "mc:cheese": 1,
            "mc:blue_cheese_dip": 1,
            "mc:plate": 1
        },
        "toppings": {
            "minecraft:honey_bottle": 1
        },
        "maxToppings": 1,
        "baseMoney": 591.0,
        "baseXp": 394.0
    },
    "marinara_pizza": {
        "name": "mc:marinara_pizza",
        "result": "mc:marinara_pizza",
        "requiredLevel": 177,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:basil": 1
        },
        "maxToppings": 1,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "diavola_pizza": {
        "name": "mc:diavola_pizza",
        "result": "mc:diavola_pizza",
        "requiredLevel": 240,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:mozzarella": 1,
            "mc:salami": 1,
            "mc:chili_pepper": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:chili_oil": 1
        },
        "maxToppings": 1,
        "baseMoney": 591.0,
        "baseXp": 394.0
    },
    "bismarck_pizza": {
        "name": "mc:bismarck_pizza",
        "result": "mc:bismarck_pizza",
        "requiredLevel": 237,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:mozzarella": 1,
            "mc:ham": 1,
            "minecraft:egg": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:asparagus_cut": 1
        },
        "maxToppings": 1,
        "baseMoney": 583.8,
        "baseXp": 389.2
    },
    "seafood_pizza": {
        "name": "mc:seafood_pizza",
        "result": "mc:seafood_pizza",
        "requiredLevel": 244,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:peeled_shrimp": 1,
            "mc:squid_rings": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:clam_meat": 1,
            "mc:parsley": 1
        },
        "maxToppings": 2,
        "baseMoney": 600.6,
        "baseXp": 400.4
    },
    "teriyaki_chicken_pizza": {
        "name": "mc:teriyaki_chicken_pizza",
        "result": "mc:teriyaki_chicken_pizza",
        "requiredLevel": 268,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:teriyaki_sauce": 1,
            "mc:cheese": 1,
            "mc:chicken_thigh": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:nori": 1,
            "mc:onion_slice": 1
        },
        "maxToppings": 2,
        "baseMoney": 658.2,
        "baseXp": 438.8
    },
    "mochi_mentai_pizza": {
        "name": "mc:mochi_mentai_pizza",
        "result": "mc:mochi_mentai_pizza",
        "requiredLevel": 240,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:mentaiko": 1,
            "mc:mochi_dough": 1,
            "mc:cheese": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:nori": 1
        },
        "maxToppings": 1,
        "baseMoney": 591.0,
        "baseXp": 394.0
    },
    "calzone": {
        "name": "mc:calzone",
        "result": "mc:calzone",
        "requiredLevel": 243,
        "needTemp": [
            215,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pizza_dough": 1,
            "mc:ham": 1,
            "mc:ricotta": 1,
            "mc:mozzarella": 1,
            "mc:tomato_sauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 598.2,
        "baseXp": 398.8
    },
    "curry_doria": {
        "name": "mc:curry_doria",
        "result": "mc:curry_doria",
        "requiredLevel": 240,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:curry_roux": 1,
            "mc:cheese": 1,
            "minecraft:egg": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:parsley": 1
        },
        "maxToppings": 1,
        "baseMoney": 591.0,
        "baseXp": 394.0
    },
    "peking_duck": {
        "name": "mc:peking_duck",
        "result": {
            "id": "mc:peking_duck",
            "count": 2
        },
        "requiredLevel": 257,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:chicken": 1,
            "minecraft:honey_bottle": 1,
            "mc:crepe_sheet": 1,
            "mc:tianmianjiang": 1,
            "mc:leek": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cucumber": 1
        },
        "maxToppings": 1,
        "baseMoney": 631.8,
        "baseXp": 421.2
    },
    "char_siu": {
        "name": "mc:char_siu",
        "result": {
            "id": "mc:char_siu",
            "count": 3
        },
        "requiredLevel": 198,
        "needTemp": [
            180,
            210
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "minecraft:honey_bottle": 1,
            "mc:oyster_sauce": 1,
            "mc:star_anise": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cucumber": 1
        },
        "maxToppings": 1,
        "baseMoney": 490.2,
        "baseXp": 326.8
    },
    "crispy_pork_belly": {
        "name": "mc:crispy_pork_belly",
        "result": {
            "id": "mc:crispy_pork_belly",
            "count": 3
        },
        "requiredLevel": 175,
        "needTemp": [
            190,
            230
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:salt": 2,
            "mc:star_anise": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:mustard": 1
        },
        "maxToppings": 1,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "egg_tart": {
        "name": "mc:egg_tart",
        "result": {
            "id": "mc:egg_tart",
            "count": 4
        },
        "requiredLevel": 146,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:tart_shell": 1,
            "minecraft:egg": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "dolsot_bibimbap": {
        "name": "mc:dolsot_bibimbap",
        "result": "mc:dolsot_bibimbap",
        "requiredLevel": 280,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 14,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:beef_minced_meat": 1,
            "mc:spinach_chopped": 1,
            "mc:bean_sprouts": 1,
            "mc:carrot_julienne": 1,
            "mc:gochujang": 1,
            "minecraft:egg": 1,
            "minecraft:bowl": 1
        },
        "toppings": {
            "mc:sesame_oil": 1
        },
        "maxToppings": 1,
        "baseMoney": 687.0,
        "baseXp": 458.0
    },
    "gyeranppang": {
        "name": "mc:gyeranppang",
        "result": {
            "id": "mc:gyeranppang",
            "count": 2
        },
        "requiredLevel": 138,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 9,
        "ingredients": {
            "mc:pancake_batter": 1,
            "minecraft:egg": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 346.2,
        "baseXp": 230.8
    },
    "tandoori_chicken": {
        "name": "mc:tandoori_chicken",
        "result": {
            "id": "mc:tandoori_chicken",
            "count": 2
        },
        "requiredLevel": 234,
        "needTemp": [
            210,
            230
        ],
        "baseActions": 13,
        "ingredients": {
            "minecraft:chicken": 1,
            "mc:yogurt": 1,
            "mc:chili_powder": 1,
            "mc:garam_masala": 1,
            "mc:lemon_juice": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:onion_slice": 1,
            "mc:lemon": 1
        },
        "maxToppings": 2,
        "baseMoney": 576.6,
        "baseXp": 384.4
    },
    "garlic_naan": {
        "name": "mc:garlic_naan",
        "result": {
            "id": "mc:garlic_naan",
            "count": 2
        },
        "requiredLevel": 153,
        "needTemp": [
            210,
            230
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:naan_dough": 1,
            "mc:garlic": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:cilantro": 1
        },
        "maxToppings": 1,
        "baseMoney": 382.2,
        "baseXp": 254.8
    },
    "cheese_naan": {
        "name": "mc:cheese_naan",
        "result": {
            "id": "mc:cheese_naan",
            "count": 2
        },
        "requiredLevel": 165,
        "needTemp": [
            210,
            230
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:naan_dough": 1,
            "mc:cheese": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 411.0,
        "baseXp": 274.0
    },
    "onion_gratin_soup": {
        "name": "mc:onion_gratin_soup",
        "result": {
            "id": "mc:onion_gratin_soup",
            "count": 2
        },
        "requiredLevel": 205,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:onion_slice": 2,
            "mc:butter": 1,
            "mc:consomme": 1,
            "mc:bread_crouton": 1,
            "mc:cheese": 1,
            "minecraft:bowl": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "quiche_lorraine": {
        "name": "mc:quiche_lorraine",
        "result": {
            "id": "mc:quiche_lorraine",
            "count": 4
        },
        "requiredLevel": 203,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:bacon": 1,
            "minecraft:egg": 2,
            "mc:fresh_cream": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 502.2,
        "baseXp": 334.8
    },
    "croque_madame": {
        "name": "mc:croque_madame",
        "result": "mc:croque_madame",
        "requiredLevel": 212,
        "needTemp": [
            200,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:ham": 1,
            "mc:cheese": 1,
            "mc:bechamel": 1,
            "minecraft:egg": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 523.8,
        "baseXp": 349.2
    },
    "duck_confit": {
        "name": "mc:duck_confit",
        "result": "mc:duck_confit",
        "requiredLevel": 205,
        "needTemp": [
            90,
            120
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:chicken": 1,
            "mc:salt": 1,
            "mc:food_oil": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "minecraft:potato": 1
        },
        "maxToppings": 1,
        "baseMoney": 507.0,
        "baseXp": 338.0
    },
    "canele": {
        "name": "mc:canele",
        "result": {
            "id": "mc:canele",
            "count": 4
        },
        "requiredLevel": 188,
        "needTemp": [
            210,
            230
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:flour": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:rum": 1,
            "mc:vanilla": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 466.2,
        "baseXp": 310.8
    },
    "mille_feuille": {
        "name": "mc:mille_feuille",
        "result": {
            "id": "mc:mille_feuille",
            "count": 4
        },
        "requiredLevel": 136,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:custard_cream": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 341.4,
        "baseXp": 227.6
    },
    "bruschetta": {
        "name": "mc:bruschetta",
        "result": {
            "id": "mc:bruschetta",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:francepan": 1,
            "mc:tomato_cut": 1,
            "mc:garlic": 1,
            "mc:ovlive_oil": 1,
            "mc:basil": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "pastel_de_nata": {
        "name": "mc:pastel_de_nata",
        "result": {
            "id": "mc:pastel_de_nata",
            "count": 4
        },
        "requiredLevel": 166,
        "needTemp": [
            210,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pie_dough": 1,
            "minecraft:egg": 1,
            "mc:fresh_cream": 1,
            "minecraft:sugar": 1,
            "mc:cinnamon_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "pretzel": {
        "name": "mc:pretzel",
        "result": {
            "id": "mc:pretzel",
            "count": 2
        },
        "requiredLevel": 157,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:baking_powder": 1,
            "minecraft:paper": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 391.8,
        "baseXp": 261.2
    },
    "apfelstrudel": {
        "name": "mc:apfelstrudel",
        "result": {
            "id": "mc:apfelstrudel",
            "count": 4
        },
        "requiredLevel": 175,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pie_dough": 1,
            "minecraft:apple": 2,
            "mc:raisin": 1,
            "mc:cinnamon_powder": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "shepherds_pie": {
        "name": "mc:shepherds_pie",
        "result": {
            "id": "mc:shepherds_pie",
            "count": 2
        },
        "requiredLevel": 243,
        "needTemp": [
            190,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:lamb": 1,
            "mc:mashed_potato": 1,
            "mc:onion_mizin": 1,
            "minecraft:carrot": 1,
            "mc:gravy": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 598.2,
        "baseXp": 398.8
    },
    "roast_beef_yorkshire": {
        "name": "mc:roast_beef_yorkshire",
        "result": {
            "id": "mc:roast_beef_yorkshire",
            "count": 2
        },
        "requiredLevel": 262,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_loin": 1,
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:milk_bucket": 1,
            "mc:gravy": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 643.8,
        "baseXp": 429.2
    },
    "cornish_pasty": {
        "name": "mc:cornish_pasty",
        "result": {
            "id": "mc:cornish_pasty",
            "count": 2
        },
        "requiredLevel": 192,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:beef_thin_slices": 1,
            "minecraft:potato": 1,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 475.8,
        "baseXp": 317.2
    },
    "baklava": {
        "name": "mc:baklava",
        "result": {
            "id": "mc:baklava",
            "count": 4
        },
        "requiredLevel": 146,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:chopped_walnuts": 1,
            "minecraft:honey_bottle": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "pita": {
        "name": "mc:pita",
        "result": {
            "id": "mc:pita",
            "count": 3
        },
        "requiredLevel": 148,
        "needTemp": [
            220,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:salt": 1,
            "mc:water_cup": 1,
            "mc:baking_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 370.2,
        "baseXp": 246.8
    },
    "enchiladas": {
        "name": "mc:enchiladas",
        "result": {
            "id": "mc:enchiladas",
            "count": 2
        },
        "requiredLevel": 234,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:corn_tortilla": 1,
            "mc:chicken_thigh": 1,
            "mc:chili_powder": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 576.6,
        "baseXp": 384.4
    },
    "pao_de_queijo": {
        "name": "mc:pao_de_queijo",
        "result": {
            "id": "mc:pao_de_queijo",
            "count": 4
        },
        "requiredLevel": 137,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:potato_starch": 1,
            "mc:cheese": 1,
            "minecraft:egg": 1,
            "minecraft:milk_bucket": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 343.8,
        "baseXp": 229.2
    },
    "empanada": {
        "name": "mc:empanada",
        "result": {
            "id": "mc:empanada",
            "count": 3
        },
        "requiredLevel": 194,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:beef_minced_meat": 1,
            "mc:onion_mizin": 1,
            "mc:boiled_egg": 1,
            "mc:ovlive": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 480.6,
        "baseXp": 320.4
    },
    "tres_leches": {
        "name": "mc:tres_leches",
        "result": {
            "id": "mc:tres_leches",
            "count": 4
        },
        "requiredLevel": 155,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sponge_cake": 1,
            "mc:condensed_milk": 1,
            "minecraft:milk_bucket": 1,
            "mc:fresh_cream": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "pavlova": {
        "name": "mc:pavlova",
        "result": {
            "id": "mc:pavlova",
            "count": 4
        },
        "requiredLevel": 177,
        "needTemp": [
            100,
            130
        ],
        "baseActions": 12,
        "ingredients": {
            "minecraft:egg": 2,
            "minecraft:sugar": 1,
            "mc:whipped_cream": 1,
            "mc:kiwi": 1,
            "mc:straw_berry": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "meat_pie": {
        "name": "mc:meat_pie",
        "result": {
            "id": "mc:meat_pie",
            "count": 2
        },
        "requiredLevel": 210,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:beef_minced_meat": 1,
            "mc:gravy": 1,
            "mc:onion_mizin": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:tomato_catsup": 1
        },
        "maxToppings": 1,
        "baseMoney": 519.0,
        "baseXp": 346.0
    },
    "dimsum_malay_cake": {
        "name": "mc:dimsum_malay_cake",
        "result": {
            "id": "mc:dimsum_malay_cake",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:flour": 1,
            "mc:brown_sugar": 1,
            "minecraft:egg": 1,
            "mc:baking_powder": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "cn2_mooncake": {
        "name": "mc:cn2_mooncake",
        "result": "mc:cn2_mooncake",
        "requiredLevel": 189,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:lotus_root": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 468.6,
        "baseXp": 312.4
    },
    "in2_paratha": {
        "name": "mc:in2_paratha",
        "result": "mc:in2_paratha",
        "requiredLevel": 169,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 420.6,
        "baseXp": 280.4
    },
    "in2_keema_naan": {
        "name": "mc:in2_keema_naan",
        "result": "mc:in2_keema_naan",
        "requiredLevel": 192,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:naan_dough": 1,
            "mc:mixed_minced": 1,
            "mc:garam_masala": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 475.8,
        "baseXp": 317.2
    },
    "me2_pide": {
        "name": "mc:me2_pide",
        "result": "mc:me2_pide",
        "requiredLevel": 194,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:cheese": 1,
            "minecraft:egg": 1,
            "mc:mixed_minced": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 480.6,
        "baseXp": 320.4
    },
    "me2_kunafa": {
        "name": "mc:me2_kunafa",
        "result": "mc:me2_kunafa",
        "requiredLevel": 171,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:cheese": 1,
            "mc:butter": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 425.4,
        "baseXp": 283.6
    },
    "latam2_dulce_leche": {
        "name": "mc:latam2_dulce_leche",
        "result": "mc:latam2_dulce_leche",
        "requiredLevel": 172,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:cookie_dough": 1,
            "mc:condensed_milk": 1,
            "mc:coconut": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 427.8,
        "baseXp": 285.2
    },
    "eu2_beef_wellington": {
        "name": "mc:eu2_beef_wellington",
        "result": "mc:eu2_beef_wellington",
        "requiredLevel": 192,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_loin": 1,
            "mc:pie_dough": 1,
            "mc:mushroom_slice": 1,
            "mc:ham": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 475.8,
        "baseXp": 317.2
    },
    "eu2_cottage_pie": {
        "name": "mc:eu2_cottage_pie",
        "result": "mc:eu2_cottage_pie",
        "requiredLevel": 203,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_minced_meat": 1,
            "mc:mashed_potato": 1,
            "minecraft:carrot": 1,
            "mc:gravy": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 502.2,
        "baseXp": 334.8
    },
    "eu2_toad_hole": {
        "name": "mc:eu2_toad_hole",
        "result": "mc:eu2_toad_hole",
        "requiredLevel": 203,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:sausage": 2,
            "mc:flour": 1,
            "minecraft:egg": 1,
            "minecraft:milk_bucket": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 502.2,
        "baseXp": 334.8
    },
    "eu2_cassoulet": {
        "name": "mc:eu2_cassoulet",
        "result": "mc:eu2_cassoulet",
        "requiredLevel": 203,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:lentils": 2,
            "mc:sausage": 1,
            "minecraft:chicken": 1,
            "mc:bacon": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 502.2,
        "baseXp": 334.8
    },
    "eu2_sole_meuniere": {
        "name": "mc:eu2_sole_meuniere",
        "result": "mc:eu2_sole_meuniere",
        "requiredLevel": 201,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flounder": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:lemon": 1,
            "mc:parsley": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 497.4,
        "baseXp": 331.6
    },
    "eu2_tartiflette": {
        "name": "mc:eu2_tartiflette",
        "result": "mc:eu2_tartiflette",
        "requiredLevel": 192,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:potato": 2,
            "mc:bacon": 1,
            "mc:cheese": 2,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 475.8,
        "baseXp": 317.2
    },
    "eu2_paella_negra": {
        "name": "mc:eu2_paella_negra",
        "result": "mc:eu2_paella_negra",
        "requiredLevel": 212,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:rice_polished": 1,
            "mc:squid_rings": 1,
            "minecraft:ink_sac": 1,
            "mc:garlic": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 523.8,
        "baseXp": 349.2
    },
    "eu2_tortilla_es": {
        "name": "mc:eu2_tortilla_es",
        "result": "mc:eu2_tortilla_es",
        "requiredLevel": 192,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "minecraft:egg": 3,
            "minecraft:potato": 2,
            "mc:onion_slice": 1,
            "mc:ovlive_oil": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 475.8,
        "baseXp": 317.2
    },
    "eu2_bacalhau": {
        "name": "mc:eu2_bacalhau",
        "result": "mc:eu2_bacalhau",
        "requiredLevel": 212,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cod_fillet": 1,
            "mc:salt": 1,
            "minecraft:potato": 1,
            "minecraft:egg": 2,
            "mc:onion_slice": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 523.8,
        "baseXp": 349.2
    },
    "eu2_schnitzel": {
        "name": "mc:eu2_schnitzel",
        "result": "mc:eu2_schnitzel",
        "requiredLevel": 245,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:pork_loin": 1,
            "mc:flour": 1,
            "minecraft:egg": 1,
            "mc:breadcrumbs": 1,
            "mc:butter": 1,
            "mc:lemon": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 603.0,
        "baseXp": 402.0
    },
    "eu2_smorrebrod": {
        "name": "mc:eu2_smorrebrod",
        "result": "mc:eu2_smorrebrod",
        "requiredLevel": 192,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:shokupan": 1,
            "mc:salmon_fillet": 1,
            "mc:boiled_egg": 1,
            "mc:cucumber": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 475.8,
        "baseXp": 317.2
    },
    "eu2_raclette": {
        "name": "mc:eu2_raclette",
        "result": "mc:eu2_raclette",
        "requiredLevel": 195,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:cheese": 2,
            "minecraft:potato": 2,
            "mc:pickles": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 483.0,
        "baseXp": 322.0
    },
    "eu2_rosti": {
        "name": "mc:eu2_rosti",
        "result": "mc:eu2_rosti",
        "requiredLevel": 160,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "minecraft:potato": 2,
            "mc:butter": 1,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 399.0,
        "baseXp": 266.0
    },
    "eu2_waffle_liege": {
        "name": "mc:eu2_waffle_liege",
        "result": "mc:eu2_waffle_liege",
        "requiredLevel": 180,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "minecraft:sugar": 1,
            "mc:yeast": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 447.0,
        "baseXp": 298.0
    },
    "eu2_stroopwafel": {
        "name": "mc:eu2_stroopwafel",
        "result": "mc:eu2_stroopwafel",
        "requiredLevel": 183,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:flour": 1,
            "mc:caramel_sauce": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 454.2,
        "baseXp": 302.8
    },
    "eu2_spanakopita": {
        "name": "mc:eu2_spanakopita",
        "result": "mc:eu2_spanakopita",
        "requiredLevel": 192,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:spinach_chopped": 2,
            "mc:cheese": 1,
            "minecraft:egg": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 475.8,
        "baseXp": 317.2
    },
    "w3_doria": {
        "name": "mc:w3_doria",
        "result": "mc:w3_doria",
        "requiredLevel": 234,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:cooked_rice": 1,
            "mc:bechamel": 1,
            "mc:mixed_minced": 1,
            "mc:tomato_sauce": 1,
            "mc:cheese": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 576.6,
        "baseXp": 384.4
    },
    "w3_chikuwa_pan": {
        "name": "mc:w3_chikuwa_pan",
        "result": {
            "id": "mc:w3_chikuwa_pan",
            "count": 2
        },
        "requiredLevel": 187,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:chikuwa": 1,
            "mc:tuna_fillet": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 463.8,
        "baseXp": 309.2
    },
    "w3_shio_pan": {
        "name": "mc:w3_shio_pan",
        "result": {
            "id": "mc:w3_shio_pan",
            "count": 3
        },
        "requiredLevel": 116,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 10,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 2,
            "mc:salt": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 293.4,
        "baseXp": 195.6
    },
    "w3_ham_cheese_roll": {
        "name": "mc:w3_ham_cheese_roll",
        "result": {
            "id": "mc:w3_ham_cheese_roll",
            "count": 2
        },
        "requiredLevel": 164,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:ham": 1,
            "mc:cheese": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "w3_siu_yuk": {
        "name": "mc:w3_siu_yuk",
        "result": {
            "id": "mc:w3_siu_yuk",
            "count": 2
        },
        "requiredLevel": 231,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "mc:salt": 1,
            "mc:rice_vinegar": 1,
            "mc:star_anise": 1,
            "mc:plate": 1
        },
        "toppings": {
            "mc:mustard": 1
        },
        "maxToppings": 1,
        "baseMoney": 569.4,
        "baseXp": 379.6
    },
    "w3_peking_duck": {
        "name": "mc:w3_peking_duck",
        "result": "mc:w3_peking_duck",
        "requiredLevel": 250,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:chicken_breast": 1,
            "mc:flour": 1,
            "mc:tianmianjiang": 1,
            "mc:cucumber_slice": 1,
            "mc:leek": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 615.0,
        "baseXp": 410.0
    },
    "w3_tikka": {
        "name": "mc:w3_tikka",
        "result": {
            "id": "mc:w3_tikka",
            "count": 2
        },
        "requiredLevel": 218,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:yogurt": 1,
            "mc:garam_masala": 1,
            "mc:chili_powder": 1,
            "minecraft:stick": 2
        },
        "toppings": {
            "mc:lemon": 1
        },
        "maxToppings": 1,
        "baseMoney": 538.2,
        "baseXp": 358.8
    },
    "w3_kunefe": {
        "name": "mc:w3_kunefe",
        "result": {
            "id": "mc:w3_kunefe",
            "count": 2
        },
        "requiredLevel": 164,
        "needTemp": [
            200,
            230
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:mozzarella": 1,
            "mc:butter": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 408.6,
        "baseXp": 272.4
    },
    "w3_bobotie": {
        "name": "mc:w3_bobotie",
        "result": {
            "id": "mc:w3_bobotie",
            "count": 2
        },
        "requiredLevel": 243,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:beef_minced_meat": 1,
            "mc:curry_powder": 1,
            "mc:raisin": 1,
            "mc:egg_beaten": 1,
            "minecraft:milk_bucket": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 598.2,
        "baseXp": 398.8
    },
    "w3_crema_catalana": {
        "name": "mc:w3_crema_catalana",
        "result": {
            "id": "mc:w3_crema_catalana",
            "count": 2
        },
        "requiredLevel": 166,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:egg_beaten": 1,
            "minecraft:milk_bucket": 1,
            "minecraft:sugar": 1,
            "mc:lemon": 1,
            "mc:cinnamon_powder": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 413.4,
        "baseXp": 275.6
    },
    "w3_confit_canard": {
        "name": "mc:w3_confit_canard",
        "result": "mc:w3_confit_canard",
        "requiredLevel": 217,
        "needTemp": [
            90,
            120
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:chicken_thigh": 1,
            "mc:salt": 1,
            "mc:food_oil": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {
            "minecraft:potato": 1
        },
        "maxToppings": 1,
        "baseMoney": 535.8,
        "baseXp": 357.2
    },
    "w3_creme_brulee_lav": {
        "name": "mc:w3_creme_brulee_lav",
        "result": {
            "id": "mc:w3_creme_brulee_lav",
            "count": 2
        },
        "requiredLevel": 146,
        "needTemp": [
            140,
            160
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:fresh_cream": 1,
            "minecraft:egg": 1,
            "minecraft:sugar": 1,
            "mc:mint": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 365.4,
        "baseXp": 243.6
    },
    "w3_croissant_almond": {
        "name": "mc:w3_croissant_almond",
        "result": {
            "id": "mc:w3_croissant_almond",
            "count": 3
        },
        "requiredLevel": 155,
        "needTemp": [
            200,
            220
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:sliced_almonds": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 387.0,
        "baseXp": 258.0
    },
    "w3_fish_pie": {
        "name": "mc:w3_fish_pie",
        "result": {
            "id": "mc:w3_fish_pie",
            "count": 2
        },
        "requiredLevel": 232,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:white_fish_fillet": 1,
            "mc:peeled_shrimp": 1,
            "mc:white_sauce": 1,
            "mc:mashed_potato": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 571.8,
        "baseXp": 381.2
    },
    "w3_sunday_roast": {
        "name": "mc:w3_sunday_roast",
        "result": {
            "id": "mc:w3_sunday_roast",
            "count": 2
        },
        "requiredLevel": 280,
        "needTemp": [
            180,
            220
        ],
        "baseActions": 13,
        "ingredients": {
            "mc:beef_loin": 1,
            "minecraft:potato": 1,
            "minecraft:carrot": 1,
            "mc:gravy": 1,
            "mc:flour": 1,
            "minecraft:egg": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 687.0,
        "baseXp": 458.0
    },
    "w3_kanelbulle": {
        "name": "mc:w3_kanelbulle",
        "result": {
            "id": "mc:w3_kanelbulle",
            "count": 3
        },
        "requiredLevel": 175,
        "needTemp": [
            190,
            210
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:cinnamon_powder": 1,
            "mc:cardamom": 1,
            "minecraft:sugar": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 435.0,
        "baseXp": 290.0
    },
    "w3_bbq_ribs": {
        "name": "mc:w3_bbq_ribs",
        "result": {
            "id": "mc:w3_bbq_ribs",
            "count": 2
        },
        "requiredLevel": 244,
        "needTemp": [
            150,
            180
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_boned_rib": 1,
            "mc:bbq_sauce": 1,
            "minecraft:sugar": 1,
            "mc:garlic": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 600.6,
        "baseXp": 400.4
    },
    "w3_brisket": {
        "name": "mc:w3_brisket",
        "result": {
            "id": "mc:w3_brisket",
            "count": 2
        },
        "requiredLevel": 253,
        "needTemp": [
            110,
            140
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:beef_leg": 1,
            "mc:salt": 1,
            "mc:pepper": 1,
            "mc:bbq_sauce": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 622.2,
        "baseXp": 414.8
    },
    "w3_pulled_pork_plate": {
        "name": "mc:w3_pulled_pork_plate",
        "result": {
            "id": "mc:w3_pulled_pork_plate",
            "count": 2
        },
        "requiredLevel": 244,
        "needTemp": [
            110,
            140
        ],
        "baseActions": 11,
        "ingredients": {
            "mc:pork_shoulder_loin": 1,
            "mc:bbq_sauce": 1,
            "mc:cabbage_shredded": 1,
            "mc:mayonnaise": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 600.6,
        "baseXp": 400.4
    },
    "w3_pecan_pie": {
        "name": "mc:w3_pecan_pie",
        "result": {
            "id": "mc:w3_pecan_pie",
            "count": 4
        },
        "requiredLevel": 184,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:pie_dough": 1,
            "mc:chopped_walnuts": 1,
            "mc:brown_sugar": 1,
            "minecraft:egg": 1,
            "mc:butter": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 456.6,
        "baseXp": 304.4
    },
    "w3_butter_tart": {
        "name": "mc:w3_butter_tart",
        "result": {
            "id": "mc:w3_butter_tart",
            "count": 4
        },
        "requiredLevel": 177,
        "needTemp": [
            180,
            200
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:tart_shell": 1,
            "mc:butter": 1,
            "mc:brown_sugar": 1,
            "mc:maple_syrup": 1,
            "mc:raisin": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 439.8,
        "baseXp": 293.2
    },
    "w3_alfajores": {
        "name": "mc:w3_alfajores",
        "result": {
            "id": "mc:w3_alfajores",
            "count": 3
        },
        "requiredLevel": 157,
        "needTemp": [
            170,
            190
        ],
        "baseActions": 12,
        "ingredients": {
            "mc:corn_starch": 1,
            "mc:flour": 1,
            "mc:butter": 1,
            "mc:condensed_milk": 1,
            "mc:coconut": 1,
            "mc:plate": 1
        },
        "toppings": {},
        "maxToppings": 0,
        "baseMoney": 391.8,
        "baseXp": 261.2
    }
    // Food catalog end
};
