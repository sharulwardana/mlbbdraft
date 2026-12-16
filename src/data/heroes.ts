import officialSyncRaw from "@/data/official-sync.json";
import { HERO_ROSTER, HeroRosterEntry } from "@/data/hero-roster";
import {
    HERO_ARCHETYPE_OVERRIDES,
    PATCH_2223_HERO_META,
} from "@/data/hero-builds-2223";
import {
    DamageType,
    Hero,
    HeroBuild,
    HeroClass,
    HeroDurationPoint,
    HeroEmblemSetup,
    HeroSkill,
    HeroSynergyRef,
    LaneRole,
    PlaystyleTag,
    TierRank,
} from "@/types/mlbb";

type HeroDetailOverride = Omit<
    Hero,
    "id" | "slug" | "name" | "classes" | "roles" | "releaseYear" | "dataStatus"
>;

const ROLE_ACCENT: Record<LaneRole, string> = {
    gold: "#f5b942",
    exp: "#f97316",
    mid: "#38bdf8",
    jungle: "#a855f7",
    roam: "#2dd4bf",
};

const TIER_BASE_STATS: Record<
    TierRank,
    { wr: number; pr: number; br: number }
> = {
    "S+": { wr: 54.0, pr: 2.8, br: 48.0 },
    S: { wr: 52.1, pr: 2.2, br: 16.5 },
    A: { wr: 50.6, pr: 1.5, br: 5.2 },
    B: { wr: 49.2, pr: 0.9, br: 1.4 },
    C: { wr: 47.8, pr: 0.5, br: 0.4 },
};

// Profil detail lengkap (nanti terus ditambah per batch sesuai patch terbaru)
const DETAILED_HERO_OVERRIDES: Record<string, HeroDetailOverride> = {
    harith: {
        title: "Time Traveler",
        specialty: ["Chase", "Magic DPS", "Shield"],
        damageType: "magic",
        tier: "S+",
        difficulty: 2,
        accentColor: "#f5b942",
        stats: {
            winRate: 54.8,
            pickRate: 2.9,
            banRate: 58.4,
            mustBanReason:
                "Mobilitas dash nyaris tanpa cooldown di dalam Zaman Force + shield tebal susah ditumbangkan di Gold Lane.",
        },
        tags: ["high-mobility", "shield-heal", "sustain-regen", "burst-damage"],
        strongAgainstTags: ["dive-assassin", "burst-damage", "poke-range"],
        weakAgainstTags: ["anti-dash", "heavy-cc"],
        skills: [
            {
                slot: "Passive",
                name: "Key Insight",
                usage:
                    "Memberikan Hybrid Lifesteal tambahan berdasarkan jumlah hero musuh di sekitar.",
                tip: "Jangan ragu trade di dalam Zaman Force selama ada minion/musuh untuk memicu lifesteal & shield.",
            },
            {
                slot: "Skill 1",
                name: "Synchro Fission",
                usage:
                    "Poke jarak menengah dengan ledakan Magic Damage besar di titik temu bayangan.",
                tip: "Pakai untuk clear wave cepat atau zoning Gold Laner musuh sejak level 1.",
            },
            {
                slot: "Skill 2",
                name: "Chrono Dash",
                usage:
                    "Dash cepat menghasilkan Shield tebal + Basic Attack berikutnya diperkuat dan mengurangi CD Skill 2.",
                tip: "Selalu tekan Basic Attack setelah dash sebelum dash lagi agar cooldown langsung terpotong.",
            },
            {
                slot: "Ultimate",
                name: "Zaman Force",
                usage:
                    "Membuka zona ruang waktu yang membuat Skill 2 hampir tanpa cooldown selama Harith di dalamnya.",
                tip: "Aktifkan setelah musuh memakai skill kabur/CC utama agar mereka tidak bisa keluar dari area.",
            },
        ],
        counters: {
            strongAgainst: [
                {
                    heroSlug: "brody",
                    reason: "Shield & dash Harith mematahkan burst dan jarak serang Brody.",
                },
                {
                    heroSlug: "hayabusa",
                    reason:
                        "Shield tebal + mobilitas tinggi membuat combo Hayabusa sering gagal kill.",
                },
            ],
            weakAgainst: [
                {
                    heroSlug: "phoveus",
                    reason:
                        "Setiap Chrono Dash memicu pasif & cooldown Ultimate Phoveus.",
                },
                {
                    heroSlug: "khufra",
                    reason:
                        "Bouncing Ball Khufra langsung menggagalkan dash Harith di tengah war.",
                },
            ],
        },
        builds: [
            {
                label: "Core DPS Shield (Standard)",
                description:
                    "Kombinasi CDR maksimal agar dash tanpa jeda saat Zaman Force aktif.",
                itemSlugs: [
                    "magic-shoes",
                    "starlium-scythe",
                    "feather-of-heaven",
                    "holy-crystal",
                    "concentrated-energy",
                    "blood-wings",
                ],
                situationalSlugs: ["divine-glaive", "winter-crown", "glowing-wand"],
            },
        ],
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Inspire", "Bargain Hunter", "Impure Rage"],
            battleSpells: ["Purify", "Flicker", "Vengeance"],
            note: "Wajib Purify jika musuh punya lock CC seperti Tigreal atau Khufra.",
        },
    },
    claude: {
        title: "Master Thief",
        specialty: ["Anti-Tank", "High Mobility", "Teamfight"],
        damageType: "physical",
        tier: "S",
        difficulty: 3,
        accentColor: "#f59e0b",
        stats: { winRate: 52.3, pickRate: 2.4, banRate: 14.2 },
        tags: ["high-mobility", "anti-tank"],
        strongAgainstTags: ["tanky-frontline", "dive-assassin", "sustain-regen"],
        weakAgainstTags: ["heavy-cc", "burst-damage", "anti-dash"],
        skills: [
            {
                slot: "Passive",
                name: "Battle Side-by-side",
                usage:
                    "Dexter ikut menembak setiap Basic Attack Claude (memicu efek DHS dua kali lipat).",
                tip: "Power spike utama Claude dimulai begitu Demon Hunter Sword jadi.",
            },
            {
                slot: "Skill 1",
                name: "Art of Thievery",
                usage:
                    "Mencuri Attack Speed & Movement Speed musuh hingga 5 stack.",
                tip: "Selalu jaga 5 stack lewat jungle creep atau minion sebelum masuk war.",
            },
            {
                slot: "Skill 2",
                name: "Battle Mirror Image",
                usage:
                    "Melempar hologram Dexter dan bisa berpindah posisi bolak-balik dalam sekejap.",
                tip: "Taruh bayangan di posisi aman/belakang tembok sebelum Blazing Duet agar bisa langsung kabur.",
            },
            {
                slot: "Ultimate",
                name: "Blazing Duet",
                usage:
                    "Menembak cepat ke seluruh musuh di sekitar (efek on-hit DHS & Golden Staff aktif).",
                tip: "Jangan masuk pertama; tunggu skill CC berat musuh seperti Tigreal/Khufra keluar dulu.",
            },
        ],
        counters: {
            strongAgainst: [
                {
                    heroSlug: "fredrinn",
                    reason:
                        "Combo DHS + Golden Staff menghancurkan HP tebal Fredrinn dengan cepat.",
                },
                {
                    heroSlug: "terizla",
                    reason:
                        "Mobilitas Skill 2 Claude mudah menghindari semua skill lambat Terizla.",
                },
            ],
            weakAgainst: [
                {
                    heroSlug: "brody",
                    reason: "Kalah telak di fase laning early sebelum DHS jadi.",
                },
                {
                    heroSlug: "khufra",
                    reason: "Bouncing Ball menghentikan teleportasi Skill 2 Claude.",
                },
            ],
        },
        builds: [
            {
                label: "Trinity Tank Shredder",
                description:
                    "Build wajib untuk mencairkan komposisi 2 Tank atau Fighter tebal.",
                itemSlugs: [
                    "tough-boots",
                    "demon-hunter-sword",
                    "golden-staff",
                    "corrosion-scythe",
                    "malefic-gun",
                    "wind-of-nature",
                ],
                situationalSlugs: ["sea-halberd", "valkyries-shield", "immortality"],
            },
        ],
        emblem: {
            mainEmblem: "Custom Marksman Emblem",
            talents: ["Swift", "Tenacity", "Quantum Charge"],
            battleSpells: ["Purify", "Vengeance", "Sprint"],
            note: "Pilih Vengeance jika musuh full burst fisik; pilih Purify bila banyak CC.",
        },
    },
    brody: {
        title: "The Lone Star",
        specialty: ["Lane Bully", "Burst", "Anti-Squishy"],
        damageType: "physical",
        tier: "S",
        difficulty: 1,
        accentColor: "#d97706",
        stats: { winRate: 51.9, pickRate: 2.1, banRate: 8.5 },
        tags: ["burst-damage", "poke-range"],
        strongAgainstTags: ["dive-assassin", "burst-damage"],
        weakAgainstTags: ["high-mobility", "tanky-frontline"],
        skills: [
            {
                slot: "Passive",
                name: "Abyss Corrosion",
                usage:
                    "Basic Attack lambat tapi damage raksasa, bisa berjalan saat mengayun, meninggalkan Abyss Mark.",
                tip: "Manfaatkan gerak saat basic attack untuk menjaga jarak aman dari Fighter musuh.",
            },
            {
                slot: "Skill 1",
                name: "Abyss Impact",
                usage:
                    "Gelombang lurus menembus minion; makin banyak target ditembus, makin sakit damage & mark-nya.",
                tip: "Arahkan Skill 1 lewat deretan minion untuk poke musuh dengan stack maksimal di lane.",
            },
            {
                slot: "Skill 2",
                name: "Corrosive Strike",
                usage:
                    "Dash ke target, memberi stun singkat, lalu bisa melompat mundur ke arah joystick.",
                tip: "Simpan Skill 2 sebagai alat defensif saat Assassin musuh melompat ke arahmu.",
            },
            {
                slot: "Ultimate",
                name: "Torn-Apart Memory",
                usage:
                    "Mengeksekusi semua target bermark di sekitar sesuai persentase HP yang hilang.",
                tip: "Pastikan minimal 3–4 stack di kepala musuh sebelum tekan Ultimate agar pasti kill.",
            },
        ],
        counters: {
            strongAgainst: [
                {
                    heroSlug: "claude",
                    reason:
                        "Menekan Claude di early game dan bisa langsung membunuh sebelum late.",
                },
                {
                    heroSlug: "wanwan",
                    reason:
                        "Burst instan + bisa beli item defense tanpa kehilangan damage.",
                },
            ],
            weakAgainst: [
                {
                    heroSlug: "harith",
                    reason: "Shield Harith menyerap burst Ultimate Brody dengan mudah.",
                },
                {
                    heroSlug: "hayabusa",
                    reason:
                        "Ultimate Hayabusa bisa menghindari Torn-Apart Memory Brody.",
                },
            ],
        },
        builds: [
            {
                label: "Solo Queue Semi-Tank Burst",
                description:
                    "Sangat aman untuk Solo Queue karena bisa menyelipkan 2 item defense tanpa kehilangan burst.",
                itemSlugs: [
                    "warrior-boots",
                    "blade-of-the-heptaseas",
                    "hunter-strike",
                    "malefic-roar",
                    "blade-of-despair",
                    "wind-of-nature",
                ],
                situationalSlugs: [
                    "antique-cuirass",
                    "valkyries-shield",
                    "immortality",
                ],
            },
        ],
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Rupture", "Master Assassin", "Lethal Ignition"],
            battleSpells: ["Flicker", "Purify"],
            note: "Brody sangat ramah pemula Solo Queue karena kuat 1v1 sejak menit pertama.",
        },
    },
    wanwan: {
        title: "Agile Tiger",
        specialty: ["CC Immune", "Anti-Tank", "Kiting"],
        damageType: "physical",
        tier: "A",
        difficulty: 3,
        accentColor: "#eab308",
        stats: { winRate: 50.8, pickRate: 1.7, banRate: 11.6 },
        tags: ["high-mobility", "anti-tank", "cc-immune"],
        strongAgainstTags: ["heavy-cc", "tanky-frontline", "sustain-regen"],
        weakAgainstTags: ["anti-dash", "burst-damage", "dive-assassin"],
        skills: [
            {
                slot: "Passive",
                name: "Tiger Pace",
                usage:
                    "Melompat setiap selesai Basic Attack + menandai 3 titik kelemahan musuh untuk membuka Ultimate.",
                tip: "Pecahkan titik kelemahan pada Tank musuh di depan untuk membuka Ultimate ke backline.",
            },
            {
                slot: "Skill 1",
                name: "Swallow's Path",
                usage:
                    "Melempar jarum yang kembali ke Wanwan; otomatis mengenai kelemahan belakang musuh & memberi stun.",
                tip: "Gunakan untuk membuka bush dan langsung mencicil 1–2 weakness mark.",
            },
            {
                slot: "Skill 2",
                name: "Needles in Flowers",
                usage:
                    "Purify bawaan yang langsung menghapus semua efek CC (stun/slow/freeze).",
                tip: "Jangan asal dipakai untuk damage; simpan khusus untuk melepas CC mematikan seperti Tigreal.",
            },
            {
                slot: "Ultimate",
                name: "Crossbow of Tang",
                usage:
                    "Terbang tak bisa ditarget selama 2,5 detik sambil menembaki musuh; pindah target otomatis jika kill.",
                tip: "Aktifkan Inspire sesaat sebelum Ultimate agar damage melesat dan tidak terputus.",
            },
        ],
        counters: {
            strongAgainst: [
                {
                    heroSlug: "tigreal",
                    reason:
                        "Skill 2 langsung lepas dari kombo Implosion + mudah buka Ulti di tubuh Tigreal.",
                },
                {
                    heroSlug: "terizla",
                    reason:
                        "Lompatan pasif Wanwan bikin Terizla mustahil mengenai skill.",
                },
            ],
            weakAgainst: [
                {
                    heroSlug: "phoveus",
                    reason:
                        "Setiap lompatan pasif Wanwan langsung mengaktifkan serangan Phoveus.",
                },
                {
                    heroSlug: "khufra",
                    reason: "Bouncing Ball mematikan mobilitas lompatan pasif Wanwan.",
                },
            ],
        },
        builds: [
            {
                label: "High Mobility Attack Speed",
                description:
                    "Tanpa sepatu di late game karena mobilitas sudah ditopang pasif + Attack Speed tinggi.",
                itemSlugs: [
                    "corrosion-scythe",
                    "demon-hunter-sword",
                    "wind-of-nature",
                    "malefic-gun",
                    "sea-halberd",
                    "rose-gold-meteor",
                ],
                situationalSlugs: ["valkyries-shield", "immortality", "malefic-roar"],
            },
        ],
        emblem: {
            mainEmblem: "Custom Marksman Emblem",
            talents: ["Swift", "Weapon Master", "Weakness Finder"],
            battleSpells: ["Inspire", "Aegis"],
            note: "Tidak perlu Purify karena Skill 2 sudah berfungsi sebagai Purify dengan cooldown jauh lebih singkat.",
        },
    },
    hayabusa: {
        title: "Crimson Shadow",
        specialty: ["Pick-Off", "Untargetable Burst", "Split Push"],
        damageType: "physical",
        tier: "S+",
        difficulty: 3,
        accentColor: "#a855f7",
        stats: {
            winRate: 53.9,
            pickRate: 3.1,
            banRate: 64.5,
            mustBanReason:
                "Sangat sulit ditangkap, snowball ekstrem dengan Sky Piercer, dan langsung menghabisi carry tanpa bisa dibalas.",
        },
        tags: ["high-mobility", "dive-assassin", "burst-damage"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["heavy-cc", "tanky-frontline", "anti-dash"],
        skills: [
            {
                slot: "Passive",
                name: "Ninjutsu: Trace of Shadow",
                usage:
                    "Setiap hit meninggalkan Shadow Mark (maks 4) yang menambah damage Ultimate.",
                tip: "Pastikan 4 stack penuh lewat Skill 1 sebelum menekan Ultimate ke target terisolasi.",
            },
            {
                slot: "Skill 1",
                name: "Ninjutsu: Phantom Shuriken",
                usage:
                    "Melempar 3 shuriken bolak-balik yang memberi slow dan memulihkan energi.",
                tip: "Tembak jarak dekat agar ketiga shuriken mengenai satu target sekaligus.",
            },
            {
                slot: "Skill 2",
                name: "Ninjutsu: Quad Shadow",
                usage:
                    "Melempar 4 bayangan ke empat arah; bisa teleportasi bebas untuk masuk & kabur.",
                tip: "Selalu hafalkan posisi bayangan belakang untuk pulang begitu Ultimate selesai.",
            },
            {
                slot: "Ultimate",
                name: "Ougi: Shadow Kill",
                usage:
                    "Menjadi tak bisa ditarget dan menyerang target di area dengan damage fisik masif.",
                tip: "Incar musuh yang sendirian (tanpa minion/rekan di dekatnya) agar seluruh tebasan fokus ke 1 hero.",
            },
        ],
        counters: {
            strongAgainst: [
                {
                    heroSlug: "pharsa",
                    reason:
                        "Mudah menerobos backline dan membatalkan Feathered Air Strike.",
                },
                {
                    heroSlug: "brody",
                    reason:
                        "Ultimate Hayabusa membatalkan burst Brody dan langsung menghabisi.",
                },
            ],
            weakAgainst: [
                {
                    heroSlug: "khufra",
                    reason:
                        "Bouncing Ball menggagalkan perpindahan bayangan jika salah posisi.",
                },
                {
                    heroSlug: "fredrinn",
                    reason:
                        "HP tebal dan Taunt Fredrinn membuat Hayabusa tidak bisa burst cepat.",
                },
            ],
        },
        builds: [
            {
                label: "Snowball Burst Assassin",
                description: "Fokus eksekusi instan ke Gold Laner & Mage musuh.",
                itemSlugs: [
                    "magic-shoes",
                    "sky-piercer",
                    "hunter-strike",
                    "malefic-roar",
                    "endless-battle",
                    "blade-of-despair",
                ],
                situationalSlugs: ["sea-halberd", "rose-gold-meteor", "immortality"],
            },
        ],
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Rupture", "Seasoned Hunter", "Lethal Ignition"],
            battleSpells: ["Retribution"],
            note: "Gunakan Ice Retribution agar target makin sulit kabur dari tebasan Shadow Kill.",
        },
    },
    ling: {
        title: "Cyan Finch",
        specialty: ["Wall Mobility", "Critical Burst", "Map Control"],
        damageType: "physical",
        tier: "S+",
        difficulty: 3,
        accentColor: "#9333ea",
        stats: {
            winRate: 53.1,
            pickRate: 2.5,
            banRate: 52.8,
            mustBanReason:
                "Kontrol map tak tertandingi, bebas lompat antar tembok, dan sangat berbahaya di late game.",
        },
        tags: ["high-mobility", "dive-assassin", "burst-damage"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["heavy-cc", "anti-dash", "tanky-frontline"],
        skills: [
            {
                slot: "Passive",
                name: "Cloud Walker",
                usage:
                    "Bisa berjalan di atas tembok dan mendapat 1,6x Crit Chance dari item.",
                tip: "Purple Buff wajib aman; tanpa Purple Buff energi Ling sangat boros.",
            },
            {
                slot: "Skill 1",
                name: "Finch Poise",
                usage:
                    "Melompat ke tembok dan bebas berpindah antar tembok tanpa terlihat dari semak biasa.",
                tip: "Gunakan untuk mengintai posisi backline musuh sebelum melakukan dive.",
            },
            {
                slot: "Skill 2",
                name: "Defiant Sword",
                usage:
                    "Menusuk ke arah target dengan Critical Damage + lifesteal; langsung reset saat mengambil pedang Ulti.",
                tip: "Latih ritme ambil 4 pedang Ultimate agar Ling bisa spam Skill 2 tanpa henti.",
            },
            {
                slot: "Ultimate",
                name: "Tempest of Blades",
                usage:
                    "Melompat tak bisa ditarget 1,5 detik, memberi knock-up di tengah, dan menjatuhkan 4 pedang.",
                tip: "Bisa dipakai untuk menghindari burst/CC mematikan sekaligus mencuri Turtle/Lord.",
            },
        ],
        counters: {
            strongAgainst: [
                {
                    heroSlug: "pharsa",
                    reason:
                        "Langsung menjangkau Pharsa dari atas tembok tanpa bisa dihalangi frontline.",
                },
                {
                    heroSlug: "wanwan",
                    reason: "Burst Crit cepat sebelum Wanwan sempat membuka Ultimate.",
                },
            ],
            weakAgainst: [
                {
                    heroSlug: "khufra",
                    reason:
                        "Bouncing Ball langsung menjatuhkan dan memutus combo 4 pedang Ling.",
                },
                {
                    heroSlug: "phoveus",
                    reason: "Spam Skill 2 Ling terus mengisi cooldown serangan Phoveus.",
                },
            ],
        },
        builds: [
            {
                label: "Full Critical Assassin",
                description:
                    "Memaksimalkan pasif Crit Ling agar backline musuh tumbang dalam 1 combo.",
                itemSlugs: [
                    "tough-boots",
                    "berserkers-fury",
                    "endless-battle",
                    "malefic-roar",
                    "blade-of-despair",
                    "rose-gold-meteor",
                ],
                situationalSlugs: ["sea-halberd", "immortality", "winter-crown"],
            },
        ],
        emblem: {
            mainEmblem: "Custom Assassin Emblem",
            talents: ["Fatal", "Seasoned Hunter", "Killing Spree"],
            battleSpells: ["Retribution"],
            note: "Killing Spree memberi heal & speed ekstra setelah kill agar aman kabur naik tembok.",
        },
    },
    fredrinn: {
        title: "Rogue Appraiser",
        specialty: ["Tank Jungler", "Taunt CC", "Objective Secure"],
        damageType: "physical",
        tier: "S",
        difficulty: 2,
        accentColor: "#7e22ce",
        stats: { winRate: 51.7, pickRate: 2.0, banRate: 12.1 },
        tags: ["tanky-frontline", "heavy-cc", "sustain-regen"],
        strongAgainstTags: ["dive-assassin", "burst-damage"],
        weakAgainstTags: ["anti-tank", "poke-range"],
        skills: [
            {
                slot: "Passive",
                name: "Crystalline Armor",
                usage:
                    "Menyimpan sebagian damage diterima sebagai Crystal Energy (bar abu-abu) yang bisa diubah jadi HP & damage Ulti.",
                tip: "Jangan takut pasang badan dulu sebelum mengeluarkan Appraiser's Wrath.",
            },
            {
                slot: "Skill 1",
                name: "Piercing Strike",
                usage:
                    "Menusuk ke depan lalu memperkuat jarak Basic Attack berikutnya + memberi 1 Combo Point.",
                tip: "Pakai terus untuk mengumpulkan Combo Point sebelum memakai Skill 3 & Ultimate.",
            },
            {
                slot: "Skill 2",
                name: "Brave Assault",
                usage:
                    "Dash pendek yang membuat Basic Attack berikutnya memberi efek Knock-up.",
                tip: "Sangat bagus untuk membatalkan channel skill atau menangkap Assassin.",
            },
            {
                slot: "Ultimate",
                name: "Appraiser's Wrath",
                usage:
                    "Hantaman raksasa dengan damage berskala Crystal Energy (sangat kuat untuk combo Retribution).",
                tip: "Gunakan saat HP tinggal setengah dan bar abu-abu penuh untuk membalikkan keadaan 1v3.",
            },
        ],
        counters: {
            strongAgainst: [
                {
                    heroSlug: "hayabusa",
                    reason:
                        "Tidak bisa di-burst dan Taunt Skill 3 mengunci pergerakan Hayabusa.",
                },
                {
                    heroSlug: "ling",
                    reason:
                        "Mengganggu kontes Retribution dan memaksa Ling berhenti bergerak dengan Taunt.",
                },
            ],
            weakAgainst: [
                {
                    heroSlug: "claude",
                    reason:
                        "Damage berbasis % HP dari DHS menghancurkan Fredrinn di mid-late game.",
                },
                {
                    heroSlug: "zhuxin",
                    reason: "Terus ditarik-lempar tanpa bisa mendekat ke backline.",
                },
            ],
        },
        builds: [
            {
                label: "Unkillable Tank Jungler",
                description:
                    "Fokus HP raksasa dan pengurangan cooldown untuk spam Taunt.",
                itemSlugs: [
                    "tough-boots",
                    "cursed-helmet",
                    "thunder-belt",
                    "oracle",
                    "antique-cuirass",
                    "valkyries-shield",
                ],
                situationalSlugs: ["dominance-ice", "radiant-armor", "immortality"],
            },
        ],
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Firmness", "Seasoned Hunter", "Concussive Blast"],
            battleSpells: ["Retribution"],
            note: "Seasoned Hunter wajib untuk mempercepat farming jungle yang lambat di early game.",
        },
    },
    zhuxin: {
        title: "Beacon of Spirits",
        specialty: ["Continuous CC", "Anti-Tank", "Zone Control"],
        damageType: "magic",
        tier: "S+",
        difficulty: 2,
        accentColor: "#38bdf8",
        stats: {
            winRate: 55.2,
            pickRate: 3.3,
            banRate: 71.0,
            mustBanReason:
                "Skill 2 tanpa cooldown bisa mengangkat & melempar Tank/Fighter terus-menerus, merusak formasi teamfight.",
        },
        tags: ["heavy-cc", "poke-range", "anti-tank"],
        strongAgainstTags: ["tanky-frontline", "sustain-regen", "dive-assassin"],
        weakAgainstTags: ["high-mobility", "burst-damage"],
        skills: [
            {
                slot: "Passive",
                name: "Crimson Butterflies",
                usage:
                    "Mengubah Mana yang terpakai Skill 2 menjadi kupu-kupu yang memulihkan Mana kembali.",
                tip: "Lepas tombol Skill 2 sejenak saat Mana menipis agar pasif segera memulihkan Mana.",
            },
            {
                slot: "Skill 1",
                name: "Fluttering Grace",
                usage:
                    "Menghasilkan damage area kipas, mencuri Movement Speed, dan langsung menaruh stack Soul Snare.",
                tip: "Selalu buka combo dengan Skill 1 agar musuh langsung lambat dan lebih cepat terangkat.",
            },
            {
                slot: "Skill 2",
                name: "Lantern Flare",
                usage:
                    "Tahan tombol untuk menggerakkan lentera; stack penuh akan mengangkat musuh dan melemparnya ke arah pilihan.",
                tip: "Lempar frontliner musuh menjauh dari carry kita, atau lempar carry musuh ke tengah tim kita.",
            },
            {
                slot: "Ultimate",
                name: "Crimson Beacon",
                usage:
                    "Blink ke area target, mendapat Shield tebal, dan memberi stack Soul Snare terus-menerus di sekitar.",
                tip: "Pakai untuk kabur dari Assassin dive sekaligus membalikkan keadaan dengan spam angkat.",
            },
        ],
        counters: {
            strongAgainst: [
                {
                    heroSlug: "fredrinn",
                    reason:
                        "Frontliner lambat seperti Fredrinn tak berdaya saat diangkat terus-menerus.",
                },
                {
                    heroSlug: "terizla",
                    reason:
                        "Bisa membatalkan ayunan skill Terizla dan menjaga jarak aman.",
                },
            ],
            weakAgainst: [
                {
                    heroSlug: "hayabusa",
                    reason:
                        "Terlalu lincah untuk dikunci lentera dan punya burst instan.",
                },
                {
                    heroSlug: "pharsa",
                    reason: "Kalah jangkauan saat Pharsa membuka Ultimate dari jauh.",
                },
            ],
        },
        builds: [
            {
                label: "Mana Sustain & Tank Melter",
                description:
                    "Kombinasi Mana besar, pembakaran HP, dan defensif agar bebas zoning di war.",
                itemSlugs: [
                    "demon-shoes",
                    "clock-of-destiny",
                    "glowing-wand",
                    "wishing-lantern",
                    "winter-crown",
                    "blood-wings",
                ],
                situationalSlugs: ["divine-glaive", "immortality", "valkyries-shield"],
            },
        ],
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Agility", "Bargain Hunter", "Impure Rage"],
            battleSpells: ["Flicker", "Sprint", "Purify"],
            note: "Impure Rage sangat sinergis karena memberi bonus damage + pemulihan Mana berkala.",
        },
    },
    valentina: {
        title: "Prophetess of the Night",
        specialty: ["Ultimate Steal", "High Mobility", "Burst"],
        damageType: "magic",
        tier: "S",
        difficulty: 3,
        accentColor: "#0284c7",
        stats: { winRate: 51.4, pickRate: 2.2, banRate: 18.6 },
        tags: ["high-mobility", "burst-damage", "heavy-cc"],
        strongAgainstTags: ["heavy-cc", "tanky-frontline", "shield-heal"],
        weakAgainstTags: ["poke-range", "dive-assassin"],
        skills: [
            {
                slot: "Passive",
                name: "Primal Force",
                usage:
                    "Mendapat bonus EXP dan Lifesteal setiap menyerang hero musuh.",
                tip: "Agresif trade di level 1–3 agar mencapai level 4 lebih cepat daripada Mage musuh.",
            },
            {
                slot: "Skill 1",
                name: "Shadow Strike",
                usage:
                    "Damage area kipas yang memberi tanda; kena 2 kali langsung memicu efek Terrify (CC).",
                tip: "Kombo cepat Skill 1 -> Skill 2 (2x) -> Skill 1 untuk langsung memicu Terrify.",
            },
            {
                slot: "Skill 2",
                name: "Arcane Shade",
                usage:
                    "Dash 2 kali yang menembakkan panah bayangan dan memangkas cooldown Skill 1.",
                tip: "Pakai untuk mengejar sekaligus menghindar dari skill lurus musuh.",
            },
            {
                slot: "Ultimate",
                name: "I Am You",
                usage:
                    "Menyalin Ultimate hero musuh dan menggunakannya untuk kepentingan tim sendiri.",
                tip: "Prioritaskan salin Ultimate pembalik war seperti Tigreal, Terizla, Pharsa, atau Yu Zhong.",
            },
        ],
        counters: {
            strongAgainst: [
                {
                    heroSlug: "tigreal",
                    reason:
                        "Menyalin Implosion Tigreal memberi tim kamu 2 inisiator teamfight raksasa.",
                },
                {
                    heroSlug: "pharsa",
                    reason:
                        "Menyalin Feathered Air Strike dan membalas zoning dari jarak aman.",
                },
            ],
            weakAgainst: [
                {
                    heroSlug: "zhuxin",
                    reason:
                        "Jarak efektif Valentina pendek sehingga mudah diangkat Zhuxin.",
                },
                {
                    heroSlug: "hayabusa",
                    reason:
                        "Ultimate Hayabusa kurang optimal disalin dan sulit mengimbangi mobilitasnya.",
                },
            ],
        },
        builds: [
            {
                label: "CDR Playmaker",
                description:
                    "Cooldown singkat agar bisa spam Terrify dan mencuri Ultimate musuh di setiap war.",
                itemSlugs: [
                    "magic-shoes",
                    "glowing-wand",
                    "fleeting-time",
                    "winter-crown",
                    "divine-glaive",
                    "blood-wings",
                ],
                situationalSlugs: ["holy-crystal", "valkyries-shield", "immortality"],
            },
        ],
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Inspire", "Wilderness Blessing", "Impure Rage"],
            battleSpells: ["Flicker", "Sprint"],
            note: "Flicker wajib jika menyalin Ultimate inisiasi seperti Tigreal atau Terizla.",
        },
    },
    pharsa: {
        title: "Wings of Vengeance",
        specialty: ["Long Range Burst", "High Ground", "Fast Rotation"],
        damageType: "magic",
        tier: "A",
        difficulty: 1,
        accentColor: "#0ea5e9",
        stats: { winRate: 51.1, pickRate: 2.3, banRate: 5.4 },
        tags: ["burst-damage", "poke-range"],
        strongAgainstTags: ["poke-range", "tanky-frontline"],
        weakAgainstTags: ["dive-assassin", "high-mobility"],
        skills: [
            {
                slot: "Passive",
                name: "Spiritual Unity",
                usage:
                    "Verri menembakkan serangan bonus + slow setiap beberapa detik.",
                tip: "Manfaatkan untuk tambahan poke gratis di lane.",
            },
            {
                slot: "Skill 1",
                name: "Curse of Crow",
                usage:
                    "Menandai musuh; serangan skill berikutnya langsung memberi efek Stun.",
                tip: "Selalu awali kombo dengan Skill 1 -> Skill 2 atau Skill 1 -> Ultimate.",
            },
            {
                slot: "Skill 2",
                name: "Energy Impact",
                usage:
                    "Tembakan magic lurus berdamage tinggi untuk clear minion instan.",
                tip: "Clear mid wave dalam 2 detik lalu langsung terbang bantu Gold/EXP Lane.",
            },
            {
                slot: "Ultimate",
                name: "Feathered Air Strike",
                usage:
                    "Menjatuhkan 4 bom area raksasa dari jarak sangat jauh (defense base terbaik).",
                tip: "Berdiri di balik tembok atau belakang Tank; jangan buka Ultimate sebelum Assassin musuh terlihat di map.",
            },
        ],
        counters: {
            strongAgainst: [
                {
                    heroSlug: "zhuxin",
                    reason:
                        "Bisa membombardir Zhuxin dari luar jangkauan lenteranya.",
                },
                {
                    heroSlug: "brody",
                    reason: "Memaksa Brody mundur dari teamfight lewat burst jarak jauh.",
                },
            ],
            weakAgainst: [
                {
                    heroSlug: "ling",
                    reason:
                        "Ling langsung loncat dari tembok menghentikan Ultimate Pharsa.",
                },
                {
                    heroSlug: "hayabusa",
                    reason:
                        "Target empuk bagi combo bayangan Hayabusa saat diam membuka Ultimate.",
                },
            ],
        },
        builds: [
            {
                label: "Full Burst Artillery",
                description:
                    "Sekali kena kombo 2–3 bom Ultimate, carry musuh langsung tumbang.",
                itemSlugs: [
                    "arcane-boots",
                    "lightning-truncheon",
                    "glowing-wand",
                    "holy-crystal",
                    "divine-glaive",
                    "blood-wings",
                ],
                situationalSlugs: ["winter-crown", "wishing-lantern", "immortality"],
            },
        ],
        emblem: {
            mainEmblem: "Custom Mage Emblem",
            talents: ["Rupture", "Wilderness Blessing", "Lethal Ignition"],
            battleSpells: ["Flicker", "Purify"],
            note: "Gunakan skill berubah burung (Wings by Wings) untuk kabur melewati tembok tebal.",
        },
    },
    phoveus: {
        title: "Shadow of Dread",
        specialty: ["Anti-Dash", "Sustain Fighter", "Teamfight"],
        damageType: "physical",
        tier: "S+",
        difficulty: 2,
        accentColor: "#f97316",
        stats: {
            winRate: 54.4,
            pickRate: 2.6,
            banRate: 39.2,
            mustBanReason:
                "Counter mutlak hero meta lincah (Harith, Ling, Wanwan, Mathilda) dengan sustain & spam Ultimate.",
        },
        tags: ["anti-dash", "sustain-regen", "tanky-frontline"],
        strongAgainstTags: ["high-mobility", "dive-assassin"],
        weakAgainstTags: ["anti-tank", "poke-range"],
        skills: [
            {
                slot: "Passive",
                name: "Demonic Force",
                usage:
                    "Serangan dasar diperkuat (dash + knockback + tanda Sinner); cooldown berkurang drastis tiap musuh memakai dash.",
                tip: "Makin lincah musuh, makin cepat Phoveus bisa menghantam berkali-kali.",
            },
            {
                slot: "Skill 1",
                name: "Demonic Impact",
                usage:
                    "Hantaman area depan; jika mengenai musuh, serangan kedua meninggalkan retakan dan tanda Sinner.",
                tip: "Spam Skill 1 di lane untuk mencicil HP sekaligus menjaga shield & sustain.",
            },
            {
                slot: "Skill 2",
                name: "Dark Wave",
                usage:
                    "Menarik dan melempar musuh ke tengah area sambil menandai Sinner.",
                tip: "Gunakan untuk mengumpulkan musuh sekaligus membuka akses Ultimate instan.",
            },
            {
                slot: "Ultimate",
                name: "Infernal Pursuit",
                usage:
                    "Melompat menghantam target bertanda Sinner tanpa batas cooldown selama tanda muncul + memulihkan HP.",
                tip: "Fokus kunci hero dash musuh di tengah war agar sustain HP Phoveus tidak habis-habis.",
            },
        ],
        counters: {
            strongAgainst: [
                {
                    heroSlug: "harith",
                    reason:
                        "Setiap Chrono Dash Harith memicu pasif & hantaman Ultimate Phoveus.",
                },
                {
                    heroSlug: "wanwan",
                    reason:
                        "Lompatan pasif Wanwan terus-terusan mengaktifkan pasif Phoveus.",
                },
                {
                    heroSlug: "ling",
                    reason:
                        "Memaksa Ling berpikir dua kali saat turun mengambil pedang.",
                },
            ],
            weakAgainst: [
                {
                    heroSlug: "zhuxin",
                    reason:
                        "Mudah diangkat dan dijauhkan sebelum sempat menghantam target.",
                },
                {
                    heroSlug: "claude",
                    reason:
                        "Jika Phoveus gagal menempel, combo DHS Claude mengikis HP-nya.",
                },
            ],
        },
        builds: [
            {
                label: "Bruiser Anti-Dash",
                description:
                    "Sangat keras di lini depan dengan damage tinggi dari War Axe & Thunder Belt.",
                itemSlugs: [
                    "tough-boots",
                    "thunder-belt",
                    "war-axe",
                    "dominance-ice",
                    "oracle",
                    "queens-wings",
                ],
                situationalSlugs: ["valkyries-shield", "radiant-armor", "immortality"],
            },
        ],
        emblem: {
            mainEmblem: "Custom Fighter Emblem",
            talents: ["Firmness", "Festival of Blood", "Brave Smite"],
            battleSpells: ["Vengeance", "Flicker"],
            note: "Brave Smite memulihkan HP tiap kali skill mengenai musuh—sangat sinergis dengan spam Ultimate.",
        },
    },
    "yu-zhong": {
        title: "Black Dragon",
        specialty: ["Backline Diver", "Sustain", "Zone Breaker"],
        damageType: "physical",
        tier: "S",
        difficulty: 2,
        accentColor: "#ea580c",
        stats: { winRate: 51.8, pickRate: 2.3, banRate: 10.4 },
        tags: ["sustain-regen", "dive-assassin", "tanky-frontline"],
        strongAgainstTags: ["poke-range", "burst-damage"],
        weakAgainstTags: ["anti-tank", "heavy-cc"],
        skills: [
            {
                slot: "Passive",
                name: "Cursing Touch",
                usage:
                    "5 stack Sha Residue meledak menghasilkan damage berdasarkan HP hilang + memulihkan HP Yu Zhong.",
                tip: "Selalu incar 5 stack di early lane untuk menang duel 1v1 melawan hampir semua EXP Laner.",
            },
            {
                slot: "Skill 1",
                name: "Dragon Tail",
                usage:
                    "Ayunan jubah melingkar; bagian pinggir luar memberi 250% damage dan 2 stack pasif.",
                tip: "Jaga posisi agar musuh terkena ujung luar lingkaran, bukan bagian dalam.",
            },
            {
                slot: "Skill 2",
                name: "Soul Grip",
                usage:
                    "Menembak lurus memberi slow + memperkuat Basic Attack berikutnya untuk langsung panen stack.",
                tip: "Arahkan mengenai minion + hero sekaligus agar stack pasif langsung penuh dalam 1 serangan.",
            },
            {
                slot: "Ultimate",
                name: "Black Dragon Form",
                usage:
                    "Berubah jadi naga kebal CC selama 7 detik, menabrak menembus tembok langsung ke backline musuh.",
                tip: "Gunakan saat kontes Turtle/Lord untuk memisahkan Mage & Marksman musuh dari timnya.",
            },
        ],
        counters: {
            strongAgainst: [
                {
                    heroSlug: "pharsa",
                    reason:
                        "Bentuk naga kebal CC langsung menerobos dan menghentikan Ultimate Pharsa.",
                },
                {
                    heroSlug: "brody",
                    reason: "Sulit di-burst dan bisa menempel terus di area teamfight.",
                },
            ],
            weakAgainst: [
                {
                    heroSlug: "zhuxin",
                    reason:
                        "Setelah turun dari bentuk naga, sangat mudah dikontrol lentera Zhuxin.",
                },
                {
                    heroSlug: "claude",
                    reason: "Mudah di-kite saat bentuk naga selesai.",
                },
            ],
        },
        builds: [
            {
                label: "Sustain Backline Bruiser",
                description:
                    "Seimbang antara damage mengancam carry dan ketahanan saat 1v3 di backline.",
                itemSlugs: [
                    "tough-boots",
                    "war-axe",
                    "hunter-strike",
                    "oracle",
                    "dominance-ice",
                    "queens-wings",
                ],
                situationalSlugs: [
                    "antique-cuirass",
                    "valkyries-shield",
                    "immortality",
                ],
            },
        ],
        emblem: {
            mainEmblem: "Custom Fighter Emblem",
            talents: ["Thrill", "Festival of Blood", "War Cry"],
            battleSpells: ["Petrify", "Vengeance"],
            note: "Kombo Skill 3 + Petrify menjamin knock-up mendarat ke hero lincah sekalipun.",
        },
    },
    terizla: {
        title: "Executioner",
        specialty: ["Teamfight CC", "Damage Reduction", "Lane Bully"],
        damageType: "physical",
        tier: "S",
        difficulty: 1,
        accentColor: "#c2410c",
        stats: { winRate: 52.6, pickRate: 2.8, banRate: 15.1 },
        tags: ["tanky-frontline", "heavy-cc", "sustain-regen"],
        strongAgainstTags: ["dive-assassin", "tanky-frontline"],
        weakAgainstTags: ["high-mobility", "anti-tank", "poke-range"],
        skills: [
            {
                slot: "Passive",
                name: "Body of Smith",
                usage:
                    "Makin rendah HP Terizla, makin besar Damage Reduction (hingga 30%).",
                tip: "Jangan panik saat HP sekarat; Spell Vamp + Damage Reduction bikin Terizla sangat keras.",
            },
            {
                slot: "Skill 1",
                name: "Revenge Strike",
                usage:
                    "Retakan tanah lurus yang memberi slow, bonus Move SPD, dan ledakan damage berdasarkan HP hilang.",
                tip: "Buka kombo dengan Skill 1 untuk mengejar musuh sebelum mengayun Skill 2.",
            },
            {
                slot: "Skill 2",
                name: "Execution Strike",
                usage:
                    "3 ayunan palu beruntun dengan damage besar (ayunan ke-3 paling sakit + slow).",
                tip: "Langsung clear wave level 1 dan potong lane musuh untuk rotasi lebih dulu ke Turtle.",
            },
            {
                slot: "Ultimate",
                name: "Penalty Zone",
                usage:
                    "Melompat dan merantai semua musuh di area ke tengah sebanyak 3 kali.",
                tip: "Kombo Ultimate + Flicker untuk menangkap 3–4 musuh sekaligus tanpa sempat bereaksi.",
            },
        ],
        counters: {
            strongAgainst: [
                {
                    heroSlug: "tigreal",
                    reason:
                        "Menang adu badan di teamfight dan bisa mengganggu setup musuh.",
                },
                {
                    heroSlug: "brody",
                    reason:
                        "Sangat sulit ditembus Brody jika sudah memakai Flicker + Penalty Zone.",
                },
            ],
            weakAgainst: [
                {
                    heroSlug: "wanwan",
                    reason:
                        "Ayunan palu lambat sehingga mustahil mengejar lompatan Wanwan.",
                },
                {
                    heroSlug: "zhuxin",
                    reason:
                        "Gampang digagalkan di tengah ayunan Skill 2 oleh lentera Zhuxin.",
                },
            ],
        },
        builds: [
            {
                label: "Frontline Teamfight Tanky",
                description:
                    "Cukup 1 item damage (War Axe), sisanya full defense agar tak tumbang saat zoning.",
                itemSlugs: [
                    "tough-boots",
                    "war-axe",
                    "dominance-ice",
                    "queens-wings",
                    "oracle",
                    "immortality",
                ],
                situationalSlugs: [
                    "antique-cuirass",
                    "valkyries-shield",
                    "radiant-armor",
                ],
            },
        ],
        emblem: {
            mainEmblem: "Custom Fighter Emblem",
            talents: ["Firmness", "Festival of Blood", "Brave Smite"],
            battleSpells: ["Flicker", "Vengeance"],
            note: "Flicker adalah kunci utama inisiasi kejutan Penalty Zone.",
        },
    },
    tigreal: {
        title: "Warrior of Dawn",
        specialty: ["AoE Setter", "Heavy CC", "Frontline"],
        damageType: "physical",
        tier: "S",
        difficulty: 1,
        accentColor: "#2dd4bf",
        stats: { winRate: 52.1, pickRate: 3.4, banRate: 28.4 },
        tags: ["heavy-cc", "tanky-frontline"],
        strongAgainstTags: ["poke-range", "burst-damage", "dive-assassin"],
        weakAgainstTags: ["cc-immune", "anti-tank"],
        skills: [
            {
                slot: "Passive",
                name: "Fearless",
                usage:
                    "Setiap 4 stack, Tigreal kebal 1 kali Basic Attack (termasuk tembakan Turret).",
                tip: "Manfaatkan untuk dive turret di early game bersama Jungler/Gold Laner.",
            },
            {
                slot: "Skill 1",
                name: "Attack Wave",
                usage:
                    "Gelombang tanah 3 tingkat untuk slow musuh dan cek semak dari jarak aman.",
                tip: "Selalu buka bush pakai Skill 1 sebelum carry masuk.",
            },
            {
                slot: "Skill 2",
                name: "Sacred Hammer",
                usage:
                    "Mendorong musuh ke arah pilihan lalu menekan ulang untuk efek Knock-up.",
                tip: "Dorong Jungler musuh keluar dari pit saat buff/Turtle di early untuk mengacaukan farming.",
            },
            {
                slot: "Ultimate",
                name: "Implosion",
                usage:
                    "Menarik dan memberi Stun area 1,8 detik ke seluruh musuh di sekitar.",
                tip: "Kombo wajib: Ultimate -> Flicker sebelum animasi selesai agar musuh tidak sempat kabur.",
            },
        ],
        counters: {
            strongAgainst: [
                {
                    heroSlug: "pharsa",
                    reason:
                        "Mudah membatalkan Ultimate Pharsa dengan Flicker + Implosion.",
                },
                {
                    heroSlug: "brody",
                    reason:
                        "Brody tidak punya dash panjang sehingga rentan terhadap montage Tigreal.",
                },
            ],
            weakAgainst: [
                {
                    heroSlug: "wanwan",
                    reason:
                        "Skill 2 Wanwan langsung membebaskan diri dari tarikan Implosion.",
                },
                {
                    heroSlug: "valentina",
                    reason:
                        "Valentina bisa menyalin Implosion dan membalikkan teamfight.",
                },
            ],
        },
        builds: [
            {
                label: "Pure Setter Tank (Conceal)",
                description:
                    "Mengutamakan ketahanan fisik/magic dan pengurangan cooldown untuk sering montage.",
                itemSlugs: [
                    "tough-boots",
                    "dominance-ice",
                    "valkyries-shield",
                    "antique-cuirass",
                    "immortality",
                    "fleeting-time",
                ],
                situationalSlugs: ["radiant-armor", "winter-crown"],
            },
        ],
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Firmness", "Pull Yourself Together", "Concussive Blast"],
            battleSpells: ["Flicker"],
            note: "Pull Yourself Together mempercepat cooldown Flicker dan Conceal secara signifikan.",
        },
    },
    khufra: {
        title: "Desert Tyrant",
        specialty: ["Anti-Dash Tank", "Engage", "Heavy CC"],
        damageType: "physical",
        tier: "S",
        difficulty: 2,
        accentColor: "#14b8a6",
        stats: { winRate: 52.8, pickRate: 1.9, banRate: 19.3 },
        tags: ["anti-dash", "heavy-cc", "tanky-frontline"],
        strongAgainstTags: ["high-mobility", "dive-assassin"],
        weakAgainstTags: ["anti-tank", "poke-range"],
        skills: [
            {
                slot: "Passive",
                name: "Spell Curse",
                usage:
                    "Basic Attack jarak jauh berkala yang memberi slow dan memulihkan HP Khufra.",
                tip: "Gunakan untuk poke di bush dan memperlambat target sebelum charge Skill 1.",
            },
            {
                slot: "Skill 1",
                name: "Tyrant's Revenge",
                usage:
                    "Meluncur jauh dari luar layar/semak untuk memberi Knock-up kejutan.",
                tip: "Charge dari dalam semak agar musuh tidak melihat indikator arah lompatan.",
            },
            {
                slot: "Skill 2",
                name: "Bouncing Ball",
                usage:
                    "Berubah jadi bola pemantul; musuh yang mencoba Dash menabrak bola langsung terkena Knock-up.",
                tip: "Berdiri menempel pada Gold Laner kita saat Ling/Hayabusa/Harith masuk menyerang.",
            },
            {
                slot: "Ultimate",
                name: "Tyrant's Rage",
                usage:
                    "Menarik semua musuh ke depan; jika membentur tembok, mereka terkena Stun lama.",
                tip: "Arahkan tarikan ke tembok pit Turtle/Lord atau tembok lane untuk efek Stun maksimal.",
            },
        ],
        counters: {
            strongAgainst: [
                {
                    heroSlug: "harith",
                    reason: "Bouncing Ball langsung menghentikan spam Chrono Dash Harith.",
                },
                {
                    heroSlug: "wanwan",
                    reason: "Mematikan lompatan pasif Wanwan di tengah war.",
                },
                {
                    heroSlug: "ling",
                    reason: "Menggagalkan combo 4 pedang dan menjatuhkan Ling.",
                },
            ],
            weakAgainst: [
                {
                    heroSlug: "zhuxin",
                    reason:
                        "Zhuxin bisa mengangkat Khufra saat membuka jalur dari depan.",
                },
                {
                    heroSlug: "fredrinn",
                    reason:
                        "Tidak terpengaruh Bouncing Ball dan unggul duel jarak dekat.",
                },
            ],
        },
        builds: [
            {
                label: "Anti-Mobility Tank",
                description:
                    "Fokus bertahan lama di tengah musuh lincah dan mengamankan backline tim.",
                itemSlugs: [
                    "tough-boots",
                    "dominance-ice",
                    "antique-cuirass",
                    "valkyries-shield",
                    "thunder-belt",
                    "immortality",
                ],
                situationalSlugs: ["radiant-armor", "cursed-helmet"],
            },
        ],
        emblem: {
            mainEmblem: "Custom Tank Emblem",
            talents: ["Vitality", "Pull Yourself Together", "Concussive Blast"],
            battleSpells: ["Flicker"],
            note: "Kombo Skill 1 + Flicker atau Ultimate + Flicker untuk mengunci carry musuh ke tembok.",
        },
    },
    mathilda: {
        title: "Swift Plume",
        specialty: ["Team Mobility", "Shield Support", "Pick-Off"],
        damageType: "magic",
        tier: "S+",
        difficulty: 2,
        accentColor: "#0d9488",
        stats: {
            winRate: 54.6,
            pickRate: 2.5,
            banRate: 54.1,
            mustBanReason:
                "Memberi skill dash gratis & shield besar ke seluruh rekan tim—membuat Marksman/Mage tanpa dash jadi mustahil ditangkap.",
        },
        tags: ["high-mobility", "shield-heal", "poke-range"],
        strongAgainstTags: ["dive-assassin", "burst-damage", "heavy-cc"],
        weakAgainstTags: ["anti-dash", "sustain-regen"],
        skills: [
            {
                slot: "Passive",
                name: "Ancestral Guidance",
                usage:
                    "Mendapat stack saat bergerak untuk memperkuat Basic Attack + bonus Movement Speed.",
                tip: "Terus bergerak saat roaming untuk rotasi super cepat antar lane.",
            },
            {
                slot: "Skill 1",
                name: "Soul Bloom",
                usage:
                    "Mengumpulkan 6 wisp saat bergerak lalu menembakkannya otomatis ke musuh terdekat (damage poke tinggi di early).",
                tip: "Aktifkan Skill 1 lalu lari memutar sebentar agar 6 stack penuh sebelum mengenai hero musuh.",
            },
            {
                slot: "Skill 2",
                name: "Guiding Wind",
                usage:
                    "Dash dan memberi Shield + tombol dash gratis (Guiding Wind) ke rekan tim terdekat untuk ikut meluncur ke posisi Mathilda.",
                tip: "Gunakan untuk menyelamatkan Gold Laner yang di-gank atau menarik Tank/Fighter masuk ke belakang musuh.",
            },
            {
                slot: "Ultimate",
                name: "Circling Eagle",
                usage:
                    "Mengitari target lalu menerjang dengan Knockback + Shield tebal, bisa diarahkan ke lokasi pilihan.",
                tip: "Bisa dipakai untuk mengunci Assassin/Marksman musuh atau langsung disengage menjauhi bahaya.",
            },
        ],
        counters: {
            strongAgainst: [
                {
                    heroSlug: "tigreal",
                    reason:
                        "Guiding Wind langsung menarik rekan keluar sebelum sempat kena kombo Tigreal.",
                },
                {
                    heroSlug: "hayabusa",
                    reason:
                        "Flask of the Oasis + Guiding Wind menyelamatkan target dari eksekusi.",
                },
            ],
            weakAgainst: [
                {
                    heroSlug: "phoveus",
                    reason:
                        "Dash Mathilda dan rekan yang menarik Guiding Wind memicu pasif Phoveus.",
                },
                {
                    heroSlug: "khufra",
                    reason: "Bouncing Ball dapat mencegat arah luncuran Guiding Wind.",
                },
            ],
        },
        builds: [
            {
                label: "Utility Shield & Oasis",
                description:
                    "Memaksimalkan Shield penyelamat dan cooldown rendah untuk spam Guiding Wind.",
                itemSlugs: [
                    "tough-boots",
                    "flask-of-the-oasis",
                    "dominance-ice",
                    "oracle",
                    "valkyries-shield",
                    "immortality",
                ],
                situationalSlugs: ["glowing-wand", "antique-cuirass", "winter-crown"],
            },
        ],
        emblem: {
            mainEmblem: "Custom Support Emblem",
            talents: ["Agility", "Pull Yourself Together", "Focusing Mark"],
            battleSpells: ["Flicker", "Purify"],
            note: "Focusing Mark meningkatkan damage tim sebesar 6% ke musuh yang terkena wisp Mathilda.",
        },
    },
};

function inferDamageType(classes: HeroClass[]): DamageType {
    if (classes[0] === "Mage" || classes[0] === "Support") return "magic";
    if (classes.includes("Mage") && (classes.includes("Fighter") || classes.includes("Marksman"))) {
        return "mixed";
    }
    return "physical";
}

function inferClassProfile(
    entry: HeroRosterEntry
): {
    tags: PlaystyleTag[];
    strongAgainstTags: PlaystyleTag[];
    weakAgainstTags: PlaystyleTag[];
    build: HeroBuild;
    emblem: HeroEmblemSetup;
    specialty: string[];
} {
    const primaryClass = entry.classes[0];
    const primaryRole = entry.roles[0];
    const isJungler = primaryRole === "jungle";

    if (primaryClass === "Marksman") {
        return {
            tags: ["poke-range", "burst-damage"],
            strongAgainstTags: ["tanky-frontline", "sustain-regen"],
            weakAgainstTags: ["dive-assassin", "heavy-cc"],
            specialty: ["Late Game DPS", "Turret Push"],
            build: {
                label: "Standard Gold Lane DPS",
                description: "Build serbaguna Marksman untuk scaling damage dan survival di teamfight.",
                itemSlugs: [
                    "swift-boots",
                    "corrosion-scythe",
                    "demon-hunter-sword",
                    "malefic-gun",
                    "wind-of-nature",
                    "sea-halberd",
                ],
                situationalSlugs: ["rose-gold-meteor", "valkyries-shield", "immortality"],
            },
            emblem: {
                mainEmblem: "Custom Marksman Emblem",
                talents: ["Swift", "Weapon Master", "Quantum Charge"],
                battleSpells: isJungler ? ["Retribution"] : ["Flicker", "Purify", "Inspire"],
                note: "Sesuaikan sepatu & spell (Purify/Wind of Nature) berdasarkan ancaman dive musuh.",
            },
        };
    }

    if (primaryClass === "Mage") {
        return {
            tags: ["poke-range", "burst-damage"],
            strongAgainstTags: ["tanky-frontline", "poke-range"],
            weakAgainstTags: ["dive-assassin", "high-mobility"],
            specialty: ["Magic Burst", "Wave Clear"],
            build: {
                label: "Standard Mid Lane Magic",
                description: "Kombinasi penetrasi sihir, anti-heal, dan proteksi burst.",
                itemSlugs: [
                    "arcane-boots",
                    "lightning-truncheon",
                    "glowing-wand",
                    "holy-crystal",
                    "divine-glaive",
                    "blood-wings",
                ],
                situationalSlugs: ["winter-crown", "wishing-lantern", "immortality"],
            },
            emblem: {
                mainEmblem: "Custom Mage Emblem",
                talents: ["Rupture", "Bargain Hunter", "Lethal Ignition"],
                battleSpells: isJungler ? ["Retribution"] : ["Flicker", "Purify"],
                note: "Utamakan clear mid cepat lalu rotasi bantu Gold Lane atau kontes Turtle.",
            },
        };
    }

    if (primaryClass === "Assassin") {
        return {
            tags: ["high-mobility", "dive-assassin", "burst-damage"],
            strongAgainstTags: ["poke-range", "burst-damage"],
            weakAgainstTags: ["heavy-cc", "anti-dash", "tanky-frontline"],
            specialty: ["Pick-Off", "High Mobility"],
            build: {
                label: "Standard Burst Assassin",
                description: "Build penetrasi cepat untuk mengeliminasi backline musuh.",
                itemSlugs: [
                    "tough-boots",
                    "sky-piercer",
                    "hunter-strike",
                    "blade-of-the-heptaseas",
                    "malefic-roar",
                    "blade-of-despair",
                ],
                situationalSlugs: ["sea-halberd", "rose-gold-meteor", "immortality"],
            },
            emblem: {
                mainEmblem: "Custom Assassin Emblem",
                talents: ["Rupture", "Seasoned Hunter", "Killing Spree"],
                battleSpells: isJungler ? ["Retribution"] : ["Flicker", "Petrify"],
                note: "Tunggu skill CC utama Roamer/Mage musuh keluar sebelum masuk ke backline.",
            },
        };
    }

    if (primaryClass === "Tank") {
        return {
            tags: ["tanky-frontline", "heavy-cc"],
            strongAgainstTags: ["dive-assassin", "burst-damage"],
            weakAgainstTags: ["anti-tank", "poke-range"],
            specialty: ["Frontline", "Crowd Control"],
            build: {
                label: "Standard Frontline Tank",
                description: "Durabilitas seimbang menghadapi damage Physical & Magic sekaligus anti-heal.",
                itemSlugs: [
                    "tough-boots",
                    "dominance-ice",
                    "antique-cuirass",
                    "valkyries-shield",
                    "thunder-belt",
                    "immortality",
                ],
                situationalSlugs: ["radiant-armor", "blade-armor", "chastise-pauldron"],
            },
            emblem: {
                mainEmblem: "Custom Tank Emblem",
                talents: ["Firmness", "Pull Yourself Together", "Concussive Blast"],
                battleSpells: isJungler ? ["Retribution"] : ["Flicker", "Vengeance"],
                note: "Buka vision di semak sungai sebelum Turtle/Lord spawn agar carry aman.",
            },
        };
    }

    if (primaryClass === "Support") {
        return {
            tags: ["shield-heal", "sustain-regen"],
            strongAgainstTags: ["poke-range", "burst-damage"],
            weakAgainstTags: ["dive-assassin", "heavy-cc"],
            specialty: ["Heal & Shield", "Utility"],
            build: {
                label: "Standard Support Utility",
                description: "Memaksimalkan efek penyembuhan, shield penyelamat, dan CDR.",
                itemSlugs: [
                    "tough-boots",
                    "flask-of-the-oasis",
                    "enchanted-talisman",
                    "dominance-ice",
                    "oracle",
                    "immortality",
                ],
                situationalSlugs: ["valkyries-shield", "fleeting-time", "winter-crown"],
            },
            emblem: {
                mainEmblem: "Custom Support Emblem",
                talents: ["Agility", "Pull Yourself Together", "Focusing Mark"],
                battleSpells: ["Flicker", "Purify"],
                note: "Jaga jarak di belakang Tank/Fighter dan prioritaskan perlindungan ke carry utama.",
            },
        };
    }

    // Default: Fighter
    return {
        tags: ["sustain-regen", "tanky-frontline"],
        strongAgainstTags: ["dive-assassin", "burst-damage"],
        weakAgainstTags: ["anti-tank", "poke-range"],
        specialty: ["Sustain Duel", "Zone Control"],
        build: {
            label: "Standard EXP Bruiser",
            description: "Keseimbangan damage sustain War Axe dan ketahanan teamfight.",
            itemSlugs: [
                "tough-boots",
                "war-axe",
                "dominance-ice",
                "queens-wings",
                "oracle",
                "immortality",
            ],
            situationalSlugs: ["antique-cuirass", "valkyries-shield", "sea-halberd"],
        },
        emblem: {
            mainEmblem: "Custom Fighter Emblem",
            talents: ["Firmness", "Festival of Blood", "Brave Smite"],
            battleSpells: isJungler ? ["Retribution"] : ["Flicker", "Vengeance"],
            note: "Menangkan gelombang minion EXP sebelum menit ke-2 untuk rotasi duluan ke Turtle.",
        },
    };
}

function hydrateHero(entry: HeroRosterEntry): Hero {
    const override = DETAILED_HERO_OVERRIDES[entry.slug];
    const archetype = HERO_ARCHETYPE_OVERRIDES[entry.slug];

    if (override) {
        return {
            id: entry.id,
            slug: entry.slug,
            name: entry.name,
            classes: entry.classes,
            roles: entry.roles,
            releaseYear: entry.releaseYear,
            dataStatus: "complete",
            ...override,
        };
    }

    const tier = entry.defaultTier ?? "A";
    const base = TIER_BASE_STATS[tier];
    // Variasi angka deterministik berbasis ID (stabil antara SSR & client tanpa hydration mismatch)
    const jitter = ((entry.id * 7) % 15) / 10 - 0.7;
    const profile = inferClassProfile(entry);

    return {
        id: entry.id,
        slug: entry.slug,
        name: entry.name,
        title: `${entry.classes.join(" / ")} · Rilis ${entry.releaseYear}`,
        classes: entry.classes,
        roles: entry.roles,
        releaseYear: entry.releaseYear,
        dataStatus: "basic",
        specialty: archetype?.specialty ?? profile.specialty,
        damageType: archetype?.damageType ?? inferDamageType(entry.classes),
        tier,
        difficulty: entry.classes.includes("Assassin") ? 3 : 2,
        accentColor: ROLE_ACCENT[entry.roles[0]],
        stats: {
            winRate: Number((base.wr + jitter).toFixed(1)),
            pickRate: Number(Math.max(0.3, base.pr + jitter * 0.4).toFixed(1)),
            banRate: Number(Math.max(0.2, base.br + jitter * 2).toFixed(1)),
        },
        tags: archetype?.tags ?? profile.tags,
        strongAgainstTags: archetype?.strongAgainstTags ?? profile.strongAgainstTags,
        weakAgainstTags: archetype?.weakAgainstTags ?? profile.weakAgainstTags,
        skills: [
            {
                slot: "Passive",
                name: `Pasif ${entry.name}`,
                usage: `Efek pasif inti ${entry.name} sebagai ${entry.classes.join("/")}.`,
                tip: "Manfaatkan keunggulan pasif sejak fase laning awal untuk unggul tempo.",
            },
            {
                slot: "Skill 1",
                name: "Skill 1 (Utama / Poke)",
                usage: "Sumber damage utama atau alat clear wave/farming tercepat.",
                tip: "Prioritaskan naik level Skill 1 terlebih dahulu saat tidak mengambil Ultimate.",
            },
            {
                slot: "Skill 2",
                name: "Skill 2 (Mobilitas / Utilitas)",
                usage: "Alat reposisi, mengejar target, atau membuka ruang kabur saat di-gank.",
                tip: "Jangan buang sembarangan saat posisi Jungler musuh belum terlihat di minimap.",
            },
            {
                slot: "Ultimate",
                name: "Ultimate (Penentu Teamfight)",
                usage: `Skill pamungkas ${entry.name} untuk membalikkan teamfight atau mengamankan objektif.`,
                tip: "Sinkronkan timing Ultimate dengan inisiasi Roamer atau kontes Turtle/Lord.",
            },
        ],
        counters: {
            strongAgainst: [],
            weakAgainst: [],
        },
        builds: [archetype?.build ?? profile.build],
        emblem: archetype?.emblem ?? profile.emblem,
    };
}

export const HERO_PORTRAITS: Record<string, string> = {};
interface OfficialHeroSync {
    id: number;
    slug: string;
    name: string;
    classes: HeroClass[];
    roles: LaneRole[];
    specialty: string[];
    difficulty: 1 | 2 | 3;
    image?: string;
    stats?: {
        winRate: number;
        pickRate: number;
        banRate: number;
    };
    statsMythic?: {
        winRate: number;
        pickRate: number;
        banRate: number;
    };
    winRateByDuration?: HeroDurationPoint[];
    synergies?: HeroSynergyRef[];
    skills: {
        slot: HeroSkill["slot"];
        name: string;
        icon?: string;
        cooldown?: string;
        usage: string;
    }[];
    counters?: {
        strongAgainst: { heroSlug: string; reason: string }[];
        weakAgainst: { heroSlug: string; reason: string }[];
    };
}

interface OfficialSyncFile {
    syncedAt: string | null;
    patchVersion?: string;
    lanes: Partial<Record<LaneRole, string>>;
    heroes: OfficialHeroSync[];
}

const OFFICIAL_SYNC = officialSyncRaw as OfficialSyncFile;
const OFFICIAL_BY_SLUG = new Map(
    (OFFICIAL_SYNC.heroes ?? []).map((h) => [h.slug, h])
);

const SLUG_ALIASES: Record<string, string> = {
    "popol-and-kupa": "popol-kupa",
};

export function computeTierFromLiveStats(
    winRate: number,
    banRate: number,
    fallback: TierRank,
    pickRate?: number
): TierRank {
    if (!Number.isFinite(winRate) || winRate <= 0) return fallback;
    const pr = typeof pickRate === "number" && Number.isFinite(pickRate) ? pickRate : 1.0;
    if (banRate >= 35 || (winRate >= 53.8 && banRate >= 10) || (winRate >= 53.0 && pr >= 1.5 && banRate >= 8)) {
        return "S+";
    }
    if (banRate >= 15 || (winRate >= 51.8 && (pr >= 0.7 || banRate >= 5)) || (winRate >= 53.2 && pr >= 0.35)) {
        return "S";
    }
    if (banRate >= 4 || (winRate >= 49.8 && (pr >= 0.4 || banRate >= 1.5)) || winRate >= 51.5) {
        return "A";
    }
    if (winRate >= 48.0) return "B";
    return "C";
}

function applyPatch2223SkillFixes(slug: string, skills: HeroSkill[]): HeroSkill[] {
    return skills.map((sk) => {
        if (slug === "franco") {
            if (sk.slot === "Passive") {
                return {
                    ...sk,
                    usage: sk.usage.replace(
                        /memulihkan 1% Max HP/i,
                        "memulihkan 2% Max HP (Hotfix 2 Des)"
                    ),
                    tip: "Regen pasif di luar kombat kini digandakan ke 2% Max HP/detik — manfaatkan untuk rotasi aktif antar lane.",
                };
            }
            if (sk.slot === "Skill 1") {
                return {
                    ...sk,
                    cooldown: "CD: 14–10 · Mana Cost: 95–145 (Buff 2 Des)",
                };
            }
        }
        if (slug === "mathilda" && sk.slot === "Skill 1") {
            return {
                ...sk,
                cooldown: "CD: 7.5 · Mana Cost: 50 (Buff 2 Des)",
                usage: sk.usage
                    .replace(/275/g, "365")
                    .replace(/40%/g, "30%"),
                tip: "Hotfix 2 Des (2.2.23a): Base Damage Soul Bloom naik 275–500 → 365–665 dengan Decay Ratio turun 40% → 30%.",
            };
        }
        if (slug === "popol-kupa") {
            if (sk.slot === "Skill 1") {
                return {
                    ...sk,
                    usage: sk.usage
                        .replace(/memberikan 80 \(/i, "memberikan 150 (")
                        .replace(/40 \(/i, "100 ("),
                    tip: "Hotfix 2 Des (2.2.23a): Bonus Attack Speed dihapus, diganti kenaikan Base Damage Spear (150–210) & Bite (100–160).",
                };
            }
            if (sk.slot === "Skill 2") {
                return {
                    ...sk,
                    usage: sk.usage.replace(/sebesar 240 \(/i, "sebesar 350 ("),
                    tip: "Hotfix 2 Des (2.2.23a): Base Shield naik menjadi 350 flat di semua level & efek slow saat Kupa kembali dihapus.",
                };
            }
            if (sk.slot === "Ultimate" && /Popol's Surprise/i.test(sk.name)) {
                return {
                    ...sk,
                    tip: "Catatan Revamp: Popol's Surprise adalah Skill 3 (trap, maks 4 aktif); Ultimate aslinya adalah We Are Angry! (mode Alpha Wolf 9 detik).",
                };
            }
        }
        if (slug === "aldous" && sk.slot === "Skill 2") {
            return {
                ...sk,
                cooldown: "CD: 8 (Semua Level) · Mana Cost: 80",
                usage: sk.usage.replace(
                    /30% Pengurangan Damage/i,
                    "30%–55% Pengurangan Damage (Buff 2.2.23)"
                ),
            };
        }
        if (slug === "joy" && sk.slot === "Skill 2") {
            return {
                ...sk,
                cooldown: "CD: 7 (Semua Level · Buff 2 Des)",
            };
        }
        if (slug === "freya" && sk.slot === "Skill 2") {
            return {
                ...sk,
                cooldown: "CD: 9–7 (0.4s jeda kombo) · 70% DMG ke Creep (Buff 2 Des)",
            };
        }
        return sk;
    });
}

function mergeCounterLists(
    primary: { heroSlug: string; reason: string }[],
    secondary: { heroSlug: string; reason: string }[]
): { heroSlug: string; reason: string }[] {
    const seen = new Set<string>();
    const merged: { heroSlug: string; reason: string }[] = [];
    for (const item of [...primary, ...secondary]) {
        if (!item?.heroSlug || seen.has(item.heroSlug)) continue;
        seen.add(item.heroSlug);
        merged.push(item);
    }
    return merged;
}

function enrichBidirectionalCounters(heroes: Hero[]): Hero[] {
    const bySlug = new Map(heroes.map((h) => [h.slug, h]));
    const strongMap = new Map<string, { heroSlug: string; reason: string }[]>(
        heroes.map((h) => [h.slug, [...h.counters.strongAgainst]])
    );
    const weakMap = new Map<string, { heroSlug: string; reason: string }[]>(
        heroes.map((h) => [h.slug, [...h.counters.weakAgainst]])
    );

    for (const h of heroes) {
        for (const w of h.counters.weakAgainst) {
            const counterHero = bySlug.get(w.heroSlug);
            const targetStrong = strongMap.get(w.heroSlug);
            if (
                counterHero &&
                targetStrong &&
                targetStrong.length < 10 &&
                !targetStrong.some((c) => c.heroSlug === h.slug)
            ) {
                targetStrong.push({
                    heroSlug: h.slug,
                    reason: counterHero.name + " efektif menekan " + h.name + ": " + w.reason,
                });
            }
        }
        for (const s of h.counters.strongAgainst) {
            const victimHero = bySlug.get(s.heroSlug);
            const targetWeak = weakMap.get(s.heroSlug);
            if (
                victimHero &&
                targetWeak &&
                targetWeak.length < 10 &&
                !targetWeak.some((c) => c.heroSlug === h.slug)
            ) {
                targetWeak.push({
                    heroSlug: h.slug,
                    reason: victimHero.name + " kesulitan melawan " + h.name + ": " + s.reason,
                });
            }
        }
    }

    return heroes.map((h) => ({
        ...h,
        counters: {
            strongAgainst: strongMap.get(h.slug) ?? h.counters.strongAgainst,
            weakAgainst: weakMap.get(h.slug) ?? h.counters.weakAgainst,
        },
    }));
}
function mergeOfficialData(hero: Hero): Hero {
    const canonicalSlug = SLUG_ALIASES[hero.slug] ?? hero.slug;
    const official = OFFICIAL_BY_SLUG.get(canonicalSlug);
    const patchMeta = PATCH_2223_HERO_META[canonicalSlug];

    if (!official) {
        return patchMeta
            ? { ...hero, patchStatus: patchMeta.status, patchSummary: patchMeta.summary }
            : hero;
    }

    const hasHandcraftedTips = hero.dataStatus === "complete";

    const rawMergedSkills: HeroSkill[] =
        official.skills.length >= 3
            ? official.skills.map((oSkill) => {
                const existing = hero.skills.find((s) => s.slot === oSkill.slot);
                return {
                    slot: oSkill.slot,
                    name: oSkill.name,
                    icon: oSkill.icon,
                    cooldown: oSkill.cooldown ?? existing?.cooldown,
                    usage: oSkill.usage || existing?.usage || "",
                    tip: hasHandcraftedTips && existing?.tip ? existing.tip : "",
                };
            })
            : hero.skills;

    const mergedSkills = applyPatch2223SkillFixes(canonicalSlug, rawMergedSkills);

    const baseStats = official.stats
        ? {
            winRate: official.stats.winRate,
            pickRate: official.stats.pickRate,
            banRate: official.stats.banRate,
        }
        : hero.stats;

    const liveTier = official.stats
        ? computeTierFromLiveStats(baseStats.winRate, baseStats.banRate, hero.tier, baseStats.pickRate)
        : hero.tier;

    const mustBanReason =
        baseStats.banRate >= 25 || liveTier === "S+"
            ? hero.stats.mustBanReason ??
            patchMeta?.summary ??
            `Tekanan ban ${baseStats.banRate.toFixed(1)}% (WR ${baseStats.winRate.toFixed(1)}%) di Mythical Glory+ Patch 2.2.23.`
            : undefined;

    return {
        ...hero,
        id: official.id || hero.id,
        slug: canonicalSlug,
        name: official.name || hero.name,
        classes: official.classes.length > 0 ? official.classes : hero.classes,
        roles: official.roles.length > 0 ? official.roles : hero.roles,
        specialty:
            official.specialty.length > 0 ? official.specialty : hero.specialty,
        difficulty: official.difficulty ?? hero.difficulty,
        image: official.image ?? hero.image,
        tier: liveTier,
        dataStatus: official.skills.length >= 3 ? "complete" : hero.dataStatus,
        patchStatus: patchMeta?.status,
        patchSummary: patchMeta?.summary,
        stats: {
            ...baseStats,
            mustBanReason,
        },
        winRateByDuration: official.winRateByDuration,
        synergies: official.synergies,
        skills: mergedSkills,
        counters: {
            strongAgainst: mergeCounterLists(
                hero.counters.strongAgainst,
                official.counters?.strongAgainst ?? []
            ),
            weakAgainst: mergeCounterLists(
                hero.counters.weakAgainst,
                official.counters?.weakAgainst ?? []
            ),
        },
    };
}

// 1. Hydrate & merge seluruh hero dari roster utama
const BASE_HEROES: Hero[] = HERO_ROSTER.map((entry) =>
    mergeOfficialData(hydrateHero(entry))
);
const EXISTING_SLUGS = new Set(BASE_HEROES.map((h) => h.slug));

// 2. Fallback bila ada hero baru di API Moonton yang belum terdaftar di roster
const EXTRA_OFFICIAL_HEROES: Hero[] = (OFFICIAL_SYNC.heroes ?? [])
    .filter((oh) => !EXISTING_SLUGS.has(oh.slug))
    .map((oh) => {
        const entry: HeroRosterEntry = {
            id: oh.id || BASE_HEROES.length + 1,
            slug: oh.slug,
            name: oh.name,
            classes: oh.classes.length > 0 ? oh.classes : ["Fighter"],
            roles: oh.roles.length > 0 ? oh.roles : ["exp"],
            releaseYear: 2026,
            defaultTier: "S",
        };
        return mergeOfficialData(hydrateHero(entry));
    });

export const HEROES: Hero[] = [...BASE_HEROES, ...EXTRA_OFFICIAL_HEROES].sort(
    (a, b) => a.id - b.id
);

export const HERO_MAP: Record<string, Hero> = Object.fromEntries(
    HEROES.map((hero) => [hero.slug, hero])
);

export const HERO_MYTHIC_STATS: Record<
    string,
    { winRate: number; pickRate: number; banRate: number }
> = Object.fromEntries(
    (OFFICIAL_SYNC.heroes ?? [])
        .filter((h) => h.statsMythic)
        .map((h) => [h.slug, h.statsMythic!])
);

export type RankBracket = "epic" | "legend" | "mythic" | "honor" | "glory";

export interface HeroRankStats {
    winRate: number;
    pickRate: number;
    banRate: number;
}

export const RANK_BRACKET_ORDER: RankBracket[] = [
    "epic",
    "legend",
    "mythic",
    "honor",
    "glory",
];

export const RANK_BRACKET_META: Record<
    RankBracket,
    {
        label: string;
        shortLabel: string;
        range: string;
        isHonorBattlefield: boolean;
        banRule: string;
        battlefieldNote: string;
        skillNote: string;
    }
> = {
    epic: {
        label: "Epic",
        shortLabel: "Epic",
        range: "Di bawah Mythic (bigrank 5)",
        isHonorBattlefield: false,
        banRule: "Draft Pick Standar",
        battlefieldNote: "Aturan Battlefield standar (Siege Minion Gold Lane +40% Gold).",
        skillNote: "Semua angka skill hero memakai nilai standar tanpa modifikasi Mythical Honor Battlefield.",
    },
    legend: {
        label: "Legend",
        shortLabel: "Legend",
        range: "Di bawah Mythic (bigrank 6)",
        isHonorBattlefield: false,
        banRule: "Draft Pick Standar",
        battlefieldNote: "Aturan Battlefield standar (Siege Minion Gold Lane +40% Gold).",
        skillNote: "Semua angka skill hero memakai nilai standar; mulai banyak counter-pick tapi makro masih variatif.",
    },
    mythic: {
        label: "Mythic",
        shortLabel: "Mythic",
        range: "0-24 Bintang (bigrank 7)",
        isHonorBattlefield: false,
        banRule: "10 Ban Penuh",
        battlefieldNote: "Sistem 10 Ban penuh aktif; ekonomi Gold Lane masih di aturan standar (+40% Siege Gold).",
        skillNote: "Angka skill hero masih standar; dominasi bergeser ke hero objektif & teamfight terkoordinasi.",
    },
    honor: {
        label: "Mythical Honor",
        shortLabel: "Honor",
        range: "25-49 Bintang (bigrank 8)",
        isHonorBattlefield: true,
        banRule: "10 Ban Penuh · Honor Battlefield",
        battlefieldNote: "Mythical Honor Battlefield aktif (Patch 2.2.38): Bonus Gold Siege Minion Gold Lane +60% di early game & penyesuaian hero khusus Honor.",
        skillNote: "Penyesuaian skill khusus Honor (Patch 2.2.38): CD Skill 2 Ixia turun 11-9 dtk -> 9-7 dtk (Melissa dihapus karena buff-nya kini berlaku di semua rank).",
    },
    glory: {
        label: "Glory & Immortal",
        shortLabel: "Glory+",
        range: "50+ & 100+ Bintang (bigrank 9)",
        isHonorBattlefield: true,
        banRule: "10 Ban Penuh · Honor Battlefield",
        battlefieldNote: "Mythical Honor Battlefield aktif (API resmi Moonton menggabungkan statistik Glory & Immortal di bigrank 9): Siege Gold Lane +60% di early game.",
        skillNote: "Penyesuaian skill khusus Honor (Patch 2.2.38): CD Skill 2 Ixia 11-9 dtk -> 9-7 dtk, dengan prioritas ban ekstrem pada hero makro & mobilitas tinggi.",
    },
};

type SyncHeroWithRanks = {
    slug: string;
    stats?: HeroRankStats;
    statsMythic?: HeroRankStats;
    statsByRank?: Partial<Record<RankBracket, HeroRankStats>>;
};

export const HERO_RANK_STATS: Record<
    string,
    Partial<Record<RankBracket, HeroRankStats>>
> = Object.fromEntries(
    ((OFFICIAL_SYNC.heroes ?? []) as SyncHeroWithRanks[]).map((h) => [
        h.slug,
        {
            ...(h.statsByRank ?? {}),
            ...(h.statsMythic && !h.statsByRank?.mythic ? { mythic: h.statsMythic } : {}),
            ...(h.stats && !h.statsByRank?.glory ? { glory: h.stats } : {}),
        },
    ])
);

export const SYNC_INFO = {
    patchVersion: OFFICIAL_SYNC.patchVersion ?? "2.2.38",
    syncedAt: OFFICIAL_SYNC.syncedAt,
    heroCount: HEROES.length,
};

export const TIER_ORDER = ["S+", "S", "A", "B", "C"] as const;