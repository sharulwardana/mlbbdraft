import { AnnualMapEffect, MapNode, MythicalHonorAdjustment } from "@/types/mlbb";

export interface MatchMilestone {
    time: string;
    phase: "Early" | "Mid" | "Late" | "Endgame";
    title: string;
    shortTitle: string;
    detail: string;
    focusIds: string[];
    accent: string;
    major?: boolean;
}

export interface BattlefieldAdjustmentSection {
    id: string;
    heading: string;
    body: string[];
}

export interface NodeStatEntry {
    key: "hp" | "attack" | "physDef" | "magicDef";
    label: string;
    base: string;
    growth?: string;
    max?: string;
}

export interface NodeSkillEntry {
    name: string;
    description: string;
}

export interface NodeSectionEntry {
    heading: string;
    kind: "reward" | "ability" | "influence" | "honor" | "vision" | "terrain" | "lane";
    paragraphs: string[];
}

export interface MapNodeOfficialDetail {
    metaPrimaryLabel: string;
    metaPrimaryValue: string;
    metaSecondaryLabel: string;
    metaSecondaryValue: string;
    note?: string;
    honorChange?: {
        label: string;
        before: string;
        after: string;
        description: string;
    };
    stats?: NodeStatEntry[];
    sections: NodeSectionEntry[];
    skills?: NodeSkillEntry[];
    lore?: string;
}

// Teks resmi "Penyesuaian Medan Tempur" dari panduan in-game MLBB
export const BATTLEFIELD_ADJUSTMENTS: BattlefieldAdjustmentSection[] = [
    {
        id: "jungle",
        heading: "Jungle",
        body: [
            "Mekanik baru, dalam 2 menit pertama, Hero yang menggunakan Retribution akan memperoleh Damage Reduction di dalam Jungle satu tim.",
        ],
    },
    {
        id: "buff-ungu",
        heading: "Buff Ungu",
        body: [
            "Mekanik baru, ketika kamp Buff Ungu dibersihkan, sebuah jalur akan muncul di belakang Creep dan berlangsung hingga mereka Respawn.",
        ],
    },
    {
        id: "buff-oranye",
        heading: "Buff Oranye",
        body: [
            "Mekanik baru, Hero yang mengeliminasi akan memperoleh Adaptive Penetration tambahan (Physical Penetration jika Physical Attack tambahan milik Hero lebih tinggi daripada Magic Power tambahannya, dan Magic Penetration jika sebaliknya).",
        ],
    },
    {
        id: "turtle",
        heading: "Turtle",
        body: [
            "Mekanik baru, selain Hero yang mengeliminasi, Hero satu tim lainnya juga akan menerima Shield satu kali.",
        ],
    },
    {
        id: "lord",
        heading: "Lord",
        body: [
            "Waktu Respawn: 4 menit >> 3 menit. Sedikit meningkatkan atribut dari Summoned Lord, sementara sedikit mengurangi peningkatan atribut Minion setelah mengeliminasi Lord.",
            "Mekanik baru, Lord akan berevolusi pada menit ke-18, memperoleh kemampuan berikut:",
            "Kemampuan 1: Lord Netral memperoleh peningkatan Damage Reduction (berkurang jika jumlah Hero di sekitar meningkat).",
            "Kemampuan 2: Defense Lord yang dipanggil meningkat seiring dengan jumlah unit satu tim di sekitar.",
            "Kemampuan 3: Unit satu tim di dekat Lord yang dipanggil memberikan Damage tambahan kepada lawan.",
        ],
    },
    {
        id: "base-turret",
        heading: "Base Turret",
        body: [
            "Penyesuaian kemampuan, Base Turret dapat memberikan Damage yang tinggi kepada Minion lawan yang memasuki jangkauan serangannya sebanyak 1 kali sebelum menit ke-12.",
        ],
    },
    {
        id: "lainnya",
        heading: "Penyesuaian Lainnya",
        body: [
            "1. Mekanik baru, Hero akan memperoleh peningkatan Movement Speed yang lebih tinggi saat meninggalkan Base setelah menit ke-18.",
            "2. Penyesuaian waktu, sekarang peristiwa pada menit ke-9 akan terjadi pada menit ke-8 (termasuk kemunculan Lord pertama, penghapusan Skill Defense Inner Turret, dan waktu saat Roamer mulai memperoleh hadiah Minion/Creep).",
            "3. Gelombang Siege Minion Khusus: 7 >> 10 (menit ke-3,5 >> menit ke-5). Total hadiah Siege Minion pada dasarnya tidak berubah.",
            "4. Peningkatan Crab: menit ke-3 >> menit ke-2.",
            "5. Peningkatan Movement Speed Minion: menit ke-9 >> menit ke-12.",
            "6. Peningkatan Durasi Respawn: menit ke-15 >> menit ke-18 (sedikit mengurangi durasi Respawn di antara menit ke-15 hingga 18).",
        ],
    },
];

// Event timeline sesuai bar in-game MLBB (Document/MapShow.bytes tab=4)
export const MATCH_TIMELINE: MatchMilestone[] = [
    {
        time: "2 Menit",
        phase: "Early",
        title: "Turtle Pertama telah muncul.",
        shortTitle: "Turtle Muncul",
        detail:
            "Turtle pertama muncul di sungai, Jungler tidak lagi menerima damage tambahan di Area Jungle lawan, dan Scavenger Crab ditingkatkan.",
        focusIds: ["turtle-pit", "exp-lane"],
        accent: "text-ink-primary border-white/12 bg-white/[0.04]",
        major: true,
    },
    {
        time: "5 Menit",
        phase: "Early",
        title: "Shield Outer Turret hilang.",
        shortTitle: "Shield Turret Hilang",
        detail:
            "Energy Shield Outer Turret menghilang, hadiah bonus Siege Minion (10 gelombang pertama) dihapus, dan pengurangan hadiah Minion bagi Jungler dihapus.",
        focusIds: ["honor-outer-top", "gold-lane"],
        accent: "text-ink-primary border-white/12 bg-white/[0.04]",
        major: true,
    },
    {
        time: "8 Menit",
        phase: "Mid",
        title: "Lord Pertama telah muncul.",
        shortTitle: "Lord Muncul",
        detail:
            "Lord pertama muncul menggantikan Turtle, Skill Defense Inner Turret berakhir, dan Hero Roamer mulai membagikan hadiah Minion/Creep.",
        focusIds: ["lord-pit", "honor-inner-mid"],
        accent: "text-ink-primary border-white/12 bg-white/[0.04]",
        major: true,
    },
    {
        time: "12 Menit",
        phase: "Late",
        title: "Movement Speed Minion meningkat drastis.",
        shortTitle: "Mempercepat Minion",
        detail:
            "Skill Defense Base Turret (Holy Defense) berakhir dan Movement Speed seluruh Minion meningkat 30 (hingga 120) setiap menit.",
        focusIds: ["lord-pit", "honor-base-turret"],
        accent: "text-ink-primary border-white/12 bg-white/[0.04]",
        major: true,
    },
    {
        time: "18 Menit",
        phase: "Endgame",
        title: "Lord berevolusi.",
        shortTitle: "Lord Berevolusi",
        detail:
            "Lord berevolusi dengan Damage Reduction dan Lord's Aura, waktu hidup kembali meningkat drastis, serta peningkatan Movement Speed yang besar saat keluar Base.",
        focusIds: ["lord-pit", "honor-fountain"],
        accent: "text-ink-primary border-white/12 bg-white/[0.04]",
        major: true,
    },
];

// Koordinat (x, y) dikalibrasi 1:1 tepat terhadap public/images/map/sanctum-base.jpg (1600x1104 native 2K)
export const MAP_NODES: MapNode[] = [
    // ==================== LANING (5 POSISI RESMI IN-GAME) ====================
    {
        id: "gold-lane",
        name: "Gold Lane",
        shortLabel: "Gold Lane",
        category: "lane",
        modes: ["laning"],
        recommendedClasses: "Terbaik untuk Marksman",
        x: 34.0,
        y: 20.5,
        spawnTime: "Spawn Pertama: 10 detik",
        respawnTime: "Gelombang tiap 30 detik",
        effect:
            "Marksman mengandalkan equipment dan direkomendasikan untuk farming di Gold Lane. Gold Lane adalah side lane yang berada jauh dari lokasi Turtle pertama muncul.",
        proTip:
            "Manfaatkan bonus 30% Gold dari 10 gelombang pertama Siege Minion dan pantau rotasi Jungler/Roamer lawan sebelum mengikis Energy Shield turret.",
    },
    {
        id: "roam-role",
        name: "Roam",
        shortLabel: "Roam",
        category: "lane",
        modes: ["laning"],
        recommendedClasses: "Terbaik untuk Support atau Tank",
        x: 34.0,
        y: 34.5,
        spawnTime: "Aktif sejak 00:00",
        respawnTime: "Rotasi antar lane & objektif",
        effect:
            "Support dan Tank tidak bergantung pada equipment dan direkomendasikan untuk menjadi Roamer karena lebih baik dalam melindungi rekan saat laning dan memulai team fight.",
        proTip:
            "Bantu Mid Laner membersihkan wave lebih dulu, lalu kuasai semak di sekitar sungai 15 detik sebelum Turtle muncul.",
    },
    {
        id: "jungle-role",
        name: "Jungle",
        shortLabel: "Jungle",
        category: "lane",
        modes: ["laning"],
        recommendedClasses: "Terbaik untuk Assassin",
        x: 40.5,
        y: 48.0,
        spawnTime: "Creep muncul 25 detik",
        respawnTime: "Buff 90 dtk / Camp 70 dtk",
        effect:
            "Assassin memiliki damage tertinggi dan direkomendasikan untuk farming di Jungle menggunakan Retribution serta Jungling Boots untuk bonus Gold & EXP dari Creep.",
        proTip:
            "Hindari invasi terlalu dalam selama 5 menit pertama karena hero rekan menerima 20% damage tambahan di Jungle Lawan.",
    },
    {
        id: "mid-lane",
        name: "Mid Lane",
        shortLabel: "Mid Lane",
        category: "lane",
        modes: ["laning"],
        recommendedClasses: "Terbaik untuk Mage",
        x: 59.5,
        y: 47.0,
        spawnTime: "Spawn Pertama: 10 detik",
        respawnTime: "Gelombang tiap 30 detik",
        effect:
            "Mage unggul dalam membersihkan lane dan direkomendasikan mengambil Mid Lane untuk memanfaatkan jalur lebih pendek dan membantu lane lain.",
        proTip:
            "10 gelombang pertama Mid Lane terdiri dari 4 Minion biasa tanpa Siege Minion—bersihkan cepat lalu rotasi ke Gold Lane atau area Turtle.",
    },
    {
        id: "exp-lane",
        name: "EXP Lane",
        shortLabel: "EXP Lane",
        category: "lane",
        modes: ["laning"],
        recommendedClasses: "Terbaik untuk Fighter atau Tank",
        x: 73.0,
        y: 80.5,
        spawnTime: "Spawn Pertama: 10 detik",
        respawnTime: "Gelombang tiap 30 detik",
        effect:
            "Fighter mengandalkan level dan direkomendasikan pergi ke EXP Lane agar naik level lebih cepat dan mengikuti pertempuran perebutan Turtle pertama.",
        proTip:
            "Amankan prioritas 10 gelombang Siege Minion (+30% EXP) supaya sudah mencapai level 4 saat masuk ke area sungai Turtle menit ke-2.",
    },

    // ==================== CREEP (9 TITIK ASLI SANCTUM ISLAND) ====================
    {
        id: "lord-pit",
        name: "Elemental Lord",
        shortLabel: "Lord",
        alias: "Sanctum Lord",
        category: "objective",
        modes: ["creep"],
        x: 44.5,
        y: 33.0,
        spawnTime: "Setelah 8 menit",
        respawnTime: "3 menit (2,5 menit di mnt 18)",
        effect:
            "Bergabung dengan tim pengeliminasi pada kemunculan minion berikutnya, menabrak Turret lawan sebesar 30% Max HP (50% setelah berevolusi pada menit ke-18), dan memberi aura Magic Damage tambahan.",
        proTip:
            "Dorong wave Mid dan side lane sebelum memulai Lord agar lawan kesulitan melakukan kontes Retribution dan waspadai stack Physical Penetration Lord hingga 100%.",
    },
    {
        id: "turtle-pit",
        name: "Dragon Turtle",
        shortLabel: "Turtle",
        alias: "Cryoturtle",
        category: "objective",
        modes: ["creep"],
        x: 76.5,
        y: 61.5,
        spawnTime: "2 menit",
        respawnTime: "2 menit (berhenti mnt 8)",
        effect:
            "Lokasi Turtle pertama menentukan EXP Lane dan memunculkan arus sungai (+50% Movement Speed). Pengeliminasi memperoleh Shield 400 (+40 × Level Hero) dan Adaptive Attack 25 (+3 × Level Hero), sementara rekan tim menerima Shield 200 (+20 × Level Hero).",
        proTip:
            "Kuasai semak dan manfaatkan arus sungai 15 detik sebelum Turtle muncul agar Jungler punya ruang aman saat adu Retribution.",
    },
    {
        id: "purple-buff",
        name: "Thunder Fenrir",
        shortLabel: "Buff Ungu",
        alias: "Buff Ungu",
        category: "buff",
        modes: ["creep"],
        x: 40.5,
        y: 48.0,
        mirror: { x: 78.5, y: 45.0, label: "Thunder Fenrir Lawan" },
        spawnTime: "25 detik",
        respawnTime: "90 detik",
        effect:
            "Selama 75 detik mengurangi 10% cooldown skill, 40% penggunaan mana, dan 20% penggunaan energy, serta memulihkan Max HP saat mengeliminasi unit (3% minion, 5% hero, 12% creep).",
        proTip:
            "Dalam 2 menit pertama, buff otomatis masuk ke Jungler rekan terdekat yang baru memberi damage meski ter-last-hit hero non-Jungler. Ambil juga 3 Buah di tanah untuk regen tambahan.",
    },
    {
        id: "orange-buff",
        name: "Molten Fiend",
        shortLabel: "Buff Oranye",
        alias: "Buff Oranye",
        category: "buff",
        modes: ["creep"],
        x: 57.5,
        y: 69.5,
        mirror: { x: 61.5, y: 27.5, label: "Molten Fiend Lawan" },
        spawnTime: "25 detik",
        respawnTime: "90 detik",
        effect:
            "Selama 75 detik memberikan Adaptive Penetration (5% untuk Assassin/Fighter/Tank dengan 60% slow; 10% untuk Marksman/Mage/Support dengan 20% slow) dan True Damage tambahan Soul of Lava.",
        proTip:
            "Di fase late game, Jungler bertipe Tank/Utility sebaiknya menyerahkan Molten Fiend ke Marksman untuk memaksimalkan penetration dan True Damage.",
    },
    {
        id: "lithowanderer",
        name: "Lithowanderer",
        shortLabel: "Lithowanderer",
        alias: "Walkie Grass",
        category: "river",
        modes: ["creep"],
        x: 75.5,
        y: 54.0,
        mirror: { x: 43.5, y: 41.5, label: "Titik Spawn Sungai Atas" },
        spawnTime: "48 detik",
        respawnTime: "1 menit",
        effect:
            "Memberikan Walkie Grass (+15% Movement Speed di sungai, +1% Mana/detik ke rekan sekitar) dan memunculkan Stone Roamer yang berpatroli selama 45 detik (tahan 10 serangan).",
        proTip:
            "Lithowanderer memiliki 60 Physical Defense namun 0 Magic Defense—ajak Mid Laner Mage membantu clear lebih cepat pada detik ke-48.",
    },
    {
        id: "gold-crab",
        name: "Scavenger Crab",
        shortLabel: "Gold Crab",
        alias: "Gold / EXP Crab",
        category: "river",
        modes: ["creep"],
        x: 88.0,
        y: 66.5,
        mirror: { x: 35.5, y: 31.5, label: "Scavenger Crab Atas" },
        spawnTime: "42 detik",
        respawnTime: "45 detik",
        effect:
            "Scavenger Crab di Gold Lane menjatuhkan 1 Coin (+80 Gold, meningkat seiring waktu), sedangkan di EXP Lane menjatuhkan 1 EXP Scroll (+70 EXP, meningkat seiring waktu).",
        proTip:
            "Crab tidak langsung memulihkan HP saat keluar dari pertarungan, jadi kamu bisa mencicilnya di sela gelombang minion tanpa kehilangan last-hit.",
    },
    {
        id: "horned-lizard",
        name: "Horned Lizard",
        shortLabel: "Horned Lizard",
        alias: "Scaled Lizard",
        category: "camp",
        modes: ["creep"],
        x: 32.5,
        y: 43.0,
        mirror: { x: 87.5, y: 51.5, label: "Horned Lizard Lawan" },
        spawnTime: "25 detik",
        respawnTime: "70 detik",
        effect:
            "Memulihkan 5% Mana dan 350 HP selama 2 detik saat dieliminasi. Memperoleh 70 Physical & Magic Defense tambahan ketika HP di bawah 50%.",
        proTip:
            "Simpan skill burst atau Retribution saat HP Horned Lizard mendekati 50% agar tidak melambat terkena lonjakan +70 Defense.",
    },
    {
        id: "lava-golem",
        name: "Lava Golem",
        shortLabel: "Lava Golem",
        alias: "Rockursa",
        category: "camp",
        modes: ["creep"],
        x: 61.5,
        y: 63.0,
        mirror: { x: 58.0, y: 32.0, label: "Lava Golem Lawan" },
        spawnTime: "25 detik",
        respawnTime: "70 detik",
        effect:
            "Memulihkan 5% Max Mana dan 350 HP selama 2 detik saat dieliminasi. Memiliki HP awal tertinggi di antara camp kecil (6400) tanpa kemampuan tambahan lain.",
        proTip:
            "Sapu cepat di antara rotasi Mid dan Buff Oranye, lalu tahan Retribution bila kontes Turtle segera dimulai.",
    },
    {
        id: "fire-beetle",
        name: "Fire Beetle",
        shortLabel: "Fire Beetle",
        alias: "Crammer",
        category: "camp",
        modes: ["creep"],
        x: 72.0,
        y: 73.0,
        mirror: { x: 48.0, y: 24.5, label: "Fire Beetle Lawan" },
        spawnTime: "25 detik",
        respawnTime: "70 detik",
        effect:
            "Memulihkan 5% Max Mana dan 350 HP selama 2 detik saat dieliminasi. Setelah tumbang, mengeluarkan Little Fire Beetle yang bertahan hingga 15 detik.",
        proTip:
            "Pastikan menuntaskan Little Fire Beetle untuk tambahan stack pasif/jungling sebelum keluar ke jalur EXP atau sungai Turtle.",
    },

    // ==================== MEDAN TEMPUR MYTHICAL HONOR (6 TITIK RESMI IN-GAME) ====================
    {
        id: "honor-outer-top",
        name: "Outer Turret Gold Lane",
        shortLabel: "Outer Turret Gold",
        category: "mechanic",
        modes: ["honor"],
        x: 25.5,
        y: 31.5,
        spawnTime: "Jarak Pandangan: 8 unit",
        respawnTime: "Jarak Serangan: 5 unit",
        effect:
            "Ketika Energy Shield pada Outer Turret di Gold Lane aktif (5 menit pertama), pengurangan damage untuk hero rekan di sekitar meningkat dari 15% menjadi 35%.",
        proTip:
            "Di Mythical Honor, dive ke Outer Turret Gold Lane sebelum menit ke-5 jauh lebih berisiko karena Marksman lawan mendapat 35% Damage Reduction.",
    },
    {
        id: "honor-inner-mid",
        name: "Inner Turret",
        shortLabel: "Inner Turret",
        category: "mechanic",
        modes: ["honor"],
        x: 42.2,
        y: 60.5,
        spawnTime: "Jarak Pandangan: 8 unit",
        respawnTime: "Jarak Serangan: 5 unit",
        effect:
            "Di Medan Tempur Mythical Honor, HP semua Inner Turret meningkat dari 5700 menjadi 6700. Hardened Plate memberi 50% Pengurangan Damage selama 1 menit jika Outer Turret hancur dalam 8 menit pertama.",
        proTip:
            "Manfaatkan dorongan Lord atau rotasi ke Outer Turret lain daripada memaksakan push Inner Turret ber-HP 6700 saat Hardened Plate aktif.",
    },
    {
        id: "honor-base-turret",
        name: "Base Turret",
        shortLabel: "Base Turret",
        category: "mechanic",
        modes: ["honor"],
        x: 34.8,
        y: 69.5,
        spawnTime: "Jarak Pandangan: 8 unit",
        respawnTime: "Jarak Serangan: 5 unit",
        effect:
            "Di Medan Tempur Mythical Honor, HP semua Base Turret meningkat dari 7300 menjadi 8200. Holy Defense menghantam gelombang minion lawan (80% Max HP) dan Lord (65% Max HP) plus knockback hingga menit ke-12.",
        proTip:
            "Jika menembus Base Turret sebelum menit ke-12, pancing dulu efek sekali pakai Holy Defense dengan satu wave sebelum komitmen full push.",
    },
    {
        id: "honor-base-crystal",
        name: "Base",
        shortLabel: "Base Crystal",
        category: "mechanic",
        modes: ["honor"],
        x: 25.8,
        y: 80.5,
        spawnTime: "Jarak Pandangan: 8 unit",
        respawnTime: "Jarak Serangan: 5 unit",
        effect:
            "Di Medan Tempur Mythical Honor, HP semua Base meningkat dari 7900 menjadi 9000. Self Repair memulihkan 165 HP setiap 5 detik dan menembakkan 560 True Damage per detik.",
        proTip:
            "Dengan HP 9000 dan 50% Pengurangan Damage tanpa minion, selalu kawal gelombang minion agar tidak terkena backdoor atau gagal end-game.",
    },
    {
        id: "honor-outer-bot",
        name: "Outer Turret EXP & Mid Lane",
        shortLabel: "Outer Turret EXP/Mid",
        category: "mechanic",
        modes: ["honor"],
        x: 83.0,
        y: 83.5,
        spawnTime: "Jarak Pandangan: 8 unit",
        respawnTime: "Jarak Serangan: 5 unit",
        effect:
            "Ketika Energy Shield pada Outer Turret di EXP Lane dan Mid Lane aktif (5 menit pertama), pengurangan damage untuk hero rekan di sekitar menurun dari 15% menjadi 10%.",
        proTip:
            "Pengurangan damage yang lebih tipis (10%) membuka peluang gank & dive lebih agresif di EXP dan Mid Lane sebelum menit ke-5.",
    },
    {
        id: "honor-fountain",
        name: "Fountain (Spawn Base)",
        shortLabel: "Fountain Base",
        category: "mechanic",
        modes: ["honor"],
        x: 16.5,
        y: 86.5,
        spawnTime: "Regen 10% Max HP & Mana/dtk",
        respawnTime: "1000 True Damage / detik",
        effect:
            "Hero yang tereliminasi akan Respawn di Base satu tim. Setelah meninggalkan Base, hero memperoleh 30% Movement Speed tambahan selama 5 detik (meningkat drastis setelah menit ke-18).",
        proTip:
            "Gunakan dorongan Movement Speed menit ke-18+ setelah recall cepat untuk langsung menyergap lawan yang sedang mendorong Base Turret.",
    },
];

// Data resmi 100% dari file klien game: Document/MapShow.bytes + AllLanguageIndonesian.bytes
export const MAP_NODE_DETAILS: Record<string, MapNodeOfficialDetail> = {
    "gold-lane": {
        metaPrimaryLabel: "Spawn Minion",
        metaPrimaryValue: "10 detik",
        metaSecondaryLabel: "Interval Wave",
        metaSecondaryValue: "30 detik",
        note: "Lane ini jauh dari Turtle pertama dan cocok untuk Player yang suka melakukan Farm.",
        sections: [
            {
                heading: "Gold Lane",
                kind: "lane",
                paragraphs: [
                    "Marksman mengandalkan equipment dan direkomendasikan untuk farming di Gold Lane.",
                    "Meskipun lemah di early game, Marksman bisa memanfaatkan Gold tambahan dari Siege Minion khusus untuk membeli equipment dengan lebih cepat dan memberikan damage yang tinggi di late game.",
                    "Gold Lane adalah side lane yang berada jauh dari lokasi Turtle pertama muncul.",
                ],
            },
            {
                heading: "Penglihatan Unit",
                kind: "vision",
                paragraphs: [
                    "Setiap Minion memberikan penglihatan terhadap 8 unit di sekitarnya tetapi tidak dapat mendeteksi lawan yang berada di dalam semak-semak atau mode Camouflage.",
                ],
            },
            {
                heading: "Kemampuan Minion",
                kind: "ability",
                paragraphs: [
                    "Gold Rush: 10 gelombang pertama dari Siege Minion memberikan 30% Gold tambahan.",
                    "Rapid March: Minion side lane memiliki Movement Speed yang lebih tinggi.",
                    "Surging Morale: Setelah 12 menit pertandingan, Minion mendapatkan 30 (hingga 120) Movement Speed tambahan setiap menit.",
                    "Charging Horn: Setelah Base Turret milik lawan dihancurkan, Super Minion yang lebih kuat akan mulai muncul di lane yang sesuai.",
                ],
            },
        ],
        lore: 'Cryoturtle raksasa menyerap terlalu banyak energi hingga meledak, memengaruhi seluruh medan tempur. Demi belajar dari bencana tersebut, minion di area terdampak membawa gulungan sejarah yang berat di punggung mereka. Sementara itu, area yang jauh dari ledakan luput dari krisis—emas dan permata berserakan di mana-mana, memicu demam emas di kalangan minion.',
    },
    "roam-role": {
        metaPrimaryLabel: "Rekomendasi",
        metaPrimaryValue: "Support / Tank",
        metaSecondaryLabel: "Fokus",
        metaSecondaryValue: "Vision & Inisiasi",
        sections: [
            {
                heading: "Roamer",
                kind: "lane",
                paragraphs: [
                    "Support dan Tank tidak bergantung pada equipment dan direkomendasikan untuk menjadi Roamer karena lebih baik dalam melindungi rekan saat laning.",
                    "Dengan kemampuan inisiasi atau buff yang kuat, Support dan Tank perlu mencari momen yang tepat untuk memulai team fight dan membawa tim menuju kemenangan.",
                    "Equipment Roam juga direkomendasikan, membuat rekan mereka bisa mendapatkan perolehan penuh dari minion dan creep serta memberikan bonus Gold dan EXP.",
                ],
            },
        ],
        lore: "Mempertahankan wilayah kekuasaan adalah nasib dari sebagian besar prajurit; sedangkan berkelana merupakan pilihan orang-orang pemberani yang melindungi rekan di seluruh medan tempur.",
    },
    "jungle-role": {
        metaPrimaryLabel: "Rekomendasi",
        metaPrimaryValue: "Assassin / Jungler",
        metaSecondaryLabel: "Syarat Utama",
        metaSecondaryValue: "Retribution",
        sections: [
            {
                heading: "Jungle",
                kind: "lane",
                paragraphs: [
                    "Assassin memiliki damage tertinggi dan direkomendasikan untuk farming di Jungle.",
                    "Meskipun memiliki mobilitas dan burst target tunggal tinggi, Assassin lemah di lane. Mereka harus farming di jungle saat early game dan mencari peluang untuk mengeliminasi lawan yang sedang sendiri. Jungling Boots juga direkomendasikan, karena memberikan bonus Gold & EXP dari Creep.",
                    "Perhatikan bahwa Retribution diperlukan untuk membeli Jungling Boots agar Jungler mendapatkan bonus hadiah Creep, tetapi hadiah dari Minion akan berkurang di early game.",
                ],
            },
            {
                heading: "Alur Battlefield",
                kind: "influence",
                paragraphs: [
                    "Selama 5 menit pertama, hero rekan akan menerima 20% damage tambahan di Jungle Lawan.",
                ],
            },
        ],
    },
    "mid-lane": {
        metaPrimaryLabel: "Spawn Minion",
        metaPrimaryValue: "10 detik",
        metaSecondaryLabel: "Interval Wave",
        metaSecondaryValue: "30 detik",
        note: "Lane ini lebih pendek dan cocok untuk Player yang suka melakukan Push dan Roam.",
        sections: [
            {
                heading: "Mid Lane",
                kind: "lane",
                paragraphs: [
                    "Mage unggul dalam membersihkan lane dan direkomendasikan mengambil Mid Lane untuk membantu lane lain jika dibutuhkan.",
                    "Dengan damage area yang baik untuk membersihkan lane, Mage bisa memanfaatkan keuntungan dari lane yang lebih pendek untuk farming dengan aman di early game dan melakukan rotasi kemudian.",
                ],
            },
            {
                heading: "Penglihatan Unit",
                kind: "vision",
                paragraphs: [
                    "Setiap Minion memberikan penglihatan dalam radius 8 unit tetapi tidak bisa mendeteksi lawan yang bersembunyi di dalam semak-semak atau dalam mode Camouflage.",
                ],
            },
            {
                heading: "Kemampuan Minion",
                kind: "ability",
                paragraphs: [
                    "Infantry Squad: 10 gelombang pertama terdiri dari 4 Minion biasa dan tidak ada Siege Minion.",
                    "Surging Morale: Setelah 12 menit pertandingan, Minion mendapatkan 30 (hingga 120) Movement Speed tambahan setiap menit.",
                    "Charging Horn: Setelah Base Turret lawan dihancurkan, Super Minion yang lebih kuat akan mulai muncul di lane yang sesuai.",
                ],
            },
        ],
        lore: "Imperial Sanctuary adalah negeri mulia yang diperintah oleh Lord of Light, membagi para prajurit menjadi dua faksi: merah melambangkan pedang dan biru melambangkan perisai.",
    },
    "exp-lane": {
        metaPrimaryLabel: "Spawn Minion",
        metaPrimaryValue: "10 detik",
        metaSecondaryLabel: "Interval Wave",
        metaSecondaryValue: "30 detik",
        note: "Lane ini berada di dekat Turtle pertama dan cocok untuk Player yang suka bertarung.",
        sections: [
            {
                heading: "EXP Lane",
                kind: "lane",
                paragraphs: [
                    "Fighter mengandalkan level dan direkomendasikan untuk pergi ke EXP Lane agar bisa naik level dengan lebih cepat dan mengikuti pertempuran perebutan Turtle pertama.",
                    "Seimbang dalam menyerang dan bertahan, Fighter dan Tank tertentu dapat memanfaatkan EXP tambahan dari Siege Minion khusus untuk membantu tim mereka mendapatkan keunggulan di early game.",
                    "EXP Lane adalah side lane yang lebih dekat dengan lokasi Turtle pertama muncul.",
                ],
            },
            {
                heading: "Penglihatan Unit",
                kind: "vision",
                paragraphs: [
                    "Setiap Minion memberikan penglihatan terhadap 8 unit di sekitarnya tetapi tidak bisa mendeteksi lawan yang berada di dalam semak-semak atau mode Camouflage.",
                ],
            },
            {
                heading: "Kemampuan Minion",
                kind: "ability",
                paragraphs: [
                    "Level Rush: 10 gelombang pertama dari Siege Minion memberikan 30% EXP tambahan.",
                    "Rapid March: Minion side lane memiliki Movement Speed yang lebih tinggi.",
                    "Surging Morale: Setelah 12 menit pertandingan, Minion mendapatkan 30 (hingga 120) Movement Speed tambahan setiap menit.",
                    "Charging Horn: Setelah Base Turret milik lawan dihancurkan, Super Minion yang lebih kuat akan mulai muncul di lane yang sesuai.",
                ],
            },
        ],
    },

    // ==================== 9 CREEP RESMI SANCTUM ISLAND ====================
    "lord-pit": {
        metaPrimaryLabel: "Spawn Pertama",
        metaPrimaryValue: "Setelah 8 menit",
        metaSecondaryLabel: "Waktu Respawn",
        metaSecondaryValue: "3 menit (2,5 mnt di mnt 18)",
        note: "* Berevolusi pada menit ke-18. Atribut berhenti bertambah pada menit ke-30.",
        stats: [
            { key: "hp", label: "HP", base: "33985", growth: "2242", max: "42953" },
            { key: "attack", label: "Attack", base: "589", growth: "20.15", max: "670" },
            { key: "physDef", label: "Physical Defense", base: "37" },
            { key: "magicDef", label: "Magic Defense", base: "37" },
        ],
        sections: [
            {
                heading: "Hadiah Creep",
                kind: "reward",
                paragraphs: [
                    "Bergabung dengan tim yang mengeliminasi pada kemunculan minion berikutnya, meningkatkan atribut minion rekan yang muncul secara drastis dan membantu tim melakukan push lane hingga tereliminasi. Lord yang Dipanggil mendapatkan kemampuan untuk menabrak Turret lawan, memberikan True Damage sebesar 30% Max HP Turret.",
                    "Lord Netral akan Berevolusi pada menit ke-18, kemudian mendapatkan 30%-5% Pengurangan Damage (berkurang seiring bertambahnya jumlah hero di sekitar) sementara Lord yang Dipanggil mendapatkan 15%-35% Pengurangan Damage (meningkat seiring bertambahnya jumlah hero rekan di sekitar) dan memungkinkan rekan di sekitar untuk memberikan 400 (+60% Total Physical Attack) (+60% Total Magic Power) (+3% Max HP) Magic Damage tambahan pada serangan mereka. Damage tabrakan meningkat menjadi 50% Max HP Turret. Cooldown: 2 detik.",
                    "Atribut Lord Elemental akan berhenti bertambah pada menit ke-30.",
                ],
            },
            {
                heading: "Kemampuan Netral",
                kind: "ability",
                paragraphs: [
                    "Menyerang setiap 1 detik, memberikan Physical Damage sebanyak 20% Attack + 10% Max HP target.",
                    "Mengeluarkan Thunder Strike setiap 4 detik, memberikan True Damage sebanyak 50 + 15% Max HP target di area sekitar mereka.",
                    "Melepaskan Ocean Force setiap 8 detik, memberikan 100% Attack Physical Damage ke lawan di sekitar dan menyebabkan airborne selama 1 detik setelah jeda singkat.",
                    "Meningkatkan 10% Physical Penetration setiap detik setelah memasuki pertarungan, maksimal 100%.",
                ],
            },
        ],
        skills: [
            {
                name: "Thunder Strike",
                description:
                    "Lord mengeluarkan kekuatannya, memberikan Damage yang tinggi dalam area yang luas.",
            },
            {
                name: "Ocean Force",
                description:
                    "Setelah jeda singkat, Lord memberikan Physical Damage ke lawan di sekitar dan menyebabkan Airborne ke mereka.",
            },
            {
                name: "Turret Clash",
                description:
                    "Lord yang Diperkuat akan memberikan Damage yang sangat besar kepada Turret lawan pertama di jalurnya.",
            },
            {
                name: "Lord's Aura",
                description:
                    "Lord yang Berevolusi akan memungkinkan unit di sekitar untuk memberikan Magic Damage tambahan kepada target mereka.",
            },
        ],
        lore: "Para Ancient One menciptakan Elemental Lord dengan menanamkan Primal Lightning ke dalam air laut. Sejak saat itu, Elemental Lord menjadi penjaga Sanctum Island, mengawasi hewan-hewan dan mengurung Dewa Iblis. Setelah Para Ancient One menghilang, ia kehilangan kesadaran diri dan tidak bergerak ke mana-mana, menunggu tuannya untuk kembali.",
    },
    "turtle-pit": {
        metaPrimaryLabel: "Spawn Pertama",
        metaPrimaryValue: "2 menit",
        metaSecondaryLabel: "Waktu Respawn",
        metaSecondaryValue: "2 menit",
        note: "* Berhenti melakukan Respawn setelah 8 menit.",
        stats: [
            { key: "hp", label: "HP", base: "8644", growth: "1120.5" },
            { key: "attack", label: "Attack", base: "208", growth: "17.37" },
            { key: "physDef", label: "Physical Defense", base: "15", growth: "10" },
            { key: "magicDef", label: "Magic Defense", base: "15", growth: "10" },
        ],
        sections: [
            {
                heading: "Pengaruh Medan Tempur",
                kind: "influence",
                paragraphs: [
                    "Lokasi kemunculan Turtle pertama menentukan ciri side lane. Lane yang berada lebih dekat dengan lokasi tersebut adalah EXP Lane, sementara Lane lainnya adalah Gold Lane. 15 detik sebelum Turtle muncul atau setelah Turtle tereliminasi, sebuah arus yang mengalir menuju atau menjauhi Turtle akan muncul. Ikuti arus ini untuk terus meningkatkan Movement Speed kamu hingga 50%.",
                ],
            },
            {
                heading: "Hadiah Creep",
                kind: "reward",
                paragraphs: [
                    "Jika hero yang mengeliminasi tidak menerima damage selama 5 detik, hero akan memperoleh 400 (+40 × Level Hero) Shield dan 25 (+3 × Level Hero) Adaptive Attack saat Shield aktif.",
                    "Hero lainnya dalam tim yang sama juga akan menerima 200 (+20 × Level Hero) Shield satu kali.",
                ],
            },
            {
                heading: "Kemampuan Creep",
                kind: "ability",
                paragraphs: [
                    "Melancarkan serangan setiap 1 detik, memberikan 100% Attack Physical Damage.",
                ],
            },
        ],
        skills: [
            {
                name: "Turtle's Blessing",
                description:
                    "Jika Hero yang mengeliminasi tidak menerima Damage selama beberapa saat, dia akan menerima Shield dan memperoleh Physical Attack dan Magic Power tambahan. Hero dalam tim yang sama juga akan menerima Shield satu kali.",
            },
        ],
        lore: "Dragon Turtle adalah hewan yang paling kuat di Sanctum Island. Ia menggunakan perisainya sebagai wadah untuk menciptakan reaksi Primal Lightning dan air laut serta membawa Elemental Lord kembali ke wujudnya.",
    },
    lithowanderer: {
        metaPrimaryLabel: "Spawn Pertama",
        metaPrimaryValue: "48 detik",
        metaSecondaryLabel: "Waktu Respawn",
        metaSecondaryValue: "1 menit",
        note: "Durasi Patroli Stone Roamer: 45 detik.",
        stats: [
            { key: "hp", label: "HP", base: "2251", growth: "345.9", max: "6056" },
            { key: "attack", label: "Attack", base: "-" },
            { key: "physDef", label: "Physical Defense", base: "60" },
            { key: "magicDef", label: "Magic Defense", base: "0" },
        ],
        sections: [
            {
                heading: "Hadiah Creep",
                kind: "reward",
                paragraphs: [
                    "Hero yang mengeliminasi mendapatkan Walkie Grass yang mengikutinya ke mana pun, meningkatkan Movement Speed-nya di sungai sebesar 15%, dan memulihkan 1% Mana setiap detik untuknya dan hero rekan di sekitar.",
                    "Stone Roamer juga akan muncul di tempat dan mulai berpatroli di area tersebut selama 45 detik. Ketika lawan memasuki jarak pandang Stone Roamer, Stone Roamer akan mengirimkan peringatan dan memperlihatkan lokasi lawan.",
                    "Stone Roamer bisa menahan 10 serangan.",
                ],
            },
            {
                heading: "Skill Creep",
                kind: "ability",
                paragraphs: [
                    "Lithowanderer dan Stone Roamer bersifat tenang dan tidak akan melawan balik ketika diserang.",
                ],
            },
        ],
        skills: [
            {
                name: "Stone Roamer",
                description:
                    "Setelah Lithowanderer dieliminasi, Stone Roamer akan bertahan di tempatnya dan berpatroli di area tersebut untuk tim Hero yang mengeliminasinya.",
            },
            {
                name: "Walkie Grass",
                description:
                    "Setelah Lithowanderer dieliminasi, Walkie Grass akan mengikuti Hero yang mengeliminasi serta memberikan Mana dan Movement Speed kepada mereka.",
            },
        ],
        lore: "Lithowanderer terdiri dari parasit berbentuk rumput berpijar dan inang kerang berkaki banyak. Mata gabungan kerang tersebut memberikan penglihatan bagi parasit bahkan ketika keduanya dipisahkan secara paksa.",
    },
    "gold-crab": {
        metaPrimaryLabel: "Spawn Pertama",
        metaPrimaryValue: "42 detik",
        metaSecondaryLabel: "Waktu Respawn",
        metaSecondaryValue: "45 detik",
        stats: [
            { key: "hp", label: "HP", base: "2550", growth: "106.2", max: "3824" },
            { key: "attack", label: "Attack", base: "80", growth: "1.15", max: "93" },
            { key: "physDef", label: "Physical Defense", base: "0" },
            { key: "magicDef", label: "Magic Defense", base: "0" },
        ],
        sections: [
            {
                heading: "Hadiah Creep",
                kind: "reward",
                paragraphs: [
                    "Mengeliminasi Scavenger Crab di Gold Lane memberikan 1 Coin, yang meningkatkan Gold-mu sebanyak 80 (meningkat seiring waktu).",
                    "Mengeliminasi Scavenger Crab di EXP Lane memberikan 1 EXP Scroll, yang meningkatkan EXP-mu sebanyak 70 (meningkat seiring waktu).",
                ],
            },
            {
                heading: "Kemampuan Creep",
                kind: "ability",
                paragraphs: [
                    "Menyerang setiap 1 detik, memberikan 100% Attack Physical Damage.",
                    "Crab tidak akan langsung memulihkan HP setelah keluar dari pertarungan.",
                ],
            },
        ],
        lore: 'Scavenger Crab menyukai segala sesuatu yang berkilau. Mereka mengambil harta karun yang tersebar di sekitar kuil kuno dan menempelkan hartanya di cangkang mereka, mengubah diri mereka menjadi "harta karun" berjalan.',
    },
    "purple-buff": {
        metaPrimaryLabel: "Spawn Pertama",
        metaPrimaryValue: "25 detik",
        metaSecondaryLabel: "Durasi Respawn",
        metaSecondaryValue: "90 detik",
        stats: [
            { key: "hp", label: "HP", base: "7000", growth: "233.3", max: "9566.7" },
            { key: "attack", label: "Attack", base: "112", growth: "10.50", max: "248" },
            { key: "physDef", label: "Physical Defense", base: "60", growth: "2", max: "82" },
            { key: "magicDef", label: "Magic Defense", base: "0", growth: "0", max: "0" },
        ],
        sections: [
            {
                heading: "Hadiah Creep",
                kind: "reward",
                paragraphs: [
                    "Selama 75 detik, mengurangi 10% cooldown skill, 40% penggunaan mana, dan 20% penggunaan energy hero yang mengeliminasinya.",
                    "Soul of Wind: Hero yang mengeliminasi akan memulihkan sejumlah Max HP berdasarkan tipe unit yang dieliminasi (3% untuk minion, 5% untuk hero, dan 12% untuk creep).",
                    "Dalam 2 menit pertama pertandingan, ketika Thunder Fenrir di Area Jungle rekan tereliminasi, selama ada hero rekan dengan Retribution di dekatnya yang baru saja memberikan damage ke creep, Thunder Power akan diberikan kepada Jungler rekan terdekat meskipun creep tersebut dieliminasi oleh hero non-Jungler.",
                ],
            },
            {
                heading: "Kemampuan Creep",
                kind: "ability",
                paragraphs: [
                    "Menyerang setiap 1 detik, memberikan 100% Attack Physical Damage.",
                    "Setelah dieliminasi, Thunder Fenrir akan menjatuhkan 3 Buah yang bertahan selama 10 detik di tempat. Setiap Buah memulihkan 153 (+1% Total Physical Attack) HP dan 5% Max Mana bagi hero yang mengambilnya.",
                ],
            },
        ],
        skills: [
            {
                name: "Thunder Power",
                description:
                    "Hero yang mengeliminasi akan memperoleh Pengurangan Cooldown dan Regen tambahan.",
            },
            {
                name: "Hero's Path",
                description:
                    "Setelah Thunder Fenrir dieliminasi, Hero's Path akan muncul di belakang mereka dan berlangsung hingga mereka di-Respawn.",
            },
            {
                name: "Mysterious Fruit",
                description:
                    "Setelah dieliminasi, Creep akan menjatuhkan 3 Fruit di tempat. Hero dapat mengambilnya untuk memulihkan HP dan Mana dalam jumlah kecil.",
            },
        ],
        lore: "Thunder Fenrir adalah hewan kuat yang tinggal di reruntuhan Palace Garden yang dibangun oleh para Ancient One. Thunder Fenrir sangat memedulikan keadaan anak-anaknya, menunjukkan kebijaksanaan dan kasih sayang keibuan yang jarang terlihat pada hewan lainnya.",
    },
    "horned-lizard": {
        metaPrimaryLabel: "Spawn Pertama",
        metaPrimaryValue: "25 detik",
        metaSecondaryLabel: "Durasi Respawn",
        metaSecondaryValue: "70 detik",
        stats: [
            { key: "hp", label: "HP", base: "6000", growth: "100", max: "7100" },
            { key: "attack", label: "Attack", base: "85", growth: "3.45", max: "138" },
            { key: "physDef", label: "Physical Defense", base: "37" },
            { key: "magicDef", label: "Magic Defense", base: "37" },
        ],
        sections: [
            {
                heading: "Hadiah Creep",
                kind: "reward",
                paragraphs: ["Memulihkan 5% Mana dan 350 HP selama 2 detik."],
            },
            {
                heading: "Kemampuan Creep",
                kind: "ability",
                paragraphs: [
                    "Mengeluarkan serangan setiap 1 detik, memberikan 100% Attack Physical Damage.",
                    "Membangkitkan potensi ketika HP lebih rendah dari 50%, memperoleh 70 Physical & Magic Defense.",
                ],
            },
        ],
        skills: [
            {
                name: "Wind's Blessing",
                description:
                    "Horned Lizard memperoleh Defense tambahan ketika HP rendah.",
            },
            {
                name: "Sanctum's Blessing",
                description:
                    "Hero akan menerima Sanctum's Blessing setiap kali mereka mengeliminasi Creep, memulihkan sejumlah HP dan Mana tertentu.",
            },
        ],
        lore: "Horned Lizard adalah hewan yang tingkatannya lebih rendah yang biasanya ditemukan di dekat reruntuhan Palace Garden. Makhluk pemalu ini menggunakan lidah mereka sebagai senjata untuk memangsa korban yang mendekat.",
    },
    "orange-buff": {
        metaPrimaryLabel: "Spawn Pertama",
        metaPrimaryValue: "25 detik",
        metaSecondaryLabel: "Durasi Respawn",
        metaSecondaryValue: "90 detik",
        stats: [
            { key: "hp", label: "HP", base: "7000", growth: "233.3", max: "9566.7" },
            { key: "attack", label: "Attack", base: "108", growth: "9.73", max: "234" },
            { key: "physDef", label: "Physical Defense", base: "37", growth: "2", max: "59" },
            { key: "magicDef", label: "Magic Defense", base: "37", growth: "2", max: "59" },
        ],
        sections: [
            {
                heading: "Hadiah Creep",
                kind: "reward",
                paragraphs: [
                    "Selama 75 detik, memberikan hero yang mengeliminasinya sejumlah Adaptive Penetration (Physical Penetration jika Physical Attack tambahan hero tidak lebih rendah dari Magic Power tambahannya, dan Magic Penetration jika sebaliknya).",
                    "Soul of Lava: Hero yang mengeliminasi akan memberikan damage tambahan pada hero lawan berdasarkan role dan menyebabkan slow pada target selama 1 detik. Cooldown: 3 detik.",
                    "Assassin/Fighter/Tank: 5% Adaptive Penetration, memberikan 50 (+20% Total Physical Attack) (+30 × Attack Speed) True Damage tambahan dan menyebabkan 60% slow pada target.",
                    "Marksman/Mage/Support: 10% Adaptive Penetration, memberikan 50 (+30% Total Physical Attack) (+50 × Attack Speed) True Damage tambahan dan menyebabkan 20% slow pada target.",
                    "Dalam 2 menit pertama pertandingan, ketika Molten Fiend di Area Jungle rekan tereliminasi, selama ada hero rekan dengan Retribution di dekatnya yang baru saja memberikan damage ke creep, Molten Power akan diberikan kepada Jungler rekan terdekat meskipun creep tersebut dieliminasi oleh hero non-Jungler.",
                ],
            },
            {
                heading: "Kemampuan Creep",
                kind: "ability",
                paragraphs: [
                    "Menyerang setiap 1 detik, memberikan 100% Attack Physical Damage.",
                    "Setelah dieliminasi, Molten Fiend akan menjatuhkan 3 Buah yang bertahan selama 10 detik di tempat. Setiap Buah memulihkan 153 (+1% Attack) HP dan 5% Max Mana bagi hero yang mengambilnya.",
                ],
            },
        ],
        skills: [
            {
                name: "Molten Power",
                description:
                    "Hero yang mengeliminasi akan memperoleh Penetration tambahan dan Molten Morale (serangan memberikan Damage tambahan dan menyebabkan efek Slow).",
            },
            {
                name: "Mysterious Fruit",
                description:
                    "Setelah dieliminasi, Creep akan menjatuhkan 3 Fruit di tempat. Hero dapat mengambilnya untuk memulihkan HP dan Mana dalam jumlah kecil.",
            },
        ],
        lore: "Molten Fiend dibentuk oleh sisa kesadaran Dewa Iblis kuno. Dengan seluruh tubuhnya yang dipenuhi Primal Lightning, Molten Fiend akan mengeluarkan serangan menakutkan pada siapa saja yang berani masuk ke wilayahnya.",
    },
    "fire-beetle": {
        metaPrimaryLabel: "Spawn Pertama",
        metaPrimaryValue: "25 detik",
        metaSecondaryLabel: "Durasi Respawn",
        metaSecondaryValue: "70 detik",
        note: "* Little Fire Beetle: Muncul setelah Fire Beetle tereliminasi, dapat bertahan hingga 15 detik.",
        stats: [
            { key: "hp", label: "HP", base: "5200", growth: "86.7", max: "6153.3" },
            { key: "attack", label: "Attack", base: "86", growth: "3.22", max: "136" },
            { key: "physDef", label: "Physical Defense", base: "37" },
            { key: "magicDef", label: "Magic Defense", base: "37" },
        ],
        sections: [
            {
                heading: "Hadiah Creep",
                kind: "reward",
                paragraphs: [
                    "Hero yang mengeliminasi akan memulihkan 5% Max Mana dan 350 HP selama 2 detik.",
                ],
            },
            {
                heading: "Kemampuan Creep",
                kind: "ability",
                paragraphs: [
                    "Mengeluarkan serangan setiap 1 detik, memberikan 100% Attack Physical Damage.",
                    "Setelah dieliminasi, Fire Beetle akan mengeluarkan Little Fire Beetle yang lebih lemah di tempat.",
                ],
            },
        ],
        skills: [
            {
                name: "Beetle's Shell",
                description:
                    "Setelah dieliminasi, Fire Beetle akan mengeluarkan Little Fire Beetle untuk melanjutkan pertarungannya.",
            },
            {
                name: "Sanctum's Blessing",
                description:
                    "Hero akan menerima Sanctum's Blessing setiap kali mereka mengeliminasi Creep, memulihkan sejumlah HP dan Mana tertentu.",
            },
        ],
        lore: "Setelah Dewa Iblis kuno dikalahkan dalam upaya pelariannya yang gagal, bangkainya secara bertahap terurai menjadi gerombolan Fire Beetle. Serangga ini bertelur serta menetaskan telur di tubuh mereka sendiri dan akan mengeluarkan telur tersebut sebelum mati.",
    },
    "lava-golem": {
        metaPrimaryLabel: "Spawn Pertama",
        metaPrimaryValue: "25 detik",
        metaSecondaryLabel: "Durasi Respawn",
        metaSecondaryValue: "70 detik",
        stats: [
            { key: "hp", label: "HP", base: "6400", growth: "106.7", max: "7573.7" },
            { key: "attack", label: "Attack", base: "105", growth: "8.57", max: "218" },
            { key: "physDef", label: "Physical Defense", base: "37" },
            { key: "magicDef", label: "Magic Defense", base: "37" },
        ],
        sections: [
            {
                heading: "Hadiah Creep",
                kind: "reward",
                paragraphs: [
                    "Hero yang mengeliminasi akan memulihkan 5% Max Mana dan 350 HP selama 2 detik.",
                ],
            },
            {
                heading: "Kemampuan Creep",
                kind: "ability",
                paragraphs: [
                    "Mengeluarkan serangan setiap 1 detik, memberikan 100% Attack Physical Damage.",
                    "Lava Golem tidak memiliki kemampuan yang lain.",
                ],
            },
        ],
        skills: [
            {
                name: "Brute Force",
                description:
                    "Selain kekuatan, Lava Golem tidak memiliki kemampuan lainnya.",
            },
            {
                name: "Sanctum's Blessing",
                description:
                    "Hero akan menerima Sanctum's Blessing setiap kali mereka mengeliminasi Creep, memulihkan sejumlah HP dan Mana tertentu.",
            },
        ],
        lore: "Di zaman dahulu kala, para Ancient One menggunakan raksasa batu yang diberikan kekuatan Primal Lightning untuk membangun Sanctum Island. Setelah para Ancient One menghilang, Lava Golem ini mulai berkeliaran tanpa tujuan di sekitar sisa-sisa Dewa Iblis tersebut.",
    },

    // ==================== 6 TITIK RESMI MEDAN TEMPUR MYTHICAL HONOR ====================
    "honor-outer-top": {
        metaPrimaryLabel: "Jarak Pandangan",
        metaPrimaryValue: "8 unit",
        metaSecondaryLabel: "Jarak Serangan",
        metaSecondaryValue: "5 unit",
        note: "Perlindungan Outer Turret: 5 menit pertama.",
        honorChange: {
            label: "Energy Shield Rekan (Gold Lane)",
            before: "15%",
            after: "35%",
            description:
                "Ketika Energy Shield pada Outer Turret di Gold Lane aktif, pengurangan damage untuk hero rekan di sekitar meningkat dari 15% menjadi 35%.",
        },
        stats: [
            { key: "hp", label: "HP", base: "4500" },
            { key: "attack", label: "Attack", base: "320" },
            { key: "physDef", label: "Physical Defense", base: "20" },
            { key: "magicDef", label: "Magic Defense", base: "20" },
        ],
        sections: [
            {
                heading: "Penglihatan Bangunan",
                kind: "vision",
                paragraphs: [
                    "Memberikan penglihatan di area sekitar dalam radius 8 unit hingga dihancurkan.",
                ],
            },
            {
                heading: "Kemampuan Bangunan",
                kind: "ability",
                paragraphs: [
                    "Mengeluarkan serangan setiap 1 detik, memberikan 320 True Damage.",
                    "Damage meningkat 75% untuk setiap serangan berturut-turut pada hero lawan yang sama (hingga 20 stack).",
                    "Mendapatkan 50% Pengurangan Damage saat tidak ada minion lawan di sekitar.",
                    "Energy Shield: Outer Turret memiliki Energy Shield dalam 5 menit pertama. Saat Shield aktif, Turret mendapatkan 30% Pengurangan Damage dan memberikan 35% Pengurangan Damage ke hero rekan di sekitar (Mythical Honor). Hero lawan bisa menyerang shield untuk mendapatkan Gold hingga 360.",
                ],
            },
        ],
        skills: [
            {
                name: "Energy Shield",
                description:
                    "Outer Turret memiliki Energy Shield dalam 5 menit pertama. Shield melindungi Turret dan memberi Damage Reduction ke Hero satu tim di sekitar. Lawan dapat menyerang Shield untuk memperoleh Gold.",
            },
            {
                name: "Sanctum Protection",
                description:
                    "Turret memperoleh Damage Reduction ketika tidak ada Minion lawan di sekitarnya.",
            },
        ],
        lore: "Dibandingkan minion lain yang berjaga di dekat turret, para minion penjaga Outer Turret sudah menerima nasib harus berkorban di medan perang demi membantu tim meraih kemenangan.",
    },
    "honor-inner-mid": {
        metaPrimaryLabel: "Jarak Pandangan",
        metaPrimaryValue: "8 unit",
        metaSecondaryLabel: "Jarak Serangan",
        metaSecondaryValue: "5 unit",
        note: "Perlindungan Inner Turret: 8 menit pertama.",
        honorChange: {
            label: "HP Semua Inner Turret",
            before: "5700",
            after: "6700",
            description:
                "HP semua Inner Turret meningkat dari 5700 menjadi 6700 di Medan Tempur Mythical Honor.",
        },
        stats: [
            { key: "hp", label: "HP", base: "6700" },
            { key: "attack", label: "Attack", base: "360" },
            { key: "physDef", label: "Physical Defense", base: "20" },
            { key: "magicDef", label: "Magic Defense", base: "20" },
        ],
        sections: [
            {
                heading: "Penglihatan Bangunan",
                kind: "vision",
                paragraphs: [
                    "Memberikan penglihatan di area sekitar dalam radius 8 unit hingga dihancurkan.",
                ],
            },
            {
                heading: "Kemampuan Bangunan",
                kind: "ability",
                paragraphs: [
                    "Mengeluarkan serangan setiap 1 detik, memberikan 360 True Damage.",
                    "Damage meningkat 75% untuk setiap serangan berturut-turut pada hero lawan yang sama (hingga 20 stack).",
                    "Mendapatkan 50% Pengurangan Damage ketika tidak ada minion lawan di sekitarnya.",
                    "Hardened Plate: Jika Outer Turret dari lane yang sama dihancurkan dalam 8 menit pertama, Inner Turret mendapatkan 50% Pengurangan Damage selama 1 menit.",
                ],
            },
        ],
        skills: [
            {
                name: "Hardened Plate",
                description:
                    "Jika Outer Turret dihancurkan dalam 8 menit pertama, Inner Turret yang sesuai akan memperoleh Damage Reduction tambahan selama 1 menit.",
            },
            {
                name: "Sanctum Protection",
                description:
                    "Turret memperoleh Damage Reduction ketika tidak ada Minion lawan di sekitarnya.",
            },
        ],
        lore: "Inner Turret adalah tulang punggung Base, setidaknya itulah sebutan bagi diri mereka sendiri. Sebelum pergi bertarung, setiap Squad bersumpah melindungi Outer Turret dengan nyawa mereka.",
    },
    "honor-base-turret": {
        metaPrimaryLabel: "Jarak Pandangan",
        metaPrimaryValue: "8 unit",
        metaSecondaryLabel: "Jarak Serangan",
        metaSecondaryValue: "5 unit",
        note: "Perlindungan Base Turret: 12 menit pertama.",
        honorChange: {
            label: "HP Semua Base Turret",
            before: "7300",
            after: "8200",
            description:
                "HP semua Base Turret meningkat dari 7300 menjadi 8200 di Medan Tempur Mythical Honor.",
        },
        stats: [
            { key: "hp", label: "HP", base: "8200" },
            { key: "attack", label: "Attack", base: "520" },
            { key: "physDef", label: "Physical Defense", base: "40" },
            { key: "magicDef", label: "Magic Defense", base: "40" },
        ],
        sections: [
            {
                heading: "Penglihatan Bangunan",
                kind: "vision",
                paragraphs: [
                    "Memberikan penglihatan ke area sekitarnya sejauh 8 unit hingga dihancurkan.",
                ],
            },
            {
                heading: "Kemampuan Bangunan",
                kind: "ability",
                paragraphs: [
                    "Mengeluarkan serangan setiap 1 detik, memberikan 520 True Damage.",
                    "Memberikan 75% lebih banyak damage untuk setiap serangan berturut-turut pada hero lawan yang sama (hingga 20 stack).",
                    "Mendapatkan 50% Pengurangan Damage ketika tidak ada minion lawan di sekitar.",
                    "Holy Defense: Jika Inner Turret dari lane yang sama dihancurkan dalam 12 menit pertama, Base Turret memberikan damage sebesar 80% dari Max HP target ke gelombang minion lawan berikutnya yang memasuki jangkauan serangannya dan menyebabkan knockback ke minion serta hero lawan di depannya. Lord lawan menerima damage sebesar 65% Max HP-nya. Efek ini berlangsung hingga 12 menit dan menghilang setelah diaktifkan.",
                ],
            },
        ],
        skills: [
            {
                name: "Holy Defense",
                description:
                    "Jika Inner Turret dihancurkan, Base Turret yang sesuai memberikan Damage besar ke gelombang Minion lawan berikutnya yang memasuki jangkauannya hingga menit ke-12.",
            },
            {
                name: "Sanctum Protection",
                description:
                    "Turret memperoleh Damage Reduction ketika tidak ada Minion lawan di sekitarnya.",
            },
        ],
        lore: "Base Turret adalah pertahanan terakhir yang dimiliki oleh Base. Ketika Sentry mendapati Base Turret telah dihancurkan, mereka memanggil prajurit terbaik untuk memulai serangan terakhir.",
    },
    "honor-base-crystal": {
        metaPrimaryLabel: "Jarak Pandangan",
        metaPrimaryValue: "8 unit",
        metaSecondaryLabel: "Jarak Serangan",
        metaSecondaryValue: "5 unit",
        honorChange: {
            label: "HP Semua Base",
            before: "7900",
            after: "9000",
            description:
                "HP semua Base meningkat dari 7900 menjadi 9000 di Medan Tempur Mythical Honor.",
        },
        stats: [
            { key: "hp", label: "HP", base: "9000" },
            { key: "attack", label: "Attack", base: "560" },
            { key: "physDef", label: "Physical Defense", base: "40" },
            { key: "magicDef", label: "Magic Defense", base: "40" },
        ],
        sections: [
            {
                heading: "Penglihatan Bangunan",
                kind: "vision",
                paragraphs: [
                    "Memberikan penglihatan di area sekitar dalam radius 8 unit hingga dihancurkan.",
                ],
            },
            {
                heading: "Kemampuan Bangunan",
                kind: "ability",
                paragraphs: [
                    "Mengeluarkan serangan setiap 1 detik, memberikan 560 True Damage.",
                    "Damage meningkat 75% untuk setiap serangan berturut-turut pada hero lawan yang sama (hingga 20 stack).",
                    "Mendapatkan 50% Pengurangan Damage ketika tidak ada minion lawan di sekitarnya.",
                    "Self Repair: Base memulihkan 165 HP setiap 5 detik.",
                ],
            },
        ],
        skills: [
            {
                name: "Self Repair",
                description:
                    "Base akan memulihkan HP secara terus-menerus (165 HP setiap 5 detik).",
            },
            {
                name: "Sanctum Protection",
                description:
                    "Turret memperoleh Damage Reduction ketika tidak ada Minion lawan di sekitarnya.",
            },
        ],
        lore: "Base adalah garis pertahanan terakhir untuk para pasukan, yang juga melambangkan kepercayaan tertinggi mereka.",
    },
    "honor-outer-bot": {
        metaPrimaryLabel: "Jarak Pandangan",
        metaPrimaryValue: "8 unit",
        metaSecondaryLabel: "Jarak Serangan",
        metaSecondaryValue: "5 unit",
        note: "Perlindungan Outer Turret: 5 menit pertama.",
        honorChange: {
            label: "Energy Shield Rekan (EXP & Mid)",
            before: "15%",
            after: "10%",
            description:
                "Ketika Energy Shield pada Outer Turret di EXP Lane dan Mid Lane aktif, pengurangan damage untuk hero rekan di sekitar menurun dari 15% menjadi 10%.",
        },
        stats: [
            { key: "hp", label: "HP", base: "4500" },
            { key: "attack", label: "Attack", base: "320" },
            { key: "physDef", label: "Physical Defense", base: "20" },
            { key: "magicDef", label: "Magic Defense", base: "20" },
        ],
        sections: [
            {
                heading: "Penglihatan Bangunan",
                kind: "vision",
                paragraphs: [
                    "Memberikan penglihatan di area sekitar dalam radius 8 unit hingga dihancurkan.",
                ],
            },
            {
                heading: "Kemampuan Bangunan",
                kind: "ability",
                paragraphs: [
                    "Mengeluarkan serangan setiap 1 detik, memberikan 320 True Damage.",
                    "Damage meningkat 75% untuk setiap serangan berturut-turut pada hero lawan yang sama (hingga 20 stack).",
                    "Mendapatkan 50% Pengurangan Damage saat tidak ada minion lawan di sekitar.",
                    "Energy Shield: Outer Turret memiliki Energy Shield dalam 5 menit pertama. Saat Shield aktif, Turret mendapatkan 30% Pengurangan Damage dan memberikan 10% Pengurangan Damage ke hero rekan di sekitar (Mythical Honor). Hero lawan bisa menyerang shield untuk mendapatkan Gold hingga 360.",
                ],
            },
        ],
        skills: [
            {
                name: "Energy Shield",
                description:
                    "Outer Turret memiliki Energy Shield dalam 5 menit pertama. Shield melindungi Turret dan memberi Damage Reduction ke Hero satu tim di sekitar.",
            },
            {
                name: "Sanctum Protection",
                description:
                    "Turret memperoleh Damage Reduction ketika tidak ada Minion lawan di sekitarnya.",
            },
        ],
        lore: "Dibandingkan minion lain yang berjaga di dekat turret, para minion penjaga Outer Turret sudah menerima nasib harus berkorban di medan perang demi melindungi wilayah di belakang mereka.",
    },
    "honor-fountain": {
        metaPrimaryLabel: "Pemulihan Base",
        metaPrimaryValue: "10% Max HP & Mana/dtk",
        metaSecondaryLabel: "Serangan Base",
        metaSecondaryValue: "1000 True Damage/dtk",
        note: "Peningkatan Movement Speed keluar Base diperkuat drastis setelah menit ke-18.",
        sections: [
            {
                heading: "Efek Terrain",
                kind: "terrain",
                paragraphs: [
                    "Hero yang tereliminasi di Battlefield akan Respawn di Base satu tim. Setelah meninggalkan Base, Hero tersebut akan memperoleh 30% Movement Speed tambahan selama 5 detik (efek ini akan meningkat secara drastis setelah 18 menit).",
                ],
            },
            {
                heading: "Kemampuan Bangunan",
                kind: "ability",
                paragraphs: [
                    "Memulihkan 10% Max HP dan Max Mana setiap detik bagi Hero satu tim.",
                    "Mengeluarkan serangan setiap 1 detik, memberikan 1000 True Damage.",
                ],
            },
        ],
    },
};

// 4 Perubahan Map Tahunan — Teks Detail 100% sesuai panduan resmi in-game MLBB
export const ANNUAL_MAP_CHANGES: AnnualMapEffect[] = [
    {
        id: "golden-turret",
        title: "Golden Turret",
        shortTag: "Turret & Gold Tim",
        patchTag: "Map Tahunan",
        summary:
            "Semua Turret memberikan jauh lebih banyak Gold kepada tim saat dihancurkan, tetapi juga mendapatkan Hybrid Defense tambahan yang berkurang seiring waktu dan hilang sekitar menit ke-20.",
        keyFacts: [
            "Menghancurkan Turret memberikan bonus Gold lebih besar ke seluruh tim.",
            "Turret memperoleh Hybrid Defense tambahan yang perlahan berkurang seiring durasi match.",
            "Hybrid Defense tambahan tersebut hilang sepenuhnya sekitar menit ke-20.",
        ],
        tip: "Prioritaskan Outer Turret Mid lebih awal untuk membuka ruang peta sambil mendongkrak Gold tim.",
        accent: "gold",
    },
    {
        id: "healing-turtle",
        title: "Healing Turtle",
        shortTag: "Turtle Rekan & Regen",
        patchTag: "Map Tahunan",
        summary:
            "Mengeliminasi Turtle tidak lagi memberikan shield. Sebagai gantinya, Turtle sebagai rekan akan muncul di lane lawan yang paling kuat untuk membantu melakukan push. Hero rekan di dekat Turtle rekan akan memulihkan HP dengan cepat.",
        keyFacts: [
            "Turtle rekan muncul di lane lawan yang paling kuat untuk membantu push dan memulihkan HP rekan di sekitarnya.",
            "Saat mendekati Turret lawan, hero rekan di jangkauan pemulihan mendapat pendamping Turtle yang menerjang ke Turret dengan damage burst besar.",
            "Turtle rekan bisa memberikan hingga 3 pendamping Turtle, tetapi setiap hero hanya bisa menerima 1.",
        ],
        tip: "Ikuti jalur Turtle rekan saat mendorong Turret agar memperoleh efek pemulihan HP sekaligus pendamping Turtle.",
        accent: "emerald",
    },
    {
        id: "flying-cloud",
        title: "Flying Cloud",
        shortTag: "Awan Terbang Base",
        patchTag: "Map Tahunan",
        summary:
            "Menambahkan 2 Flying Cloud di Base. Sentuh awan saat tidak dalam pertarungan untuk menaikinya. Gunakan joystick pergerakan untuk mengendalikannya, sehingga kamu bisa kembali ke lane dengan cepat atau mengepung lawan yang menyerbu.",
        keyFacts: [
            "Terdapat 2 titik Flying Cloud di area Base.",
            "Hanya bisa dinaiki ketika hero sedang tidak dalam pertarungan.",
            "Arah terbang dikendalikan lewat joystick untuk kembali ke lane lebih cepat atau mengepung lawan.",
        ],
        tip: "Manfaatkan Flying Cloud setelah recall atau respawn untuk langsung memotong jalur rotasi lawan yang sedang split push.",
        accent: "sky",
    },
    {
        id: "revealing-wisp",
        title: "Revealing Wisp",
        shortTag: "Vision Wisp",
        patchTag: "Map Tahunan",
        summary:
            "Vision Wisp yang bisa diambil tersedia di seluruh map. Setelah diambil, wisp akan mengelilingi hero selama beberapa detik. Jika ada hero lawan yang bersembunyi dalam jangkauan luas, wisp akan bergerak ke lokasi lawan tersebut dan mengungkapnya selama beberapa detik.",
        keyFacts: [
            "Tersedia di berbagai titik strategis di seluruh map dan mengelilingi hero beberapa detik setelah diambil.",
            "Otomatis bergerak mengejar dan mengungkap hero lawan yang bersembunyi di semak dalam jangkauan luas.",
            "Memberikan 1 True Damage ke hero yang diungkapnya, yang bisa memicu efek equipment tertentu.",
        ],
        tip: "Ambil Vision Wisp sebelum mengecek semak dekat Lord atau Turtle untuk mencegah sergapan mendadak.",
        accent: "teal",
    },
];

// Ringkasan Medan Tempur Mythical Honor (25★+) — sesuai union type src/types/mlbb.ts
export const MYTHICAL_HONOR_ADJUSTMENTS: MythicalHonorAdjustment[] = [
    {
        id: "honor-ixia",
        title: "Ixia — Skill 2 (Star Helix)",
        status: "Aktif di Honor+",
        detail:
            "Cooldown Skill 2 diturunkan dari 11–9 detik menjadi 9–7 detik khusus di Medan Tempur Mythical Honor.",
        heroSlug: "ixia",
    },
    {
        id: "honor-melissa",
        title: "Melissa — Penyesuaian Semua Rank",
        status: "Dipindah ke Semua Rank",
        detail:
            "Pengurangan cooldown yang sebelumnya khusus Mythical Honor kini berlaku di semua rank (Skill 1: 4–2,5 detik, Skill 2: 7,5–6 detik).",
        heroSlug: "melissa",
    },
    {
        id: "honor-gold-siege",
        title: "Siege Minion Gold Lane (+60%)",
        status: "Ekonomi Honor+",
        detail:
            "Bonus Gold dari Siege Minion Gold Lane dinaikkan dari 40% menjadi 60% hingga menit ke-5.",
    },
];

export const HONOR_TURRET_POINTS = [
    { x: 25.5, y: 31.5 },
    { x: 42.2, y: 60.5 },
    { x: 34.8, y: 69.5 },
    { x: 25.8, y: 80.5 },
    { x: 83.0, y: 83.5 },
];

export const ANNUAL_OVERLAY_POINTS = {
    turrets: [
        { x: 25.5, y: 31.5, side: "ally" as const },
        { x: 42.2, y: 60.5, side: "ally" as const },
        { x: 34.8, y: 69.5, side: "ally" as const },
        { x: 83.0, y: 83.5, side: "ally" as const },
    ],
    wisps: [
        { x: 32.5, y: 43.0 },
        { x: 75.5, y: 54.0 },
        { x: 76.5, y: 61.5 },
    ],
    fountain: { x: 16.5, y: 86.5 },
    turtle: { x: 44.5, y: 33.0 },
};
