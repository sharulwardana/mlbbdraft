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

const HEALER_SUPPORT_CONFIG: HeroArchetypeConfig = {
    damageType: "magic",
    specialty: ["Team Heal", "Utility"],
    tags: ["shield-heal", "sustain-regen"],
    strongAgainstTags: ["poke-range", "burst-damage"],
    weakAgainstTags: ["dive-assassin", "heavy-cc"],
    build: {
        label: "Enchanter Heal & Shield (Favor)",
        description:
            "Flask of the Oasis + 40% CDR untuk memastikan heal dan shield selalu aktif saat war.",
        itemSlugs: [
            "magic-shoes",
            "flask-of-the-oasis",
            "enchanted-talisman",
            "fleeting-time",
            "dominance-ice",
            "immortality",
        ],
        situationalSlugs: ["oracle", "valkyries-shield", "winter-crown"],
    },
    emblem: {
        mainEmblem: "Custom Support Emblem",
        talents: ["Agility", "Pull Yourself Together", "Focusing Mark"],
        battleSpells: ["Revitalize", "Flicker", "Purify"],
        note: "Gunakan Roaming Blessing Favor atau Encourage dan jaga posisi di belakang carry utama.",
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
        tags: ["poke-range", "heavy-cc", "burst-damage"],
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
    atlas: SETTER_TANK_CONFIG,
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
    gusion: MAGIC_ASSASSIN_CONFIG,
    karina: MAGIC_ASSASSIN_CONFIG,
    aamon: MAGIC_ASSASSIN_CONFIG,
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
    julian: MAGIC_BRUISER_CONFIG,
    guinevere: MAGIC_BRUISER_CONFIG,
    silvanna: MAGIC_BRUISER_CONFIG,
    esmeralda: MAGIC_BRUISER_CONFIG,
    alice: MAGIC_BRUISER_CONFIG,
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
    miya: CRIT_MARKSMAN_CONFIG,
    layla: CRIT_MARKSMAN_CONFIG,
    bruno: CRIT_MARKSMAN_CONFIG,
    irithel: CRIT_MARKSMAN_CONFIG,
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
    granger: CASTER_MARKSMAN_CONFIG,
    clint: CASTER_MARKSMAN_CONFIG,
    natan: MAGIC_MARKSMAN_CONFIG,
    kimmy: MAGIC_MARKSMAN_CONFIG,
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
    sun: ATK_SPEED_FIGHTER_CONFIG,
    argus: ATK_SPEED_FIGHTER_CONFIG,
    zilong: CRIT_MARKSMAN_CONFIG,

    // Sustain/CDR/Poke Mages
    yve: CDR_POKE_MAGE_CONFIG,
    lylia: CDR_POKE_MAGE_CONFIG,
    valir: CDR_POKE_MAGE_CONFIG,
    zetian: CDR_POKE_MAGE_CONFIG,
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
    angela: HEALER_SUPPORT_CONFIG,
    floryn: HEALER_SUPPORT_CONFIG,
    estes: HEALER_SUPPORT_CONFIG,
    rafaela: HEALER_SUPPORT_CONFIG,
    diggie: HEALER_SUPPORT_CONFIG,
    minotaur: SETTER_TANK_CONFIG,
    lolita: SETTER_TANK_CONFIG,
    carmilla: SETTER_TANK_CONFIG,
    belerick: SETTER_TANK_CONFIG,
    hylos: SETTER_TANK_CONFIG,
    gatotkaca: SETTER_TANK_CONFIG,
    kalea: SETTER_TANK_CONFIG,
    chip: SETTER_TANK_CONFIG,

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
};
