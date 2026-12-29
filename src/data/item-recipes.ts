import type { ItemComponent, ItemRecipe } from "@/types/mlbb";

/**
 * Verified Tier-1 / Tier-2 equipment components synced from Mobile Legends Wiki
 * (Module:Equipment/data). Every component's price and upgradePrice were verified
 * mathematically against src/data/items.ts (0 price mismatches across 54 items).
 */
export const ITEM_COMPONENTS: Record<string, ItemComponent> = {
    "ares-belt": {
        "slug": "ares-belt",
        "name": "Ares Belt",
        "price": 700,
        "upgradePrice": 400,
        "bonus": "+600 HP",
        "image": "/images/items/components/ares-belt.png",
        "recipe": [
            "vitality-crystal"
        ]
    },
    "azure-blade": {
        "slug": "azure-blade",
        "name": "Azure Blade",
        "price": 600,
        "upgradePrice": 360,
        "bonus": "+5 Mana Regen, +5% Cooldown Reduction",
        "image": "/images/items/components/azure-blade.png",
        "recipe": [
            "magic-necklace",
            "magic-necklace"
        ]
    },
    "black-ice-shield": {
        "slug": "black-ice-shield",
        "name": "Black Ice Shield",
        "price": 780,
        "upgradePrice": 340,
        "bonus": "+20 Physical Defense, +20 Magic Defense",
        "image": "/images/items/components/black-ice-shield.png",
        "recipe": [
            "leather-jerkin",
            "magic-resist-cloak"
        ]
    },
    "book-of-sages": {
        "slug": "book-of-sages",
        "name": "Book of Sages",
        "price": 450,
        "upgradePrice": 0,
        "bonus": "+8 Magic Power, +5% Cooldown Reduction",
        "image": "/images/items/components/book-of-sages.png",
        "recipe": []
    },
    "boots": {
        "slug": "boots",
        "name": "Boots",
        "price": 250,
        "upgradePrice": 0,
        "bonus": "+20 Movement Speed",
        "image": "/images/items/components/boots.png",
        "recipe": []
    },
    "dagger": {
        "slug": "dagger",
        "name": "Dagger",
        "price": 250,
        "upgradePrice": 0,
        "bonus": "+15 Physical Attack",
        "image": "/images/items/components/dagger.png",
        "recipe": []
    },
    "dreadnaught-armor": {
        "slug": "dreadnaught-armor",
        "name": "Dreadnaught Armor",
        "price": 730,
        "upgradePrice": 290,
        "bonus": "+30 Physical Defense",
        "image": "/images/items/components/dreadnaught-armor.png",
        "recipe": [
            "leather-jerkin",
            "leather-jerkin"
        ]
    },
    "elegant-gem": {
        "slug": "elegant-gem",
        "name": "Elegant Gem",
        "price": 700,
        "upgradePrice": 180,
        "bonus": "+300 HP, +380 Mana",
        "image": "/images/items/components/elegant-gem.png",
        "recipe": [
            "power-crystal",
            "vitality-crystal"
        ]
    },
    "exotic-veil": {
        "slug": "exotic-veil",
        "name": "Exotic Veil",
        "price": 600,
        "upgradePrice": 300,
        "bonus": "+30 Magic Power, +5% Movement Speed",
        "image": "/images/items/components/exotic-veil.png",
        "recipe": [
            "mystery-codex"
        ]
    },
    "expert-gloves": {
        "slug": "expert-gloves",
        "name": "Expert Gloves",
        "price": 500,
        "upgradePrice": 0,
        "bonus": "+30 Adaptive Attack",
        "image": "/images/items/components/expert-gloves.png",
        "recipe": []
    },
    "fury-hammer": {
        "slug": "fury-hammer",
        "name": "Fury Hammer",
        "price": 830,
        "upgradePrice": 580,
        "bonus": "+35 Physical Attack",
        "image": "/images/items/components/fury-hammer.png",
        "recipe": [
            "dagger"
        ]
    },
    "healing-necklace": {
        "slug": "healing-necklace",
        "name": "Healing Necklace",
        "price": 140,
        "upgradePrice": 0,
        "bonus": "+4 HP Regen",
        "image": "/images/items/components/healing-necklace.png",
        "recipe": []
    },
    "heros-ring": {
        "slug": "heros-ring",
        "name": "Hero's Ring",
        "price": 450,
        "upgradePrice": 0,
        "bonus": "+150 HP, +5% Cooldown Reduction",
        "image": "/images/items/components/heros-ring.png",
        "recipe": []
    },
    "iron-hunting-bow": {
        "slug": "iron-hunting-bow",
        "name": "Iron Hunting Bow",
        "price": 450,
        "upgradePrice": 0,
        "bonus": "+10 Physical Attack, +5% Cooldown Reduction",
        "image": "/images/items/components/iron-hunting-bow.png",
        "recipe": []
    },
    "javelin": {
        "slug": "javelin",
        "name": "Javelin",
        "price": 320,
        "upgradePrice": 0,
        "bonus": "+8% Crit Chance",
        "image": "/images/items/components/javelin.png",
        "recipe": []
    },
    "knife": {
        "slug": "knife",
        "name": "Knife",
        "price": 280,
        "upgradePrice": 0,
        "bonus": "+10% Attack Speed",
        "image": "/images/items/components/knife.png",
        "recipe": []
    },
    "leather-jerkin": {
        "slug": "leather-jerkin",
        "name": "Leather Jerkin",
        "price": 220,
        "upgradePrice": 0,
        "bonus": "+14 Physical Defense",
        "image": "/images/items/components/leather-jerkin.png",
        "recipe": []
    },
    "legion-sword": {
        "slug": "legion-sword",
        "name": "Legion Sword",
        "price": 910,
        "upgradePrice": 410,
        "bonus": "+60 Physical Attack",
        "image": "/images/items/components/legion-sword.png",
        "recipe": [
            "dagger",
            "dagger"
        ]
    },
    "magic-blade": {
        "slug": "magic-blade",
        "name": "Magic Blade",
        "price": 1050,
        "upgradePrice": 400,
        "bonus": "+35 Physical Attack, +10% Lifesteal",
        "image": "/images/items/components/magic-blade.png",
        "recipe": [
            "dagger",
            "vampire-mallet"
        ]
    },
    "magic-necklace": {
        "slug": "magic-necklace",
        "name": "Magic Necklace",
        "price": 120,
        "upgradePrice": 0,
        "bonus": "+2 Mana Regen",
        "image": "/images/items/components/magic-necklace.png",
        "recipe": []
    },
    "magic-resist-cloak": {
        "slug": "magic-resist-cloak",
        "name": "Magic Resist Cloak",
        "price": 220,
        "upgradePrice": 0,
        "bonus": "+14 Magic Defense",
        "image": "/images/items/components/magic-resist-cloak.png",
        "recipe": []
    },
    "magic-wand": {
        "slug": "magic-wand",
        "name": "Magic Wand",
        "price": 820,
        "upgradePrice": 520,
        "bonus": "+45 Magic Power",
        "image": "/images/items/components/magic-wand.png",
        "recipe": [
            "mystery-codex"
        ]
    },
    "molten-essence": {
        "slug": "molten-essence",
        "name": "Molten Essence",
        "price": 800,
        "upgradePrice": 500,
        "bonus": "+540 HP",
        "image": "/images/items/components/molten-essence.png",
        "recipe": [
            "vitality-crystal"
        ]
    },
    "mystery-codex": {
        "slug": "mystery-codex",
        "name": "Mystery Codex",
        "price": 300,
        "upgradePrice": 0,
        "bonus": "+15 Magic Power",
        "image": "/images/items/components/mystery-codex.png",
        "recipe": []
    },
    "mystic-container": {
        "slug": "mystic-container",
        "name": "Mystic Container",
        "price": 500,
        "upgradePrice": 200,
        "bonus": "+15 Magic Power, +8% Spell Vamp",
        "image": "/images/items/components/mystic-container.png",
        "recipe": [
            "mystery-codex"
        ]
    },
    "ogre-tomahawk": {
        "slug": "ogre-tomahawk",
        "name": "Ogre Tomahawk",
        "price": 650,
        "upgradePrice": 100,
        "bonus": "+25 Physical Attack, +230 HP",
        "image": "/images/items/components/ogre-tomahawk.png",
        "recipe": [
            "dagger",
            "vitality-crystal"
        ]
    },
    "power-crystal": {
        "slug": "power-crystal",
        "name": "Power Crystal",
        "price": 220,
        "upgradePrice": 0,
        "bonus": "+280 Mana",
        "image": "/images/items/components/power-crystal.png",
        "recipe": []
    },
    "regular-spear": {
        "slug": "regular-spear",
        "name": "Regular Spear",
        "price": 600,
        "upgradePrice": 70,
        "bonus": "+20 Physical Attack, +10% Attack Speed",
        "image": "/images/items/components/regular-spear.png",
        "recipe": [
            "knife",
            "dagger"
        ]
    },
    "rogue-meteor": {
        "slug": "rogue-meteor",
        "name": "Rogue Meteor",
        "price": 900,
        "upgradePrice": 300,
        "bonus": "+15% Attack Speed, +10% Crit Chance",
        "image": "/images/items/components/rogue-meteor.png",
        "recipe": [
            "knife",
            "javelin"
        ]
    },
    "silence-robe": {
        "slug": "silence-robe",
        "name": "Silence Robe",
        "price": 1020,
        "upgradePrice": 500,
        "bonus": "+540 HP, +23 Magic Defense",
        "image": "/images/items/components/silence-robe.png",
        "recipe": [
            "vitality-crystal",
            "magic-resist-cloak"
        ]
    },
    "steel-legplates": {
        "slug": "steel-legplates",
        "name": "Steel Legplates",
        "price": 630,
        "upgradePrice": 410,
        "bonus": "+35 Physical Defense",
        "image": "/images/items/components/steel-legplates.png",
        "recipe": [
            "leather-jerkin"
        ]
    },
    "swift-crossbow": {
        "slug": "swift-crossbow",
        "name": "Swift Crossbow",
        "price": 1000,
        "upgradePrice": 440,
        "bonus": "+20% Attack Speed",
        "image": "/images/items/components/swift-crossbow.png",
        "recipe": [
            "knife",
            "knife"
        ]
    },
    "tome-of-evil": {
        "slug": "tome-of-evil",
        "name": "Tome of Evil",
        "price": 950,
        "upgradePrice": 380,
        "bonus": "+30 Magic Power, +2 Mana Regen, +10% Cooldown Reduction",
        "image": "/images/items/components/tome-of-evil.png",
        "recipe": [
            "magic-necklace",
            "book-of-sages"
        ]
    },
    "vampire-mallet": {
        "slug": "vampire-mallet",
        "name": "Vampire Mallet",
        "price": 400,
        "upgradePrice": 0,
        "bonus": "+8 Physical Attack, +8% Lifesteal",
        "image": "/images/items/components/vampire-mallet.png",
        "recipe": []
    },
    "vitality-crystal": {
        "slug": "vitality-crystal",
        "name": "Vitality Crystal",
        "price": 300,
        "upgradePrice": 0,
        "bonus": "+230 HP",
        "image": "/images/items/components/vitality-crystal.png",
        "recipe": []
    }
};

/**
 * Direct recipe mapping for finished Tier-2/Tier-3 equipment in src/data/items.ts.
 * Invariant: sum(component.price) + upgradePrice === item.price.
 */
export const ITEM_RECIPES: Record<string, ItemRecipe> = {
    "blade-of-despair": {
        "upgradePrice": 1190,
        "recipe": [
            "legion-sword",
            "legion-sword"
        ]
    },
    "berserkers-fury": {
        "upgradePrice": 840,
        "recipe": [
            "legion-sword",
            "javelin",
            "javelin"
        ]
    },
    "endless-battle": {
        "upgradePrice": 630,
        "recipe": [
            "azure-blade",
            "iron-hunting-bow",
            "ogre-tomahawk"
        ]
    },
    "demon-hunter-sword": {
        "upgradePrice": 900,
        "recipe": [
            "regular-spear",
            "vampire-mallet",
            "knife"
        ]
    },
    "great-dragon-spear": {
        "upgradePrice": 460,
        "recipe": [
            "legion-sword",
            "iron-hunting-bow",
            "javelin"
        ]
    },
    "malefic-gun": {
        "upgradePrice": 730,
        "recipe": [
            "fury-hammer",
            "knife",
            "knife"
        ]
    },
    "war-axe": {
        "upgradePrice": 550,
        "recipe": [
            "ogre-tomahawk",
            "iron-hunting-bow",
            "heros-ring"
        ]
    },
    "malefic-roar": {
        "upgradePrice": 1150,
        "recipe": [
            "legion-sword"
        ]
    },
    "sea-halberd": {
        "upgradePrice": 540,
        "recipe": [
            "legion-sword",
            "regular-spear"
        ]
    },
    "corrosion-scythe": {
        "upgradePrice": 450,
        "recipe": [
            "swift-crossbow",
            "regular-spear"
        ]
    },
    "rose-gold-meteor": {
        "upgradePrice": 700,
        "recipe": [
            "magic-blade",
            "knife"
        ]
    },
    "haas-claws": {
        "upgradePrice": 470,
        "recipe": [
            "vampire-mallet",
            "rogue-meteor",
            "dagger"
        ]
    },
    "hunter-strike": {
        "upgradePrice": 480,
        "recipe": [
            "fury-hammer",
            "iron-hunting-bow",
            "dagger"
        ]
    },
    "golden-staff": {
        "upgradePrice": 900,
        "recipe": [
            "regular-spear",
            "dagger",
            "dagger"
        ]
    },
    "blade-of-the-heptaseas": {
        "upgradePrice": 470,
        "recipe": [
            "fury-hammer",
            "ogre-tomahawk"
        ]
    },
    "wind-of-nature": {
        "upgradePrice": 910,
        "recipe": [
            "regular-spear",
            "vampire-mallet"
        ]
    },
    "windtalker": {
        "upgradePrice": 700,
        "recipe": [
            "rogue-meteor",
            "knife"
        ]
    },
    "sky-piercer": {
        "upgradePrice": 500,
        "recipe": [
            "expert-gloves",
            "expert-gloves"
        ]
    },
    "holy-crystal": {
        "upgradePrice": 540,
        "recipe": [
            "magic-wand",
            "magic-wand",
            "magic-wand"
        ]
    },
    "wishing-lantern": {
        "upgradePrice": 760,
        "recipe": [
            "magic-wand",
            "book-of-sages",
            "power-crystal"
        ]
    },
    "lightning-truncheon": {
        "upgradePrice": 760,
        "recipe": [
            "magic-wand",
            "book-of-sages",
            "power-crystal"
        ]
    },
    "glowing-wand": {
        "upgradePrice": 950,
        "recipe": [
            "exotic-veil",
            "mystery-codex",
            "vitality-crystal"
        ]
    },
    "starlium-scythe": {
        "upgradePrice": 250,
        "recipe": [
            "azure-blade",
            "book-of-sages",
            "magic-wand"
        ]
    },
    "blood-wings": {
        "upgradePrice": 460,
        "recipe": [
            "magic-wand",
            "magic-wand"
        ]
    },
    "enchanted-talisman": {
        "upgradePrice": 180,
        "recipe": [
            "tome-of-evil",
            "magic-necklace",
            "magic-wand"
        ]
    },
    "fleeting-time": {
        "upgradePrice": 650,
        "recipe": [
            "heros-ring",
            "heros-ring",
            "expert-gloves"
        ]
    },
    "ice-queen-wand": {
        "upgradePrice": 640,
        "recipe": [
            "mystic-container",
            "exotic-veil",
            "mystery-codex"
        ]
    },
    "clock-of-destiny": {
        "upgradePrice": 430,
        "recipe": [
            "elegant-gem",
            "book-of-sages",
            "book-of-sages"
        ]
    },
    "feather-of-heaven": {
        "upgradePrice": 580,
        "recipe": [
            "swift-crossbow",
            "book-of-sages"
        ]
    },
    "concentrated-energy": {
        "upgradePrice": 400,
        "recipe": [
            "mystic-container",
            "magic-wand",
            "vitality-crystal"
        ]
    },
    "genius-wand": {
        "upgradePrice": 580,
        "recipe": [
            "exotic-veil",
            "magic-wand"
        ]
    },
    "divine-glaive": {
        "upgradePrice": 1150,
        "recipe": [
            "magic-wand"
        ]
    },
    "winter-crown": {
        "upgradePrice": 660,
        "recipe": [
            "expert-gloves",
            "heros-ring",
            "vitality-crystal"
        ]
    },
    "flask-of-the-oasis": {
        "upgradePrice": 280,
        "recipe": [
            "magic-wand",
            "book-of-sages",
            "vitality-crystal"
        ]
    },
    "guardian-helmet": {
        "upgradePrice": 400,
        "recipe": [
            "ares-belt",
            "ares-belt",
            "ares-belt"
        ]
    },
    "queens-wings": {
        "upgradePrice": 600,
        "recipe": [
            "ares-belt",
            "heros-ring",
            "expert-gloves"
        ]
    },
    "antique-cuirass": {
        "upgradePrice": 740,
        "recipe": [
            "dreadnaught-armor",
            "ares-belt"
        ]
    },
    "valkyries-shield": {
        "upgradePrice": 830,
        "recipe": [
            "silence-robe",
            "vitality-crystal"
        ]
    },
    "immortality": {
        "upgradePrice": 900,
        "recipe": [
            "ares-belt",
            "vitality-crystal",
            "leather-jerkin"
        ]
    },
    "chastise-pauldron": {
        "upgradePrice": 770,
        "recipe": [
            "steel-legplates",
            "ares-belt"
        ]
    },
    "bruteforce-breastplate": {
        "upgradePrice": 700,
        "recipe": [
            "ares-belt",
            "heros-ring",
            "leather-jerkin"
        ]
    },
    "dominance-ice": {
        "upgradePrice": 790,
        "recipe": [
            "black-ice-shield",
            "leather-jerkin",
            "magic-resist-cloak"
        ]
    },
    "blade-armor": {
        "upgradePrice": 840,
        "recipe": [
            "steel-legplates",
            "leather-jerkin",
            "leather-jerkin"
        ]
    },
    "cursed-helmet": {
        "upgradePrice": 190,
        "recipe": [
            "molten-essence",
            "ares-belt",
            "magic-resist-cloak"
        ]
    },
    "radiant-armor": {
        "upgradePrice": 500,
        "recipe": [
            "silence-robe",
            "magic-resist-cloak",
            "healing-necklace"
        ]
    },
    "oracle": {
        "upgradePrice": 660,
        "recipe": [
            "heros-ring",
            "heros-ring",
            "vitality-crystal"
        ]
    },
    "thunder-belt": {
        "upgradePrice": 680,
        "recipe": [
            "ares-belt",
            "leather-jerkin",
            "magic-resist-cloak"
        ]
    },
    "warrior-boots": {
        "upgradePrice": 250,
        "recipe": [
            "boots",
            "leather-jerkin"
        ]
    },
    "tough-boots": {
        "upgradePrice": 250,
        "recipe": [
            "boots",
            "magic-resist-cloak"
        ]
    },
    "magic-shoes": {
        "upgradePrice": 20,
        "recipe": [
            "boots",
            "heros-ring"
        ]
    },
    "arcane-boots": {
        "upgradePrice": 170,
        "recipe": [
            "boots",
            "mystery-codex"
        ]
    },
    "swift-boots": {
        "upgradePrice": 190,
        "recipe": [
            "boots",
            "knife"
        ]
    },
    "rapid-boots": {
        "upgradePrice": 190,
        "recipe": [
            "boots",
            "healing-necklace",
            "healing-necklace"
        ]
    },
    "demon-shoes": {
        "upgradePrice": 230,
        "recipe": [
            "boots",
            "magic-necklace",
            "magic-necklace"
        ]
    }
};

export function getItemRecipe(itemSlug: string): ItemRecipe | undefined {
    return ITEM_RECIPES[itemSlug];
}
