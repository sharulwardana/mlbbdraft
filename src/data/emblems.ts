import {
    BattleSpell,
    EmblemSet,
    EmblemTalent,
    LaneRole,
    RoleMeta,
} from "@/types/mlbb";

export const ROLE_META: Record<LaneRole, RoleMeta> = {
    gold: {
        id: "gold",
        label: "Gold Lane",
        shortLabel: "Gold",
        colorClass: "text-role-gold",
        bgClass: "bg-role-gold/15",
        borderClass: "border-role-gold/40",
        description: "Carry utama late game dengan DPS tinggi dan jarak aman.",
    },
    exp: {
        id: "exp",
        label: "EXP Lane",
        shortLabel: "EXP",
        colorClass: "text-role-exp",
        bgClass: "bg-role-exp/15",
        borderClass: "border-role-exp/40",
        description: "Frontliner, zoning objektif Turtle/Lord, dan pengacau backline musuh.",
    },
    mid: {
        id: "mid",
        label: "Mid Lane",
        shortLabel: "Mid",
        colorClass: "text-role-mid",
        bgClass: "bg-role-mid/15",
        borderClass: "border-role-mid/40",
        description: "Kontrol area, burst magic/CC, dan rotasi cepat bantu side lane.",
    },
    jungle: {
        id: "jungle",
        label: "Jungler",
        shortLabel: "Jungle",
        colorClass: "text-role-jungle",
        bgClass: "bg-role-jungle/15",
        borderClass: "border-role-jungle/40",
        description: "Pengendali tempo, eksekutor Turtle/Lord (Retribution), dan pick-off carry.",
    },
    roam: {
        id: "roam",
        label: "Roamer",
        shortLabel: "Roam",
        colorClass: "text-role-roam",
        bgClass: "bg-role-roam/15",
        borderClass: "border-role-roam/40",
        description: "Pembuka map (vision), inisiasi teamfight, atau pelindung carry tim.",
    },
};

export const ROLE_LIST: RoleMeta[] = [
    ROLE_META.gold,
    ROLE_META.exp,
    ROLE_META.mid,
    ROLE_META.jungle,
    ROLE_META.roam,
];

export const EMBLEM_SETS: EmblemSet[] = [
    {
        id: "assassin",
        name: "Custom Assassin Emblem",
        image: "/images/emblems/assassin.png",
        roleFocus: "Burst & Penetrasi (Jungle / Gold / Mid)",
        attributes: ["+14 Adaptive PEN", "+10 Adaptive ATK", "+3% Movement SPD"],
    },
    {
        id: "marksman",
        name: "Custom Marksman Emblem",
        image: "/images/emblems/marksman.png",
        roleFocus: "DPS & Attack Speed (Gold Lane)",
        attributes: ["+15% Attack Speed", "+16 Adaptive ATK", "+10% Adaptive PEN"],
    },
    {
        id: "mage",
        name: "Custom Mage Emblem",
        image: "/images/emblems/mage.png",
        roleFocus: "Magic Power & CDR (Mid / Gold Magic)",
        attributes: ["+30 Magic Power", "+5% CD Reduction", "+8 Magic PEN"],
    },
    {
        id: "fighter",
        name: "Custom Fighter Emblem",
        image: "/images/emblems/fighter.png",
        roleFocus: "Sustain & Spell Vamp (EXP Lane)",
        attributes: ["+10% Hybrid Lifesteal", "+16 Adaptive ATK", "+8 Hybrid DEF"],
    },
    {
        id: "tank",
        name: "Custom Tank Emblem",
        image: "/images/emblems/tank.png",
        roleFocus: "Durabilitas & HP (Roam / Tank Jungler)",
        attributes: ["+500 HP", "+10 Hybrid DEF", "+4 HP Regen"],
    },
    {
        id: "support",
        name: "Custom Support Emblem",
        image: "/images/emblems/support.png",
        roleFocus: "Heal, Shield & CDR (Roam Support)",
        attributes: ["+12% Healing Effect", "+10% CD Reduction", "+6% Movement SPD"],
    },
    {
        id: "common",
        name: "Basic Common Emblem",
        image: "/images/emblems/common.png",
        roleFocus: "Hybrid Regen Mana & HP (Spam Skill)",
        attributes: ["+12 Hybrid Regen", "+275 HP", "+22 Adaptive ATK"],
    },
];

export const EMBLEM_TALENTS: EmblemTalent[] = [
    // Tier 1
    {
        slug: "thrill",
        name: "Thrill",
        tier: 1,
        group: "Common",
        image: "/images/emblems/thrill.png",
        effect: "+16 Adaptive Attack sejak awal pertandingan.",
    },
    {
        slug: "swift",
        name: "Swift",
        tier: 1,
        group: "Marksman",
        image: "/images/emblems/swift.png",
        effect: "+10% Attack Speed ekstra.",
    },
    {
        slug: "vitality",
        name: "Vitality",
        tier: 1,
        group: "Tank",
        image: "/images/emblems/vitality.png",
        effect: "+225 Max HP tambahan untuk ketahanan early game.",
    },
    {
        slug: "rupture",
        name: "Rupture",
        tier: 1,
        group: "Assassin",
        image: "/images/emblems/rupture.png",
        effect: "+5 Adaptive Penetration (Physical & Magic).",
    },
    {
        slug: "inspire",
        name: "Inspire",
        tier: 1,
        group: "Mage",
        image: "/images/emblems/inspire.png",
        effect: "Meningkatkan Cooldown Reduction sebesar +5% dan Mana Regen sebesar +2.",
    },
    {
        slug: "firmness",
        name: "Firmness",
        tier: 1,
        group: "Fighter",
        image: "/images/emblems/firmness.png",
        effect: "Memperoleh +8 Physical Defense dan Magic Defense tambahan.",
    },
    {
        slug: "agility",
        name: "Agility",
        tier: 1,
        group: "Support",
        image: "/images/emblems/agility.png",
        effect: "+4% Movement Speed untuk rotasi cepat.",
    },
    {
        slug: "fatal",
        name: "Fatal",
        tier: 1,
        group: "Marksman",
        image: "/images/emblems/fatal.png",
        effect: "Memperoleh +5% Crit Chance dan +5% Crit Damage tambahan.",
    },

    // Tier 2
    {
        slug: "wilderness-blessing",
        name: "Wilderness Blessing",
        tier: 2,
        group: "Map Utility",
        image: "/images/emblems/wilderness-blessing.png",
        effect: "Movement Speed di area Jungle & River meningkat +10% (berkurang setengah saat kombat dengan Hero/Turtle/Lord).",
    },
    {
        slug: "seasoned-hunter",
        name: "Seasoned Hunter",
        tier: 2,
        group: "Jungle",
        image: "/images/emblems/seasoned-hunter.png",
        effect: "Damage terhadap Lord dan Turtle meningkat 15% (setengahnya ke creep biasa; tidak memengaruhi damage Retribution).",
    },
    {
        slug: "tenacity",
        name: "Tenacity",
        tier: 2,
        group: "Defense",
        image: "/images/emblems/tenacity.png",
        effect: "Saat HP di bawah 50%, Damage Reduction meningkat sebesar 5%.",
    },
    {
        slug: "master-assassin",
        name: "Master Assassin",
        tier: 2,
        group: "Assassin",
        image: "/images/emblems/master-assassin.png",
        effect: "Damage meningkat 7% jika hanya ada satu hero lawan di sekitar target.",
    },
    {
        slug: "bargain-hunter",
        name: "Bargain Hunter",
        tier: 2,
        group: "Economy",
        image: "/images/emblems/bargain-hunter.png",
        effect: "Item Equipment dapat dibeli dengan harga 95% dari harga normal.",
    },
    {
        slug: "festival-of-blood",
        name: "Festival of Blood",
        tier: 2,
        group: "Sustain",
        image: "/images/emblems/festival-of-blood.png",
        effect: "Memperoleh +6% Spell Vamp dasar. Setiap kill atau assist hero menambah +0.5% Spell Vamp hingga maks. 12 stack.",
    },
    {
        slug: "pull-yourself-together",
        name: "Pull Yourself Together",
        tier: 2,
        group: "Utility",
        image: "/images/emblems/pull-yourself-together.png",
        effect: "Mengurangi cooldown Battle Spell dan skill aktif equipment sebesar 12% di awal, ditambah +1% tiap kill/assist hingga 8 stack (maks. 20%).",
    },
    {
        slug: "weapon-master",
        name: "Weapon Master",
        tier: 2,
        group: "Scaling",
        image: "/images/emblems/weapon-master.png",
        effect: "Physical Attack dan Magic Power dari Equipment, Emblem, Talent, dan Skill meningkat sebesar +8%.",
    },

    // Tier 3 (Core Talents)
    {
        slug: "concussive-blast",
        name: "Concussive Blast",
        tier: 3,
        group: "Tank",
        image: "/images/emblems/concussive-blast.png",
        patchNote: "Adjust 2.2.23",
        effect:
            "[Patch 2.2.23] Setelah Basic Attack, meledakkan area sekitar untuk 100 (+8% Total HP) Magic Damage (CD: 15 dtk). Damage ke minion dikurangi 50% untuk mencegah Tank mendominasi EXP Lane.",
    },
    {
        slug: "war-cry",
        name: "War Cry",
        tier: 3,
        group: "Fighter / DPS",
        image: "/images/emblems/war-cry.png",
        effect:
            "Setiap 3 hit Basic Attack atau skill terpisah ke hero lawan, seluruh damage meningkat 8% selama 6 detik.",
    },
    {
        slug: "temporal-reign",
        name: "Temporal Reign",
        tier: 3,
        group: "Skill Spam",
        image: "/images/emblems/temporal-reign.png",
        effect:
            "Casting Ultimate berikutnya mempercepat sisa cooldown skill aktif lain sebesar 1.5x selama 4 detik, diperpanjang 2 detik tiap kill/assist (CD: 20 dtk).",
    },
    {
        slug: "impure-rage",
        name: "Impure Rage",
        tier: 3,
        group: "Mage / Poke",
        image: "/images/emblems/impure-rage.png",
        effect:
            "Skill memicu 4% Max HP target sebagai Adaptive Damage tambahan dan memulihkan Mana/Energi (CD: 5 dtk).",
    },
    {
        slug: "quantum-charge",
        name: "Quantum Charge",
        tier: 3,
        group: "Marksman / Kite",
        image: "/images/emblems/quantum-charge.png",
        effect:
            "Basic Attack memberi +30% Movement Speed selama 1.5 detik serta memulihkan HP (CD: 10 dtk).",
    },
    {
        slug: "killing-spree",
        name: "Killing Spree",
        tier: 3,
        group: "Assassin",
        image: "/images/emblems/killing-spree.png",
        effect:
            "Saat memberi damage ke hero musuh di bawah 30% HP, langsung memulihkan 15% HP yang hilang dan +20% Movement Speed selama 3 detik (CD: 30 dtk, langsung reset saat kill).",
    },
    {
        slug: "lethal-ignition",
        name: "Lethal Ignition",
        tier: 3,
        group: "Burst",
        image: "/images/emblems/lethal-ignition.png",
        effect:
            "Memberikan multi-hit damage (>7% Max HP lawan 3x dalam 5 detik) membakar target untuk Adaptive Damage ekstra.",
    },
    {
        slug: "brave-smite",
        name: "Brave Smite",
        tier: 3,
        group: "Sustain",
        image: "/images/emblems/brave-smite.png",
        effect:
            "Memberikan skill damage ke hero lawan memulihkan 5% Max HP (CD: 6 dtk).",
    },
    {
        slug: "focusing-mark",
        name: "Focusing Mark",
        tier: 3,
        group: "Support",
        image: "/images/emblems/focusing-mark.png",
        effect:
            "Setelah memberi damage ke hero lawan, damage rekan tim ke target tersebut naik 6% dan memperoleh +10% Movement Speed selama 3 detik (CD: 4 dtk).",
    },
    {
        slug: "weakness-finder",
        name: "Weakness Finder",
        tier: 3,
        group: "Marksman",
        image: "/images/emblems/weakness-finder.png",
        effect:
            "Basic Attack memperlambat Movement Speed target 50% dan Attack Speed 30% selama 1 detik (CD: 10 dtk; tiap Basic Attack mengurangi CD 1 dtk, min. 3 dtk).",
    },
];

export const TALENT_MAP: Record<string, EmblemTalent> = Object.fromEntries(
    EMBLEM_TALENTS.map((t) => [t.name.toLowerCase(), t])
);

export const BATTLE_SPELLS: Record<string, BattleSpell> = {
    Purify: {
        id: "Purify",
        name: "Purify",
        image: "/images/spells/purify.png",
        cooldown: "90 dtk",
        usage: "Menghapus semua efek CC (kecuali Suppress & Momen Beku) + kebal CC 1,2 detik.",
    },
    Flicker: {
        id: "Flicker",
        name: "Flicker",
        image: "/images/spells/flicker.png",
        cooldown: "120 dtk",
        usage: "Blink instan untuk kabur, reposition, atau combo Ultimate.",
    },
    Sprint: {
        id: "Sprint",
        name: "Sprint",
        image: "/images/spells/sprint.png",
        cooldown: "75 dtk",
        patchNote: "Buff 2.2.23",
        usage: "[Buff 2.2.23: CD 100→75 dtk] Kebal efek slow + bonus kecepatan gerak tinggi untuk kiting/chase.",
    },
    Vengeance: {
        id: "Vengeance",
        name: "Vengeance",
        image: "/images/spells/vengeance.png",
        cooldown: "75 dtk",
        usage: "Mengurangi damage diterima 35% selama 3 detik dan memantulkan 25% damage (sebelum reduksi) sebagai Magic Damage.",
    },
    Retribution: {
        id: "Retribution",
        name: "Retribution",
        image: "/images/spells/retribution.png",
        cooldown: "35 dtk",
        usage: "Wajib untuk Jungler mengamankan Buff, Turtle, dan Lord.",
    },
    Aegis: {
        id: "Aegis",
        name: "Aegis",
        image: "/images/spells/aegis.png",
        cooldown: "75 dtk",
        usage: "Memberi Shield instan untuk menang trade early atau selamat dari burst.",
    },
    Inspire: {
        id: "Inspire",
        name: "Inspire",
        image: "/images/spells/inspire.png",
        cooldown: "75 dtk",
        usage: "Meningkatkan Attack Speed drastis + menembus Physical Defense + heal per hit.",
    },
    Petrify: {
        id: "Petrify",
        name: "Petrify",
        image: "/images/spells/petrify.png",
        cooldown: "75 dtk",
        usage: "Stun area sekitar 0,8 detik untuk mengunci target saat kombo dive.",
    },
    Execute: {
        id: "Execute",
        name: "Execute",
        image: "/images/spells/execute.png",
        cooldown: "90 dtk",
        usage: "True Damage eksekusi target sekarat (mengabaikan shield); CD terpangkas jika target tereliminasi.",
    },
    Flameshot: {
        id: "Flameshot",
        name: "Flameshot",
        image: "/images/spells/flameshot.png",
        cooldown: "50 dtk",
        usage: "Tembakan Magic jarak jauh + knockback musuh yang mendekat ke Mage.",
    },
    Revitalize: {
        id: "Revitalize",
        name: "Revitalize",
        image: "/images/spells/revitalize.png",
        cooldown: "100 dtk",
        usage: "Memanggil Healing Spring yang memulihkan HP seluruh tim & memperkuat efek heal.",
    },
    Arrival: {
        id: "Arrival",
        name: "Arrival",
        image: "/images/spells/arrival.png",
        cooldown: "75 dtk",
        usage: "Teleportasi jarak jauh ke Turret atau minion sekutu untuk split-push dan teamfight.",
    },
};
