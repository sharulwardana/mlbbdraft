import {
    DamageType,
    HeroBuild,
    HeroEmblemSetup,
    PatchStatus,
    PlaystyleTag,
} from "@/types/mlbb";

export interface Patch2223HeroMeta {
    status: PatchStatus;
    summary: string;
}

export const PATCH_2223_HERO_META: Record<string, Patch2223HeroMeta> = {
    "dori": {
        "status": "New",
        "summary": "Hero baru #134 (Shepherd of Smiles): Mage pembawa bendera dengan pasif Merry Mark, shield + knockback S1, slow cincin S2, dan stun area Ultimate."
    },
    "ruby": {
        "status": "Buff",
        "summary": "Perubahan besar 2.2.38: CD Ultimate turun 40-30s -> 36-24s, scaling level S1 naik; base damage awal S2 naik 60 -> 85 (rasio Phys ATK 55% -> 35%)."
    },
    "lancelot": {
        "status": "Buff",
        "summary": "Perubahan besar 2.2.38: CD S1 turun 14-10s -> 10-8s, CD Ult turun 36-28s -> 27-21s, base damage S2 naik 220-370 -> 220-420 (bonus pasif khusus skill & Basic Attack)."
    },
    "argus": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Scaling damage skill per level ditingkatkan untuk power spike mid-late game EXP Lane."
    },
    "uranus": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Penyesuaian scaling damage skill per level sejalan dengan pembaruan tempo EXP Lane."
    },
    "lukas": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Scaling skill mid-late game diperkuat untuk daya saing di EXP Lane."
    },
    "aldous": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Scaling damage per level skill ditingkatkan untuk performa mid-late game."
    },
    "x-borg": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Scaling damage skill per level ditingkatkan untuk kontrol EXP Lane."
    },
    "silvanna": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Peningkatan scaling skill mid-late game di EXP Lane."
    },
    "yu-zhong": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Peningkatan scaling damage skill per level untuk dominasi teamfight mid-late game."
    },
    "phoveus": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Scaling damage per level skill dinaikkan di EXP Lane."
    },
    "edith": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Scaling skill per level ditingkatkan untuk transisi mid-late game."
    },
    "arlott": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Peningkatan scaling damage skill per level di EXP Lane."
    },
    "sora": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Peningkatan scaling skill mid-late game."
    },
    "alice": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Peningkatan scaling skill per level untuk teamfight mid-late game."
    },
    "zilong": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Peningkatan scaling skill untuk potensi duel & split-push mid-late game."
    },
    "chou": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Scaling damage skill per level ditingkatkan di EXP Lane."
    },
    "lapu-lapu": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Peningkatan scaling skill per level untuk burst teamfight mid-late game."
    },
    "jawhead": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Scaling damage skill per level ditingkatkan."
    },
    "thamuz": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Scaling skill per level diperkuat untuk duel EXP Lane."
    },
    "minsitthar": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Peningkatan scaling damage skill per level."
    },
    "guinevere": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Peningkatan scaling damage kombo skill per level di EXP Lane."
    },
    "esmeralda": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Peningkatan scaling skill mid-late game di EXP Lane."
    },
    "terizla": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Peningkatan scaling damage skill per level untuk teamfight."
    },
    "benedetta": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Peningkatan scaling damage skill per level untuk rotasi & skirmish EXP Lane."
    },
    "melissa": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Bonus pengurangan CD Skill 1 (sebelumnya khusus Mythical Honor) kini berlaku permanen di semua rank + penguatan laning."
    },
    "wanwan": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Peningkatan performa Gold Lane di Season 43."
    },
    "natan": {
        "status": "Buff",
        "summary": "Buff Patch 2.2.38: Peningkatan performa scaling Magic Marksman di Season 43."
    },
    "masha": {
        "status": "Nerf",
        "summary": "Perubahan besar 2.2.38: Mobilitas, CC, & Resilience saat Feral dipangkas dan kehilangan bar HP tidak lagi me-reset cooldown skill (ditukar laning & clear wave lebih kuat)."
    },
    "barats": {
        "status": "Nerf",
        "summary": "Nerf Patch 2.2.38: Meski mendapat penyesuaian scaling level EXP, beberapa atribut lain dikurangi untuk menyeimbangkan dominasinya."
    },
    "paquito": {
        "status": "Nerf",
        "summary": "Nerf Patch 2.2.38: Cooldown Ultimate dinaikkan dari 15-12 detik menjadi 18-12 detik."
    },
    "cici": {
        "status": "Nerf",
        "summary": "Nerf Patch 2.2.38: Nilai dasar disesuaikan turun untuk mengimbangi kenaikan scaling per level EXP Lane."
    },
    "nolan": {
        "status": "Nerf",
        "summary": "Nerf Patch 2.2.38: Damage early hingga mid game dipangkas untuk meredam dominasi jungle."
    },
    "obsidia": {
        "status": "Nerf",
        "summary": "Nerf Patch 2.2.38: Base Physical Attack turun 120 -> 112 dan damage Skill 1 dikurangi."
    },
    "kalea": {
        "status": "Nerf",
        "summary": "Nerf Patch 2.2.38: Base damage Skill 1 turun dari 200-450 menjadi 150-400."
    },
    "freya": {
        "status": "Adjust",
        "summary": "Adjust Patch 2.2.38: Scaling damage per level skill dinaikkan sambil menyeimbangkan atribut dasar."
    },
    "dyrroth": {
        "status": "Adjust",
        "summary": "Adjust Patch 2.2.38: Penyesuaian distribusi damage awal vs scaling level skill di EXP Lane."
    },
    "sun": {
        "status": "Adjust",
        "summary": "Adjust Patch 2.2.38: Penyesuaian keseimbangan laning & scaling di Season 43."
    },
    "fredrinn": {
        "status": "Adjust",
        "summary": "Adjust Patch 2.2.38: Penyesuaian performa frontline terhadap perubahan tempo EXP Lane & Jungle."
    },
    "angela": {
        "status": "Adjust",
        "summary": "Adjust Patch 2.2.38: Penyesuaian mekanik support di Season 43."
    },
    "khufra": {
        "status": "Adjust",
        "summary": "Adjust Patch 2.2.38: Enhanced Basic Attack kini langsung terpakai saat dilancarkan."
    }
};

export interface HeroArchetypeConfig {
    damageType?: DamageType;
    specialty?: string[];
    tags?: PlaystyleTag[];
    strongAgainstTags?: PlaystyleTag[];
    weakAgainstTags?: PlaystyleTag[];
    build: HeroBuild;
    emblem: HeroEmblemSetup;
}

const MAGIC_ASSASSIN_CONFIG: HeroArchetypeConfig = {
    damageType: "magic",
    specialty: ["Magic Burst", "Pick-Off"],
    tags: ["high-mobility", "dive-assassin", "burst-damage"],
    strongAgainstTags: ["poke-range", "burst-damage"],
    weakAgainstTags: ["heavy-cc", "anti-dash", "tanky-frontline"],
    build: {
        label: "Magic Burst Assassin",
        description:
            "Penetrasi Magic cepat + burst kombo untuk menumbangkan carry tipis di mid game.",
        itemSlugs: [
            "arcane-boots",
            "genius-wand",
            "starlium-scythe",
            "holy-crystal",
            "divine-glaive",
            "blood-wings",
        ],
        situationalSlugs: ["winter-crown", "glowing-wand", "concentrated-energy"],
    },
    emblem: {
        mainEmblem: "Custom Assassin Emblem",
        talents: ["Rupture", "Seasoned Hunter", "Lethal Ignition"],
        battleSpells: ["Retribution", "Flicker", "Execute"],
        note: "Manfaatkan Rupture untuk Adaptive PEN sejak menit 1 dan hindari inisiasi pertama ke arah CC berat.",
    },
};

const MAGIC_BRUISER_CONFIG: HeroArchetypeConfig = {
    damageType: "magic",
    specialty: ["Magic Bruiser", "Sustain"],
    tags: ["sustain-regen", "burst-damage", "high-mobility"],
    strongAgainstTags: ["tanky-frontline", "poke-range"],
    weakAgainstTags: ["heavy-cc", "anti-dash"],
    build: {
        label: "Magic Bruiser Sustain",
        description:
            "Kombinasi Spell Vamp, Hybrid Defense, dan Magic Penetration untuk duel jarak dekat.",
        itemSlugs: [
            "tough-boots",
            "clock-of-destiny",
            "concentrated-energy",
            "glowing-wand",
            "holy-crystal",
            "oracle",
        ],
        situationalSlugs: ["winter-crown", "divine-glaive", "starlium-scythe"],
    },
    emblem: {
        mainEmblem: "Custom Mage Emblem",
        talents: ["Agility", "Festival of Blood", "Lethal Ignition"],
        battleSpells: ["Flicker", "Vengeance", "Retribution"],
        note: "Clock of Destiny + Concentrated Energy menjaga durabilitas tinggi saat menerobos frontline.",
    },
};

const CRIT_MARKSMAN_CONFIG: HeroArchetypeConfig = {
    damageType: "physical",
    specialty: ["Critical DPS", "Late Game"],
    tags: ["poke-range", "burst-damage"],
    strongAgainstTags: ["tanky-frontline", "sustain-regen"],
    weakAgainstTags: ["dive-assassin", "heavy-cc"],
    build: {
        label: "Critical Late-Game DPS",
        description:
            "Maksimalkan True Damage Crit Berserker's Fury serta jarak serang aman Malefic Gun.",
        itemSlugs: [
            "swift-boots",
            "haas-claws",
            "berserkers-fury",
            "windtalker",
            "malefic-gun",
            "wind-of-nature",
        ],
        situationalSlugs: ["blade-of-despair", "sea-halberd", "rose-gold-meteor"],
    },
    emblem: {
        mainEmblem: "Custom Marksman Emblem",
        talents: ["Fatal", "Weapon Master", "Quantum Charge"],
        battleSpells: ["Flicker", "Sprint", "Purify"],
        note: "Buff Sprint 75 detik di Patch 2.2.38 sangat ideal untuk kiting bagi Marksman tanpa dash.",
    },
};

const CASTER_MARKSMAN_CONFIG: HeroArchetypeConfig = {
    damageType: "physical",
    specialty: ["Burst Poke", "Armor Break"],
    tags: ["burst-damage", "poke-range"],
    strongAgainstTags: ["poke-range", "burst-damage"],
    weakAgainstTags: ["dive-assassin", "tanky-frontline"],
    build: {
        label: "Burst Physical & Penetrasi",
        description:
            "Build Physical Attack besar dan penetrasi cepat untuk memenangkan laning sejak level 1.",
        itemSlugs: [
            "tough-boots",
            "hunter-strike",
            "endless-battle",
            "malefic-roar",
            "blade-of-despair",
            "wind-of-nature",
        ],
        situationalSlugs: ["sea-halberd", "sky-piercer", "rose-gold-meteor"],
    },
    emblem: {
        mainEmblem: "Custom Assassin Emblem",
        talents: ["Thrill", "Weapon Master", "Quantum Charge"],
        battleSpells: ["Flicker", "Sprint", "Purify"],
        note: "Fokus trade cepat setelah skill aktif untuk memicu True Damage Endless Battle.",
    },
};

const MAGIC_MARKSMAN_CONFIG: HeroArchetypeConfig = {
    damageType: "magic",
    specialty: ["Magic DPS", "Hybrid Basic Attack"],
    tags: ["poke-range", "anti-tank", "burst-damage"],
    strongAgainstTags: ["tanky-frontline", "sustain-regen"],
    weakAgainstTags: ["dive-assassin", "heavy-cc"],
    build: {
        label: "Magic Attack Speed DPS",
        description:
            "Skala Magic Power pada Basic Attack yang sulit ditahan hanya dengan Physical Defense.",
        itemSlugs: [
            "magic-shoes",
            "feather-of-heaven",
            "starlium-scythe",
            "holy-crystal",
            "divine-glaive",
            "blood-wings",
        ],
        situationalSlugs: ["winter-crown", "wind-of-nature", "glowing-wand"],
    },
    emblem: {
        mainEmblem: "Custom Mage Emblem",
        talents: ["Swift", "Weapon Master", "Lethal Ignition"],
        battleSpells: ["Flicker", "Sprint", "Purify"],
        note: "Feather of Heaven menjadi power spike utama di Gold Lane sebelum bergabung teamfight.",
    },
};

const CDR_POKE_MAGE_CONFIG: HeroArchetypeConfig = {
    damageType: "magic",
    specialty: ["Spam Skill", "Zone Control"],
    tags: ["poke-range", "heavy-cc"],
    strongAgainstTags: ["tanky-frontline", "sustain-regen"],
    weakAgainstTags: ["dive-assassin", "high-mobility"],
    build: {
        label: "CDR Control & Anti-Tank",
        description:
            "Enchanted Talisman (45% max CDR) dipadu Glowing Wand & Wishing Lantern untuk menekan frontline.",
        itemSlugs: [
            "magic-shoes",
            "enchanted-talisman",
            "glowing-wand",
            "wishing-lantern",
            "divine-glaive",
            "blood-wings",
        ],
        situationalSlugs: ["ice-queen-wand", "winter-crown", "holy-crystal"],
    },
    emblem: {
        mainEmblem: "Custom Mage Emblem",
        talents: ["Inspire", "Bargain Hunter", "Impure Rage"],
        battleSpells: ["Flicker", "Sprint", "Purify"],
        note: "Cooldown Sprint 75 detik di Patch 2.2.38 memberi opsi kabur lebih sering dari kejaran Fighter/Assassin.",
    },
};

const ATK_SPEED_FIGHTER_CONFIG: HeroArchetypeConfig = {
    damageType: "physical",
    specialty: ["Split Push", "Duel DPS"],
    tags: ["sustain-regen", "anti-tank"],
    strongAgainstTags: ["tanky-frontline", "sustain-regen"],
    weakAgainstTags: ["heavy-cc", "burst-damage"],
    build: {
        label: "Attack Speed & Turret Shred",
        description:
            "Corrosion Scythe + DHS untuk duel 1v1 dan menghancurkan Golden Turret dengan cepat.",
        itemSlugs: [
            "tough-boots",
            "corrosion-scythe",
            "demon-hunter-sword",
            "golden-staff",
            "sea-halberd",
            "immortality",
        ],
        situationalSlugs: ["windtalker", "rose-gold-meteor", "malefic-roar"],
    },
    emblem: {
        mainEmblem: "Custom Fighter Emblem",
        talents: ["Swift", "Tenacity", "War Cry"],
        battleSpells: ["Inspire", "Sprint", "Arrival"],
        note: "War Cry langsung menaikkan total damage 8% pada duel panjang di side lane.",
    },
};

const SETTER_TANK_CONFIG: HeroArchetypeConfig = {
    damageType: "magic",
    specialty: ["Initiator", "Crowd Control"],
    tags: ["tanky-frontline", "heavy-cc", "anti-dash"],
    strongAgainstTags: ["high-mobility", "dive-assassin"],
    weakAgainstTags: ["anti-tank", "cc-immune"],
    build: {
        label: "Roam Setter & Anti-Physical (2.2.23)",
        description:
            "Memanfaatkan buff Antique Cuirass (8%/stack) dan Fleeting Time untuk spam Ultimate inisiasi.",
        itemSlugs: [
            "tough-boots",
            "dominance-ice",
            "antique-cuirass",
            "valkyries-shield",
            "fleeting-time",
            "immortality",
        ],
        situationalSlugs: ["chastise-pauldron", "radiant-armor", "guardian-helmet"],
    },
    emblem: {
        mainEmblem: "Custom Tank Emblem",
        talents: ["Vitality", "Pull Yourself Together", "Concussive Blast"],
        battleSpells: ["Flicker", "Vengeance", "Petrify"],
        note: "Pull Yourself Together memangkas cooldown Flicker & Conceal untuk inisiasi mendadak.",
    },
};

export const HERO_ARCHETYPE_OVERRIDES: Record<string, HeroArchetypeConfig> = {
    "dori": {
        damageType: "magic",
        specialty: ["Burst", "Crowd Control"],
        tags: ["poke-range", "heavy-cc", "burst-damage", "shield-heal"],
        strongAgainstTags: ["tanky-frontline", "poke-range"],
        weakAgainstTags: ["dive-assassin", "high-mobility"],
        build: {
            label: "Patch 2.2.38 Area Control & Burst",
            description: "Fokus Cooldown Reduction, Magic Penetration, dan kontrol area teamfight untuk memaksimalkan kombo skill.",
            itemSlugs: ["magic-shoes", "enchanted-talisman", "glowing-wand", "wishing-lantern", "divine-glaive", "blood-wings"],
            situationalSlugs: ["winter-crown", "holy-crystal", "ice-queen-wand"],
        },
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Inspire", "Bargain Hunter", "Impure Rage"],
            battleSpells: ["Flicker", "Sprint", "Purify"],
            note: "Jaga jarak di belakang frontline, picu kombo mark/CC saat musuh berkumpul, dan simpan Flicker untuk menghindari dive Assassin.",
        },
    },
    // Patch 2.2.38 Headline Hero Revamp & New Heroes
    "popol-kupa": {
        damageType: "physical",
        specialty: ["Burst Traps", "Turret Push", "Mounted Escape"],
        tags: ["poke-range", "heavy-cc", "high-mobility"],
        strongAgainstTags: ["poke-range", "dive-assassin"],
        weakAgainstTags: ["burst-damage", "heavy-cc"],
        build: {
            label: "Revamp Burst & Mobility",
            description:
                "Kupa mewarisi 100% atribut & efek equipment Popol; fokus Physical Attack tinggi + Malefic Gun untuk kiting.",
            itemSlugs: [
                "tough-boots",
                "blade-of-the-heptaseas",
                "endless-battle",
                "malefic-gun",
                "blade-of-despair",
                "wind-of-nature",
            ],
            situationalSlugs: ["sea-halberd", "rose-gold-meteor", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Thrill", "Weapon Master", "Quantum Charge"],
            battleSpells: ["Sprint", "Flicker", "Purify"],
            note: "Simpan Skill 2 untuk menaiki Kupa (+250 Move SPD) saat Assassin musuh melompat masuk.",
        },
    },
    hirara: {
        damageType: "physical",
        specialty: ["Chase", "Invincible Burst", "Finisher"],
        tags: ["high-mobility", "dive-assassin", "burst-damage"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["heavy-cc", "anti-dash"],
        build: {
            label: "Crimson Combo Jungler",
            description:
                "Snowball Sky Piercer + CDR + True Damage Endless Battle untuk memaksimalkan 2 Energy Crimson.",
            itemSlugs: [
                "tough-boots",
                "sky-piercer",
                "hunter-strike",
                "endless-battle",
                "malefic-roar",
                "queens-wings",
            ],
            situationalSlugs: ["sea-halberd", "blade-of-despair", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Rupture", "Seasoned Hunter", "Killing Spree"],
            battleSpells: ["Retribution"],
            note: "Seret Skill 2 + 1 (Falling Maple) untuk invincible 1 detik sambil menunggu 3x damage Kaerazu.",
        },
    },
    marcel: {
        damageType: "magic",
        specialty: ["AoE Freeze", "Utility Roam"],
        tags: ["heavy-cc", "shield-heal", "anti-dash"],
        strongAgainstTags: ["high-mobility", "dive-assassin"],
        weakAgainstTags: ["cc-immune", "poke-range"],
        build: {
            label: "Golden Hour Control Roam",
            description:
                "Fleeting Time + defense campuran untuk memaksimalkan frekuensi Ultimate Golden Hour di war.",
            itemSlugs: [
                "tough-boots",
                "dominance-ice",
                "fleeting-time",
                "antique-cuirass",
                "valkyries-shield",
                "immortality",
            ],
            situationalSlugs: ["flask-of-the-oasis", "radiant-armor", "winter-crown"],
        },
        emblem: {
            mainEmblem: "Custom Support Emblem",
            talents: ["Agility", "Pull Yourself Together", "Focusing Mark"],
            battleSpells: ["Flicker", "Purify", "Sprint"],
            note: "Gunakan Flicker sebelum Golden Hour untuk membekukan carry musuh di luar jangkauan cover Tank.",
        },
    },
    xavier: {
        ...CDR_POKE_MAGE_CONFIG,
        build: {
            label: "Transcendence Spam & Global Burst",
            description:
                "Buff 2.2.23 memindahkan damage langsung ke aktivasi Mystic Field; 45% CDR menjaga mode Transcendence aktif.",
            itemSlugs: [
                "magic-shoes",
                "enchanted-talisman",
                "glowing-wand",
                "wishing-lantern",
                "holy-crystal",
                "divine-glaive",
            ],
            situationalSlugs: ["lightning-truncheon", "blood-wings", "winter-crown"],
        },
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Inspire", "Bargain Hunter", "Impure Rage"],
            battleSpells: ["Sprint", "Flicker", "Purify"],
            note: "Sprint (CD 75s) sangat efektif bagi Xavier untuk menjaga jarak saat memancing Mystic Field.",
        },
    },
    lunox: {
        ...MAGIC_BRUISER_CONFIG,
        specialty: ["Anti-Tank", "Burst Magic", "Invincible"],
        tags: ["anti-tank", "burst-damage", "cc-immune"],
        build: {
            label: "Chaos Assault Shredder (2.2.23)",
            description:
                "Buff early Skill 2 & pasif Dreamland Twist membuat Lunox sangat mematikan melawan Tank HP tebal.",
            itemSlugs: [
                "arcane-boots",
                "concentrated-energy",
                "wishing-lantern",
                "holy-crystal",
                "divine-glaive",
                "blood-wings",
            ],
            situationalSlugs: ["winter-crown", "glowing-wand", "starlium-scythe"],
        },
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Rupture", "Bargain Hunter", "Lethal Ignition"],
            battleSpells: ["Flicker", "Sprint", "Retribution"],
            note: "Pakai mode Order saat di-dive untuk Power of Order invincible, lalu balik Chaos saat aman.",
        },
    },
    freya: {
        ...ATK_SPEED_FIGHTER_CONFIG,
        specialty: ["Jungle Clear 70%", "Burst Shield"],
        tags: ["sustain-regen", "burst-damage"],
        build: {
            label: "Valkyrie Slash Jungler / EXP (2.2.23)",
            description:
                "Buff creep damage 70% mempercepat rotasi Jungle; padukan Attack Speed & Critical/Brute Force.",
            itemSlugs: [
                "tough-boots",
                "great-dragon-spear",
                "berserkers-fury",
                "endless-battle",
                "malefic-roar",
                "rose-gold-meteor",
            ],
            situationalSlugs: ["sea-halberd", "blade-of-despair", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Fighter Emblem",
            talents: ["Thrill", "Seasoned Hunter", "War Cry"],
            battleSpells: ["Retribution", "Inspire", "Flicker"],
            note: "Jaga Sacred Orb tetap penuh pada creep sebelum melompat ke objektif Turtle/Lord.",
        },
    },
    aldous: {
        damageType: "physical",
        specialty: ["Late Game One-Punch", "Global Gank"],
        tags: ["burst-damage", "tanky-frontline"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["high-mobility", "heavy-cc"],
        build: {
            label: "Soul Steal Bruiser Tank (2.2.23)",
            description:
                "Skill 2 kini ber-CD 8 detik di semua level (DR 30%–55%); 1 item penetrasi + full defense sudah cukup untuk one-shot.",
            itemSlugs: [
                "tough-boots",
                "thunder-belt",
                "endless-battle",
                "antique-cuirass",
                "malefic-roar",
                "immortality",
            ],
            situationalSlugs: ["valkyries-shield", "bruteforce-breastplate", "blade-armor"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Agility", "Tenacity", "Quantum Charge"],
            battleSpells: ["Flicker", "Sprint", "Purify"],
            note: "Fokus last-hit gerobak untuk stack cepat; manfaatkan buff CD Skill 2 (8s) saat duel di lane.",
        },
    },
    franco: {
        ...SETTER_TANK_CONFIG,
        specialty: ["Pick-Off Hook", "Suppress"],
        build: {
            label: "Fast Roam Hook & Suppress (2.2.23)",
            description:
                "Follow-up Des 2026 menggandakan pasif regen menjadi 2%/detik & menurunkan Mana Hook (95–145).",
            itemSlugs: [
                "rapid-boots",
                "dominance-ice",
                "antique-cuirass",
                "valkyries-shield",
                "fleeting-time",
                "immortality",
            ],
            situationalSlugs: ["chastise-pauldron", "guardian-helmet", "oracle"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Agility", "Pull Yourself Together", "Focusing Mark"],
            battleSpells: ["Flicker"],
            note: "Wajib Flicker untuk Hook-Flicker dan Ultimate Bloody Hunt guna mengunci Assassin lincah.",
        },
    },
    joy: {
        ...MAGIC_ASSASSIN_CONFIG,
        specialty: ["Rhythm Dash", "Magic Dive"],
        build: {
            label: "Rhythm Beats 7s CD (2.2.23)",
            description:
                "CD Skill 2 turun ke 7 detik; fokus Magic Power & sustain agar bisa langsung mengeliminasi backline.",
            itemSlugs: [
                "arcane-boots",
                "genius-wand",
                "concentrated-energy",
                "holy-crystal",
                "divine-glaive",
                "blood-wings",
            ],
            situationalSlugs: ["starlium-scythe", "winter-crown", "glowing-wand"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Rupture", "Seasoned Hunter", "Temporal Reign"],
            battleSpells: ["Retribution", "Vengeance", "Purify"],
            note: "Kumpulkan 4 ketukan irama sempurna pada Skill 2 sebelum mengaktifkan Ha, Electrifying Beats!",
        },
    },
    gloo: {
        ...SETTER_TANK_CONFIG,
        specialty: ["Sticky Sustain", "Frontline"],
        build: {
            label: "Sticky Frontline Tank (2.2.23)",
            description:
                "Setelah nerf durasi S1 (0.8s → 0.6s), maksimalkan Cursed Helmet & Glowing Wand/Defense agar tetap mengancam.",
            itemSlugs: [
                "tough-boots",
                "cursed-helmet",
                "dominance-ice",
                "antique-cuirass",
                "valkyries-shield",
                "oracle",
            ],
            situationalSlugs: ["radiant-armor", "guardian-helmet", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Vitality", "Tenacity", "Brave Smite"],
            battleSpells: ["Sprint", "Flicker", "Revitalize"],
            note: "Waspadai Faramis dan Vexana karena Skill 1/Pasif mereka menghancurkan goo Gloo secara instan.",
        },
    },
    masha: {
        ...ATK_SPEED_FIGHTER_CONFIG,
        specialty: ["3-Bar HP Burst", "Split Push"],
        build: {
            label: "Feral Claw Burst (2.2.23)",
            description:
                "Sesudah penyesuaian nerf 2.2.23, kombinasi Sea Halberd + DHS + Blade of Despair tetap merontokkan carry.",
            itemSlugs: [
                "tough-boots",
                "corrosion-scythe",
                "demon-hunter-sword",
                "sea-halberd",
                "blade-of-despair",
                "immortality",
            ],
            situationalSlugs: ["malefic-roar", "rose-gold-meteor", "guardian-helmet"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Swift", "Weapon Master", "Killing Spree"],
            battleSpells: ["Sprint", "Petrify", "Inspire"],
            note: "Sprint 75 detik sangat cocok untuk mengejar backline setelah mengaktifkan Mode Feral.",
        },
    },
    karrie: {
        damageType: "true",
        specialty: ["Anti-Tank True DMG", "Kiting"],
        tags: ["anti-tank", "high-mobility"],
        strongAgainstTags: ["tanky-frontline", "sustain-regen"],
        weakAgainstTags: ["poke-range", "burst-damage"],
        build: {
            label: "Lightwheel True DMG Bruiser (2.2.23)",
            description:
                "Pasif Lightwheel Mark sudah menghasilkan True Damage; padukan Attack Speed dengan 2 item Defense.",
            itemSlugs: [
                "tough-boots",
                "corrosion-scythe",
                "golden-staff",
                "thunder-belt",
                "endless-battle",
                "wind-of-nature",
            ],
            situationalSlugs: ["demon-hunter-sword", "valkyries-shield", "bruteforce-breastplate"],
        },
        emblem: {
            mainEmblem: "Custom Marksman Emblem",
            talents: ["Inspire", "Tenacity", "Quantum Charge"],
            battleSpells: ["Purify", "Vengeance", "Flicker"],
            note: "Manfaatkan slow Skill 1 (2.2.23) untuk menahan laju Fighter yang menerjang.",
        },
    },
    lukas: {
        damageType: "physical",
        specialty: ["Beast Transform", "Frontline Duel"],
        tags: ["sustain-regen", "tanky-frontline", "heavy-cc"],
        strongAgainstTags: ["dive-assassin", "high-mobility"],
        weakAgainstTags: ["anti-tank", "poke-range"],
        build: {
            label: "Sacred Beast EXP Bruiser",
            description:
                "War Axe + Queen's Wings + Brute Force menjaga Lukas tetap tak terbunuh saat berubah menjadi Sacred Beast.",
            itemSlugs: [
                "tough-boots",
                "war-axe",
                "bruteforce-breastplate",
                "queens-wings",
                "oracle",
                "immortality",
            ],
            situationalSlugs: ["dominance-ice", "antique-cuirass", "sea-halberd"],
        },
        emblem: {
            mainEmblem: "Custom Fighter Emblem",
            talents: ["Firmness", "Festival of Blood", "Brave Smite"],
            battleSpells: ["Vengeance", "Flicker", "Retribution"],
            note: "Isi Resolve penuh sebelum membuka war agar transformasi Ultimate langsung siap saat Turtle.",
        },
    },
    uranus: {
        damageType: "magic",
        specialty: ["Unkillable Regen", "Lane Zoning"],
        tags: ["sustain-regen", "tanky-frontline"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["anti-tank", "heavy-cc"],
        build: {
            label: "Radiance Infinite Regen",
            description:
                "Enchanted Talisman + Oracle + Dominance Ice untuk memancing seluruh skill musuh tanpa mati.",
            itemSlugs: [
                "tough-boots",
                "enchanted-talisman",
                "dominance-ice",
                "oracle",
                "antique-cuirass",
                "valkyries-shield",
            ],
            situationalSlugs: ["radiant-armor", "bruteforce-breastplate", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Agility", "Pull Yourself Together", "Brave Smite"],
            battleSpells: ["Sprint", "Purify", "Vengeance"],
            note: "Dengan Sprint 75 detik, Uranus makin mudah memotong wave EXP Lane dan kabur dari gank 3 orang.",
        },
    },
    kagura: {
        damageType: "magic",
        specialty: ["Umbrella Burst", "Anti-CC"],
        tags: ["burst-damage", "high-mobility", "cc-immune"],
        strongAgainstTags: ["poke-range", "heavy-cc"],
        weakAgainstTags: ["tanky-frontline", "sustain-regen"],
        build: {
            label: "Seimei One-Shot Combo",
            description:
                "Genius Wand + Lightning Truncheon + Holy Crystal untuk meledakkan Marksman/Mage lawan seketika.",
            itemSlugs: [
                "arcane-boots",
                "genius-wand",
                "lightning-truncheon",
                "holy-crystal",
                "divine-glaive",
                "blood-wings",
            ],
            situationalSlugs: ["glowing-wand", "winter-crown", "wishing-lantern"],
        },
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Rupture", "Bargain Hunter", "Lethal Ignition"],
            battleSpells: ["Flicker", "Execute", "Purify"],
            note: "Simpan Skill 2 (payung di tangan) sebagai Purify darurat terhadap stun Roamer.",
        },
    },

    // Magic Assassins
    selena: {
        ...MAGIC_ASSASSIN_CONFIG,
        build: {
            label: "Abyssal Arrow & Burst",
            description:
                "Mana regen + Magic Penetration untuk spam Trap/Arrow sekaligus eksekusi jarak dekat.",
            itemSlugs: [
                "arcane-boots",
                "enchanted-talisman",
                "genius-wand",
                "lightning-truncheon",
                "holy-crystal",
                "divine-glaive",
            ],
            situationalSlugs: ["glowing-wand", "winter-crown", "blood-wings"],
        },
    },

    // Magic / Hybrid Fighters
    edith: {
        ...SETTER_TANK_CONFIG,
        damageType: "mixed",
        build: {
            label: "Full Defense Phylax DPS",
            description:
                "Defense murni yang dikonversi menjadi Magic Power sangat besar saat mode Primal Wrath aktif.",
            itemSlugs: [
                "tough-boots",
                "thunder-belt",
                "dominance-ice",
                "antique-cuirass",
                "valkyries-shield",
                "feather-of-heaven",
            ],
            situationalSlugs: ["radiant-armor", "blade-armor", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Firmness", "Tenacity", "Quantum Charge"],
            battleSpells: ["Inspire", "Flicker", "Vengeance"],
            note: "Isi bar Wrath hingga penuh dari serangan musuh sebelum terbang memakai Ultimate.",
        },
    },

    // Marksmen (Crit / Caster / Hybrid)
    lesley: {
        ...CASTER_MARKSMAN_CONFIG,
        damageType: "true",
        build: {
            label: "True Damage Crit Sniper",
            description:
                "Double Berserker's Fury + Blade of Despair + Endless Battle memaksimalkan tembakan True Damage pasif.",
            itemSlugs: [
                "swift-boots",
                "berserkers-fury",
                "endless-battle",
                "blade-of-despair",
                "sea-halberd",
                "wind-of-nature",
            ],
            situationalSlugs: ["malefic-gun", "rose-gold-meteor", "immortality"],
        },
    },
    obsidia: {
        ...CRIT_MARKSMAN_CONFIG,
        build: {
            label: "Bone Needle Attack Speed",
            description:
                "Skala Basic Attack cepat + anti-heal & penetrasi jarak jauh untuk menembus frontline.",
            itemSlugs: [
                "swift-boots",
                "corrosion-scythe",
                "demon-hunter-sword",
                "malefic-gun",
                "sea-halberd",
                "wind-of-nature",
            ],
            situationalSlugs: ["haas-claws", "rose-gold-meteor", "immortality"],
        },
    },

    // Attack Speed / Split Push Fighters

    // Sustain/CDR/Poke Mages
    cecilion: {
        ...CDR_POKE_MAGE_CONFIG,
        build: {
            label: "Mana Scaling Late Monster",
            description:
                "Clock of Destiny + Glowing Wand + Wishing Lantern menjaga Mana & stack Bat Impact terus naik.",
            itemSlugs: [
                "magic-shoes",
                "clock-of-destiny",
                "glowing-wand",
                "wishing-lantern",
                "divine-glaive",
                "blood-wings",
            ],
            situationalSlugs: ["ice-queen-wand", "winter-crown", "lightning-truncheon"],
        },
    },
    change: {
        ...MAGIC_MARKSMAN_CONFIG,
        build: {
            label: "Meteor Shower & Turret Melt",
            description:
                "CDR + Glowing Wand + Ice Queen Wand (atau Feather of Heaven untuk split push cepat).",
            itemSlugs: [
                "magic-shoes",
                "enchanted-talisman",
                "glowing-wand",
                "ice-queen-wand",
                "wishing-lantern",
                "divine-glaive",
            ],
            situationalSlugs: ["feather-of-heaven", "blood-wings", "winter-crown"],
        },
    },

    // Support Healers & Roam Setters

    // === Auto-Synced Meta Archetypes (Patch 2.2.38a) ===
    harley: {
        "damageType": "magic",
        "specialty": [
            "Burst",
            "Poke"
        ],
        "tags": [
            "dive-assassin",
            "burst-damage",
            "high-mobility"
        ],
        "strongAgainstTags": [
            "poke-range",
            "burst-damage"
        ],
        "weakAgainstTags": [
            "heavy-cc",
            "shield-heal"
        ],
        "build": {
            "label": "Pick-Off Magic Assassin",
            "description": "Snowball cepat lewat pengurangan Magic Defense Genius Wand + eksekusi Sky Piercer.",
            "itemSlugs": [
                "arcane-boots",
                "genius-wand",
                "sky-piercer",
                "glowing-wand",
                "holy-crystal",
                "divine-glaive"
            ],
            "situationalSlugs": [
                "feather-of-heaven",
                "winter-crown",
                "blood-wings"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Assassin Emblem",
            "talents": [
                "Rupture",
                "Seasoned Hunter",
                "Lethal Ignition"
            ],
            "battleSpells": [
                "Retribution",
                "Flicker"
            ],
            "note": "Amankan tempo sebelum menit 12 sebelum lawan menyelesaikan Valkyrie's Shield atau Winter Crown."
        }
    },
    bane: {
        "damageType": "mixed",
        "specialty": [
            "Push",
            "Burst"
        ],
        "tags": [
            "burst-damage",
            "poke-range",
            "sustain-regen"
        ],
        "strongAgainstTags": [
            "poke-range",
            "tanky-frontline"
        ],
        "weakAgainstTags": [
            "dive-assassin",
            "heavy-cc"
        ],
        "build": {
            "label": "Physical Burst & Objective Push",
            "description": "War Axe + Endless Battle + Blade of Despair memaksimalkan pasif Shark Bite dan push turret.",
            "itemSlugs": [
                "tough-boots",
                "war-axe",
                "endless-battle",
                "malefic-roar",
                "blade-of-despair",
                "immortality"
            ],
            "situationalSlugs": [
                "hunter-strike",
                "sea-halberd",
                "holy-crystal"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Assassin Emblem",
            "talents": [
                "Thrill",
                "Seasoned Hunter",
                "Lethal Ignition"
            ],
            "battleSpells": [
                "Retribution",
                "Flicker"
            ],
            "note": "Gunakan pasif Basic Attack di sela setiap cast skill untuk burst maksimal ke turret maupun hero."
        }
    },
    faramis: {
        "damageType": "magic",
        "specialty": [
            "Guard",
            "Charge"
        ],
        "tags": [
            "shield-heal",
            "burst-damage",
            "poke-range"
        ],
        "strongAgainstTags": [
            "burst-damage",
            "dive-assassin"
        ],
        "weakAgainstTags": [
            "poke-range",
            "anti-tank"
        ],
        "build": {
            "label": "Anti-Burst Utility Mid/Roam",
            "description": "CDR tinggi dari Enchanted Talisman + Fleeting Time agar Cult Altar selalu siap di setiap teamfight.",
            "itemSlugs": [
                "magic-shoes",
                "enchanted-talisman",
                "glowing-wand",
                "fleeting-time",
                "holy-crystal",
                "winter-crown"
            ],
            "situationalSlugs": [
                "divine-glaive",
                "blood-wings",
                "immortality"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Mage Emblem",
            "talents": [
                "Agility",
                "Bargain Hunter",
                "Impure Rage"
            ],
            "battleSpells": [
                "Flicker",
                "Purify",
                "Sprint"
            ],
            "note": "Aktifkan Cult Altar tepat sebelum burst AOE lawan mendarat, bukan saat rekan sudah sekarat terpisah."
        }
    },
    beatrix: {
        "damageType": "physical",
        "specialty": [
            "Finisher",
            "Damage"
        ],
        "tags": [
            "burst-damage",
            "poke-range",
            "anti-tank"
        ],
        "strongAgainstTags": [
            "poke-range",
            "tanky-frontline"
        ],
        "weakAgainstTags": [
            "dive-assassin",
            "heavy-cc"
        ],
        "build": {
            "label": "Pure Physical Attack Arsenal",
            "description": "Fokus Physical Attack tinggi & PEN karena Beatrix tidak memicu Crit; sangat fleksibel di semua fase.",
            "itemSlugs": [
                "swift-boots",
                "hunter-strike",
                "blade-of-despair",
                "malefic-roar",
                "haas-claws",
                "wind-of-nature"
            ],
            "situationalSlugs": [
                "sea-halberd",
                "rose-gold-meteor",
                "immortality"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Assassin Emblem",
            "talents": [
                "Thrill",
                "Weapon Master",
                "Quantum Charge"
            ],
            "battleSpells": [
                "Flicker",
                "Purify"
            ],
            "note": "Gunakan Nibiru (SMG) untuk duel DPS / Tank dan Renner (Sniper) atau Bennett untuk clear wave & poke."
        }
    },
    ixia: {
        "damageType": "physical",
        "specialty": [
            "Finisher",
            "Damage"
        ],
        "tags": [
            "poke-range",
            "burst-damage",
            "sustain-regen"
        ],
        "strongAgainstTags": [
            "tanky-frontline",
            "sustain-regen"
        ],
        "weakAgainstTags": [
            "dive-assassin",
            "high-mobility"
        ],
        "build": {
            "label": "AOE Ultimate Barrage",
            "description": "Physical Attack tinggi + Corrosion Scythe memaksimalkan jangkauan Full Barrage di teamfight pit.",
            "itemSlugs": [
                "swift-boots",
                "corrosion-scythe",
                "hunter-strike",
                "sea-halberd",
                "malefic-roar",
                "blade-of-despair"
            ],
            "situationalSlugs": [
                "wind-of-nature",
                "rose-gold-meteor",
                "immortality"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Marksman Emblem",
            "talents": [
                "Swift",
                "Weapon Master",
                "Weakness Finder"
            ],
            "battleSpells": [
                "Flicker",
                "Purify"
            ],
            "note": "Aktifkan Ultimate hanya saat Tank/Roamer mengunci lawan di area sempit dan Assassin musuh sudah terlihat."
        }
    },
    moskov: {
        "damageType": "physical",
        "specialty": [
            "Finisher",
            "Chase"
        ],
        "tags": [
            "high-mobility",
            "anti-tank",
            "heavy-cc"
        ],
        "strongAgainstTags": [
            "tanky-frontline",
            "sustain-regen"
        ],
        "weakAgainstTags": [
            "burst-damage",
            "heavy-cc"
        ],
        "build": {
            "label": "Trinity Attack Speed Shred",
            "description": "Corrosion + DHS + Golden Staff memicu reset cooldown Skill 1/2 super cepat dan melelehkan Tank.",
            "itemSlugs": [
                "swift-boots",
                "corrosion-scythe",
                "demon-hunter-sword",
                "golden-staff",
                "malefic-gun",
                "wind-of-nature"
            ],
            "situationalSlugs": [
                "rose-gold-meteor",
                "sea-halberd",
                "immortality"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Marksman Emblem",
            "talents": [
                "Swift",
                "Weapon Master",
                "Quantum Charge"
            ],
            "battleSpells": [
                "Inspire",
                "Flicker",
                "Purify"
            ],
            "note": "Manfaatkan teleport Spear of Destruction untuk split push lalu langsung bergabung ke teamfight."
        }
    },
    hanabi: {
        "damageType": "physical",
        "specialty": [
            "Finisher",
            "Damage"
        ],
        "tags": [
            "cc-immune",
            "poke-range",
            "anti-tank"
        ],
        "strongAgainstTags": [
            "heavy-cc",
            "tanky-frontline"
        ],
        "weakAgainstTags": [
            "burst-damage",
            "dive-assassin"
        ],
        "build": {
            "label": "Trinity Shield Bounce",
            "description": "Trinity + Rose Gold Meteor menjaga shield aktif terus-menerus agar Hanabi kebal CC saat teamfight.",
            "itemSlugs": [
                "swift-boots",
                "corrosion-scythe",
                "demon-hunter-sword",
                "golden-staff",
                "malefic-gun",
                "rose-gold-meteor"
            ],
            "situationalSlugs": [
                "sea-halberd",
                "wind-of-nature",
                "immortality"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Marksman Emblem",
            "talents": [
                "Swift",
                "Weapon Master",
                "Weakness Finder"
            ],
            "battleSpells": [
                "Aegis",
                "Flicker"
            ],
            "note": "Kombinasikan Aegis + Skill 1 + Rose Gold Meteor untuk mempertahankan efek CC Immune sepanjang duel."
        }
    },
    "x-borg": {
        "damageType": "true",
        "specialty": [
            "Regen",
            "Burst"
        ],
        "tags": [
            "anti-tank",
            "sustain-regen",
            "poke-range"
        ],
        "strongAgainstTags": [
            "tanky-frontline",
            "sustain-regen"
        ],
        "weakAgainstTags": [
            "burst-damage",
            "high-mobility"
        ],
        "build": {
            "label": "True Damage Slow & Immortality",
            "description": "War Axe + Ice Queen Wand + Immortality memberi slow konstan, True Damage tinggi, dan nyawa ganda Firaga Armor.",
            "itemSlugs": [
                "tough-boots",
                "war-axe",
                "ice-queen-wand",
                "immortality",
                "bruteforce-breastplate",
                "oracle"
            ],
            "situationalSlugs": [
                "glowing-wand",
                "valkyries-shield",
                "queens-wings"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Fighter Emblem",
            "talents": [
                "Firmness",
                "Festival of Blood",
                "Brave Smite"
            ],
            "battleSpells": [
                "Flicker",
                "Sprint"
            ],
            "note": "Prioritaskan Immortality sebagai item ke-3 agar bisa agresif memicu Last Insanity di tengah formasi lawan."
        }
    },
    aulus: {
        "damageType": "physical",
        "specialty": [
            "Damage",
            "Crowd Control"
        ],
        "tags": [
            "anti-tank",
            "burst-damage",
            "sustain-regen"
        ],
        "strongAgainstTags": [
            "tanky-frontline",
            "sustain-regen"
        ],
        "weakAgainstTags": [
            "heavy-cc",
            "poke-range"
        ],
        "build": {
            "label": "Late Game Crit Fighter",
            "description": "Windtalker + Haas' Claws + Berserker's Fury + War Axe meledakkan DPS area begitu mencapai Level 12.",
            "itemSlugs": [
                "swift-boots",
                "windtalker",
                "haas-claws",
                "berserkers-fury",
                "war-axe",
                "malefic-roar"
            ],
            "situationalSlugs": [
                "corrosion-scythe",
                "rose-gold-meteor",
                "immortality"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Assassin Emblem",
            "talents": [
                "Swift",
                "Seasoned Hunter",
                "Quantum Charge"
            ],
            "battleSpells": [
                "Retribution",
                "Flicker"
            ],
            "note": "Fokus farming aman hingga Level 12 (Hammer Craft penuh) sebelum memaksakan teamfight besar."
        }
    },
    roger: {
        "damageType": "physical",
        "specialty": [
            "Finisher",
            "Burst"
        ],
        "tags": [
            "high-mobility",
            "dive-assassin",
            "burst-damage"
        ],
        "strongAgainstTags": [
            "poke-range",
            "burst-damage"
        ],
        "weakAgainstTags": [
            "heavy-cc",
            "tanky-frontline"
        ],
        "build": {
            "label": "Hybrid Tempo Jungle",
            "description": "Windtalker + Endless Battle + War Axe menjaga tempo farming, True Damage, dan eksekusi mode Serigala.",
            "itemSlugs": [
                "tough-boots",
                "windtalker",
                "endless-battle",
                "war-axe",
                "malefic-roar",
                "rose-gold-meteor"
            ],
            "situationalSlugs": [
                "great-dragon-spear",
                "sea-halberd",
                "immortality"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Assassin Emblem",
            "talents": [
                "Swift",
                "Seasoned Hunter",
                "Killing Spree"
            ],
            "battleSpells": [
                "Retribution",
                "Flicker"
            ],
            "note": "Cicil HP musuh dengan mode Manusia lalu ubah ke mode Serigala untuk eksekusi target di bawah 40% HP."
        }
    },
    cici: {
        "damageType": "physical",
        "specialty": [
            "Damage",
            "Regen"
        ],
        "tags": [
            "high-mobility",
            "anti-tank",
            "sustain-regen"
        ],
        "strongAgainstTags": [
            "tanky-frontline",
            "sustain-regen"
        ],
        "weakAgainstTags": [
            "burst-damage",
            "heavy-cc"
        ],
        "build": {
            "label": "Kiting %HP Sustain EXP",
            "description": "War Axe + Brute Force Breastplate + Oracle membuat Cici sangat licin sambil mengikis HP Tank lawan.",
            "itemSlugs": [
                "tough-boots",
                "war-axe",
                "bruteforce-breastplate",
                "hunter-strike",
                "oracle",
                "immortality"
            ],
            "situationalSlugs": [
                "sea-halberd",
                "valkyries-shield",
                "antique-cuirass"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Fighter Emblem",
            "talents": [
                "Agility",
                "Festival of Blood",
                "Brave Smite"
            ],
            "battleSpells": [
                "Vengeance",
                "Sprint",
                "Flicker"
            ],
            "note": "Jaga jarak ayunan Yo-Yo Blitz sambil melompati musuh dengan Buoyant Bounce untuk menghindari skillshot."
        }
    },
    benedetta: {
        "damageType": "physical",
        "specialty": [
            "Chase",
            "Burst"
        ],
        "tags": [
            "high-mobility",
            "dive-assassin",
            "cc-immune"
        ],
        "strongAgainstTags": [
            "heavy-cc",
            "poke-range"
        ],
        "weakAgainstTags": [
            "anti-dash",
            "tanky-frontline"
        ],
        "build": {
            "label": "Burst Cut-Lane Assassin EXP",
            "description": "Full Penetration Heptaseas + Hunter Strike + Malefic Roar untuk cut lane cepat dan wipe backline.",
            "itemSlugs": [
                "tough-boots",
                "blade-of-the-heptaseas",
                "hunter-strike",
                "malefic-roar",
                "blade-of-despair",
                "rose-gold-meteor"
            ],
            "situationalSlugs": [
                "sea-halberd",
                "bruteforce-breastplate",
                "immortality"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Assassin Emblem",
            "talents": [
                "Rupture",
                "Master Assassin",
                "Lethal Ignition"
            ],
            "battleSpells": [
                "Petrify",
                "Vengeance",
                "Flicker"
            ],
            "note": "Kombo Alecto: Final Blow + Petrify mengunci carry musuh di dalam slash; pakai S2 untuk memantulkan stun."
        }
    },
    paquito: {
        "damageType": "physical",
        "specialty": [
            "Chase",
            "Damage"
        ],
        "tags": [
            "high-mobility",
            "burst-damage",
            "dive-assassin"
        ],
        "strongAgainstTags": [
            "poke-range",
            "burst-damage"
        ],
        "weakAgainstTags": [
            "anti-dash",
            "heavy-cc"
        ],
        "build": {
            "label": "Full PEN Combo Burst",
            "description": "Hunter Strike + War Axe + Blade of Despair memaksimalkan kombo ganda Champ Stance.",
            "itemSlugs": [
                "tough-boots",
                "hunter-strike",
                "war-axe",
                "malefic-roar",
                "blade-of-despair",
                "immortality"
            ],
            "situationalSlugs": [
                "blade-of-the-heptaseas",
                "rose-gold-meteor",
                "bruteforce-breastplate"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Assassin Emblem",
            "talents": [
                "Rupture",
                "Master Assassin",
                "Lethal Ignition"
            ],
            "battleSpells": [
                "Flicker",
                "Retribution",
                "Execute"
            ],
            "note": "Selalu simpan 2-3 stack Champ Stance sebelum masuk teamfight agar bisa langsung mengeluarkan kombo ganda."
        }
    },
    arlott: {
        "damageType": "physical",
        "specialty": [
            "Charge",
            "Burst"
        ],
        "tags": [
            "high-mobility",
            "heavy-cc",
            "sustain-regen"
        ],
        "strongAgainstTags": [
            "poke-range",
            "burst-damage"
        ],
        "weakAgainstTags": [
            "anti-dash",
            "heavy-cc"
        ],
        "build": {
            "label": "Semi-Tank Reset Dash EXP",
            "description": "Thunder Belt + War Axe + Queen's Wings membuat Arlott tahan lama sambil terus mereset Vengeance.",
            "itemSlugs": [
                "tough-boots",
                "thunder-belt",
                "war-axe",
                "bruteforce-breastplate",
                "queens-wings",
                "immortality"
            ],
            "situationalSlugs": [
                "dominance-ice",
                "valkyries-shield",
                "blade-of-the-heptaseas"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Fighter Emblem",
            "talents": [
                "Thrill",
                "Festival of Blood",
                "Brave Smite"
            ],
            "battleSpells": [
                "Petrify",
                "Flicker",
                "Vengeance"
            ],
            "note": "Jangan pernah dash S2 ke target tanpa mark agar cooldown tidak masuk status panjang."
        }
    },
    dyrroth: {
        "damageType": "physical",
        "specialty": [
            "Charge",
            "Burst"
        ],
        "tags": [
            "anti-tank",
            "burst-damage",
            "dive-assassin"
        ],
        "strongAgainstTags": [
            "tanky-frontline",
            "sustain-regen"
        ],
        "weakAgainstTags": [
            "heavy-cc",
            "high-mobility"
        ],
        "build": {
            "label": "Armor-Shred Semi-Tank",
            "description": "Heptaseas + Hunter Strike + War Axe memaksimalkan -75% Physical Defense S2 lalu transisi defense.",
            "itemSlugs": [
                "tough-boots",
                "blade-of-the-heptaseas",
                "hunter-strike",
                "war-axe",
                "antique-cuirass",
                "immortality"
            ],
            "situationalSlugs": [
                "malefic-roar",
                "sea-halberd",
                "valkyries-shield"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Assassin Emblem",
            "talents": [
                "Rupture",
                "Master Assassin",
                "Lethal Ignition"
            ],
            "battleSpells": [
                "Petrify",
                "Flicker",
                "Retribution"
            ],
            "note": "Pastikan bar Rage di atas 50% sebelum memakai S2 fase kedua untuk memicu pengurangan 75% Physical Defense."
        }
    },
    suyou: {
        "damageType": "physical",
        "specialty": [
            "Chase",
            "Burst"
        ],
        "tags": [
            "high-mobility",
            "burst-damage",
            "dive-assassin"
        ],
        "strongAgainstTags": [
            "poke-range",
            "burst-damage"
        ],
        "weakAgainstTags": [
            "heavy-cc",
            "anti-dash"
        ],
        "build": {
            "label": "Dual-Form Jungle PEN",
            "description": "Hunter Strike + War Axe + Sky Piercer memaksimalkan burst Immortal Form dan objektif Retribution.",
            "itemSlugs": [
                "tough-boots",
                "hunter-strike",
                "war-axe",
                "sky-piercer",
                "malefic-roar",
                "rose-gold-meteor"
            ],
            "situationalSlugs": [
                "blade-of-despair",
                "sea-halberd",
                "immortality"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Assassin Emblem",
            "talents": [
                "Thrill",
                "Seasoned Hunter",
                "War Cry"
            ],
            "battleSpells": [
                "Retribution"
            ],
            "note": "Gunakan Hold Skill 2 + Retribution secara bersamaan untuk mengamankan kontes Turtle/Lord dengan burst tinggi."
        }
    },
    sora: {
        "damageType": "physical",
        "specialty": [
            "Chase",
            "Damage"
        ],
        "tags": [
            "high-mobility",
            "sustain-regen",
            "burst-damage"
        ],
        "strongAgainstTags": [
            "poke-range",
            "tanky-frontline"
        ],
        "weakAgainstTags": [
            "heavy-cc",
            "anti-dash"
        ],
        "build": {
            "label": "Agile Skirmisher EXP",
            "description": "War Axe + Hunter Strike + Queen's Wings menyeimbangkan mobilitas duel dan ketahanan mid-late game.",
            "itemSlugs": [
                "tough-boots",
                "war-axe",
                "hunter-strike",
                "queens-wings",
                "bruteforce-breastplate",
                "immortality"
            ],
            "situationalSlugs": [
                "malefic-roar",
                "sea-halberd",
                "valkyries-shield"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Fighter Emblem",
            "talents": [
                "Thrill",
                "Festival of Blood",
                "War Cry"
            ],
            "battleSpells": [
                "Flicker",
                "Vengeance"
            ],
            "note": "Manfaatkan mobilitas tinggi di EXP Lane untuk rotasi cepat ke sungai Turtle dan flanking backline."
        }
    },
    hanzo: {
        "damageType": "physical",
        "specialty": [
            "Burst",
            "Poke"
        ],
        "tags": [
            "dive-assassin",
            "high-mobility",
            "anti-tank"
        ],
        "strongAgainstTags": [
            "poke-range",
            "tanky-frontline"
        ],
        "weakAgainstTags": [
            "dive-assassin",
            "high-mobility"
        ],
        "build": {
            "label": "Trinity Phantom Jungle",
            "description": "Corrosion + DHS + Golden Staff memicu stack pasif dan DPS ekstrem dari wujud bayangan Hanzo.",
            "itemSlugs": [
                "swift-boots",
                "corrosion-scythe",
                "demon-hunter-sword",
                "golden-staff",
                "malefic-roar",
                "rose-gold-meteor"
            ],
            "situationalSlugs": [
                "sea-halberd",
                "windtalker",
                "immortality"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Assassin Emblem",
            "talents": [
                "Swift",
                "Seasoned Hunter",
                "Weakness Finder"
            ],
            "battleSpells": [
                "Retribution"
            ],
            "note": "Pastikan tubuh asli berada di area aman atau semak dalam sebelum melepaskan wujud bayangan."
        }
    },
    "yi-sun-shin": {
        "damageType": "physical",
        "specialty": [
            "Finisher",
            "Chase"
        ],
        "tags": [
            "high-mobility",
            "burst-damage",
            "cc-immune"
        ],
        "strongAgainstTags": [
            "poke-range",
            "tanky-frontline"
        ],
        "weakAgainstTags": [
            "dive-assassin",
            "burst-damage"
        ],
        "build": {
            "label": "Weapon-Swap Hyper Jungle",
            "description": "War Axe + Endless Battle + Blade of Despair memaksimalkan Crit pasif pergantian pedang-panah.",
            "itemSlugs": [
                "tough-boots",
                "war-axe",
                "endless-battle",
                "malefic-roar",
                "blade-of-despair",
                "rose-gold-meteor"
            ],
            "situationalSlugs": [
                "sea-halberd",
                "hunter-strike",
                "immortality"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Assassin Emblem",
            "talents": [
                "Thrill",
                "Seasoned Hunter",
                "Quantum Charge"
            ],
            "battleSpells": [
                "Retribution"
            ],
            "note": "Selalu selang-seling jarak dekat (pedang) dan jarak jauh (panah) agar setiap 2 serangan memicu Crit pasif."
        }
    },
    zhask: {
        "damageType": "magic",
        "specialty": [
            "Chase",
            "Damage"
        ],
        "tags": [
            "poke-range",
            "anti-tank",
            "burst-damage"
        ],
        "strongAgainstTags": [
            "tanky-frontline",
            "dive-assassin"
        ],
        "weakAgainstTags": [
            "poke-range",
            "high-mobility"
        ],
        "build": {
            "label": "Attack Speed Spawn DPS",
            "description": "Feather of Heaven mempercepat laser Nightmaric Spawn dipadukan Glowing Wand untuk anti-heal area.",
            "itemSlugs": [
                "swift-boots",
                "feather-of-heaven",
                "glowing-wand",
                "holy-crystal",
                "divine-glaive",
                "blood-wings"
            ],
            "situationalSlugs": [
                "wishing-lantern",
                "winter-crown",
                "immortality"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Mage Emblem",
            "talents": [
                "Swift",
                "Bargain Hunter",
                "Lethal Ignition"
            ],
            "battleSpells": [
                "Inspire",
                "Flicker"
            ],
            "note": "Gunakan Dominator's Descent di pit Turtle/Lord untuk memaksa lawan mundur atau menerima DPS konstan."
        }
    },
    cyclops: {
        "damageType": "magic",
        "specialty": [
            "Poke",
            "Control"
        ],
        "tags": [
            "sustain-regen",
            "poke-range",
            "heavy-cc"
        ],
        "strongAgainstTags": [
            "high-mobility",
            "dive-assassin"
        ],
        "weakAgainstTags": [
            "poke-range",
            "burst-damage"
        ],
        "build": {
            "label": "45% CDR Sustain Machine",
            "description": "Enchanted Talisman + Concentrated Energy + Brute Force untuk spam Planets Attack terus-menerus.",
            "itemSlugs": [
                "magic-shoes",
                "enchanted-talisman",
                "concentrated-energy",
                "glowing-wand",
                "divine-glaive",
                "bruteforce-breastplate"
            ],
            "situationalSlugs": [
                "holy-crystal",
                "wishing-lantern",
                "winter-crown"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Mage Emblem",
            "talents": [
                "Inspire",
                "Bargain Hunter",
                "Impure Rage"
            ],
            "battleSpells": [
                "Sprint",
                "Flicker",
                "Purify"
            ],
            "note": "Setiap bola S2 yang mengenai target memotong cooldown seluruh skill; hindari duel sebelum Enchanted Talisman jadi."
        }
    },
    gord: {
        "damageType": "true",
        "specialty": [
            "Poke",
            "Burst"
        ],
        "tags": [
            "poke-range",
            "anti-tank",
            "heavy-cc"
        ],
        "strongAgainstTags": [
            "tanky-frontline",
            "sustain-regen"
        ],
        "weakAgainstTags": [
            "dive-assassin",
            "high-mobility"
        ],
        "build": {
            "label": "True Damage Melt & Slow",
            "description": "Ice Queen Wand + Glowing Wand + Wishing Lantern mempercepat picuan pasif True Damage ke Tank.",
            "itemSlugs": [
                "demon-shoes",
                "ice-queen-wand",
                "glowing-wand",
                "wishing-lantern",
                "divine-glaive",
                "blood-wings"
            ],
            "situationalSlugs": [
                "winter-crown",
                "holy-crystal",
                "immortality"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Mage Emblem",
            "talents": [
                "Agility",
                "Bargain Hunter",
                "Impure Rage"
            ],
            "battleSpells": [
                "Flicker",
                "Sprint",
                "Purify"
            ],
            "note": "Clear wave Mid dalam 1 kali S2 lalu langsung rotasi; jaga posisi aman sebelum menembakkan Mystic Gush."
        }
    },
    novaria: {
        "damageType": "magic",
        "specialty": [
            "Burst",
            "Poke"
        ],
        "tags": [
            "poke-range",
            "burst-damage",
            "high-mobility"
        ],
        "strongAgainstTags": [
            "poke-range",
            "burst-damage"
        ],
        "weakAgainstTags": [
            "dive-assassin",
            "tanky-frontline"
        ],
        "build": {
            "label": "Long-Range Sniper & Vision",
            "description": "CDR penuh Enchanted Talisman + Lightning Truncheon + Wishing Lantern untuk spam Astral Recall.",
            "itemSlugs": [
                "magic-shoes",
                "enchanted-talisman",
                "lightning-truncheon",
                "wishing-lantern",
                "divine-glaive",
                "blood-wings"
            ],
            "situationalSlugs": [
                "glowing-wand",
                "holy-crystal",
                "winter-crown"
            ]
        },
        "emblem": {
            "mainEmblem": "Custom Mage Emblem",
            "talents": [
                "Agility",
                "Wilderness Blessing",
                "Impure Rage"
            ],
            "battleSpells": [
                "Flicker",
                "Sprint"
            ],
            "note": "Buka Astral Echo sebelum kontes Lord untuk memperbesar hitbox musuh sekaligus mengungkap semak."
        }
    },

    // ==================== PATCH 2.2.38 FULL ROSTER COMPLETION (73 HERO) ====================
    "aamon": {
        damageType: "magic",
        specialty: ["Magic Burst", "Camouflage"],
        tags: ["dive-assassin", "burst-damage", "high-mobility"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["heavy-cc", "tanky-frontline"],
        build: {
            label: "Magic Burst Camouflage",
            description: "Maksimalkan stack shard & burst Magic Penetration untuk eksekusi instan backline musuh.",
            itemSlugs: ["arcane-boots", "feather-of-heaven", "genius-wand", "sky-piercer", "holy-crystal", "divine-glaive"],
            situationalSlugs: ["winter-crown", "blood-wings", "glowing-wand"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Rupture", "Seasoned Hunter", "Lethal Ignition"],
            battleSpells: ["Retribution"],
            note: "Kumpulkan shard dari creep sebelum masuk teamfight agar Ultimate Endless Shards mencapai damage maksimal.",
        },
    },
    "akai": {
        damageType: "physical",
        specialty: ["Disruptor", "Objective Lock"],
        tags: ["tanky-frontline", "heavy-cc", "cc-immune"],
        strongAgainstTags: ["dive-assassin", "heavy-cc", "high-mobility"],
        weakAgainstTags: ["anti-tank", "poke-range"],
        build: {
            label: "Heavy Spin Disruptor",
            description: "Durabilitas tinggi + Cooldown Reduction untuk mendorong Jungler musuh keluar dari pit Turtle/Lord.",
            itemSlugs: ["tough-boots", "dominance-ice", "antique-cuirass", "valkyries-shield", "guardian-helmet", "immortality"],
            situationalSlugs: ["chastise-pauldron", "radiant-armor", "cursed-helmet"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Vitality", "Seasoned Hunter", "Concussive Blast"],
            battleSpells: ["Retribution", "Flicker", "Petrify"],
            note: "Heavy Spin menghapus CC sekaligus mengunci musuh ke dinding; ganti Seasoned Hunter ke Pull Yourself Together saat main Roam.",
        },
    },
    "alice": {
        damageType: "magic",
        specialty: ["Sustain Diver", "Late Game Tank"],
        tags: ["sustain-regen", "tanky-frontline", "high-mobility"],
        strongAgainstTags: ["tanky-frontline", "poke-range"],
        weakAgainstTags: ["anti-tank", "heavy-cc", "burst-damage"],
        build: {
            label: "Patch 2.2.38 Sustain Frontline",
            description: "Skala Mana & Hybrid Defense untuk menyedot HP musuh terus-menerus di tengah teamfight.",
            itemSlugs: ["tough-boots", "clock-of-destiny", "dominance-ice", "concentrated-energy", "winter-crown", "oracle"],
            situationalSlugs: ["holy-crystal", "valkyries-shield", "antique-cuirass"],
        },
        emblem: {
            mainEmblem: "Basic Common Emblem",
            talents: ["Agility", "Bargain Hunter", "Impure Rage"],
            battleSpells: ["Vengeance", "Flicker", "Purify"],
            note: "Aktifkan Winter Crown di tengah Ultimate agar sedotan HP tetap berjalan saat musuh memfokuskan burst.",
        },
    },
    "alpha": {
        damageType: "true",
        specialty: ["True Damage", "Spell Vamp"],
        tags: ["anti-tank", "sustain-regen", "heavy-cc"],
        strongAgainstTags: ["tanky-frontline", "sustain-regen"],
        weakAgainstTags: ["poke-range", "burst-damage", "high-mobility"],
        build: {
            label: "True Damage Bruiser",
            description: "War Axe + Queen's Wings memaksimalkan True Damage Beta dan sustain duel panjang di objektif.",
            itemSlugs: ["tough-boots", "war-axe", "hunter-strike", "queens-wings", "bruteforce-breastplate", "oracle"],
            situationalSlugs: ["immortality", "sea-halberd", "valkyries-shield"],
        },
        emblem: {
            mainEmblem: "Custom Fighter Emblem",
            talents: ["Thrill", "Seasoned Hunter", "Brave Smite"],
            battleSpells: ["Retribution", "Vengeance", "Flicker"],
            note: "Buka kombo dengan Ultimate Spear of Alpha untuk mengunci carry sekaligus menumpuk mark Beta secara instan.",
        },
    },
    "alucard": {
        damageType: "physical",
        specialty: ["Chase", "Hybrid Lifesteal"],
        tags: ["dive-assassin", "sustain-regen", "burst-damage"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["heavy-cc", "anti-dash"],
        build: {
            label: "Snowball Lifesteal Jungler",
            description: "Kombinasi True Damage Endless Battle, CDR, dan burst crit/attack untuk menembus backline.",
            itemSlugs: ["tough-boots", "war-axe", "endless-battle", "malefic-roar", "blade-of-despair", "rose-gold-meteor"],
            situationalSlugs: ["queens-wings", "sea-halberd", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Thrill", "Seasoned Hunter", "Killing Spree"],
            battleSpells: ["Retribution"],
            note: "Masuk setelah CC keras musuh terpakai; manfaatkan pasif Pursuit di antara setiap skill untuk mengejar target.",
        },
    },
    "angela": {
        damageType: "magic",
        specialty: ["Global Shield", "Utility Support"],
        tags: ["shield-heal", "poke-range", "sustain-regen"],
        strongAgainstTags: ["dive-assassin", "burst-damage"],
        weakAgainstTags: ["anti-tank", "heavy-cc"],
        build: {
            label: "Global Shield & CDR Support",
            description: "Flask of the Oasis + Fleeting Time memastikan Heartguard selalu siap untuk melindungi core tim.",
            itemSlugs: ["magic-shoes", "flask-of-the-oasis", "fleeting-time", "glowing-wand", "dominance-ice", "immortality"],
            situationalSlugs: ["ice-queen-wand", "winter-crown", "valkyries-shield"],
        },
        emblem: {
            mainEmblem: "Custom Support Emblem",
            talents: ["Agility", "Pull Yourself Together", "Focusing Mark"],
            battleSpells: ["Flicker", "Flameshot", "Purify"],
            note: "Ambil Roam Blessing Favor dan pantau bar HP Jungler/EXP Laner di minimap agar Heartguard aktif sebelum burst masuk.",
        },
    },
    "argus": {
        damageType: "physical",
        specialty: ["Split Push", "Death Immunity"],
        tags: ["cc-immune", "burst-damage", "high-mobility"],
        strongAgainstTags: ["burst-damage", "poke-range", "tanky-frontline"],
        weakAgainstTags: ["heavy-cc", "anti-dash"],
        build: {
            label: "Patch 2.2.38 Crit Split-Push",
            description: "Attack Speed + Crit tinggi untuk menghancurkan turret dan mengeliminasi carry selama Eternal Evil aktif.",
            itemSlugs: ["swift-boots", "corrosion-scythe", "haas-claws", "berserkers-fury", "malefic-roar", "sea-halberd"],
            situationalSlugs: ["demon-hunter-sword", "windtalker", "great-dragon-spear"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Fatal", "Weapon Master", "Weakness Finder"],
            battleSpells: ["Inspire", "Flicker"],
            note: "Gunakan Eternal Evil untuk membersihkan CC sekaligus membalikkan duel 1v1; hindari over-commit saat Ultimate cooldown.",
        },
    },
    "atlas": {
        damageType: "magic",
        specialty: ["AoE Setter", "Teamfight CC"],
        tags: ["tanky-frontline", "heavy-cc", "high-mobility"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["cc-immune", "anti-tank"],
        build: {
            label: "Conceal Fatal Links Setter",
            description: "Fleeting Time + tankiness penuh untuk inisiasi Conceal Flicker berulang kali sepanjang mid-late game.",
            itemSlugs: ["tough-boots", "dominance-ice", "fleeting-time", "antique-cuirass", "valkyries-shield", "immortality"],
            situationalSlugs: ["chastise-pauldron", "radiant-armor", "winter-crown"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Agility", "Pull Yourself Together", "Concussive Blast"],
            battleSpells: ["Flicker"],
            note: "Paksa Diggie di-ban atau pancing Purify lawan sebelum mengeluarkan kombo Conceal + S2 + Fatal Links.",
        },
    },
    "aurora": {
        damageType: "magic",
        specialty: ["Freeze CC", "Anti-Burst"],
        tags: ["heavy-cc", "burst-damage", "poke-range"],
        strongAgainstTags: ["dive-assassin", "high-mobility", "tanky-frontline"],
        weakAgainstTags: ["cc-immune", "poke-range"],
        build: {
            label: "AoE Freeze Burst",
            description: "Kombo Freeze area lebar dengan Glowing Wand & Penetration tinggi untuk menghentikan inisiasi musuh.",
            itemSlugs: ["arcane-boots", "enchanted-talisman", "glowing-wand", "holy-crystal", "divine-glaive", "blood-wings"],
            situationalSlugs: ["winter-crown", "wishing-lantern", "lightning-truncheon"],
        },
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Inspire", "Bargain Hunter", "Lethal Ignition"],
            battleSpells: ["Flicker", "Purify"],
            note: "Pasif Pride of Ice memberi kebal mati sementara; jaga jarak agar S2 Frosty Breeze tepat mengenai ujung area beku.",
        },
    },
    "badang": {
        damageType: "physical",
        specialty: ["Wall Lock CC", "On-Hit Burst"],
        tags: ["heavy-cc", "burst-damage", "tanky-frontline"],
        strongAgainstTags: ["poke-range", "high-mobility"],
        weakAgainstTags: ["cc-immune", "anti-tank"],
        build: {
            label: "Thunder Belt CDR / On-Hit",
            description: "Thunder Belt + Golden Staff memicu stun pasif terus-menerus sekaligus menjaga durabilitas teamfight.",
            itemSlugs: ["tough-boots", "thunder-belt", "demon-hunter-sword", "golden-staff", "dominance-ice", "immortality"],
            situationalSlugs: ["malefic-roar", "valkyries-shield", "antique-cuirass"],
        },
        emblem: {
            mainEmblem: "Custom Support Emblem",
            talents: ["Agility", "Wilderness Blessing", "Concussive Blast"],
            battleSpells: ["Flicker", "Sprint"],
            note: "Simpan S2 Fist Break + Flicker untuk menjebak carry tanpa dash ke dinding lalu kunci penuh dengan Ultimate.",
        },
    },
    "balmond": {
        damageType: "true",
        specialty: ["Objective Execute", "Sustain Spin"],
        tags: ["tanky-frontline", "sustain-regen", "anti-tank"],
        strongAgainstTags: ["tanky-frontline", "poke-range"],
        weakAgainstTags: ["anti-tank", "heavy-cc", "high-mobility"],
        build: {
            label: "War Axe Tanky Execute",
            description: "War Axe memberi Spell Vamp + True Damage sementara sisa slot fokus ketahanan untuk kontes Turtle/Lord.",
            itemSlugs: ["tough-boots", "war-axe", "cursed-helmet", "dominance-ice", "radiant-armor", "guardian-helmet"],
            situationalSlugs: ["antique-cuirass", "valkyries-shield", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Fighter Emblem",
            talents: ["Vitality", "Seasoned Hunter", "Brave Smite"],
            battleSpells: ["Retribution", "Vengeance", "Flicker"],
            note: "Gabungkan Ultimate Lethal Counter (True Damage HP hilang) tepat bersama Retribution agar mustahil dicuri lawan.",
        },
    },
    "barats": {
        damageType: "physical",
        specialty: ["Suppress", "Frontline Tank"],
        tags: ["tanky-frontline", "heavy-cc", "sustain-regen"],
        strongAgainstTags: ["dive-assassin", "high-mobility", "burst-damage"],
        weakAgainstTags: ["anti-tank", "poke-range"],
        build: {
            label: "Big Guy HP Scaling Tank",
            description: "Maksimalkan Max HP dan Hybrid Defense agar ukuran stack Big Guy sulit ditembus saat menahan objektif.",
            itemSlugs: ["tough-boots", "thunder-belt", "guardian-helmet", "dominance-ice", "valkyries-shield", "immortality"],
            situationalSlugs: ["antique-cuirass", "radiant-armor", "queens-wings"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Vitality", "Seasoned Hunter", "Concussive Blast"],
            battleSpells: ["Retribution", "Flicker"],
            note: "Jaga stack Big Guy di atas 6 lewat creep/minion sebelum war; Detona's Welcome memberi efek Suppress yang menembus Purify.",
        },
    },
    "baxia": {
        damageType: "magic",
        specialty: ["Built-in Anti-Heal", "Fast Rotation"],
        tags: ["tanky-frontline", "high-mobility", "sustain-regen"],
        strongAgainstTags: ["sustain-regen", "shield-heal", "poke-range"],
        weakAgainstTags: ["anti-tank", "heavy-cc"],
        build: {
            label: "Anti-Heal Tempo Jungler",
            description: "Cursed Helmet + Glowing Wand menumpuk pengurangan regen pasif Baxia untuk melumpuhkan komposisi healer.",
            itemSlugs: ["tough-boots", "cursed-helmet", "glowing-wand", "antique-cuirass", "valkyries-shield", "immortality"],
            situationalSlugs: ["dominance-ice", "radiant-armor", "guardian-helmet"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Vitality", "Seasoned Hunter", "Concussive Blast"],
            battleSpells: ["Retribution", "Vengeance"],
            note: "Gunakan Baxia-Shield Unity untuk rotasi cepat antar lane dan tempel terus Jungler atau healer musuh.",
        },
    },
    "belerick": {
        damageType: "magic",
        specialty: ["Damage Reflect", "AoE Taunt"],
        tags: ["tanky-frontline", "heavy-cc", "sustain-regen"],
        strongAgainstTags: ["poke-range", "burst-damage", "high-mobility"],
        weakAgainstTags: ["anti-tank", "cc-immune"],
        build: {
            label: "Anti-DPS Reflect Tank",
            description: "Chastise Pauldron + Blade Armor + Vengeance menghukum Marksman Attack Speed dengan pantulan pasif Deadly Thorns.",
            itemSlugs: ["tough-boots", "thunder-belt", "blade-armor", "chastise-pauldron", "valkyries-shield", "guardian-helmet"],
            situationalSlugs: ["dominance-ice", "radiant-armor", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Vitality", "Tenacity", "Concussive Blast"],
            battleSpells: ["Vengeance", "Flicker"],
            note: "Aktifkan Vengeance tepat saat membuka Wrath of Dryad agar Marksman musuh tereliminasi oleh damage pantulannya sendiri.",
        },
    },
    "bruno": {
        damageType: "physical",
        specialty: ["Crit Burst", "Early Lane Bully"],
        tags: ["burst-damage", "poke-range", "high-mobility"],
        strongAgainstTags: ["poke-range", "tanky-frontline"],
        weakAgainstTags: ["dive-assassin", "heavy-cc"],
        build: {
            label: "Crit Ball Burst",
            description: "Haas's Claws + Berserker's Fury + Malefic Gun memaksimalkan crit pasif Mecha Legs sejak mid game.",
            itemSlugs: ["swift-boots", "haas-claws", "berserkers-fury", "malefic-gun", "great-dragon-spear", "rose-gold-meteor"],
            situationalSlugs: ["wind-of-nature", "blade-of-despair", "sea-halberd"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Fatal", "Weapon Master", "Quantum Charge"],
            battleSpells: ["Flicker", "Purify", "Sprint"],
            note: "Pertahankan 2 bola aktif dan tangkap pantulannya untuk menjaga stack 20% Crit Chance serta reset cooldown S2.",
        },
    },
    "carmilla": {
        damageType: "magic",
        specialty: ["Damage Link", "Defense Steal"],
        tags: ["tanky-frontline", "heavy-cc", "sustain-regen"],
        strongAgainstTags: ["tanky-frontline", "sustain-regen", "burst-damage"],
        weakAgainstTags: ["poke-range", "high-mobility", "cc-immune"],
        build: {
            label: "Curse of Blood Frontline",
            description: "Durabilitas tinggi + CDR agar Ultimate penghubung damage dan CC bisa memicu wipeout bersama Mage AoE.",
            itemSlugs: ["tough-boots", "dominance-ice", "antique-cuirass", "oracle", "valkyries-shield", "immortality"],
            situationalSlugs: ["radiant-armor", "chastise-pauldron", "winter-crown"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Agility", "Pull Yourself Together", "Concussive Blast"],
            battleSpells: ["Vengeance", "Flicker", "Petrify"],
            note: "Incar minimal 2–3 musuh berdekatan dengan Curse of Blood agar seluruh CC & burst rekan menyebar ke semua target terhubung.",
        },
    },
    "chip": {
        damageType: "magic",
        specialty: ["Global Portal", "Gank Roamer"],
        tags: ["tanky-frontline", "high-mobility", "heavy-cc"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["heavy-cc", "anti-tank"],
        build: {
            label: "Portal Tempo Roamer",
            description: "Mobilitas rotasi tinggi + durabilitas agar Chip bisa membuka Shortcut di belakang lawan tanpa langsung tumbang.",
            itemSlugs: ["tough-boots", "dominance-ice", "antique-cuirass", "valkyries-shield", "oracle", "immortality"],
            situationalSlugs: ["chastise-pauldron", "radiant-armor", "fleeting-time"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Agility", "Wilderness Blessing", "Concussive Blast"],
            battleSpells: ["Flicker", "Vengeance", "Petrify"],
            note: "Buka portal Shortcut hanya saat jumlah rekan siap masuk unggul—portal juga bisa dipakai musuh jika timmu kalah posisi.",
        },
    },
    "chou": {
        damageType: "physical",
        specialty: ["Pick-off Kick", "CC Immune"],
        tags: ["high-mobility", "heavy-cc", "cc-immune"],
        strongAgainstTags: ["poke-range", "burst-damage", "dive-assassin"],
        weakAgainstTags: ["anti-dash", "tanky-frontline"],
        build: {
            label: "Patch 2.2.38 Tank / Hybrid Kick",
            description: "Thunder Belt + pertahanan penuh untuk inisiasi Flicker Kick aman di Roam, atau selipkan Heptaseas untuk burst EXP.",
            itemSlugs: ["tough-boots", "thunder-belt", "dominance-ice", "antique-cuirass", "valkyries-shield", "immortality"],
            situationalSlugs: ["blade-of-the-heptaseas", "radiant-armor", "chastise-pauldron"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Agility", "Pull Yourself Together", "Concussive Blast"],
            battleSpells: ["Flicker"],
            note: "Manfaatkan S2 Shunpo untuk menembus CC saat masuk dan simpan Flicker untuk menendang carry lawan ke arah tim.",
        },
    },
    "clint": {
        damageType: "physical",
        specialty: ["Skill Burst", "Long Range Poke"],
        tags: ["burst-damage", "poke-range", "anti-tank"],
        strongAgainstTags: ["poke-range", "tanky-frontline"],
        weakAgainstTags: ["dive-assassin", "heavy-cc"],
        build: {
            label: "Double Shot True Damage Burst",
            description: "Endless Battle + Berserker's Fury + Malefic Gun memaksimalkan pasif Double Shot berjangkauan jauh.",
            itemSlugs: ["tough-boots", "endless-battle", "berserkers-fury", "malefic-gun", "blade-of-despair", "rose-gold-meteor"],
            situationalSlugs: ["wind-of-nature", "sea-halberd", "sky-piercer"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Rupture", "Weapon Master", "Quantum Charge"],
            battleSpells: ["Flicker", "Purify", "Sprint"],
            note: "Selalu selipkan 1 Basic Attack pasif di antara setiap skill agar True Damage Endless Battle aktif maksimal.",
        },
    },
    "diggie": {
        damageType: "magic",
        specialty: ["Team Purify", "Anti-Setter"],
        tags: ["cc-immune", "shield-heal", "poke-range"],
        strongAgainstTags: ["heavy-cc", "dive-assassin"],
        weakAgainstTags: ["burst-damage", "poke-range"],
        build: {
            label: "Anti-CC Utility Support",
            description: "CDR maksimal + Flask of the Oasis mempertebal Shield Time Journey dan mempercepat spam bom semak.",
            itemSlugs: ["magic-shoes", "enchanted-talisman", "flask-of-the-oasis", "fleeting-time", "glowing-wand", "immortality"],
            situationalSlugs: ["dominance-ice", "valkyries-shield", "winter-crown"],
        },
        emblem: {
            mainEmblem: "Custom Support Emblem",
            talents: ["Inspire", "Pull Yourself Together", "Focusing Mark"],
            battleSpells: ["Flicker", "Purify", "Revitalize"],
            note: "Hard counter alami untuk Atlas, Tigreal, dan Setter AoE—simpan Time Journey tepat saat inisiasi musuh mendarat.",
        },
    },
    "esmeralda": {
        damageType: "mixed",
        specialty: ["Shield Absorb", "Sustain Bruiser"],
        tags: ["shield-heal", "sustain-regen", "tanky-frontline"],
        strongAgainstTags: ["shield-heal", "tanky-frontline", "poke-range"],
        weakAgainstTags: ["anti-tank", "heavy-cc", "burst-damage"],
        build: {
            label: "Patch 2.2.38 Shield Drain Bruiser",
            description: "Enchanted Talisman + Dominance Ice + Oracle memberi spam Frostmoon Shield tanpa henti di EXP Lane.",
            itemSlugs: ["tough-boots", "enchanted-talisman", "dominance-ice", "oracle", "bruteforce-breastplate", "immortality"],
            situationalSlugs: ["valkyries-shield", "antique-cuirass", "holy-crystal"],
        },
        emblem: {
            mainEmblem: "Custom Support Emblem",
            talents: ["Agility", "Wilderness Blessing", "Brave Smite"],
            battleSpells: ["Purify", "Sprint", "Vengeance"],
            note: "Hard counter alami hero bergantung Shield seperti Harith, Angela, dan Phoveus—waspadai efek Anti-Heal lawan.",
        },
    },
    "estes": {
        damageType: "magic",
        specialty: ["AoE Heal", "Team Sustain"],
        tags: ["shield-heal", "sustain-regen"],
        strongAgainstTags: ["poke-range", "tanky-frontline"],
        weakAgainstTags: ["burst-damage", "heavy-cc", "dive-assassin"],
        build: {
            label: "Blessing of Moon Goddess Heal",
            description: "Flask of the Oasis + Enchanted Talisman + Oracle menjaga spam heal berkelanjutan saat teamfight rapat.",
            itemSlugs: ["tough-boots", "enchanted-talisman", "flask-of-the-oasis", "dominance-ice", "oracle", "immortality"],
            situationalSlugs: ["valkyries-shield", "antique-cuirass", "winter-crown"],
        },
        emblem: {
            mainEmblem: "Custom Support Emblem",
            talents: ["Vitality", "Pull Yourself Together", "Focusing Mark"],
            battleSpells: ["Purify", "Flicker", "Revitalize"],
            note: "Gunakan Roam Blessing Favor dan jangan berdiri terlalu rapat saat menghadapi Luo Yi, Atlas, atau burst AoE lawan.",
        },
    },
    "eudora": {
        damageType: "magic",
        specialty: ["Single-Target Burst", "Point-Click Stun"],
        tags: ["burst-damage", "heavy-cc"],
        strongAgainstTags: ["high-mobility", "dive-assassin", "poke-range"],
        weakAgainstTags: ["tanky-frontline", "cc-immune"],
        build: {
            label: "One-Shot Lightning Burst",
            description: "Magic Penetration penuh + Sky Piercer untuk mengeliminasi Assassin lincah dan Marksman dalam satu kombo.",
            itemSlugs: ["arcane-boots", "genius-wand", "lightning-truncheon", "holy-crystal", "divine-glaive", "blood-wings"],
            situationalSlugs: ["sky-piercer", "winter-crown", "glowing-wand"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Rupture", "Weapon Master", "Lethal Ignition"],
            battleSpells: ["Flicker", "Sprint"],
            note: "Kontrol semak jalur rotasi Jungler lawan; dahulukan S2 Ball Lightning lalu S1/Ultimate agar efek Superconductor menyebar.",
        },
    },
    "fanny": {
        damageType: "physical",
        specialty: ["Cable Mobility", "High Burst"],
        tags: ["dive-assassin", "high-mobility", "burst-damage"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["anti-dash", "heavy-cc"],
        build: {
            label: "One-Shot Cable Assassin",
            description: "Heptaseas + Hunter Strike + Sky Piercer + Malefic Roar untuk pick-off kilat dan snowball objektif awal.",
            itemSlugs: ["tough-boots", "blade-of-the-heptaseas", "hunter-strike", "malefic-roar", "sky-piercer", "rose-gold-meteor"],
            situationalSlugs: ["blade-of-despair", "antique-cuirass", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Thrill", "Seasoned Hunter", "Lethal Ignition"],
            battleSpells: ["Retribution"],
            note: "Thunder Fenrir (Buff Ungu) bersifat wajib untuk manajemen Energy—waspadai counter anti-dash seperti Khufra, Minsitthar, dan Franco.",
        },
    },
    "floryn": {
        damageType: "magic",
        specialty: ["Global Anti-Reduction Heal", "Item Buff"],
        tags: ["shield-heal", "sustain-regen", "poke-range"],
        strongAgainstTags: ["poke-range", "burst-damage", "dive-assassin"],
        weakAgainstTags: ["dive-assassin", "heavy-cc"],
        build: {
            label: "Global Bloom Support",
            description: "Magic Power + CDR penuh memperbesar skala heal Bloom yang kebal pengurangan Anti-Heal di seluruh peta.",
            itemSlugs: ["magic-shoes", "flask-of-the-oasis", "fleeting-time", "glowing-wand", "holy-crystal"],
            situationalSlugs: ["winter-crown", "blood-wings", "ice-queen-wand"],
        },
        emblem: {
            mainEmblem: "Custom Support Emblem",
            talents: ["Inspire", "Pull Yourself Together", "Focusing Mark"],
            battleSpells: ["Flicker", "Purify"],
            note: "Serahkan Lantern of Hope ke core utama (Jungler/Gold Laner) dan aktifkan Ultimate Bloom tepat saat musuh memicu Anti-Heal.",
        },
    },
    "gatotkaca": {
        damageType: "magic",
        specialty: ["Global Engage", "Physical Counter"],
        tags: ["tanky-frontline", "heavy-cc", "sustain-regen"],
        strongAgainstTags: ["burst-damage", "poke-range", "dive-assassin"],
        weakAgainstTags: ["anti-tank", "cc-immune"],
        build: {
            label: "Thunder Belt Sustain Tank",
            description: "Thunder Belt + Concentrated Energy / Dominance Ice memaksimalkan pasif Rage serta ketahanan terhadap Physical DPS.",
            itemSlugs: ["tough-boots", "thunder-belt", "dominance-ice", "radiant-armor", "antique-cuirass", "immortality"],
            situationalSlugs: ["concentrated-energy", "valkyries-shield", "chastise-pauldron"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Vitality", "Tenacity", "Concussive Blast"],
            battleSpells: ["Vengeance", "Flicker"],
            note: "Gunakan Vengeance saat mendarat dengan Avatar of the Guardian agar bar Rage cepat penuh untuk memicu heal Basic Attack.",
        },
    },
    "granger": {
        damageType: "physical",
        specialty: ["Skill Burst", "Snowball Carry"],
        tags: ["burst-damage", "poke-range", "high-mobility"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["dive-assassin", "tanky-frontline", "heavy-cc"],
        build: {
            label: "Rhapsody Penetration Burst",
            description: "Murni Physical Attack, Penetration, dan CDR (bukan Attack Speed) untuk spam Rhapsody & Death Sonata.",
            itemSlugs: ["tough-boots", "hunter-strike", "sky-piercer", "malefic-roar", "blade-of-despair", "rose-gold-meteor"],
            situationalSlugs: ["bruteforce-breastplate", "wind-of-nature", "sea-halberd"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Thrill", "Festival of Blood", "Killing Spree"],
            battleSpells: ["Flicker", "Purify", "Retribution"],
            note: "Jangan beli item Attack Speed di Granger; kumpulkan stack energi dari minion/creep untuk memperbesar kapasitas spam skill.",
        },
    },
    "grock": {
        damageType: "physical",
        specialty: ["CC Immune Wall", "Early Invade"],
        tags: ["tanky-frontline", "cc-immune", "heavy-cc"],
        strongAgainstTags: ["heavy-cc", "poke-range", "burst-damage"],
        weakAgainstTags: ["anti-tank", "high-mobility"],
        build: {
            label: "Wall Control Disruptor",
            description: "Ketahanan penuh + pasif konversi Physical Defense dekat dinding untuk zoning objektif dan memutus jalur kabur musuh.",
            itemSlugs: ["tough-boots", "dominance-ice", "antique-cuirass", "valkyries-shield", "radiant-armor", "immortality"],
            situationalSlugs: ["blade-of-the-heptaseas", "chastise-pauldron", "guardian-helmet"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Agility", "Tenacity", "Concussive Blast"],
            battleSpells: ["Flicker", "Sprint"],
            note: "Selalu menempel dinding saat charge S1 agar kebal CC, lalu tutup jalur mundur musuh dengan S2 sebelum menabrak pakai Ultimate.",
        },
    },
    "guinevere": {
        damageType: "magic",
        specialty: ["AoE Knock-Up", "Magic Burst"],
        tags: ["heavy-cc", "burst-damage", "dive-assassin"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["cc-immune", "anti-dash", "heavy-cc"],
        build: {
            label: "Patch 2.2.38 Magic Bruiser Dive",
            description: "Concentrated Energy + Starlium Scythe memberi sustain & burst tinggi untuk melumpuhkan backline dalam 1 lompatan.",
            itemSlugs: ["arcane-boots", "concentrated-energy", "genius-wand", "holy-crystal", "divine-glaive", "winter-crown"],
            situationalSlugs: ["starlium-scythe", "blood-wings", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Rupture", "Wilderness Blessing", "Concussive Blast"],
            battleSpells: ["Flicker", "Retribution", "Execute"],
            note: "Manfaatkan semak atau kumpulkan 3 stack pasif lewat S1 agar Violet Requiem langsung men-airborne target tanpa meleset.",
        },
    },
    "gusion": {
        damageType: "magic",
        specialty: ["Combo Burst", "High Mobility"],
        tags: ["dive-assassin", "burst-damage", "high-mobility"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["heavy-cc", "tanky-frontline", "anti-dash"],
        build: {
            label: "Dagger Reset Magic Burst",
            description: "Genius Wand + Sky Piercer + Holy Crystal memaksimalkan eksekusi 10 dagger sejak level 4.",
            itemSlugs: ["arcane-boots", "genius-wand", "sky-piercer", "holy-crystal", "divine-glaive", "winter-crown"],
            situationalSlugs: ["glowing-wand", "blood-wings", "concentrated-energy"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Rupture", "Seasoned Hunter", "Lethal Ignition"],
            battleSpells: ["Retribution", "Flicker", "Execute"],
            note: "Ganti Seasoned Hunter ke Master Assassin saat dimainkan di Mid Lane untuk menang duel 1v1 awal.",
        },
    },
    "helcurt": {
        damageType: "physical",
        specialty: ["Vision Blackout", "Burst Pick-off"],
        tags: ["dive-assassin", "burst-damage", "high-mobility"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["tanky-frontline", "heavy-cc"],
        build: {
            label: "Dark Night Pick-off",
            description: "Heptaseas + Sky Piercer + Malefic Roar untuk meneror map saat Dark Night Falls memadamkan penglihatan lawan.",
            itemSlugs: ["rapid-boots", "blade-of-the-heptaseas", "sky-piercer", "hunter-strike", "malefic-roar", "blade-of-despair"],
            situationalSlugs: ["sea-halberd", "rose-gold-meteor", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Rupture", "Master Assassin", "Lethal Ignition"],
            battleSpells: ["Retribution", "Petrify", "Execute"],
            note: "Manfaatkan pasif Prowler State di semak untuk regen & Movement Speed gratis, lalu sergap target yang terisolasi.",
        },
    },
    "hilda": {
        damageType: "physical",
        specialty: ["Jungle Invader", "Bush Regen"],
        tags: ["tanky-frontline", "sustain-regen", "high-mobility"],
        strongAgainstTags: ["dive-assassin", "poke-range", "burst-damage"],
        weakAgainstTags: ["anti-tank", "heavy-cc"],
        build: {
            label: "Aggressive Invade Tank",
            description: "Ketahanan awal tinggi + Blade of the Heptaseas opsional untuk mengganggu Jungler musuh sejak menit pertama.",
            itemSlugs: ["tough-boots", "thunder-belt", "dominance-ice", "antique-cuirass", "valkyries-shield", "oracle"],
            situationalSlugs: ["blade-of-the-heptaseas", "radiant-armor", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Agility", "Wilderness Blessing", "Concussive Blast"],
            battleSpells: ["Sprint", "Execute", "Flicker"],
            note: "Waspadai proteksi invasi Jungle 5 menit pertama di Patch 2.2.38 (+20% damage diterima di Jungle lawan); zoning di sungai lebih aman.",
        },
    },
    "hylos": {
        damageType: "magic",
        specialty: ["HP Scaling Tank", "Speed Highway"],
        tags: ["tanky-frontline", "sustain-regen", "heavy-cc"],
        strongAgainstTags: ["dive-assassin", "high-mobility", "burst-damage"],
        weakAgainstTags: ["anti-tank", "poke-range"],
        build: {
            label: "Clock of Destiny Frontline",
            description: "Clock of Destiny + Thunder Belt + Dominance Ice mengubah Mana menjadi Max HP dan sustain teamfight tinggi.",
            itemSlugs: ["tough-boots", "clock-of-destiny", "thunder-belt", "dominance-ice", "radiant-armor", "guardian-helmet"],
            situationalSlugs: ["antique-cuirass", "valkyries-shield", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Vitality", "Tenacity", "Concussive Blast"],
            battleSpells: ["Revitalize", "Vengeance", "Retribution"],
            note: "Gelar Glorious Pathway untuk memaksa inisiasi atau menyelamatkan rekan, dan matikan Ring of Punishment saat tidak menyerang agar HP tidak terkuras.",
        },
    },
    "irithel": {
        damageType: "physical",
        specialty: ["Moving DPS", "AoE Crit"],
        tags: ["high-mobility", "burst-damage", "poke-range"],
        strongAgainstTags: ["tanky-frontline", "poke-range"],
        weakAgainstTags: ["dive-assassin", "heavy-cc"],
        build: {
            label: "Sprint Crit Kiting DPS",
            description: "Haas's Claws + Berserker's Fury + Great Dragon Spear memaksimalkan kiting sambil menembak saat Heavy Crossbow aktif.",
            itemSlugs: ["swift-boots", "haas-claws", "berserkers-fury", "great-dragon-spear", "malefic-gun", "wind-of-nature"],
            situationalSlugs: ["rose-gold-meteor", "sea-halberd", "blade-of-despair"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Fatal", "Weapon Master", "Quantum Charge"],
            battleSpells: ["Sprint", "Purify", "Flicker"],
            note: "Sprint CD 75 detik sangat sinergis dengan pasif menembak sambil berlari dan Great Dragon Spear.",
        },
    },
    "jawhead": {
        damageType: "physical",
        specialty: ["Pick-off Throw", "Early Burst"],
        tags: ["heavy-cc", "burst-damage", "tanky-frontline"],
        strongAgainstTags: ["poke-range", "high-mobility", "dive-assassin"],
        weakAgainstTags: ["cc-immune", "anti-tank"],
        build: {
            label: "Patch 2.2.38 Bruiser Pick-off",
            description: "Hunter Strike + War Axe + item defensif untuk lemparan Ejector dan burst Smart Missiles sejak level 2.",
            itemSlugs: ["tough-boots", "hunter-strike", "war-axe", "bruteforce-breastplate", "dominance-ice", "immortality"],
            situationalSlugs: ["malefic-roar", "valkyries-shield", "antique-cuirass"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Agility", "Master Assassin", "Concussive Blast"],
            battleSpells: ["Flicker", "Petrify", "Execute"],
            note: "Kombo S2 Ejector + Flicker langsung menarik carry lawan ke tengah tim; ganti build ke full tank saat bermain sebagai Roamer.",
        },
    },
    "johnson": {
        damageType: "magic",
        specialty: ["Global Roam Crash", "Armor Scaling"],
        tags: ["tanky-frontline", "high-mobility", "heavy-cc"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["anti-tank", "cc-immune"],
        build: {
            label: "Full Armor Crash Tank",
            description: "Physical Defense tinggi mempertebal Shield pasif sekaligus meningkatkan damage tabrakan Full Throttle.",
            itemSlugs: ["tough-boots", "dominance-ice", "blade-armor", "antique-cuirass", "valkyries-shield", "immortality"],
            situationalSlugs: ["fleeting-time", "chastise-pauldron", "radiant-armor"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Firmness", "Tenacity", "Concussive Blast"],
            battleSpells: ["Sprint", "Vengeance", "Flicker"],
            note: "Bawa Mage burst (seperti Odette atau Kadita) untuk pick-off sidelane yang terdorong terlalu jauh.",
        },
    },
    "julian": {
        damageType: "magic",
        specialty: ["Level 3 Power Spike", "Enhanced Combos"],
        tags: ["burst-damage", "sustain-regen", "high-mobility"],
        strongAgainstTags: ["poke-range", "burst-damage", "high-mobility"],
        weakAgainstTags: ["heavy-cc", "anti-dash"],
        build: {
            label: "Feather & Rose Gold Hybrid",
            description: "Feather of Heaven + Concentrated Energy + Rose Gold Meteor memberi DPS, Magic Lifesteal, dan shield tebal sejak level 3.",
            itemSlugs: ["arcane-boots", "feather-of-heaven", "concentrated-energy", "rose-gold-meteor", "holy-crystal", "divine-glaive"],
            situationalSlugs: ["winter-crown", "glowing-wand", "queens-wings"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Rupture", "Seasoned Hunter", "Lethal Ignition"],
            battleSpells: ["Retribution", "Flicker", "Vengeance"],
            note: "Power spike besar langsung di level 3: pakai Enhanced S2 untuk untargetable dive/kabur atau Enhanced S3 untuk knock-up AoE.",
        },
    },
    "kadita": {
        damageType: "magic",
        specialty: ["Ambush Burst", "CC Immune Dive"],
        tags: ["dive-assassin", "burst-damage", "cc-immune"],
        strongAgainstTags: ["poke-range", "burst-damage", "heavy-cc"],
        weakAgainstTags: ["tanky-frontline", "high-mobility"],
        build: {
            label: "One-Shot Wave Ambush",
            description: "Full Magic Penetration + Sky Piercer untuk menenggelamkan carry musuh lewat kombo S1 + Petrify + S2 + Ultimate.",
            itemSlugs: ["arcane-boots", "genius-wand", "sky-piercer", "lightning-truncheon", "holy-crystal", "divine-glaive"],
            situationalSlugs: ["blood-wings", "winter-crown", "fleeting-time"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Rupture", "Master Assassin", "Lethal Ignition"],
            battleSpells: ["Petrify", "Flicker"],
            note: "Petrify menjamin target terkena knock-up Breath of the Ocean dan seluruh gelombang Rough Waves.",
        },
    },
    "kaja": {
        damageType: "magic",
        specialty: ["Suppress Pick-off", "Damage Reduction"],
        tags: ["heavy-cc", "tanky-frontline"],
        strongAgainstTags: ["high-mobility", "dive-assassin", "cc-immune"],
        weakAgainstTags: ["poke-range", "anti-tank"],
        build: {
            label: "CDR Suppress Roamer",
            description: "Fleeting Time + Thunder Belt + Tankiness untuk menarik Assassin lincah dengan Divine Judgment (Suppress).",
            itemSlugs: ["tough-boots", "thunder-belt", "dominance-ice", "fleeting-time", "valkyries-shield", "immortality"],
            situationalSlugs: ["antique-cuirass", "radiant-armor", "oracle"],
        },
        emblem: {
            mainEmblem: "Custom Support Emblem",
            talents: ["Agility", "Pull Yourself Together", "Focusing Mark"],
            battleSpells: ["Flicker"],
            note: "Divine Judgment tidak bisa dihapus Purify—simpan kombo Conceal + Flicker + Ultimate khusus untuk Jungler/carry utama musuh.",
        },
    },
    "kalea": {
        damageType: "physical",
        specialty: ["Pick-off Slam", "Team Heal"],
        tags: ["heavy-cc", "shield-heal", "tanky-frontline"],
        strongAgainstTags: ["poke-range", "high-mobility", "dive-assassin"],
        weakAgainstTags: ["cc-immune", "anti-tank"],
        build: {
            label: "Patch 2.2.38 Frontline Slam Roam",
            description: "Thunder Belt + Dominance Ice + Oracle memperkuat heal zona air sekaligus durabilitas saat membanting carry musuh.",
            itemSlugs: ["tough-boots", "thunder-belt", "dominance-ice", "oracle", "antique-cuirass", "immortality"],
            situationalSlugs: ["valkyries-shield", "chastise-pauldron", "radiant-armor"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Agility", "Pull Yourself Together", "Concussive Blast"],
            battleSpells: ["Flicker", "Petrify"],
            note: "Gunakan dinding untuk memperpanjang jangkauan lompatan S2 lalu banting target kunci ke arah tim dengan Tsunami Slam.",
        },
    },
    "karina": {
        damageType: "true",
        specialty: ["True Damage Finisher", "Basic Attack Immune"],
        tags: ["dive-assassin", "burst-damage", "anti-tank"],
        strongAgainstTags: ["poke-range", "tanky-frontline", "burst-damage"],
        weakAgainstTags: ["heavy-cc", "sustain-regen"],
        build: {
            label: "Magic Reset Assassin",
            description: "Starlium Scythe + Holy Crystal + Sky Piercer memicu reset Ultimate beruntun saat teamfight.",
            itemSlugs: ["arcane-boots", "starlium-scythe", "sky-piercer", "holy-crystal", "divine-glaive", "blood-wings"],
            situationalSlugs: ["winter-crown", "concentrated-energy", "radiant-armor"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Rupture", "Seasoned Hunter", "Killing Spree"],
            battleSpells: ["Retribution"],
            note: "Aktifkan S1 Dance of Blades untuk memantulkan Basic Attack Marksman dan tunggu target ber-HP rendah untuk reset berantai.",
        },
    },
    "khaleed": {
        damageType: "physical",
        specialty: ["Early Roam Bully", "Sand Regen"],
        tags: ["high-mobility", "sustain-regen", "heavy-cc"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["heavy-cc", "anti-tank"],
        build: {
            label: "Thunder Belt Tempo Bruiser",
            description: "Thunder Belt + Heptaseas/Tankiness memanfaatkan mobilitas pasir untuk cutting wave dan gank Mid sejak menit awal.",
            itemSlugs: ["tough-boots", "thunder-belt", "blade-of-the-heptaseas", "dominance-ice", "valkyries-shield", "immortality"],
            situationalSlugs: ["antique-cuirass", "oracle", "radiant-armor"],
        },
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Agility", "Wilderness Blessing", "Concussive Blast"],
            battleSpells: ["Flicker", "Vengeance", "Petrify"],
            note: "Pancing CC lawan sebelum memakai S2 Quicksand Guard agar proses regenerasi HP penuh tidak terputus.",
        },
    },
    "kimmy": {
        damageType: "magic",
        specialty: ["Magic DPS", "Siege Poke"],
        tags: ["poke-range", "high-mobility", "burst-damage"],
        strongAgainstTags: ["tanky-frontline", "sustain-regen"],
        weakAgainstTags: ["dive-assassin", "burst-damage"],
        build: {
            label: "Magic DPS Kiting",
            description: "Glowing Wand + Ice Queen Wand + Penetration memaksimalkan DPS kontinu dan efek slow sambil bergerak.",
            itemSlugs: ["arcane-boots", "glowing-wand", "ice-queen-wand", "holy-crystal", "divine-glaive", "blood-wings"],
            situationalSlugs: ["wishing-lantern", "winter-crown", "genius-wand"],
        },
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Rupture", "Weapon Master", "Impure Rage"],
            battleSpells: ["Flicker", "Purify", "Sprint"],
            note: "Jaga jarak maksimal dengan kiting terus-menerus dan simpan S2 Chemical Refinement untuk melompati tembok saat di-dive.",
        },
    },
    "lancelot": {
        damageType: "physical",
        specialty: ["Untargetable Dash", "Burst Assassin"],
        tags: ["dive-assassin", "high-mobility", "burst-damage"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["anti-dash", "heavy-cc"],
        build: {
            label: "Patch 2.2.38 Bruiser / Burst Jungler",
            description: "Buff besar 2.2.38 (CD S1 & Ult turun, base S2 naik) membuat kombo War Axe + Endless Battle sangat lincah dan mematikan.",
            itemSlugs: ["tough-boots", "war-axe", "endless-battle", "blade-of-the-heptaseas", "malefic-roar", "rose-gold-meteor"],
            situationalSlugs: ["sky-piercer", "sea-halberd", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Thrill", "Seasoned Hunter", "Killing Spree"],
            battleSpells: ["Retribution"],
            note: "Tumpuk 4 stack pasif Soul Cutter lewat minion/creep sebelum masuk dan pakai i-frame Thorned Rose untuk menghindari CC/burst.",
        },
    },
    "lapu-lapu": {
        damageType: "physical",
        specialty: ["Backline Diver", "CC Immune"],
        tags: ["tanky-frontline", "cc-immune", "sustain-regen"],
        strongAgainstTags: ["poke-range", "burst-damage", "heavy-cc"],
        weakAgainstTags: ["anti-tank", "high-mobility"],
        build: {
            label: "Patch 2.2.38 Heavy Sword Diver",
            description: "War Axe + Queen's Wings + Oracle membuat Lapu-Lapu kebal CC dan hampir mustahil ditumbangkan saat menerjang backline.",
            itemSlugs: ["tough-boots", "war-axe", "queens-wings", "oracle", "dominance-ice", "immortality"],
            situationalSlugs: ["antique-cuirass", "valkyries-shield", "hunter-strike"],
        },
        emblem: {
            mainEmblem: "Custom Fighter Emblem",
            talents: ["Thrill", "Festival of Blood", "Brave Smite"],
            battleSpells: ["Flicker", "Vengeance"],
            note: "S3 mode pedang besar memberi CC Immunity—selipkan Flicker di tebasan ketiga untuk memotong jalur kabur Marksman lawan.",
        },
    },
    "layla": {
        damageType: "physical",
        specialty: ["Extreme Range", "Late Game Hypercarry"],
        tags: ["poke-range", "burst-damage", "anti-tank"],
        strongAgainstTags: ["tanky-frontline", "poke-range"],
        weakAgainstTags: ["dive-assassin", "high-mobility"],
        build: {
            label: "Ultra-Range Crit Hypercarry",
            description: "Malefic Gun + Crit penuh memperpanjang jangkauan tembak hingga melebihi jarak pandang turret.",
            itemSlugs: ["swift-boots", "haas-claws", "berserkers-fury", "malefic-gun", "windtalker", "wind-of-nature"],
            situationalSlugs: ["blade-of-despair", "rose-gold-meteor", "sea-halberd"],
        },
        emblem: {
            mainEmblem: "Custom Marksman Emblem",
            talents: ["Fatal", "Weapon Master", "Quantum Charge"],
            battleSpells: ["Flicker", "Sprint", "Purify"],
            note: "Selalu mengenai S1 Malefic Bomb untuk jangkauan tambahan + Movement Speed; bertahan di belakang frontline sampai menit ke-12+.",
        },
    },
    "leomord": {
        damageType: "physical",
        specialty: ["Guaranteed Crit", "Mounted Diver"],
        tags: ["dive-assassin", "high-mobility", "burst-damage"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["heavy-cc", "anti-dash"],
        build: {
            label: "Barbiel Snowball Finisher",
            description: "War Axe + Hunter Strike + Blade of Despair memaksimalkan pasif Crit 100% terhadap lawan ber-HP di bawah 50%.",
            itemSlugs: ["tough-boots", "war-axe", "hunter-strike", "blade-of-despair", "malefic-roar", "rose-gold-meteor"],
            situationalSlugs: ["sky-piercer", "bruteforce-breastplate", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Thrill", "Seasoned Hunter", "Killing Spree"],
            battleSpells: ["Retribution", "Flicker", "Vengeance"],
            note: "Masuk teamfight saat HP musuh sudah tercicil di bawah 50% agar setiap tebasan di atas Barbiel memicu Critical Damage penuh.",
        },
    },
    "lolita": {
        damageType: "physical",
        specialty: ["Projectile Reflect", "Team Shield"],
        tags: ["tanky-frontline", "shield-heal", "heavy-cc"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["anti-tank", "heavy-cc"],
        build: {
            label: "Reflect Shield Counter-Pick",
            description: "Flask of the Oasis + durabilitas tinggi memperkuat pasif Shield tim sambil memantulkan proyektil Marksman/Mage lawan.",
            itemSlugs: ["tough-boots", "flask-of-the-oasis", "dominance-ice", "antique-cuirass", "valkyries-shield", "immortality"],
            situationalSlugs: ["radiant-armor", "chastise-pauldron", "fleeting-time"],
        },
        emblem: {
            mainEmblem: "Custom Support Emblem",
            talents: ["Agility", "Pull Yourself Together", "Focusing Mark"],
            battleSpells: ["Flicker"],
            note: "Counter mutlak untuk Chang'e, Granger, Kimmy, dan Bane—gunakan Flicker saat charge Noumenon Blast untuk stun area tak terduga.",
        },
    },
    "luo-yi": {
        damageType: "magic",
        specialty: ["Global Teleport", "Yin-Yang Pull"],
        tags: ["heavy-cc", "burst-damage", "poke-range"],
        strongAgainstTags: ["tanky-frontline", "sustain-regen", "shield-heal"],
        weakAgainstTags: ["dive-assassin", "high-mobility"],
        build: {
            label: "Yin-Yang Reaction & Macro",
            description: "Enchanted Talisman + Glowing Wand + Penetration tinggi untuk memicu reaksi ledakan beruntun dan rotasi teleportasi tim.",
            itemSlugs: ["arcane-boots", "enchanted-talisman", "glowing-wand", "holy-crystal", "divine-glaive", "blood-wings"],
            situationalSlugs: ["winter-crown", "wishing-lantern", "genius-wand"],
        },
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Inspire", "Bargain Hunter", "Lethal Ignition"],
            battleSpells: ["Flicker", "Sprint", "Purify"],
            note: "Siapkan warna S1 dan S2 berbeda sebelum teamfight agar Yin-Yang Reaction langsung aktif; gunakan Diversion untuk memotong rotasi Lord.",
        },
    },
    "lylia": {
        damageType: "magic",
        specialty: ["Zone Control", "HP Reset Escape"],
        tags: ["poke-range", "sustain-regen", "high-mobility"],
        strongAgainstTags: ["tanky-frontline", "sustain-regen", "dive-assassin"],
        weakAgainstTags: ["heavy-cc", "burst-damage"],
        build: {
            label: "Gloom Zone & Anti-Tank",
            description: "Enchanted Talisman + Ice Queen Wand + Glowing Wand untuk spam ledakan Gloom nonstop di Mid Lane.",
            itemSlugs: ["magic-shoes", "enchanted-talisman", "glowing-wand", "ice-queen-wand", "divine-glaive", "wishing-lantern"],
            situationalSlugs: ["blood-wings", "winter-crown", "holy-crystal"],
        },
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Agility", "Bargain Hunter", "Impure Rage"],
            battleSpells: ["Purify", "Flicker", "Sprint"],
            note: "Purify wajib saat menghadapi stun instan agar Lylia sempat menekan Black Shoes untuk mengembalikan HP dan stack Gloom.",
        },
    },
    "martis": {
        damageType: "true",
        specialty: ["CC Immune", "True Damage Reset"],
        tags: ["cc-immune", "heavy-cc", "burst-damage"],
        strongAgainstTags: ["heavy-cc", "dive-assassin", "poke-range"],
        weakAgainstTags: ["anti-tank", "poke-range"],
        build: {
            label: "Early Snowball Bruiser",
            description: "Hunter Strike + Sky Piercer + item defensif untuk mendominasi early-mid game dan memicu reset Decimation.",
            itemSlugs: ["tough-boots", "hunter-strike", "sky-piercer", "bruteforce-breastplate", "dominance-ice", "immortality"],
            situationalSlugs: ["war-axe", "valkyries-shield", "antique-cuirass"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Thrill", "Seasoned Hunter", "Killing Spree"],
            battleSpells: ["Retribution", "Flicker"],
            note: "Manfaatkan 60% Damage Reduction + CC Immune dari S2 Mortal Coil untuk menerobos masuk dan selesaikan game sebelum late game.",
        },
    },
    "melissa": {
        damageType: "physical",
        specialty: ["Anti-Melee Dome", "AoE Doll DPS"],
        tags: ["anti-dash", "anti-tank", "poke-range"],
        strongAgainstTags: ["dive-assassin", "tanky-frontline", "high-mobility"],
        weakAgainstTags: ["poke-range", "burst-damage"],
        build: {
            label: "Patch 2.2.38 Trinity / Crit Hybrid",
            description: "Buff Honor kini berlaku di semua rank; Corrosion + DHS + Golden Staff + Malefic Gun melumat tank & diver sekaligus.",
            itemSlugs: ["swift-boots", "corrosion-scythe", "demon-hunter-sword", "golden-staff", "malefic-gun", "wind-of-nature"],
            situationalSlugs: ["sea-halberd", "rose-gold-meteor", "haas-claws"],
        },
        emblem: {
            mainEmblem: "Custom Marksman Emblem",
            talents: ["Swift", "Weapon Master", "Weakness Finder"],
            battleSpells: ["Inspire", "Flicker", "Purify"],
            note: "Simpan Go Away! tepat saat Assassin/Fighter melee melompat masuk, lalu pukul boneka Muddles untuk damage menembus target.",
        },
    },
    "minotaur": {
        damageType: "physical",
        specialty: ["AoE Knock-Up", "Team Heal"],
        tags: ["tanky-frontline", "shield-heal", "heavy-cc"],
        strongAgainstTags: ["dive-assassin", "burst-damage", "poke-range"],
        weakAgainstTags: ["anti-tank", "cc-immune"],
        build: {
            label: "Flask Heal & Setter Tank",
            description: "Flask of the Oasis bersinergi dengan Motivation Roar untuk heal tim tinggi sambil menahan lini depan.",
            itemSlugs: ["tough-boots", "flask-of-the-oasis", "dominance-ice", "antique-cuirass", "valkyries-shield", "immortality"],
            situationalSlugs: ["radiant-armor", "chastise-pauldron", "oracle"],
        },
        emblem: {
            mainEmblem: "Custom Support Emblem",
            talents: ["Vitality", "Pull Yourself Together", "Focusing Mark"],
            battleSpells: ["Flicker"],
            note: "Aktifkan S2 saat menerima Basic Attack lawan agar serangan mereka justru memulihkan HP Minotaur, lalu buka Minoan Fury + Flicker.",
        },
    },
    "minsitthar": {
        damageType: "physical",
        specialty: ["Anti-Dash Arena", "Hook Pick-off"],
        tags: ["anti-dash", "heavy-cc", "tanky-frontline"],
        strongAgainstTags: ["high-mobility", "dive-assassin"],
        weakAgainstTags: ["poke-range", "anti-tank"],
        build: {
            label: "Patch 2.2.38 Anti-Dash Hybrid",
            description: "Corrosion + DHS memicu stun pasif Mark of the King super cepat di dalam arena King's Calling.",
            itemSlugs: ["tough-boots", "corrosion-scythe", "demon-hunter-sword", "thunder-belt", "dominance-ice", "immortality"],
            situationalSlugs: ["valkyries-shield", "antique-cuirass", "sea-halberd"],
        },
        emblem: {
            mainEmblem: "Custom Fighter Emblem",
            talents: ["Swift", "Tenacity", "Brave Smite"],
            battleSpells: ["Flicker", "Petrify"],
            note: "Hard counter untuk Fanny, Lancelot, Ling, Harith, dan Joy—simpan Flicker + King's Calling untuk mematikan seluruh skill blink lawan.",
        },
    },
    "miya": {
        damageType: "physical",
        specialty: ["Stealth Purify", "Late Game Crit"],
        tags: ["burst-damage", "cc-immune", "anti-tank"],
        strongAgainstTags: ["tanky-frontline", "poke-range"],
        weakAgainstTags: ["dive-assassin", "burst-damage"],
        build: {
            label: "Late Game Split-Shot Crit",
            description: "Haas's Claws + Windtalker + Berserker's Fury + Malefic Gun menghasilkan AoE DPS tinggi di late game.",
            itemSlugs: ["swift-boots", "haas-claws", "windtalker", "berserkers-fury", "malefic-gun", "wind-of-nature"],
            situationalSlugs: ["sea-halberd", "demon-hunter-sword", "rose-gold-meteor"],
        },
        emblem: {
            mainEmblem: "Custom Marksman Emblem",
            talents: ["Fatal", "Weapon Master", "Weakness Finder"],
            battleSpells: ["Inspire", "Flicker"],
            note: "Hidden Moonlight langsung menghapus seluruh CC (kecuali Suppress) sekaligus mengisi penuh stack pasif untuk flank kejutan.",
        },
    },
    "nana": {
        damageType: "magic",
        specialty: ["AoE Morph CC", "Cheat Death"],
        tags: ["heavy-cc", "burst-damage", "poke-range"],
        strongAgainstTags: ["dive-assassin", "high-mobility", "tanky-frontline"],
        weakAgainstTags: ["poke-range", "cc-immune"],
        build: {
            label: "Molina Burst & Zone",
            description: "Lightning Truncheon + Holy Crystal + Divine Glaive untuk menghukum musuh yang terkena Molina Smooch area.",
            itemSlugs: ["arcane-boots", "enchanted-talisman", "glowing-wand", "lightning-truncheon", "holy-crystal", "divine-glaive"],
            situationalSlugs: ["blood-wings", "winter-crown", "wishing-lantern"],
        },
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Rupture", "Bargain Hunter", "Lethal Ignition"],
            battleSpells: ["Flameshot", "Flicker", "Sprint"],
            note: "Letakkan Molina di jalur masuk objektif untuk memutus inisiasi, lalu segera timpakan Molina Blitz saat target berubah wujud.",
        },
    },
    "natalia": {
        damageType: "physical",
        specialty: ["Conceal Ambush", "Silence"],
        tags: ["dive-assassin", "burst-damage", "high-mobility"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["tanky-frontline", "heavy-cc"],
        build: {
            label: "Crit Conceal Assassin",
            description: "Heptaseas + Berserker's Fury + Sky Piercer + Malefic Roar memaksimalkan damage kritis dari belakang musuh.",
            itemSlugs: ["rapid-boots", "blade-of-the-heptaseas", "sky-piercer", "berserkers-fury", "malefic-roar", "blade-of-despair"],
            situationalSlugs: ["sea-halberd", "rose-gold-meteor", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Fatal", "Master Assassin", "Lethal Ignition"],
            battleSpells: ["Execute", "Retribution", "Sprint"],
            note: "Gunakan S2 Smoke Bomb untuk kebal Basic Attack saat duel melawan Marksman dan prioritaskan target tanpa tank pengawal.",
        },
    },
    "natan": {
        damageType: "magic",
        specialty: ["Magic Marksman", "Reverse Clone DPS"],
        tags: ["burst-damage", "anti-tank", "poke-range"],
        strongAgainstTags: ["tanky-frontline", "sustain-regen"],
        weakAgainstTags: ["dive-assassin", "heavy-cc"],
        build: {
            label: "Patch 2.2.38 Magic Crit / On-Hit",
            description: "Feather of Heaven + Starlium Scythe + Holy Crystal + Divine Glaive melelehkan tank ber-Physical Defense tinggi.",
            itemSlugs: ["arcane-boots", "feather-of-heaven", "starlium-scythe", "holy-crystal", "divine-glaive", "wind-of-nature"],
            situationalSlugs: ["radiant-armor", "concentrated-energy", "blood-wings"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Swift", "Weapon Master", "Lethal Ignition"],
            battleSpells: ["Flicker", "Purify", "Inspire"],
            note: "Tempatkan klon Entropy? di sudut aman untuk menggandakan tembakan sekaligus tombol teleportasi keluar dari dive musuh.",
        },
    },
    "nolan": {
        damageType: "physical",
        specialty: ["Rift Burst", "Fast Clear"],
        tags: ["dive-assassin", "high-mobility", "burst-damage"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["anti-dash", "heavy-cc", "tanky-frontline"],
        build: {
            label: "Patch 2.2.38 Rift Penetration",
            description: "Heptaseas + Hunter Strike + Sky Piercer + Malefic Roar menjaga tempo farming dan burst cepat pasca-penyesuaian 2.2.38.",
            itemSlugs: ["tough-boots", "blade-of-the-heptaseas", "hunter-strike", "sky-piercer", "malefic-roar", "blade-of-despair"],
            situationalSlugs: ["rose-gold-meteor", "sea-halberd", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Rupture", "Seasoned Hunter", "Lethal Ignition"],
            battleSpells: ["Retribution"],
            note: "Silangkan retakan S1 dan S2 untuk memicu tarikan ledakan berturut-turut; Buff Ungu sangat krusial bagi manajemen Energy Nolan.",
        },
    },
    "odette": {
        damageType: "magic",
        specialty: ["Massive AoE Burst", "Zone Denial"],
        tags: ["burst-damage", "heavy-cc", "poke-range"],
        strongAgainstTags: ["tanky-frontline", "sustain-regen", "poke-range"],
        weakAgainstTags: ["heavy-cc", "dive-assassin"],
        build: {
            label: "Swan Song AoE Burst",
            description: "Sky Piercer + Glowing Wand + Holy Crystal + Winter Crown memaksimalkan damage area luas di tengah teamfight.",
            itemSlugs: ["arcane-boots", "glowing-wand", "sky-piercer", "holy-crystal", "divine-glaive", "winter-crown"],
            situationalSlugs: ["blood-wings", "wishing-lantern", "fleeting-time"],
        },
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Rupture", "Weapon Master", "Lethal Ignition"],
            battleSpells: ["Flicker"],
            note: "Tunggu skill CC pemutus lawan terpakai sebelum membuka Swan Song, dan aktifkan Winter Crown jika musuh memfokuskan burst.",
        },
    },
    "rafaela": {
        damageType: "magic",
        specialty: ["Speed & Slow Immune", "Revive Support"],
        tags: ["shield-heal", "high-mobility", "sustain-regen"],
        strongAgainstTags: ["poke-range", "dive-assassin"],
        weakAgainstTags: ["burst-damage", "heavy-cc"],
        build: {
            label: "Holy Healing Utility Roam",
            description: "Enchanted Talisman + Flask of the Oasis + Dominance Ice memberi spam Movement Speed, buka semak S1, dan sustain tim.",
            itemSlugs: ["magic-shoes", "enchanted-talisman", "flask-of-the-oasis", "dominance-ice", "valkyries-shield", "immortality"],
            situationalSlugs: ["glowing-wand", "antique-cuirass", "oracle"],
        },
        emblem: {
            mainEmblem: "Custom Support Emblem",
            talents: ["Agility", "Pull Yourself Together", "Focusing Mark"],
            battleSpells: ["Flicker", "Purify", "Revitalize"],
            note: "Gunakan S1 Light of Retribution untuk mengecek semak tanpa risiko dan S2 Holy Healing untuk menghapus efek slow lawan.",
        },
    },
    "ruby": {
        damageType: "physical",
        specialty: ["Spell Vamp Queen", "Chain CC"],
        tags: ["sustain-regen", "heavy-cc", "tanky-frontline"],
        strongAgainstTags: ["dive-assassin", "high-mobility", "tanky-frontline"],
        weakAgainstTags: ["anti-tank", "poke-range"],
        build: {
            label: "Patch 2.2.38 Spell Vamp Frontline",
            description: "Buff besar 2.2.38 (CD Ult turun ke 36-24 dtk & S2 naik): War Axe + Queen's Wings + Oracle membuat Ruby tak tergoyahkan.",
            itemSlugs: ["tough-boots", "war-axe", "queens-wings", "oracle", "dominance-ice", "immortality"],
            situationalSlugs: ["bruteforce-breastplate", "antique-cuirass", "sea-halberd"],
        },
        emblem: {
            mainEmblem: "Custom Fighter Emblem",
            talents: ["Inspire", "Festival of Blood", "Brave Smite"],
            battleSpells: ["Flicker", "Vengeance"],
            note: "Gunakan dash pasif ke belakang setelah tiap skill untuk menjaga stack Hybrid Defense, dan simpan kombo Ult + Flicker untuk menarik backline.",
        },
    },
    "saber": {
        damageType: "physical",
        specialty: ["Single-Target Lock", "Anti-Assassin"],
        tags: ["dive-assassin", "burst-damage", "heavy-cc"],
        strongAgainstTags: ["high-mobility", "dive-assassin", "poke-range"],
        weakAgainstTags: ["tanky-frontline", "cc-immune"],
        build: {
            label: "One-Combo Lock Assassin",
            description: "Heptaseas + Hunter Strike + Sky Piercer + Malefic Roar menjamin eliminasi instan terhadap Assassin lincah dan Mage/MM.",
            itemSlugs: ["tough-boots", "blade-of-the-heptaseas", "hunter-strike", "sky-piercer", "malefic-roar", "blade-of-despair"],
            situationalSlugs: ["sea-halberd", "rose-gold-meteor", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Rupture", "Master Assassin", "Lethal Ignition"],
            battleSpells: ["Retribution", "Execute", "Flicker"],
            note: "Selalu aktifkan S1 Orbiting Swords sebelum mengunci target dengan Triple Sweep agar pengurangan Physical Defense pasif maksimal.",
        },
    },
    "silvanna": {
        damageType: "magic",
        specialty: ["Duel Cage", "Magic Lifesteal"],
        tags: ["heavy-cc", "burst-damage", "sustain-regen"],
        strongAgainstTags: ["high-mobility", "poke-range", "burst-damage"],
        weakAgainstTags: ["heavy-cc", "cc-immune"],
        build: {
            label: "Patch 2.2.38 Magic Bruiser Cage",
            description: "Feather of Heaven + Genius Wand + Concentrated Energy memaksimalkan DPS Spiral Strangling di dalam Imperial Justice.",
            itemSlugs: ["tough-boots", "genius-wand", "feather-of-heaven", "concentrated-energy", "winter-crown", "divine-glaive"],
            situationalSlugs: ["glowing-wand", "holy-crystal", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Rupture", "Wilderness Blessing", "Lethal Ignition"],
            battleSpells: ["Vengeance", "Purify", "Flicker"],
            note: "Purify atau Vengeance mencegah S2 Spiral Strangling terputus saat mengunci carry lawan di dalam arena Ultimate.",
        },
    },
    "sun": {
        damageType: "physical",
        specialty: ["Split Push Clones", "Armor Shred"],
        tags: ["anti-tank", "sustain-regen", "high-mobility"],
        strongAgainstTags: ["tanky-frontline", "poke-range"],
        weakAgainstTags: ["burst-damage", "sustain-regen", "heavy-cc"],
        build: {
            label: "Patch 2.2.38 Clone Shredder",
            description: "Corrosion + DHS + Golden Staff + Sea Halberd menghancurkan tank, Lord, dan turret dalam hitungan detik.",
            itemSlugs: ["tough-boots", "corrosion-scythe", "demon-hunter-sword", "golden-staff", "sea-halberd", "great-dragon-spear"],
            situationalSlugs: ["malefic-roar", "thunder-belt", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Swift", "Tenacity", "Weakness Finder"],
            battleSpells: ["Petrify", "Arrival", "Retribution"],
            note: "Bermain aman di early game agar klon tidak memberi Gold/EXP gratis; gunakan i-frame Clone Techniques untuk menghindari skill kunci.",
        },
    },
    "thamuz": {
        damageType: "true",
        specialty: ["True Damage Duelist", "Extreme Sustain"],
        tags: ["sustain-regen", "anti-tank", "tanky-frontline"],
        strongAgainstTags: ["tanky-frontline", "sustain-regen", "dive-assassin"],
        weakAgainstTags: ["poke-range", "heavy-cc", "high-mobility"],
        build: {
            label: "Patch 2.2.38 Cauterant Bruiser",
            description: "Corrosion Scythe + War Axe + Oracle + Vengeance membuat Thamuz nyaris tak terkalahkan dalam duel 1v1 maupun 1v2.",
            itemSlugs: ["tough-boots", "corrosion-scythe", "war-axe", "oracle", "dominance-ice", "immortality"],
            situationalSlugs: ["valkyries-shield", "antique-cuirass", "demon-hunter-sword"],
        },
        emblem: {
            mainEmblem: "Custom Fighter Emblem",
            talents: ["Swift", "Festival of Blood", "Brave Smite"],
            battleSpells: ["Vengeance", "Retribution", "Flicker"],
            note: "Lempar dan tarik sabit S1 terus-menerus untuk memicu True Damage pasif serta menjaga kecepatan gerak mengejar lawan.",
        },
    },
    "vale": {
        damageType: "magic",
        specialty: ["AoE Knock-Up Burst", "Fast Roam"],
        tags: ["burst-damage", "heavy-cc", "high-mobility"],
        strongAgainstTags: ["poke-range", "tanky-frontline"],
        weakAgainstTags: ["dive-assassin", "cc-immune"],
        build: {
            label: "Windstorm One-Shot Burst",
            description: "Sky Piercer + Lightning Truncheon + Holy Crystal + Divine Glaive untuk ledakan area saat musuh tertarik ke Windstorm.",
            itemSlugs: ["arcane-boots", "sky-piercer", "glowing-wand", "lightning-truncheon", "holy-crystal", "divine-glaive"],
            situationalSlugs: ["blood-wings", "winter-crown", "wishing-lantern"],
        },
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Agility", "Wilderness Blessing", "Lethal Ignition"],
            battleSpells: ["Flicker", "Sprint", "Flameshot"],
            note: "Manfaatkan stack Movement Speed pasif Windtalk untuk rotasi cepat ke sidelane dan selalu tunggu musuh berkumpul sebelum membuka kombo.",
        },
    },
    "valir": {
        damageType: "magic",
        specialty: ["Anti-Dive Pushback", "Built-in Purify"],
        tags: ["poke-range", "cc-immune", "heavy-cc"],
        strongAgainstTags: ["tanky-frontline", "dive-assassin", "heavy-cc"],
        weakAgainstTags: ["high-mobility", "poke-range"],
        build: {
            label: "Anti-Frontline Burn & Slow",
            description: "Ice Queen Wand + Glowing Wand + item defensif membuat Fighter & Tank musuh mustahil mendekat.",
            itemSlugs: ["tough-boots", "ice-queen-wand", "glowing-wand", "wishing-lantern", "dominance-ice", "immortality"],
            situationalSlugs: ["valkyries-shield", "winter-crown", "divine-glaive"],
        },
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Agility", "Wilderness Blessing", "Impure Rage"],
            battleSpells: ["Flicker", "Sprint"],
            note: "Simpan Ultimate Vengeance Flame sebagai Purify gratis saat terkena inisiasi Tank, lalu dorong balik seluruh frontline dengan S2.",
        },
    },
    "vexana": {
        damageType: "magic",
        specialty: ["Lord Summon", "Wave Clear & CC"],
        tags: ["heavy-cc", "burst-damage", "poke-range"],
        strongAgainstTags: ["tanky-frontline", "sustain-regen", "dive-assassin"],
        weakAgainstTags: ["dive-assassin", "high-mobility"],
        build: {
            label: "Eternal Guard Control Mage",
            description: "Enchanted Talisman + Glowing Wand + Wishing Lantern mempercepat spam kombo Terrify + Lord mini untuk kontes objektif.",
            itemSlugs: ["magic-shoes", "enchanted-talisman", "glowing-wand", "wishing-lantern", "divine-glaive", "blood-wings"],
            situationalSlugs: ["winter-crown", "holy-crystal", "fleeting-time"],
        },
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Inspire", "Bargain Hunter", "Lethal Ignition"],
            battleSpells: ["Flicker", "Sprint"],
            note: "Jatuhkan Eternal Guard tepat di tengah kontes Turtle/Lord untuk airborne area sekaligus tambahan badan penahan serangan.",
        },
    },
    "yin": {
        damageType: "physical",
        specialty: ["1v1 Domain Kidnap", "Burst Fighter"],
        tags: ["dive-assassin", "burst-damage", "heavy-cc"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["tanky-frontline", "cc-immune", "heavy-cc"],
        build: {
            label: "My Turn Burst Kidnapper",
            description: "Hunter Strike + Sky Piercer + Malefic Roar memastikan target langsung tumbang dalam 1 rotasi Lieh di dalam domain.",
            itemSlugs: ["tough-boots", "hunter-strike", "sky-piercer", "blade-of-the-heptaseas", "malefic-roar", "blade-of-despair"],
            situationalSlugs: ["sea-halberd", "rose-gold-meteor", "immortality"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Rupture", "Master Assassin", "Lethal Ignition"],
            battleSpells: ["Retribution", "Petrify", "Execute"],
            note: "Hindari menarik target yang masih memegang Winter Crown, Wind of Nature, atau Purify; incar Jungler lawan saat kontes Lord.",
        },
    },
    "yve": {
        damageType: "magic",
        specialty: ["Extreme Slow Zone", "Teamfight Control"],
        tags: ["poke-range", "heavy-cc", "anti-tank"],
        strongAgainstTags: ["tanky-frontline", "sustain-regen"],
        weakAgainstTags: ["dive-assassin", "high-mobility"],
        build: {
            label: "Real World Manipulation Zone",
            description: "Enchanted Talisman + Ice Queen Wand + Glowing Wand + Wishing Lantern melumpuhkan pergerakan tim musuh di area objektif.",
            itemSlugs: ["magic-shoes", "enchanted-talisman", "ice-queen-wand", "glowing-wand", "wishing-lantern", "divine-glaive"],
            situationalSlugs: ["winter-crown", "blood-wings", "holy-crystal"],
        },
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Agility", "Bargain Hunter", "Impure Rage"],
            battleSpells: ["Sprint", "Purify", "Flicker"],
            note: "Buka kotak Ultimate di belakang tembok atau tepat setelah diver lawan terlihat agar Real World Manipulation tidak terganggu.",
        },
    },
    "zetian": {
        damageType: "magic",
        specialty: ["Global Vision & Stun", "Anti-Dive Shield"],
        tags: ["poke-range", "heavy-cc", "shield-heal"],
        strongAgainstTags: ["dive-assassin", "poke-range", "high-mobility"],
        weakAgainstTags: ["tanky-frontline", "cc-immune"],
        build: {
            label: "Global Utility & Magic Burn",
            description: "CDR maksimal + Glowing Wand + Wishing Lantern untuk spam poke dan mempercepat Global Ultimate pengungkap seluruh peta.",
            itemSlugs: ["magic-shoes", "enchanted-talisman", "glowing-wand", "wishing-lantern", "divine-glaive", "blood-wings"],
            situationalSlugs: ["winter-crown", "fleeting-time", "holy-crystal"],
        },
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Inspire", "Bargain Hunter", "Impure Rage"],
            battleSpells: ["Flicker", "Sprint", "Purify"],
            note: "Gunakan Ultimate sebelum kontes Lord untuk mengungkap seluruh musuh di semak sekaligus memutus posisi backline lawan.",
        },
    },
    "zilong": {
        damageType: "physical",
        specialty: ["Split Push", "Single-Target Chase"],
        tags: ["high-mobility", "burst-damage", "dive-assassin"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["tanky-frontline", "heavy-cc"],
        build: {
            label: "Patch 2.2.38 Crit Assassin Split",
            description: "Windtalker + Berserker's Fury + Haas's Claws + Malefic Roar memaksimalkan burst Spear Flip & split push cepat.",
            itemSlugs: ["rapid-boots", "windtalker", "haas-claws", "berserkers-fury", "great-dragon-spear", "malefic-roar"],
            situationalSlugs: ["blade-of-despair", "sea-halberd", "rose-gold-meteor"],
        },
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Fatal", "Weapon Master", "Lethal Ignition"],
            battleSpells: ["Inspire", "Flicker", "Arrival"],
            note: "Jangan membuka war di depan; tunggu skill CC musuh habis lalu flank carry lawan dari belakang atau paksa split push saat Lord.",
        },
    },
};
