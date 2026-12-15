// Set this to the deployed fss-admin Worker URL after the Worker is updated.
// Example: https://fss-admin.YOUR-SUBDOMAIN.workers.dev/api/public-data
const FSS_PUBLIC_API_URL = "https://fss-admin.topkek7999.workers.dev/api/public-data";

// =============================================================
// 1. DATA
// =============================================================
// Each item uses BOTH:
//   rarity: "Power" | "Limited" | "Exotic" | "Legendary" | "Epic" | "Uncommon" | "Common"
//   rarityScore: 1-10
let ITEMS = [
        // ===== CONTENT CREATOR GIFTS =====
    {
        name: "Bmydodo's Creator Gift",
        notice: "🌪️ Item in the gift is a Dribble",
        value: "O/C", range: "[N/A]", stability: "Rising", demand: 8,
        rarityScore: 10, rarity: "Legendary",
        origin: "Content Creator Gift", tier: "ccgift",
        image: "/images/bmygift.png",
        numericValue: 0
    },
    {
        name: "ZAP's Creator Gift",
        notice: "🃏 Item in the gift is a Card Set",
        value: "435K", range: "[N/A]", stability: "Overpaid", demand: 7,
        rarityScore: 8, rarity: "Legendary",
        origin: "Content Creator Gift", tier: "ccgift",
        image: "https://tr.rbxcdn.com/180DAY-19c7accae9802b76c3b9f82e7ed3ce64/420/420/Image/Webp/noFilter",
        numericValue: 435000
    },
    {
        name: "Hemix's Creator Gift",
        notice: "🎵 Item in the gift is a Goal Theme",
        value: "365K", range: "[N/A]", stability: "Doing Well", demand: 5,
        rarityScore: 8, rarity: "Legendary",
        origin: "Content Creator Gift", tier: "ccgift",
        image: "https://tr.rbxcdn.com/180DAY-fac781ed31eacac14e60e3e7be57e2cf/420/420/Image/Webp/noFilter",
        numericValue: 365000
    },
    {
        name: "Tuttletree's Creator Gift",
        notice: "🎵 Value may be inaccurate, this item will have ~20-30 copies. Item in the gift is a Goal Theme",
        value: "300K", range: "[N/A]", stability: "Doing Well", demand: 5,
        rarityScore: 8, rarity: "Legendary",
        origin: "Content Creator Gift", tier: "ccgift",
        image: "/images/tuttlegift.png",
        numericValue: 300000
    },
    {
        name: "Ryan's Creator Gift",
        notice: "🎵 Item in the gift is a Goal Theme",
        value: "225K", range: "[N/A]", stability: "Doing Well", demand: 7,
        rarityScore: 7, rarity: "Legendary",
        origin: "Content Creator Gift", tier: "ccgift",
        image: "https://tr.rbxcdn.com/180DAY-b6e10691e8e77bfdeff10084b64aebda/420/420/Image/Webp/noFilter",
        numericValue: 225000
    },
    {
        name: "Kylx's Creator Gift",
        notice: "🃏 Item in the gift is a Card Set",
        value: "165K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 7, rarity: "Legendary",
        origin: "Content Creator Gift", tier: "ccgift",
        image: "https://tr.rbxcdn.com/180DAY-d8588c974e70b99ff96319d90ea99bd9/420/420/Image/Webp/noFilter",
        numericValue: 165000
    },
    {
        name: "Janky's Creator Gift",
        notice: "🎩 Item in the gift is an Accessory",
        value: "140K", range: "[N/A]", stability: "Doing Well", demand: 6,
        rarityScore: 5, rarity: "Legendary",
        origin: "Content Creator Gift", tier: "ccgift",
        image: "https://tr.rbxcdn.com/180DAY-dc3c866fe647d3ecc06b73e7c5df4a5e/420/420/Image/Webp/noFilter",
        numericValue: 140000
    },
    {
        name: "Mgamer's Creator Gift",
        notice: "👟 Item in the gift is Shoes",
        value: "120K", range: "[N/A]", stability: "Stable", demand: 5,
        rarityScore: 6, rarity: "Legendary",
        origin: "Content Creator Gift", tier: "ccgift",
        image: "https://tr.rbxcdn.com/180DAY-b2067fa940182e168f83afded27e065a/420/420/Image/Webp/noFilter",
        numericValue: 120000
    },
    {
        name: "Axizxn's Creator Gift",
        notice: "🎩 Item in the gift is an Accessory",
        value: "85K", range: "[N/A]", stability: "Doing Well", demand: 4,
        rarityScore: 4, rarity: "Legendary",
        origin: "Content Creator Gift", tier: "ccgift",
        image: "https://tr.rbxcdn.com/180DAY-880f66ff2058a4a69f810d3cd5a2b85d/420/420/Image/Webp/noFilter",
        numericValue: 85000
    },
    {
        name: "Shadow's Creator Gift",
        notice: "🃏 Item in the gift is a Card Set",
        value: "65K", range: "[N/A]", stability: "Doing Well", demand: 5,
        rarityScore: 4, rarity: "Legendary",
        origin: "Content Creator Gift", tier: "ccgift",
        image: "/images/shadowgift.png",
        numericValue: 65000
    },
    {
        name: "Dioz's Creator Gift",
        value: "N/A", range: "[N/A]", stability: "", demand: 0,
        rarityScore: 0, rarity: "Legendary",
        origin: "Content Creator Gift", tier: "ccgift",
        image: "https://tr.rbxcdn.com/180DAY-67e9fec263d996115b8036acb2047ae2/420/420/Image/Webp/noFilter",
        numericValue: 0
    },
    {
        name: "Mr.Paulus's Creator Gift",
        value: "N/A", range: "[N/A]", stability: "", demand: 0,
        rarityScore: 0, rarity: "Legendary",
        origin: "Content Creator Gift", tier: "ccgift",
        image: "https://tr.rbxcdn.com/180DAY-7b9195ac16605a19a651e907c920c57f/420/420/Image/Webp/noFilter",
        numericValue: 0
    },
    // ===== TIER 4 (DEV) =====
    {
        name: "FCWC Back Trophy",
        value: "O/C", range: "[N/A]", stability: "Rising", demand: 6,
        rarityScore: 10, rarity: "Limited",
        origin: "Robux Limited", tier: "tier4",
        image: "https://tr.rbxcdn.com/180DAY-621badb24bf45075901a5b96afd87717/420/420/BackAccessory/Webp/noFilter",
        numericValue: 0
    },
    {
        name: "Developer's Set",
        stability: "Rising", demand: 6,
        rarityScore: 10, rarity: "Epic",
        origin: "Being Developer", tier: "tier4", isDual: true,
        items: [
            { name: "Developer Card", value: "2M", image: "https://tr.rbxcdn.com/180DAY-bd42c4eda9559444942f01160e622be2/420/420/Image/Webp/noFilter", numericValue: 2000000 },
            { name: "Developer Frame", value: "2M", image: "https://tr.rbxcdn.com/180DAY-5fef143e8a4e1a3bb8d7d5c12effa7ab/420/420/Image/Png/noFilter", numericValue: 2000000 }
        ]
    },
    {
        name: "Bunny Set",
        stability: "Rising", demand: 7,
        rarityScore: 10, rarity: "Exotic",
        origin: "2025 Easter Puzzle", tier: "tier4", isDual: true,
        items: [
            { name: "Bunny Card", value: "1.55M", image: "https://tr.rbxcdn.com/180DAY-8ac467d583734ca4d8101a8b87171758/420/420/Image/Webp/noFilter", numericValue: 1550000 },
            { name: "Bunny Frame", value: "1.55M", image: "https://tr.rbxcdn.com/180DAY-0c33b2d8786b0bbf6ab9d0292905f6ea/420/420/Image/Png/noFilter", numericValue: 1550000 }
        ]
    },
    {
        name: "Developer's Wristband",
        value: "1.5M", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 9, rarity: "Exotic",
        origin: "Being Developer", tier: "tier4",
        image: "/images/devband.png", numericValue: 1500000
    },
    {
        name: "LMT Set",
        stability: "Rising", demand: 5,
        rarityScore: 9, rarity: "Legendary",
        origin: "Being LMT", tier: "tier4", isDual: true,
        items: [
            { name: "LMT Card", value: "1.15M", image: "https://tr.rbxcdn.com/180DAY-c75c35cef5c1fce57bd108871c51ce7d/420/420/Image/Webp/noFilter", numericValue: 1150000 },
            { name: "LMT Frame", value: "1.05M", image: "https://tr.rbxcdn.com/180DAY-7946ec03151612a29574177dc29bde00/420/420/Image/Png/noFilter", numericValue: 1050000 }
        ]
    },
    {
        name: "Super League Set",
        stability: "Rising", demand: 5,
        rarityScore: 9, rarity: "Legendary",
        origin: "Winning SL #5", tier: "tier4", isDual: true,
        items: [
            { name: "Super League Card", value: "1.05M", image: "https://tr.rbxcdn.com/180DAY-b5c7e5c916e6f2eab6aa604d2f132e9d/420/420/Image/Webp/noFilter", numericValue: 1050000 },
            { name: "Super League Frame", value: "900K", image: "https://tr.rbxcdn.com/180DAY-59fd9472e20d348d8f861a718e08fb88/420/420/Image/Png/noFilter", numericValue: 900000 }
        ]
    },
    {
        name: "Mimimimi",
        customId: "135283034264289",
        value: "1M", range: "[N/A]", stability: "Doing Well", demand: 5,
        rarityScore: 9, rarity: "Exotic",
        origin: "Developer Gift", tier: "tier4",
        image: "https://tr.rbxcdn.com/180DAY-1f250e5125c954fe56ae6d2ba660b407/420/420/Image/Png/noFilter",
        numericValue: 1000000
    },
    { 
        name: "Spooky Anthem", 
        customId: "88819978103762",
        value: "875K", range: "[N/A]", stability: "Doing Well", 
        demand: 5, rarityScore: 9, 
        rarity: "Limited", origin: "Limited Quantity Code", 
        tier: "tier4", 
        image: "/images/spookyanthem.png", 
        numericValue: 875000
    }, 
    {
        name: "Hava Nagila",
        customId: "1845924914",
        value: "850K", range: "[N/A]", stability: "Overpaid", demand: 6,
        rarityScore: 9, rarity: "Legendary",
        origin: "Developer Gift", tier: "tier4",
        image: "https://tr.rbxcdn.com/180DAY-6bcf89e94316a7dc888ac4a7013ff28a/420/420/Image/Png/noFilter",
        numericValue: 850000
    },

    // ===== HIGH TIER =====
    {
        name: "SL Glory",
        value: "500K", range: "[N/A]", stability: "Overpaid", demand: 4,
        rarityScore: 9, rarity: "Rare",
        origin: "Art Contest Gift", tier: "high",
        image: "https://tr.rbxcdn.com/180DAY-9d2f35449a8a56132185ff213e1ed513/420/420/Image/Webp/noFilter",
        numericValue: 500000
    },
    {
        name: "El Skullcito",
        value: "375K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 8, rarity: "Rare",
        origin: "Art Contest Gift", tier: "high",
        image: "https://tr.rbxcdn.com/180DAY-e055b71e4fce7e428f7644f5447b5bb7/420/420/Image/Webp/noFilter",
        numericValue: 375000
    },
    {
        name: "Sakura Spirit",
        value: "350K", range: "[N/A]", stability: "Doing Well", demand: 5,
        rarityScore: 8, rarity: "Limited",
        origin: "Credit Shop", tier: "high",
        image: "/images/sakuraspirit.png",
        numericValue: 350000
    },
    { 
        name: "EzraArcanum Developer Set", 
        stability: "Doing Well", demand: 4, rarityScore: 7, 
        rarity: "Limited", origin: "Gold Pack & Free Pack", 
        tier: "high", isDual: true,
        items: [
            { name: "EzraArcanum Card", value: "345K", image: "/images/ezracard.png", numericValue: 345000 },
            { name: "EzraArcanum Frame", value: "120K", image: "https://tr.rbxcdn.com/180DAY-dad68af46443efec664427e770fb9192/420/420/Image/Png/noFilter", numericValue: 120000 }
        ] 
    },
    {
        name: "Orange Dance",
        value: "237.5K", range: "[N/A]", stability: "Doing Well", demand: 7,
        rarityScore: 5, rarity: "Limited",
        origin: "Robux Pack", tier: "high",
        image: "/images/orange.png",
        numericValue: 237500
    },
    {
        name: "Ghosdeeri",
        value: "237.5K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 6, rarity: "Exotic",
        origin: "Mystic Pack", tier: "high",
        image: "https://tr.rbxcdn.com/180DAY-82ce43f5ffad45ef29697754aa98d5f3/420/420/Hat/Webp/noFilter",
        numericValue: 237500
    },
    {
        name: "Pumpkin Wristband",
        value: "230K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 7, rarity: "Limited",
        origin: "Limited Quantity Code", tier: "high",
        image: "/images/pumpkinband.png",
        numericValue: 230000
    },
    {
        name: "Devil's Gift",
        value: "220K", range: "[N/A]", stability: "Overpaid", demand: 5,
        rarityScore: 6, rarity: "Exotic",
        origin: "Limited Quantity Code", tier: "high",
        image: "https://tr.rbxcdn.com/180DAY-4694b2e973dce652ac90d2956beca69b/420/420/Model/Webp/noFilter",
        numericValue: 220000
    },
    {
        name: "WC26 Backwards Celebration",
        value: "217.5K", range: "[N/A]", stability: "Doing Well", demand: 6,
        rarityScore: 5, rarity: "Limited",
        origin: "Robux Pack", tier: "high",
        image: "https://tr.rbxcdn.com/180DAY-978cff2d7d7ab20ce9287b76a3c8be24/420/420/Image/Webp/noFilter",
        numericValue: 217500
    },
    {
        name: "Penguin Dance",
        value: "192.5K", range: "[N/A]", stability: "Doing Well", demand: 5,
        rarityScore: 5, rarity: "Limited",
        origin: "Robux Pack", tier: "high",
        image: "https://tr.rbxcdn.com/180DAY-3d1dec4970d91a70f714bad890137e41/420/420/Image/Webp/noFilter",
        numericValue: 192500
    },
    {
        name: "Float",
        value: "180K", range: "[N/A]", stability: "Doing Well", demand: 5,
        rarityScore: 5, rarity: "Limited",
        origin: "Robux Pack", tier: "high",
        image: "https://tr.rbxcdn.com/180DAY-54d520be01198073c66893158ca6c3a0/420/420/Image/Webp/noFilter",
        numericValue: 180000
    },
    {
        name: "Sunbathing",
        value: "175K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 7, rarity: "Limited", new: true,
        origin: "Robux Pack", tier: "high",
        image: "/images/sunbathing.png",
        numericValue: 175000
    },
    {
        name: "WC26 Trophy Celebration",
        value: "162.5K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 5, rarity: "Limited",
        origin: "Robux Pack", tier: "high",
        image: "https://tr.rbxcdn.com/180DAY-4e200221c73296ecf8a01099565b13bd/420/420/Image/Png/noFilter",
        numericValue: 162500
    },
    {
        name: "MATSbxb Developer Set",
        stability: "Stable", demand: 3,
        rarityScore: 4, rarity: "Limited",
        origin: "Robux Pack", tier: "high", isDual: true,
        items: [
            { name: "MATSbxb Card", value: "160K", image: "/images/matscardfix.png", numericValue: 160000 },
            { name: "MATSbxb Frame", value: "39.5K", image: "https://tr.rbxcdn.com/180DAY-b860f0eb2d9ef0633796818c6c87d27b/420/420/Image/Png/noFilter", numericValue: 39500 }
        ]
    },
    {
        name: "Telamon's Chicken Hat",
        value: "155K", range: "[N/A]", stability: "Stable", demand: 2,
        rarityScore: 6, rarity: "Exotic",
        origin: "Mystic Pack", tier: "high",
        image: "https://tr.rbxcdn.com/180DAY-811029bf44237ea36da06d104cafe37c/420/420/Hat/Webp/noFilter",
        numericValue: 155000
    },
    {
        name: "Penguin Slide",
        value: "152.5K", range: "[N/A]", stability: "Stable", demand: 5,
        rarityScore: 5, rarity: "Limited",
        origin: "Robux Pack", tier: "high",
        image: "https://tr.rbxcdn.com/180DAY-83183faeca6714bcd6130fa695a78d31/420/420/Image/Webp/noFilter",
        numericValue: 152500
    },
    {
        name: "67",
        value: "147.5K", range: "[N/A]", stability: "Doing Well", demand: 6,
        rarityScore: 5, rarity: "Limited",
        origin: "Robux Pack", tier: "high",
        image: "https://tr.rbxcdn.com/180DAY-e332d112e5b4a3dc5d99db76c0b5452b/420/420/Image/Webp/noFilter",
        numericValue: 147500
    },
    { 
        name: "Prestige Ball Skin", 
        value: "140K", range: "[N/A]", stability: "Underpaid", 
        demand: 3, rarityScore: 7, 
        rarity: "Limited", origin: "Gold Pack", 
        tier: "high", 
        image: "/images/pball.png", 
        numericValue: 140000
    }, 
    {
        name: "Crown of Opulentum",
        value: "140K", range: "[N/A]", stability: "Underpaid", demand: 1,
        rarityScore: 7, rarity: "Limited",
        origin: "2.5M Coins in SLS 1.0 Reward", tier: "high",
        image: "/images/crown.png",
        numericValue: 140000
    },
    {
        name: "Super Dodge",
        value: "125K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 5, rarity: "Limited",
        origin: "Robux Pack", tier: "high",
        image: "https://tr.rbxcdn.com/180DAY-b4c516140428840f9a23943a3df8f85f/420/420/Image/Webp/noFilter",
        numericValue: 125000
    },

    // ===== COLLECTOR TIER =====
    {
        name: "WC26 Golden Cape",
        value: "97.5K", range: "[N/A]", stability: "Doing Well", demand: 5,
        rarityScore: 6, rarity: "Epic", 
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem1.png",
        numericValue: 97500
    },
    {
        name: "WC26 USMEXCAN Card",
        value: "87.5K", range: "[N/A]", stability: "Doing Well", demand: 4,
        rarityScore: 7, rarity: "Legendary",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem2.png",
        numericValue: 87500
    },
    {
        name: "WC26 Germany Megaphone",
        value: "82.5K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 5, rarity: "Epic",
        origin: "Collector Item", tier: "collector",
        image: "/images/CollectorItem3.png",
        numericValue: 82500
    },
    {
        name: "WC26 Tri Nation Goalie Gloves",
        value: "82.5K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 5, rarity: "Epic",
        origin: "Collector Item", tier: "collector",
        image: "/images/CollectorItem4.png",
        numericValue: 82500
    },
    {
        name: "WC26 Amplify Card",
        value: "77.5K", range: "[N/A]", stability: "Doing Well", demand: 4,
        rarityScore: 6, rarity: "Legendary",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem5.png",
        numericValue: 77500
    },
    {
        name: "WC26 Gold Crossbody Bag",
        value: "60K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 5, rarity: "Epic",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem6.png",
        numericValue: 60000
    },
    {
        name: "WC26 Mexico Card",
        value: "50K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 5, rarity: "Legendary",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem7.png",
        numericValue: 50000
    },
    {
        name: "WC26 Argentina Shoes",
        value: "50K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 5, rarity: "Legendary",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem10.png",
        numericValue: 50000
    },
    {
        name: "WC26 Korea Republic Shoes",
        value: "40K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 5, rarity: "Legendary",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem9.png",
        numericValue: 40000
    },
    {
        name: "WC26 🇦🇷 Soccer Ball",
        value: "40K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 5, rarity: "Epic",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem11.png",
        numericValue: 40000
    },
    {
        name: "WC26 Canada Card",
        value: "40K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 6, rarity: "Legendary",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem22.png",
        numericValue: 40000
    },
    {
        name: "WC26 Portugal Goalie Gloves",
        value: "40K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 5, rarity: "Legendary",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem20.png",
        numericValue: 40000
    },
    {
        name: "WC26 USA Cowboy Hat",
        value: "37.5K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 5, rarity: "Epic",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem8.png",
        numericValue: 37500
    },
    {
        name: "England Soccer Shoes",
        value: "35K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 5, rarity: "Legendary",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem16.png",
        numericValue: 35000
    },
    {
        name: "WC26 Casablanca Sport Shades",
        value: "35K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 5, rarity: "Epic",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem17.png",
        numericValue: 35000
    },
    {
        name: "WC26 Colombia Sombrero Vueltiao",
        value: "35K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 5, rarity: "Legendary",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem18.png",
        numericValue: 35000
    },
    {
        name: "WC26 England Ball",
        value: "35K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 5, rarity: "Legendary",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem19.png",
        numericValue: 35000
    },
    {
        name: "WC26 Canada Shoes",
        value: "32.5K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 5, rarity: "Epic",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem12.png",
        numericValue: 32500
    },
    {
        name: "🇪🇸 Soccer Shoes",
        value: "32.5K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 5, rarity: "Legendary",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem13.png",
        numericValue: 32500
    },
    {
        name: "WC26 Gold Shoes",
        value: "27.5K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 4, rarity: "Epic",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem14.png",
        numericValue: 27500
    },
    {
        name: "WC26 USA Headband",
        value: "27.5K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 5, rarity: "Epic",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem15.png",
        numericValue: 27500
    },
    {
        name: "WC26 Estrella Del Sur Halo",
        value: "27.5K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 5, rarity: "Epic",
        origin: "Robux Pack", tier: "collector",
        image: "/images/estrella.png",
        numericValue: 27500
    },
    {
        name: "WC26 Argentina Gloves",
        value: "25K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 5, rarity: "Legendary",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem23.png",
        numericValue: 25000
    },
    {
        name: "WC26 🇧🇷 Ball",
        value: "25K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 5, rarity: "Legendary",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem24.png",
        numericValue: 25000
    },
    {
        name: "WC26 Meteor Crown",
        value: "22.5K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 5, rarity: "Epic",
        origin: "Robux Pack", tier: "collector",
        image: "/images/meteorcrown.png",
        numericValue: 22500
    },
    {
        name: "🇫🇷 Goalie Gloves",
        value: "20K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 5, rarity: "Legendary",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem25.png",
        numericValue: 20000
    },
    {
        name: "🇪🇸 Soccer Ball",
        value: "20K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 5, rarity: "Exotic",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem21.png",
        numericValue: 20000
    },
    {
        name: "WC26 Three Lion Blast Goal Explosion",
        value: "20K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 5, rarity: "Legendary",
        origin: "Robux Pack", tier: "collector",
        image: "/images/CollectorItem26.png",
        numericValue: 20000
    },

    // ===== MID TIER =====
    {
        name: "Shark Shoes",
        value: "97.5K", range: "[N/A]", stability: "Doing Well", demand: 4,
        rarityScore: 4, rarity: "Limited",
        origin: "Robux Pack", tier: "mid",
        image: "/images/shark.png",
        numericValue: 97500
    },
    {
        name: "Front Flip",
        value: "90K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 4, rarity: "Limited",
        origin: "Robux Battlepass", tier: "mid",
        image: "https://tr.rbxcdn.com/180DAY-875c220d586bd555e66f951a9cb42add/420/420/Image/Webp/noFilter",
        numericValue: 90000
    },
    {
        name: "Gold Champion Band [B]",
        value: "87.5K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 5, rarity: "Exotic",
        origin: "1.0 SLS Clans Reward", tier: "mid",
        image: "/images/goldb.png",
        numericValue: 87500
    },
    {
        name: "FCWC Shoes Red/Black",
        value: "82.5K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 5, rarity: "Epic",
        origin: "FCWC Event", tier: "mid",
        image: "https://tr.rbxcdn.com/180DAY-54be9b36829e6ed8f8803061045bd67e/420/420/Image/Webp/noFilter",
        numericValue: 82500
    },
    {
        name: "Flip",
        value: "77.5K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 3, rarity: "Limited",
        origin: "Robux Pack", tier: "mid",
        image: "https://tr.rbxcdn.com/180DAY-2e555b216403fccd10c74f6100fffb26/420/420/Image/Png/noFilter",
        numericValue: 77500
    }, 
    {
        name: "Dragon Shoes",
        value: "72.5K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 4, rarity: "Limited",
        origin: "Robux Pack", tier: "mid",
        image: "https://tr.rbxcdn.com/180DAY-13d9286ffadf4082e990779293451158/420/420/Image/Webp/noFilter",
        numericValue: 72500
    },
    {
        name: "Kawaii Set",
        stability: "Stable", demand: 3,
        rarityScore: 4, rarity: "Legendary",
        origin: "OG Premium Card", tier: "mid", isDual: true,
        items: [
            { name: "Kawaii Card", value: "55K", image: "https://tr.rbxcdn.com/180DAY-6c9ca67f584bd53fd408303a2ef86aa1/420/420/Image/Png/noFilter", numericValue: 55000 },
            { name: "Kawaii Frame", value: "45K", image: "https://tr.rbxcdn.com/180DAY-fe88ec3178eaec8fe6faac886c7c9b0d/420/420/Image/Png/noFilter", numericValue: 45000 }
        ]
    },
    {
        name: "Giant Stomp",
        new: true,
        value: "60K", range: "[N/A]", stability: "Unstable", demand: 3,
        rarityScore: 4, rarity: "Limited",
        origin: "Robux Pack", tier: "mid",
        image: "/images/giantstomp.png",
        numericValue: 60000
    },
    {
        name: "Are You Lost?",
        customId: "134959834418523",
        value: "60K", range: "[N/A]", stability: "Stable", demand: 2,
        rarityScore: 5, rarity: "Limited",
        origin: "Limited Quantity Code", tier: "mid",
        image: "/images/areyoulost.png",
        numericValue: 60000
    },
    {
        name: "Lightning Wolf Shoes",
        value: "52.5K", range: "[N/A]", stability: "Doing Well", demand: 4,
        rarityScore: 3, rarity: "Exotic",
        origin: "Robux Battlepass Reward", tier: "mid",
        image: "https://tr.rbxcdn.com/180DAY-bd82cd6716f30918d1b60f54cfab4a57/420/420/Image/Png/noFilter",
        numericValue: 52500
    },
    { 
        name: "Roast Turkey Ball", 
        value: "50K", range: "[N/A]", stability: "Fluctuating", 
        demand: 3, rarityScore: 6, 
        rarity: "Limited", origin: "Gold Pack", 
        tier: "mid", 
        image: "/images/roastturkey.png", 
        numericValue: 50000
    }, 
    {
        name: "The Panther",
        value: "47.5K", range: "[N/A]", stability: "Doing Well", demand: 5,
        rarityScore: 3, rarity: "Legendary",
        origin: "Prehistoric Battlepass", tier: "mid",
        image: "https://tr.rbxcdn.com/180DAY-20fa459c08ff31fdfb37ea8b91027760/420/420/Image/Webp/noFilter",
        numericValue: 47500
    },
    { 
        name: "Golden Gloves", 
        value: "45K", range: "[N/A]", stability: "Stable", 
        demand: 2, rarityScore: 6, 
        rarity: "Limited", origin: "Gold Pack", 
        tier: "mid", 
        image: "/images/pgloves.png", 
        numericValue: 45000
    }, 
    {
        name: "WC26 Argentina Sun Card",
        value: "45K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 4, rarity: "Limited",
        origin: "WC26 Event", tier: "mid",
        image: "/images/argentinasuncard.png",
        numericValue: 45000
    },
    {
        name: "Royal Fleur De Lis Set",
        stability: "Stable", demand: 3,
        rarityScore: 4, rarity: "Legendary",
        origin: "OG Premium Card", tier: "mid", isDual: true,
        items: [
            { name: "Royal Card", value: "33.5K", image: "https://tr.rbxcdn.com/180DAY-2778c242d027070bf587227354109420/420/420/Image/Png/noFilter", numericValue: 33500 },
            { name: "Royal Frame", value: "55K", image: "https://tr.rbxcdn.com/180DAY-6a8dc1bb1da6c3313dd0757a2df5559c/420/420/Image/Png/noFilter", numericValue: 55000 }
        ]
    },
    {
        name: "Dragon Set",
        stability: "Stable", demand: 4,
        rarityScore: 4, rarity: "Exotic",
        origin: "OG Premium Card", tier: "mid", isDual: true,
        items: [
            { name: "Dragon Card", value: "40K", image: "https://tr.rbxcdn.com/180DAY-7095a98743c555638750ceefec64c1a8/420/420/Image/Png/noFilter", numericValue: 40000 },
            { name: "Dragon Frame", value: "45K", image: "https://tr.rbxcdn.com/180DAY-899bfb7e6c12bf4299f04f5bc2ec36e8/420/420/Image/Png/noFilter", numericValue: 45000 }
        ]
    },
    {
        name: "Penguin Tackle",
        value: "36.5K", range: "[N/A]", stability: "Doing Well", demand: 5,
        new: true,
        rarityScore: 2, rarity: "Limited",
        origin: "Robux Item", tier: "mid",
        image: "/images/PenguinTackle.png",
        numericValue: 36500
    },
    {
        name: "Grinch Shoes",
        value: "37.5K", range: "[N/A]", stability: "Stable", demand: 2,
        rarityScore: 5, rarity: "Uncommon",
        origin: "1.0 Christmas Event", tier: "mid",
        image: "/images/grinch.png",
        numericValue: 37500
    },
    {
        name: "Leaves Set",
        stability: "Stable", demand: 2,
        rarityScore: 4, rarity: "Epic",
        origin: "Prehistoric Battlepass", tier: "mid", isDual: true,
        items: [
            { name: "Leaves Card", value: "33.5K", image: "https://tr.rbxcdn.com/180DAY-2b5cde95564906b08473d1bbfbafd938/420/420/Image/Webp/noFilter", numericValue: 33500 },
            { name: "Leaves Frame", value: "37K", image: "https://tr.rbxcdn.com/180DAY-acace68531049c2d38efc4504e62147b/420/420/Image/Png/noFilter", numericValue: 37000 }
        ]
    },
    {
        name: "Fallen Angel Mantle",
        value: "36.5K", range: "[N/A]", stability: "Stable", demand: 2,
        rarityScore: 5, rarity: "Limited",
        origin: "Credit Shop", tier: "mid",
        image: "/images/angel.png",
        numericValue: 36500
    },
    {
        name: "Wild Dance",
        value: "35K", range: "[N/A]", stability: "Doing Well", demand: 5,
        rarityScore: 2, rarity: "Epic",
        origin: "Prehistoric Battlepass", tier: "mid",
        image: "/images/wild.png",
        numericValue: 35000
    },
    {
        name: "T-Rex",
        value: "35K", range: "[N/A]", stability: "Doing Well", demand: 3,
        rarityScore: 3, rarity: "Epic",
        origin: "Prehistoric Battlepass", tier: "mid",
        image: "https://tr.rbxcdn.com/180DAY-bdeb6a2f9b3a226ef9f2dd9becee3067/420/420/Image/Webp/noFilter",
        numericValue: 35000
    },
    {
        name: "Rivalry Dribble",
        value: "32.5K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 3, rarity: "Legendary",
        origin: "Chosen One Pack", tier: "mid",
        image: "/images/rivalrydrib.png",
        numericValue: 32500
    },
    {
        name: "Headless Bone Head",
        value: "32.5K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 3, rarity: "Limited",
        origin: "Robux Pack", tier: "mid",
        image: "/images/bonehead.png",
        numericValue: 32500
    },
    {
        name: "Solar Monarch",
        value: "32.5K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 3, rarity: "Limited",
        origin: "Credit Shop", tier: "mid",
        image: "/images/solarmonarch.png",
        numericValue: 32500
    },
    {
        name: "Helm of Opulentum",
        value: "32.5K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 3, rarity: "Limited",
        origin: "1M Coins in SLS 1.0 Reward", tier: "mid",
        image: "https://tr.rbxcdn.com/180DAY-54e9fa5e35b375c23844939e68945ac0/420/420/Image/Webp/noFilter",
        numericValue: 32500
    },
    {
        name: "WC26 Valkyrie Helmet",
        value: "32.5K", range: "[N/A]", stability: "Stable", demand: 2,
        rarityScore: 3, rarity: "Limited",
        origin: "WC26 Event", tier: "mid",
        image: "/images/wcvalk.png",
        numericValue: 32500
    },
    {
        name: "Candy Cane Shoes",
        value: "30K", range: "[N/A]", stability: "Stable", demand: 2,
        rarityScore: 5, rarity: "Uncommon",
        origin: "1.0 Christmas Event", tier: "mid",
        image: "/images/candycane.png",
        numericValue: 30000
    },

    // ===== LOW TIER =====
    {
        name: "Innocent Smiley",
        value: "27.5K", range: "[N/A]", stability: "Stable", demand: 4,
        rarityScore: 3, rarity: "Limited",
        origin: "Robux Item", tier: "low",
        image: "/images/verity.png",
        numericValue: 27500
    },
    {
        name: "FCWC Dominus",
        value: "27.5K", range: "[N/A]", stability: "Underpaid", demand: 3,
        rarityScore: 3, rarity: "Epic",
        origin: "FCWC Event", tier: "low",
        image: "https://tr.rbxcdn.com/180DAY-975ffc2e6e4863b14e797b4249186544/420/420/Image/Webp/noFilter",
        numericValue: 27500
    },
    {
        name: "Leather Boots",
        value: "27.5K", range: "[N/A]", stability: "Underpaid", demand: 3,
        rarityScore: 4, rarity: "Exotic",
        origin: "Prehistoric Battlepass", tier: "low",
        image: "/images/leather.png",
        numericValue: 27500
    },
    {
        name: "Gold Champion Band [L]",
        value: "27.5K", stability: "Stable", demand: 2,
        rarityScore: 3, rarity: "Exotic",
        origin: "1.0 SLS Clans Reward", tier: "low",
        image: "/images/goldl.png",
        numericValue: 27500
    },
    {
        name: "Wrap Tackle",
        value: "25K", range: "[N/A]", stability: "Doing Well", demand: 4,
        new: true,
        rarityScore: 2, rarity: "Limited",
        origin: "Robux Item", tier: "low",
        image: "/images/wraptackle.png",
        numericValue: 25000
    },
    {
        name: "Gold Champion Band [R]",
        value: "25K", stability: "Stable", demand: 2,
        rarityScore: 3, rarity: "Exotic",
        origin: "1.0 SLS Clans Reward", tier: "low",
        image: "/images/goldr.png",
        numericValue: 25000
    },
    {
        name: "Prestige Soccer Shoes",
        value: "22.5K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 3, rarity: "Limited",
        origin: "Gold Pack", tier: "low",
        image: "/images/prshoes.png",
        numericValue: 22500
    },
    {
        name: "Dino Shoes",
        value: "21.5K", stability: "Stable", demand: 1,
        rarityScore: 3, rarity: "Uncommon",
        origin: "Prehistoric Battlepass", tier: "low",
        image: "/images/dinos.png",
        numericValue: 21500
    }, 
    {
        name: "adidas Taunt",
        value: "20K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 3, rarity: "Legendary",
        origin: "adidas Event", tier: "low",
        image: "https://tr.rbxcdn.com/180DAY-ce219eff72405cee76c3947bfeeb1296/420/420/Image/Webp/noFilter",
        numericValue: 20000
    },
    {
        name: "Cooking Music",
        customId: "132127259038724",
        value: "20K", range: "[N/A]", stability: "Unstable", demand: 2,
        rarityScore: 4, rarity: "Limited",
        origin: "Limited Quantity Code", tier: "low",
        image: "/images/cookingmusic.png",
        numericValue: 20000
    },
    {
        name: "La Roja Inferno Goal Explosion",
        value: "20K", range: "[N/A]", stability: "Underpaid", demand: 2,
        rarityScore: 3, rarity: "Limited",
        origin: "Robux Pack", tier: "low",
        image: "https://tr.rbxcdn.com/180DAY-9d6a311d5b9b915d3b1e1e90d39a541c/420/420/Image/Webp/noFilter",
        numericValue: 20000
    },
    {
        name: "FCWC Valkyrie",
        value: "20K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 3, rarity: "Epic",
        origin: "FCWC Event", tier: "low",
        image: "https://tr.rbxcdn.com/180DAY-4fc060f7416dc7bfd4114a6171b614da/420/420/Image/Webp/noFilter",
        numericValue: 20000
    },
    {
        name: "Sunset Palms Soccer Shoes",
        value: "17.5K", range: "[N/A]", stability: "Stable", demand: 2,
        rarityScore: 5, rarity: "Limited",
        origin: "Robux Pack", tier: "low",
        image: "/images/sunsetpalms.png",
        numericValue: 17500
    },
    {
        name: "Unfinished Business",
        value: "17.5K", range: "[N/A]", stability: "Stable", demand: 2,
        rarityScore: 2, rarity: "Limited",
        origin: "Robux Item", tier: "low",
        image: "/images/unfinished.png",
        numericValue: 17500
    }, 
    {
        name: "Silver Champion Band [B]",
        value: "15K", range: "[N/A]", stability: "Stable", demand: 2,
        rarityScore: 3, rarity: "Exotic",
        origin: "1.0 SLS Clans Reward", tier: "low",
        image: "/images/silverb.png",
        numericValue: 15000
    },
    {
        name: "Tentacles",
        value: "15K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 4, rarity: "Exotic",
        origin: "From Packs on Release", tier: "low",
        image: "https://tr.rbxcdn.com/180DAY-71f12a44de07f11c88a8f4dcd454cf30/420/420/Hat/Webp/noFilter",
        numericValue: 15000
    },
    {
        name: "Fairytale Set",
        stability: "Stable", demand: 3,
        rarityScore: 3, rarity: "Exotic",
        origin: "Credit Shop", tier: "low", isDual: true,
        items: [
            { name: "Fairytale Card", value: "17.5K", image: "/images/fairycard.png", numericValue: 17500 },
            { name: "Fairytale Frame", value: "20K", image: "https://tr.rbxcdn.com/180DAY-2dfdaec95d797bf96a661d4b005566c2/420/420/Image/Webp/noFilter", numericValue: 20000 }
        ]
    },
    {
        name: "Biohazard Set",
        stability: "Underpaid", demand: 2,
        rarityScore: 4, rarity: "Legendary",
        origin: "OG Premium Card", tier: "low", isDual: true,
        items: [
            { name: "Biohazard Card", value: "13K", image: "https://tr.rbxcdn.com/180DAY-37b521d2cf6c475f1cd2974832831829/420/420/Image/Png/noFilter", numericValue: 13000 },
            { name: "Biohazard Frame", value: "10.5K", image: "https://tr.rbxcdn.com/180DAY-09b2307f7cf33dc4e0e59b23b5a4ea3c/420/420/Image/Webp/noFilter", numericValue: 10500 }
        ]
    },
    { 
        name: "Thanksgiving Set", 
        stability: "Fluctuating", demand: 3, rarityScore: 3, 
        rarity: "Rare", origin: "Robux Item", 
        tier: "low", isDual: true, new: true,
        items: [
            { name: "Thanksgiving Card", value: "12.5K", image: "/images/thanksgivingcard.png", numericValue: 12500 },
            { name: "Thanksgiving Frame", value: "12.5K", image: "https://tr.rbxcdn.com/180DAY-843c637b2614ca4638bb377d812f51c6/420/420/Image/Webp/noFilter", numericValue: 12500 }
        ] 
    },
    { 
        name: "Turkey Egg Ball", 
        value: "12.5K", range: "[N/A]", stability: "Fluctuating", 
        demand: 3, rarityScore: 5, 
        rarity: "Limited", origin: "Gold Pack", 
        tier: "low", 
        image: "/images/turkeyegg.png", 
        numericValue: 12500
    }, 
    {
        name: "ESP Sagrada Crown",
        value: "12K", range: "[N/A]", stability: "Stable", demand: 2,
        rarityScore: 1, rarity: "Limited",
        origin: "ESP WC Event", tier: "low",
        image: "/images/sagrada.png",
        numericValue: 12000
    },
    {
        name: "Prestige Wristband",
        value: "10K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 3, rarity: "Limited",
        origin: "Gold Pack", tier: "low",
        image: "/images/pwristband.png",
        numericValue: 10000
    },
    {
        name: "Fur Cape",
        value: "10K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 2, rarity: "Epic",
        origin: "Prehistoric Battlepass", tier: "low",
        image: "/images/fur.png",
        numericValue: 10000
    },
    {
        name: "Antlers",
        value: "10K", range: "[N/A]", stability: "Stable", demand: 2,
        rarityScore: 4, rarity: "Exotic",
        origin: "From Packs on Release", tier: "low",
        image: "https://tr.rbxcdn.com/180DAY-8b48832f797b839dff715a878c752303/420/420/Hat/Webp/noFilter",
        numericValue: 10000
    },
    {
        name: "Red Bandana of SQL",
        value: "10K", range: "[N/A]", stability: "Stable", demand: 2,
        rarityScore: 4, rarity: "Exotic",
        origin: "From Packs on Release", tier: "low",
        image: "https://tr.rbxcdn.com/180DAY-00367130035a503d6a99ea0059aa7d4e/420/420/FaceAccessory/Webp/noFilter",
        numericValue: 10000
    },
    {
        name: "adidas Celebration",
        value: "10K", range: "[N/A]", stability: "Stable", demand: 1,
        rarityScore: 3, rarity: "Legendary",
        origin: "adidas Event", tier: "low",
        image: "https://tr.rbxcdn.com/180DAY-2404f845aaf3294d21af4c90d3661154/420/420/Image/Webp/noFilter",
        numericValue: 10000
    },
    {
        name: "Admin Abuse Set",
        stability: "Unstable", demand: 2,
        rarityScore: 2, rarity: "Limited",
        origin: "Robux Pack", tier: "low", isDual: true,
        items: [
            { name: "Admin Abuse Card", value: "10K", image: "/images/admincard.png", numericValue: 10000 },
            { name: "Admin Abuse Frame", value: "1.25K", image: "/images/adminframe.png", numericValue: 1250 }
        ]
    },
    {
        name: "Horned Bucket",
        value: "8.5K", range: "[N/A]", stability: "Stable", demand: 3,
        rarityScore: 4, rarity: "Exotic",
        origin: "From Packs on Release", tier: "low",
        image: "https://tr.rbxcdn.com/180DAY-cc10d6c928ebbfd0a097313c912f5a2a/420/420/Hat/Webp/noFilter",
        numericValue: 8500
    },
    {
        name: "WC26 Trophy Dribble",
        value: "8.5K", range: "[N/A]", stability: "Stable", demand: 2,
        rarityScore: 1, rarity: "Limited",
        origin: "Robux Battlepass Reward", tier: "low",
        image: "https://tr.rbxcdn.com/180DAY-8d5f87202a391aca1e44a8ab882b342b/420/420/Image/Webp/noFilter",
        numericValue: 8500
    },
    {
        name: "Evil Pumpkin",
        value: "8K", range: "[N/A]", stability: "Stable", demand: 2,
        rarityScore: 3, rarity: "Exotic",
        origin: "From Packs on Release", tier: "low",
        image: "https://tr.rbxcdn.com/180DAY-3407a0b8348a459e206409d5a6209bcb/420/420/Hat/Webp/noFilter",
        numericValue: 8000
    },
    {
        name: "Crimson Gaze",
        value: "6.5K", range: "[N/A]", stability: "Unstable", demand: 3,
        rarityScore: 3, rarity: "Power",
        origin: "Power Pack V3", tier: "low",
        image: "/images/crimsongaze.png",
        numericValue: 6500
    },
    {
        name: "Crimson Flame",
        value: "6.5K", range: "[N/A]", stability: "Unstable", demand: 3,
        rarityScore: 3, rarity: "Power",
        origin: "Power Pack V3", tier: "low",
        image: "/images/crimsonflame.png",
        numericValue: 6500
    },
    {
        name: "Bloxy Cola Hat",
        value: "6K", range: "[N/A]", stability: "Stable", demand: 1,
        rarityScore: 2, rarity: "Epic",
        origin: "From Packs on Release", tier: "low",
        image: "https://tr.rbxcdn.com/180DAY-d7b33881eec5f0f59db5efad0e852596/420/420/Hat/Webp/noFilter",
        numericValue: 6000
    },
    {
        name: "16-bit Set",
        stability: "Underpaid", demand: 2,
        rarityScore: 3, rarity: "Legendary",
        origin: "OG Premium Card", tier: "low", isDual: true,
        items: [
            { name: "16-bit Card", value: "5K", image: "https://tr.rbxcdn.com/180DAY-7ddc9a070e6405215a27fda8c15707ca/420/420/Image/Png/noFilter", numericValue: 5000 },
            { name: "16-bit Frame", value: "10K", image: "https://tr.rbxcdn.com/180DAY-a1ae41adcf571c585779021eecc8d4f1/420/420/Image/Png/noFilter", numericValue: 10000 }
        ]
    }, {
        name: "Rivalry Soccer Shoes",
        value: "5.5K", range: "[N/A]", stability: "Stable", demand: 1,
        rarityScore: 1, rarity: "Limited",
        origin: "Robux Item", tier: "low",
        image: "/images/pshoes.png",
        numericValue: 5500
    },
    {
        name: "Raijin",
        value: "5K", range: "[N/A]", stability: "Unstable", demand: 2,
        rarityScore: 3, rarity: "Power",
        origin: "Power Pack V3", tier: "low",
        image: "/images/raijin.png",
        numericValue: 5000
    },
    {
        name: "Eternality",
        value: "5K", range: "[N/A]", stability: "Unstable", demand: 2,
        rarityScore: 3, rarity: "Power",
        origin: "Power Pack V3", tier: "low",
        image: "/images/eternality.png",
        numericValue: 5000
    },
    {
        name: "Bronze Champion Band [B]",
        value: "5K", range: "[N/A]", stability: "Stable", demand: 2,
        rarityScore: 2, rarity: "Exotic",
        origin: "1.0 SLS Clans Reward", tier: "low",
        image: "/images/bronzeb.png",
        numericValue: 5000
    },
    {
        name: "Prestige Shades",
        value: "4.5K", range: "[N/A]", stability: "Stable", demand: 2,
        rarityScore: 3, rarity: "Limited",
        origin: "Gold Pack", tier: "low",
        image: "/images/pshades.png",
        numericValue: 4500
    },
    {
        name: "Scythe Spin",
        value: "4.5K", range: "[N/A]", stability: "Stable", demand: 2,
        rarityScore: 1, rarity: "Exotic",
        origin: "Halloween Item", tier: "low",
        image: "https://tr.rbxcdn.com/180DAY-b36061ef8f0cfb293ff4e3dd6541c01e/420/420/Image/Webp/noFilter",
        numericValue: 4500
    },
    {
        name: "The Chosen One",
        value: "4.5K", range: "[N/A]", stability: "Unstable", demand: 2,
        rarityScore: 1, rarity: "Power",
        origin: "Powers V2 Pack", tier: "low",
        image: "/images/chosen.png",
        numericValue: 4500
    },
    {
        name: "Dragon Fang Cleats",
        value: "3.5K", range: "[N/A]", stability: "Unstable", demand: 2,
        rarityScore: 1, rarity: "Power",
        origin: "Power V2 Pack", tier: "low",
        image: "/images/cleats.png",
        numericValue: 3500
    },
];

// =============================================================
// 1.5 TOKEN CALCULATIONS
// =============================================================
let TOKEN_TIERS = null;

function getTokenMultiplier(numericValue) {
    // Prefer the token thresholds published from the admin panel/database.
    if (TOKEN_TIERS && Array.isArray(TOKEN_TIERS.tiers)) {
        for (const tier of TOKEN_TIERS.tiers) {
            if (numericValue >= Number(tier.min)) return Number(tier.multiplier);
        }
        return Number(TOKEN_TIERS.default ?? 1);
    }
    // Fallback values keep the site usable if the API is temporarily unavailable.
    if (numericValue >= 849000) return 7.25;
    if (numericValue >= 185000) return 6.25;
    if (numericValue >= 170000) return 5.5;
    if (numericValue >= 130000) return 5;
    if (numericValue >= 100001) return 4.8;
    if (numericValue >= 64999) return 3.25;
    if (numericValue >= 36000) return 3.15;
    if (numericValue >= 33000) return 2.9;
    return 2.25;
}

const TOKEN_ICON = "https://tr.rbxcdn.com/180DAY-856c7b5695f735c2580bd299923d1a42/420/420/Image/Png/noFilter";
const TOKEN_EMOJI = "🪙";
let LAST_UPDATED = "Dec 15, 2026";

let CUSTOM_TOKEN_VALUES = {
    "Kawaii Card": 178750,
    "Kawaii Frame": 146250
};

function updateLastUpdatedDisplay() {
    const el = document.getElementById('lastUpdated');
    if (el) el.textContent = `📅 Updated: ${LAST_UPDATED}`;
}

function getTokenValue(item) {
    if (!item.numericValue || item.numericValue === 0) return null;
    if (CUSTOM_TOKEN_VALUES[item.name]) return CUSTOM_TOKEN_VALUES[item.name];
    const multiplier = getTokenMultiplier(item.numericValue);
    return Math.round(item.numericValue * multiplier);
}

function formatTokenValue(val) {
    if (val >= 1000000) return parseFloat((val / 1000000).toFixed(2)) + 'M';
    if (val >= 1000) return parseFloat((val / 1000).toFixed(1)) + 'K';
    return val.toString();
}

// =============================================================
// RARITY HELPERS
// =============================================================
const VALID_RARITIES = ["Power", "Limited", "Exotic", "Legendary", "Epic", "Uncommon", "Rare", "Common"];

function getRarityString(item) {
    if (item && typeof item.rarity === "string" && VALID_RARITIES.includes(item.rarity)) {
        return item.rarity;
    }
    return "Exotic";
}

function getRarityClass(rarityString) {
    const map = {
        "Power": "rarity-power",
        "Limited": "rarity-limited",
        "Exotic": "rarity-exotic",
        "Legendary": "rarity-legendary",
        "Epic": "rarity-epic",
        "Uncommon": "rarity-uncommon",
        "Rare": "rarity-rare",
        "Common": "rarity-common"
    };
    return map[rarityString] || "rarity-fallback";
}


// =============================================================
// 3. SECRET ITEMS
// =============================================================
let SECRET_ITEMS = [
    // { name: "Helicopter Flip ☠️", value: "50M", range: "[N/A]", stability: "Rising", fire: true, new: true, demand: 999, rarityScore: 10, rarity: "Limited", origin: "idk", tier: "secret", image: "/images/helicopterflip.png", numericValue: 50000000 },
    // { name: "FCWC Shoes RGB", value: "50M", range: "[N/A]", stability: "Rising", new: true, fire: true,demand: 10, rarityScore: 10, rarity: "Limited", origin: "Aura", tier: "secret", image: "/images/FCWCShoesRGBIcon.png", numericValue: 50000000}, 
    { name: "WC26 Ball Frame", value: "O/C", range: "[N/A]", stability: "Overpaid", demand: 3, rarityScore: 10, rarity: "Common", origin: "Developer Gift", tier: "secret", image: "https://tr.rbxcdn.com/180DAY-c98d4370f6f8a5181b98e69d98d57aca/420/420/Image/Webp/noFilter", numericValue: 0 },
    { name: "Shinigami Mantle", value: "O/C", range: "[N/A]", stability: "Overpaid", new: true, demand: 5, rarityScore: 10, rarity: "Limited", origin: "Battlepass Leaderboard", tier: "secret", image: "/images/shinigami.png", numericValue: 0 },
    { name: "Shogun Halo", value: "O/C", range: "[N/A]", stability: "Overpaid", new: true, demand: 5, rarityScore: 10, rarity: "Limited", origin: "Battlepass Leaderboard", tier: "secret", image: "/images/shogun.png", numericValue: 0 },
    { name: "Tech Visor", value: "O/C", range: "[N/A]", stability: "Stable", demand: 1, rarityScore: 10, rarity: "Legendary", origin: "gift from feller", tier: "secret", image: "/images/techvisor.png", numericValue: 0 },
    { name: "Ski Goggles", value: "O/C", range: "[N/A]", stability: "Stable", demand: 1, rarityScore: 10, rarity: "Exotic", origin: "1.0 Christmas Battlepass", tier: "secret", image: "/images/skigogs.png", numericValue: 0 },
    { name: "SL Hall of Fame", value: "O/C", range: "[N/A]", stability: "Stable", demand: 5, rarityScore: 10, rarity: "Rare", origin: "Art Contest", tier: "secret", image: "https://tr.rbxcdn.com/180DAY-c4682f5e603631cd4f4b743199b1649e/420/420/Image/Webp/noFilter", numericValue: 0 },
];

// =============================================================
// STATE
// =============================================================
let mimimimiClicks = 0;
let secretTierUnlocked = false;
let showBaseValue = false; // false = tokens by default
let collectorOpen = false;
function setCollectorOpen(open, remember = true) {
    const section = document.getElementById('collectorTier');
    const toggle = document.getElementById('collectorToggle');
    if (!section) return;
    section.classList.toggle('open', open);
    if (toggle) toggle.setAttribute('aria-expanded', open);
    if (remember) collectorOpen = open;
}

// =============================================================
// SORT ITEMS BY VALUE (including dual-item sets)
// =============================================================

function getItemSortValue(item) {
    // For sets, use the highest value among their cards/frames
    if (item.isDual && Array.isArray(item.items)) {
        return Math.max(
            0,
            ...item.items.map(part => Number(part.numericValue) || 0)
        );
    }

    return Number(item.numericValue) || 0;
}

function isOCItem(item) {
    // A set is O/C only if all its parts are O/C
    if (item.isDual && Array.isArray(item.items)) {
        return item.items.length > 0 &&
            item.items.every(part =>
                String(part.value ?? '').trim().toUpperCase() === 'O/C'
            );
    }

    return String(item.value ?? '').trim().toUpperCase() === 'O/C';
}

function sortItemsByValue(a, b) {
    const aOC = isOCItem(a);
    const bOC = isOCItem(b);

    // O/C items always come first
    if (aOC && !bOC) return -1;
    if (!aOC && bOC) return 1;

    // Otherwise, highest value first
    return getItemSortValue(b) - getItemSortValue(a);
}

// =============================================================
// RENDER ITEMS
// =============================================================
function renderItems(filterTier = 'all', filterStab = 'all', search = '') {
    const newGrid = document.getElementById('newGrid');
    const tier4Grid = document.getElementById('tier4Grid');
    const highGrid = document.getElementById('highGrid');
    const midGrid = document.getElementById('midGrid');
    const lowGrid = document.getElementById('lowGrid');
    const secretGrid = document.getElementById('secretGrid');
    const collectorGrid = document.getElementById('collectorGrid');
    const ccgiftGrid = document.getElementById('ccgiftGrid');

    if (!tier4Grid || !highGrid || !midGrid || !lowGrid) return;

    if (newGrid) newGrid.innerHTML = '';
    tier4Grid.innerHTML = '';
    highGrid.innerHTML = '';
    midGrid.innerHTML = '';
    lowGrid.innerHTML = '';
    if (secretGrid) secretGrid.innerHTML = '';
    if (collectorGrid) collectorGrid.innerHTML = '';
    if (ccgiftGrid) ccgiftGrid.innerHTML = '';

    const searchLower = search.toLowerCase().trim();

    const filtered = ITEMS.filter(item => {
        const matchTier = filterTier === 'all' || item.tier === filterTier;
        const matchStab = filterStab === 'all' || item.stability === filterStab;
        const matchSearch = !searchLower || item.name.toLowerCase().includes(searchLower);
        return matchTier && matchStab && matchSearch;
    });

    const newItems = (filterTier === 'all' && filterStab === 'all')
        ? filtered.filter(i => i.new)
        : [];

    const tier4 = filtered.filter(i => i.tier === 'tier4');
    const high = filtered.filter(i => i.tier === 'high');
    const mid = filtered.filter(i => i.tier === 'mid');
    const low = filtered.filter(i => i.tier === 'low');
    const collector = filtered.filter(i => i.tier === 'collector');
    const ccgift = filtered.filter(i => i.tier === 'ccgift');

// Sort items by value, with O/C items and sets always first
newItems.sort(sortItemsByValue);
tier4.sort(sortItemsByValue);
high.sort(sortItemsByValue);
mid.sort(sortItemsByValue);
low.sort(sortItemsByValue);
collector.sort(sortItemsByValue);
ccgift.sort(sortItemsByValue);

    const newTierSection = document.getElementById('newTier');
    if (newTierSection) {
        newTierSection.style.display = newItems.length === 0 ? 'none' : 'block';
    }

    if (newGrid) newItems.forEach(item => newGrid.appendChild(createCard(item)));
    tier4.forEach(item => tier4Grid.appendChild(createCard(item)));
    if (ccgiftGrid) {
        ccgift.forEach(item => ccgiftGrid.appendChild(createCard(item)));
        const ccgiftSection = document.getElementById('ccgiftTier');
        if (ccgiftSection) ccgiftSection.style.display = ccgift.length === 0 ? 'none' : 'block';
    }
    high.forEach(item => highGrid.appendChild(createCard(item)));
    mid.forEach(item => midGrid.appendChild(createCard(item)));
    low.forEach(item => lowGrid.appendChild(createCard(item)));
    if (collectorGrid) {
        collector.forEach(item => collectorGrid.appendChild(createCard(item)));
        const countEl = document.getElementById('collectorCount');
        if (countEl) countEl.textContent = `(${collector.length})`;
        setCollectorOpen(collectorOpen || filterTier === 'collector' || (searchLower !== '' && collector.length > 0), false);
    }

    if (secretGrid && secretTierUnlocked) {
        const secretFiltered = SECRET_ITEMS.filter(item => {
            const matchSearch = !searchLower || item.name.toLowerCase().includes(searchLower);
            return matchSearch;
        });
        secretFiltered.sort(sortItemsByValue);
        secretFiltered.forEach(item => secretGrid.appendChild(createCard(item)));
    }
}

// =============================================================
// CREATE CARD (vertical, premium — matches index.html design)
// =============================================================
function createCard(item) {
    const card = document.createElement('div');
    card.className = 'item-card';

    const isDual = item.isDual === true;
    const rarityString = getRarityString(item);
    const rarityClass = getRarityClass(rarityString);

    // rarity badge
    const badge = document.createElement('div');
    badge.className = `rarity-badge ${rarityClass}`;
    badge.textContent = rarityString;
    card.appendChild(badge);

    // artwork
    if (isDual) {
        const stack = document.createElement('div');
        stack.className = 'dual-stack';
        if (item.items[0] && item.items[0].image) {
            const cardImg = document.createElement('img');
            cardImg.className = 'stack-img card-layer';
            cardImg.src = item.items[0].image;
            cardImg.alt = item.items[0].name;
            stack.appendChild(cardImg);
        }
        if (item.items[1] && item.items[1].image) {
            const frameImg = document.createElement('img');
            frameImg.className = 'stack-img frame-layer';
            frameImg.src = item.items[1].image;
            frameImg.alt = item.items[1].name;
            stack.appendChild(frameImg);
        }
        card.appendChild(stack);
    } else {
        const artwork = document.createElement('div');
        artwork.className = 'card-artwork';
        if (item.image) {
            const img = document.createElement('img');
            img.src = item.image;
            img.alt = item.name;
            artwork.appendChild(img);
        } else {
            artwork.textContent = '✦';
            artwork.style.fontSize = '2rem';
            artwork.style.color = '#444';
        }
        card.appendChild(artwork);
    }

    // name
    const nameEl = document.createElement('div');
    nameEl.className = 'card-name';
    nameEl.textContent = item.name;
    if (item.new) {
        const newBadge = document.createElement('span');
        newBadge.className = 'new-badge';
        newBadge.textContent = 'NEW!';
        nameEl.appendChild(newBadge);
    }
    if (item.fire) {
        const fireBadge = document.createElement('span');
        fireBadge.className = 'fire-badge';
        fireBadge.textContent = '🔥';
        nameEl.appendChild(fireBadge);
    }
    card.appendChild(nameEl);
    if (item.notice) {
        const notice = document.createElement('div');
        notice.className = 'card-notice';
        notice.textContent = item.notice;
        card.appendChild(notice);
    }

    // value row
    const valueRow = document.createElement('div');
    valueRow.className = 'card-value-row';

    if (isDual) {
        const dualLines = document.createElement('div');
        dualLines.className = 'dual-value-lines';

        item.items.forEach(sub => {
            const line = document.createElement('div');
            line.className = 'dual-value-line';

            const subLabel = document.createElement('span');
            subLabel.className = 'dual-sub-label';
            subLabel.textContent = sub.name.includes('Card') ? 'Card' : 'Frame';
            line.appendChild(subLabel);

            const tokenVal = getTokenValue(sub);
            if (!showBaseValue && tokenVal) {
                const img = document.createElement('img');
                img.className = 'token-icon';
                img.src = TOKEN_ICON;
                img.alt = 'token';
                line.appendChild(img);
                const txt = document.createElement('span');
                txt.textContent = formatTokenValue(tokenVal);
                line.appendChild(txt);
            } else {
                const txt = document.createElement('span');
                txt.textContent = sub.value;
                line.appendChild(txt);
            }
            dualLines.appendChild(line);
        });
        valueRow.appendChild(dualLines);
    } else {
        const valSpan = document.createElement('div');
        valSpan.className = 'card-value';
        const tokenVal = getTokenValue(item);
        if (!showBaseValue && tokenVal) {
            const img = document.createElement('img');
            img.className = 'token-icon';
            img.src = TOKEN_ICON;
            img.alt = 'token';
            valSpan.appendChild(img);
            const txt = document.createElement('span');
            txt.textContent = formatTokenValue(tokenVal);
            valSpan.appendChild(txt);
        } else {
            valSpan.textContent = item.value;
        }
        valueRow.appendChild(valSpan);
    }

    const stabSpan = document.createElement('span');
    stabSpan.className = `card-stability ${item.stability.toLowerCase().replace(/ /g, '')}`;
    stabSpan.textContent = item.stability;
    valueRow.appendChild(stabSpan);
    card.appendChild(valueRow);

    // progress bars
    const progressGroup = document.createElement('div');
    progressGroup.className = 'card-progress-group';

    // demand
    const demandRow = document.createElement('div');
    demandRow.className = 'progress-row';
    const demandLabel = document.createElement('span');
    demandLabel.className = 'progress-label';
    demandLabel.textContent = 'Demand';
    demandRow.appendChild(demandLabel);
    const demandBar = document.createElement('div');
    demandBar.className = 'progress-bar';
    const maxDemand = 10;
    const demandSegments = 10;
    const filledDemand = Math.min(Math.round((item.demand / maxDemand) * demandSegments), demandSegments);
    for (let i = 0; i < demandSegments; i++) {
        const seg = document.createElement('div');
        seg.className = 'progress-segment' + (i < filledDemand ? ' filled demand-fill' : '');
        demandBar.appendChild(seg);
    }
    demandRow.appendChild(demandBar);
    const demandVal = document.createElement('span');
    demandVal.className = 'progress-value';
    demandVal.textContent = `${item.demand}/10`;
    demandRow.appendChild(demandVal);
    progressGroup.appendChild(demandRow);

    // rarity bar (uses rarityScore — independent of rarity string)
    const rarityRow = document.createElement('div');
    rarityRow.className = 'progress-row';
    const rarityLabelEl = document.createElement('span');
    rarityLabelEl.className = 'progress-label';
    rarityLabelEl.textContent = 'Rarity';
    rarityRow.appendChild(rarityLabelEl);
    const rarityBar = document.createElement('div');
    rarityBar.className = 'progress-bar';
    const rarityScore = (typeof item.rarityScore === 'number') ? item.rarityScore : 5;
    const maxRarity = 10;
    const raritySegments = 10;
    const filledRarity = Math.min(Math.round((rarityScore / maxRarity) * raritySegments), raritySegments);
    for (let i = 0; i < raritySegments; i++) {
        const seg = document.createElement('div');
        seg.className = 'progress-segment' + (i < filledRarity ? ' filled rarity-fill' : '');
        rarityBar.appendChild(seg);
    }
    rarityRow.appendChild(rarityBar);
    const rarityVal = document.createElement('span');
    rarityVal.className = 'progress-value';
    rarityVal.textContent = `${rarityScore}/10`;
    rarityRow.appendChild(rarityVal);
    progressGroup.appendChild(rarityRow);

    card.appendChild(progressGroup);

    // metadata
    const meta = document.createElement('div');
    meta.className = 'card-meta';

    const originRow = document.createElement('div');
    originRow.className = 'meta-row';
    const originLabel = document.createElement('span');
    originLabel.className = 'meta-label';
    originLabel.textContent = 'Origin';
    originRow.appendChild(originLabel);
    const originValue = document.createElement('span');
    originValue.className = 'meta-value origin-value';
    originValue.textContent = item.origin;
    originRow.appendChild(originValue);
    meta.appendChild(originRow);

    const rarityRowMeta = document.createElement('div');
    rarityRowMeta.className = 'meta-row';
    const rarityLabelMeta = document.createElement('span');
    rarityLabelMeta.className = 'meta-label';
    rarityLabelMeta.textContent = 'Rarity';
    rarityRowMeta.appendChild(rarityLabelMeta);
    const rarityValueMeta = document.createElement('span');
    rarityValueMeta.className = 'meta-value rarity-text';
    rarityValueMeta.textContent = rarityString;
    rarityRowMeta.appendChild(rarityValueMeta);
    meta.appendChild(rarityRowMeta);
        if (item.customId) {
        const idRow = document.createElement('div');
        idRow.className = 'meta-row';
        const idLabel = document.createElement('span');
        idLabel.className = 'meta-label';
        idLabel.textContent = 'Custom ID';
        idRow.appendChild(idLabel);
        const idValue = document.createElement('button');
        idValue.type = 'button';
        idValue.className = 'meta-value id-value';
        idValue.textContent = item.customId;
        idValue.title = 'Click to copy';
        idValue.addEventListener('click', function (e) {
            e.stopPropagation();
            navigator.clipboard?.writeText(String(item.customId)).then(() => {
                idValue.textContent = 'Copied!';
                setTimeout(() => { idValue.textContent = item.customId; }, 1200);
            }).catch(() => {});
        });
        idRow.appendChild(idValue);
        meta.appendChild(idRow);
    }
    card.appendChild(meta);
    
    return card;
}

// =============================================================
// FILTERS
// =============================================================
function applyFilters() {
    const tier = document.getElementById('tierFilter')?.value || 'all';
    const stab = document.getElementById('stabilityFilter')?.value || 'all';
    const search = document.getElementById('searchInput')?.value || '';
    renderItems(tier, stab, search);
}

function resetFilters() {
    const tierFilter = document.getElementById('tierFilter');
    const stabilityFilter = document.getElementById('stabilityFilter');
    const searchInput = document.getElementById('searchInput');
    if (tierFilter) tierFilter.value = 'all';
    if (stabilityFilter) stabilityFilter.value = 'all';
    if (searchInput) searchInput.value = '';
    renderItems('all', 'all', '');
}

// =============================================================
// THEME
// =============================================================
let currentTheme = 'dark';
const toggleDot = document.getElementById('toggleDot');

function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    if (toggleDot) {
        if (theme === 'light') toggleDot.classList.add('active');
        else toggleDot.classList.remove('active');
    }
    localStorage.setItem('fss-theme', theme);
}

// =============================================================
// VALUE TOGGLE
// =============================================================
function setValueMode(useBase) {
    showBaseValue = useBase;
    localStorage.setItem('fss-show-base', useBase ? 'true' : 'false');

    const vtDot = document.getElementById('vtDot');
    const labelBase = document.getElementById('vtLabelBase');
    const labelToken = document.getElementById('vtLabelToken');

    if (vtDot) {
        if (useBase) vtDot.classList.remove('token-active');
        else vtDot.classList.add('token-active');
    }
    if (labelBase) labelBase.classList.toggle('active', useBase);
    if (labelToken) labelToken.classList.toggle('active', !useBase);

    renderItems(
        document.getElementById('tierFilter')?.value || 'all',
        document.getElementById('stabilityFilter')?.value || 'all',
        document.getElementById('searchInput')?.value || ''
    );
}

// Legacy alias used by some HTML files
function setBaseValueVisibility(show) {
    setValueMode(show);
}

function formatValue(val) {
    if (val >= 1000000) return (val / 1000000).toFixed(2) + 'M';
    if (val >= 1000) return (val / 1000).toFixed(1) + 'K';
    return val.toLocaleString();
}

// =============================================================
// 7. TRADE CALCULATOR
// =============================================================
let calcItems = { your: [], their: [] };
let currentPickerSide = 'your';

const CALC_LABELS = [
    { name: "Adds", image: "/images/adds.png" },
    { name: "Downgrade", image: "/images/downgrade.png" },
    { name: "Offers", image: "/images/offers.png" },
    { name: "Upgrade", image: "/images/upgrade.png" },
].map(l => ({ ...l, value: "", numericValue: 0, tier: "label", isLabel: true }));

function getAllItemsForPicker() {
    const items = [];
    ITEMS.forEach(item => {
        if (item.isDual) {
            item.items.forEach(sub => {
                if (sub.numericValue !== undefined && sub.numericValue > 0) {
                    items.push({
                        name: sub.name, value: sub.value,
                        numericValue: sub.numericValue,
                        image: sub.image, tier: item.tier,
                        setName: item.name
                    });
                }
            });
        } else {
            if (item.numericValue !== undefined && item.numericValue > 0) {
                items.push({
                    name: item.name, value: item.value,
                    numericValue: item.numericValue,
                    image: item.image, tier: item.tier
                });
            }
        }
    });
    return items;
}

const SECRET_CALC_SEARCH = "devitemslol";

function getSpecialCalcItems() {
    const specials = [];

    SECRET_ITEMS.forEach(item => {
        if (item.isDual) {
            item.items.forEach(sub => {
                specials.push({
                    name: sub.name, value: sub.value,
                    numericValue: sub.numericValue || 0,
                    image: sub.image, tier: item.tier
                });
            });
        } else {
            specials.push({
                name: item.name, value: item.value,
                numericValue: item.numericValue || 0,
                image: item.image, tier: item.tier
            });
        }
    });

    ITEMS.forEach(item => {
        if (item.isDual) {
            item.items.forEach(sub => {
                if (sub.name === "Developer Card" || sub.name === "Developer Frame" || sub.name === "FCWC Back Trophy") {
                    specials.push({
                        name: sub.name, value: sub.value,
                        numericValue: 0, image: sub.image, tier: item.tier
                    });
                }
            });
        }
    });

    return specials;
}

function openItemPicker(side) {
    currentPickerSide = side;
    const modal = document.getElementById('itemPickerModal');
    if (modal) {
        modal.classList.add('active');
        renderModalItems('');
        const searchInput = document.getElementById('modalSearchInput');
        if (searchInput) searchInput.value = '';
    }
}

function closeItemPicker() {
    const modal = document.getElementById('itemPickerModal');
    if (modal) modal.classList.remove('active');
}

function filterModalItems() {
    const search = document.getElementById('modalSearchInput')?.value || '';
    renderModalItems(search);
}

function renderModalItems(search = '') {
    const grid = document.getElementById('modalGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const searchLower = search.toLowerCase().trim();
    const isSecretSearch = searchLower.includes("devitemslol");

    let filtered;
    if (isSecretSearch) {
        filtered = getSpecialCalcItems();
    } else {
        filtered = getAllItemsForPicker().filter(item =>
            !searchLower || item.name.toLowerCase().includes(searchLower)
        );
    }

    filtered.sort(sortItemsByValue);

    const labels = isSecretSearch ? [] : CALC_LABELS.filter(l =>
        !searchLower || l.name.toLowerCase().includes(searchLower)
    );

    const heading = text => {
        const h = document.createElement('div');
        h.className = 'modal-heading';
        h.textContent = text;
        grid.appendChild(h);
    };

    const tile = item => {
        const div = document.createElement('div');
        div.className = 'modal-item' + (item.isLabel ? ' label-item' : '');
        div.onclick = () => addItemToCalc(currentPickerSide, item);

        const img = document.createElement('img');
        img.src = item.image || '';
        img.alt = item.name;
        div.appendChild(img);

        const nameSpan = document.createElement('span');
        nameSpan.className = 'modal-item-name';
        nameSpan.textContent = item.name;
        div.appendChild(nameSpan);

        if (!item.isLabel) {
            const valueSpan = document.createElement('span');
            valueSpan.className = 'modal-item-value';
            let valueText = item.value;
            const tokenVal = getTokenValue(item);
            if (tokenVal) valueText += ` · 🪙${formatTokenValue(tokenVal)}`;
            valueSpan.textContent = valueText;
            div.appendChild(valueSpan);
        }
        grid.appendChild(div);
    };

    if (labels.length) {
        heading('Labels (no value)');
        labels.forEach(tile);
        if (filtered.length) heading('Items');
    }
    filtered.forEach(tile);

    if (!labels.length && !filtered.length) {
        const empty = document.createElement('div');
        empty.style.cssText = 'grid-column:1/-1;text-align:center;color:var(--text-muted);padding:30px 0;';
        empty.textContent = 'No items found';
        grid.appendChild(empty);
    }
}


function removeItemFromCalc(side, index) {
    calcItems[side].splice(index, 1);
    renderCalcItems();
    updateCalcTotals();
}

const MAX_QTY = 99;
let qtyState = null; // { side, item, set, mode: 'single' | 'set' }

// If the picked item is the Card or Frame of a set, return that set's data (otherwise null)
function getSetForItem(item) {
    if (!item.setName) return null;
    const set = ITEMS.find(i => i.isDual && i.name === item.setName);
    if (!set || set.items.length !== 2 || !set.items.every(s => s.numericValue > 0)) return null;
    return {
        name: set.name,
        tier: set.tier,
        parts: set.items.map(s => ({ name: s.name, value: s.value, numericValue: s.numericValue, image: s.image }))
    };
}

// Token value of one calculator entry (a set = the sum of its pieces)
function getEntryTokenValue(item) {
    if (item.isSet) return item.parts.reduce((sum, p) => sum + (getTokenValue(p) || 0), 0) || null;
    return getTokenValue(item);
}

function clampQty(v) {
    const n = parseInt(v, 10);
    if (isNaN(n) || n < 1) return 1;
    return Math.min(n, MAX_QTY);
}

// The Card on top-left and the Frame on bottom-right, like the cards on the main page
function buildSetStack(parts) {
    const stack = document.createElement('div');
    stack.className = 'calc-set-stack';
    parts.forEach((p, i) => {
        const img = document.createElement('img');
        img.className = i === 0 ? 'set-card' : 'set-frame';
        img.src = p.image || '';
        img.alt = p.name;
        stack.appendChild(img);
    });
    return stack;
}

function addEntryToCalc(side, entry, qty) {
    const existing = calcItems[side].find(i =>
        i.name === entry.name && i.tier === entry.tier && !!i.isSet === !!entry.isSet);
    if (existing) existing.qty = Math.min((existing.qty || 1) + qty, MAX_QTY);
    else calcItems[side].push({ ...entry, qty });
    renderCalcItems();
    updateCalcTotals();
}

// Runs when you click an item in the picker
function addItemToCalc(side, item) {
    if (item.isLabel) {   // labels have no value: no quantity popup, one of each
        if (!calcItems[side].some(i => i.name === item.name)) {
            calcItems[side].push({ ...item, qty: 1 });
            renderCalcItems();
            updateCalcTotals();
        }
        closeItemPicker();
        return;
    }
    closeItemPicker();
    openQtyModal(side, item);
}

function openQtyModal(side, item) {
    const input = document.getElementById('qtyInput');
    if (!input) return;
    qtyState = { side, item, set: getSetForItem(item), mode: 'single' };
    input.value = 1;
    renderQtyModal();
    document.getElementById('qtyModal').classList.add('active');
    if (!window.matchMedia('(pointer: coarse)').matches) { input.focus(); input.select(); }
}

function closeQtyModal(backToPicker = false) {
    const modal = document.getElementById('qtyModal');
    if (modal) modal.classList.remove('active');
    const side = qtyState ? qtyState.side : null;
    qtyState = null;
    if (backToPicker && side) openItemPicker(side);
}

function renderQtyModal() {
    if (!qtyState) return;
    const { item, set, mode } = qtyState;
    const qty = clampQty(document.getElementById('qtyInput').value);
    const asSet = mode === 'set' && !!set;

    const label = asSet ? set.name : item.name;
    const valueText = asSet ? set.parts.map(p => p.value).join(' + ') : item.value;
    const unitTokens = asSet ? getEntryTokenValue({ isSet: true, parts: set.parts }) : getTokenValue(item);

    const art = document.getElementById('qtyArt');
    art.innerHTML = '';
    if (asSet) {
        art.appendChild(buildSetStack(set.parts));
    } else {
        const img = document.createElement('img');
        img.src = item.image || '';
        img.alt = item.name;
        art.appendChild(img);
    }
    document.getElementById('qtyName').textContent = label;
    document.getElementById('qtyValue').textContent = valueText + (unitTokens ? ` · 🪙${formatTokenValue(unitTokens)}` : '');
    document.getElementById('qtyTotal').textContent = unitTokens ? `Total: 🪙 ${formatValue(unitTokens * qty)}` : '';

    // "Add Kawaii Frame" or "Add Kawaii Set" (only shown for pieces that belong to a set)
    const opts = document.getElementById('qtyOptions');
    opts.innerHTML = '';
    if (set) {
        opts.style.display = 'flex';
        [['single', `Add ${item.name}`], ['set', `Add ${set.name}`]].forEach(([m, text]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'qty-option' + (mode === m ? ' active' : '');
            b.setAttribute('aria-pressed', String(mode === m));
            b.textContent = text;
            b.addEventListener('click', () => { qtyState.mode = m; renderQtyModal(); });
            opts.appendChild(b);
        });
    } else {
        opts.style.display = 'none';
    }
    document.getElementById('qtyConfirm').textContent = `Add ${qty > 1 ? qty + '× ' : ''}${label}`;
}

function confirmQty() {
    if (!qtyState) return;
    const { side, item, set, mode } = qtyState;
    const qty = clampQty(document.getElementById('qtyInput').value);
    if (mode === 'set' && set) {
        addEntryToCalc(side, {
            isSet: true, name: set.name, tier: set.tier, parts: set.parts,
            image: set.parts[0].image,
            value: set.parts.map(p => p.value).join(' + '),
            numericValue: set.parts.reduce((sum, p) => sum + p.numericValue, 0)
        }, qty);
    } else {
        addEntryToCalc(side, {
            name: item.name, value: item.value, numericValue: item.numericValue,
            image: item.image, tier: item.tier
        }, qty);
    }
    closeQtyModal();
}

document.addEventListener('DOMContentLoaded', function () {
    const input = document.getElementById('qtyInput');
    if (!input) return;   // not the calculator page
    const step = d => { input.value = clampQty(clampQty(input.value) + d); renderQtyModal(); };
    document.getElementById('qtyMinus').addEventListener('click', () => step(-1));
    document.getElementById('qtyPlus').addEventListener('click', () => step(1));
    input.addEventListener('input', renderQtyModal);
    input.addEventListener('blur', () => { input.value = clampQty(input.value); renderQtyModal(); });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); confirmQty(); } });
    document.getElementById('qtyConfirm').addEventListener('click', confirmQty);
    document.getElementById('qtyBack').addEventListener('click', () => closeQtyModal(true));
    document.getElementById('qtyClose').addEventListener('click', () => closeQtyModal());
    const modal = document.getElementById('qtyModal');
    modal.addEventListener('click', e => { if (e.target === modal) closeQtyModal(); });
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeQtyModal(); });

function renderCalcItems() {
    ['your', 'their'].forEach(side => {
        const grid = document.getElementById(`calc${side.charAt(0).toUpperCase() + side.slice(1)}Items`);
        if (!grid) return;
        grid.innerHTML = '';

        if (calcItems[side].length === 0) {
            grid.classList.remove('has-items');
            const empty = document.createElement('div');
            empty.style.cssText = 'grid-column:1/-1;text-align:center;color:var(--text-muted);padding:20px 0;font-size:0.8rem;';
            empty.textContent = 'No items added';
            grid.appendChild(empty);
        } else {
            grid.classList.add('has-items');
            calcItems[side].forEach((item, index) => {
                const div = document.createElement('div');
                div.className = 'calc-grid-item';
                div.onclick = () => removeItemFromCalc(side, index);

                if (item.isSet) {
                    div.appendChild(buildSetStack(item.parts));
                } else {
                    const img = document.createElement('img');
                    img.src = item.image || '';
                    img.alt = item.name;
                    div.appendChild(img);
                }

                const tooltip = document.createElement('div');
                tooltip.className = 'item-tooltip';
                tooltip.textContent = item.isLabel ? item.name : `${item.name} · ${item.value}`;
                div.appendChild(tooltip);

                if (item.qty > 1) {
                    const badge = document.createElement('span');
                    badge.className = 'item-qty-badge';
                    badge.textContent = item.qty;
                    div.appendChild(badge);
                }
                grid.appendChild(div);
            });
        }
    });
}

function updateCalcTotals() {
    let yourBaseTotal = 0;
    calcItems.your.forEach(item => {
        yourBaseTotal += item.numericValue * (item.qty || 1);
    });

    let theirBaseTotal = 0;
    calcItems.their.forEach(item => {
        theirBaseTotal += item.numericValue * (item.qty || 1);
    });

    let yourTokenTotal = 0;
    calcItems.your.forEach(item => {
        const tokenVal = getEntryTokenValue(item);
        if (tokenVal) yourTokenTotal += tokenVal * (item.qty || 1);
    });
    const yourTokensInput = parseInt(document.getElementById('calcYourTokens')?.value || 0);
    yourTokenTotal += yourTokensInput;

    let theirTokenTotal = 0;
    calcItems.their.forEach(item => {
        const tokenVal = getEntryTokenValue(item);
        if (tokenVal) theirTokenTotal += tokenVal * (item.qty || 1);
    });
    const theirTokensInput = parseInt(document.getElementById('calcTheirTokens')?.value || 0);
    theirTokenTotal += theirTokensInput;

    const yourTotalEl = document.getElementById('calcYourTotal');
    const theirTotalEl = document.getElementById('calcTheirTotal');
    const yourTokenEl = document.getElementById('calcYourTokenTotal');
    const theirTokenEl = document.getElementById('calcTheirTokenTotal');

    if (yourTotalEl) yourTotalEl.textContent = formatValue(yourBaseTotal);
    if (theirTotalEl) theirTotalEl.textContent = formatValue(theirBaseTotal);
    if (yourTokenEl) yourTokenEl.innerHTML = `🪙 ${formatValue(yourTokenTotal)}`;
    if (theirTokenEl) theirTokenEl.innerHTML = `🪙 ${formatValue(theirTokenTotal)}`;

    const resultEl = document.getElementById('calcResult');
    if (!resultEl) return;

    if (yourTokenTotal === 0 && theirTokenTotal === 0) {
        resultEl.textContent = 'Add items to both sides to calculate';
        resultEl.className = 'calc-result';
        return;
    }

    const diff = yourTokenTotal - theirTokenTotal;
    const diffPercent = theirTokenTotal > 0 ? (diff / theirTokenTotal) * 100 : 0;

    let verdict, className;
    if (diff < 0 && Math.abs(diffPercent) > 5) {
        verdict = '✅ WIN'; className = 'win';
    } else if (diff > 0 && Math.abs(diffPercent) > 5) {
        verdict = '❌ LOSE'; className = 'lose';
    } else {
        verdict = '⚖️ FAIR'; className = 'fair';
    }

    const diffStr = diff > 0 ? `+${formatValue(diff)}` : formatValue(diff);
    resultEl.className = `calc-result ${className}`;
    resultEl.innerHTML = `
        <div>${verdict}</div>
        <div class="diff">🪙 ${formatValue(yourTokenTotal)} vs 🪙 ${formatValue(theirTokenTotal)} · ${diffStr}</div>
        <div style="font-size:0.8rem;color:var(--text-muted);margin-top:4px;">Base: ${formatValue(yourBaseTotal)} vs ${formatValue(theirBaseTotal)}</div>
    `;
}

// =============================================================
// 8. KEYBOARD SHORTCUTS
// =============================================================
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeItemPicker();
    }
});

// =============================================================
// 9. EVENT LISTENERS
// =============================================================
document.addEventListener('DOMContentLoaded', async function() {
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            setTheme(currentTheme === 'dark' ? 'light' : 'dark');
        });
    }

    const savedTheme = localStorage.getItem('fss-theme');
    setTheme(savedTheme || 'dark');

    // Value toggle
    const valueToggle = document.getElementById('valueToggle');
    if (valueToggle) {
        valueToggle.addEventListener('click', function() {
            setValueMode(!showBaseValue);
        });
    }
    const savedBase = localStorage.getItem('fss-show-base');
    if (savedBase === 'true') {
        showBaseValue = true;
        const vtDot = document.getElementById('vtDot');
        if (vtDot) vtDot.classList.remove('token-active');
        document.getElementById('vtLabelBase')?.classList.add('active');
        document.getElementById('vtLabelToken')?.classList.remove('active');
    } else {
        showBaseValue = false;
        const vtDot = document.getElementById('vtDot');
        if (vtDot) vtDot.classList.add('token-active');
        document.getElementById('vtLabelBase')?.classList.remove('active');
        document.getElementById('vtLabelToken')?.classList.add('active');
    }

    // Base value toggle (legacy id)
    const baseValueToggle = document.getElementById('baseValueToggle');
    if (baseValueToggle) {
        baseValueToggle.addEventListener('click', function() {
            setValueMode(!showBaseValue);
        });
    }

    updateLastUpdatedDisplay();

    // Filters
    document.getElementById('tierFilter')?.addEventListener('change', applyFilters);
    document.getElementById('stabilityFilter')?.addEventListener('change', applyFilters);
    document.getElementById('searchInput')?.addEventListener('input', applyFilters);
    document.getElementById('resetFiltersBtn')?.addEventListener('click', resetFilters);

    const collectorToggle = document.getElementById('collectorToggle');
    if (collectorToggle) {
        const flip = () => setCollectorOpen(!document.getElementById('collectorTier').classList.contains('open'));
        collectorToggle.addEventListener('click', flip);
        collectorToggle.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
        });
    }

    // Calculator inputs
    const yourTokens = document.getElementById('calcYourTokens');
    const theirTokens = document.getElementById('calcTheirTokens');
    if (yourTokens) yourTokens.addEventListener('input', updateCalcTotals);
    if (theirTokens) theirTokens.addEventListener('input', updateCalcTotals);


    // Modal overlay click
    const itemPickerModal = document.getElementById('itemPickerModal');
    if (itemPickerModal) {
        itemPickerModal.addEventListener('click', function(e) {
            if (e.target === this) closeItemPicker();
        });
    }

    // Load the latest values from Cloudflare D1 through the public read-only API.
    // Existing local arrays remain as a fallback if the API cannot be reached.
    try {
        if (!FSS_PUBLIC_API_URL.includes("REPLACE-WITH-YOUR-WORKER-URL")) {
            const response = await fetch(FSS_PUBLIC_API_URL, { cache: 'no-store' });
            if (!response.ok) throw new Error(`API returned HTTP ${response.status}`);
            const payload = await response.json();
            if (!payload || !Array.isArray(payload.items)) throw new Error('Invalid data returned by the API');

            ITEMS = payload.items.filter(item => item.tier !== 'secret');
            SECRET_ITEMS = payload.items.filter(item => item.tier === 'secret');
            const settings = payload.settings || {};
            if (settings.last_updated) LAST_UPDATED = String(settings.last_updated);
            if (settings.custom_token_values && typeof settings.custom_token_values === 'object') {
                CUSTOM_TOKEN_VALUES = settings.custom_token_values;
            }
            if (settings.token_tiers && typeof settings.token_tiers === 'object') {
                TOKEN_TIERS = settings.token_tiers;
            }
            updateLastUpdatedDisplay();
            console.info(`[FSS Values] Loaded ${payload.items.length} items from Cloudflare D1.`);
        } else {
            console.warn('[FSS Values] Set FSS_PUBLIC_API_URL in script.js to your deployed Worker endpoint. Showing bundled fallback values.');
        }
    } catch (error) {
        console.error('[FSS Values] Could not load database values; showing bundled fallback values.', error);
    }

    // Render main items after the database fetch has completed (or failed).
    renderItems('all', 'all', '');
});

// =============================================================
// MIMIMIMI EASTER EGG
// =============================================================
document.addEventListener('click', function(e) {
    const card = e.target.closest('.item-card');
    if (!card) return;
    const nameEl = card.querySelector('.card-name');
    if (!nameEl) return;
    if (nameEl.textContent.trim().toLowerCase().startsWith('mimimimi')) {
        mimimimiClicks++;
        if (mimimimiClicks >= 5 && !secretTierUnlocked) {
            unlockSecretTier();
        }
    }
});

function unlockSecretTier() {
    secretTierUnlocked = true;
    try {
        const audio = new Audio('/mimi.ogg');
        audio.volume = 0.5;
        audio.play().catch(() => {});
    } catch (e) {}
    const secretTier = document.getElementById('secretTier');
    if (secretTier) {
        secretTier.style.display = 'block';
        secretTier.style.opacity = '0';
        secretTier.style.transition = 'opacity 0.5s ease-in';
        setTimeout(() => { secretTier.style.opacity = '1'; }, 50);
        setTimeout(() => { secretTier.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 300);
    }
    renderItems(
        document.getElementById('tierFilter')?.value || 'all',
        document.getElementById('stabilityFilter')?.value || 'all',
        document.getElementById('searchInput')?.value || ''
    );
}

// =============================================================
// EXPOSE
// =============================================================
window.renderItems = renderItems;
window.applyFilters = applyFilters;
window.resetFilters = resetFilters;
window.setTheme = setTheme;
window.setValueMode = setValueMode;
window.setBaseValueVisibility = setBaseValueVisibility;
window.openItemPicker = openItemPicker;
window.closeItemPicker = closeItemPicker;
window.filterModalItems = filterModalItems;