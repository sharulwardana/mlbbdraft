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

export const MATCH_TIMELINE: MatchMilestone[] = [
    {
        time: "00:20",
        phase: "Early",
        title: "Buff & Minion Pertama",
        shortTitle: "Buff & Wave",
        detail:
            "Purple & Orange Buff muncul. Patch 2.2.38: Proteksi invasi jungle musuh (+20% damage diterima) kini aktif selama 5 menit pertama.",
        focusIds: ["purple-buff", "orange-buff", "mid-lane", "jungle-role"],
        accent: "text-sky-300 border-sky-400/35 bg-sky-400/12",
    },
    {
        time: "00:43",
        phase: "Early",
        title: "Lithowanderer & Gold Crab",
        shortTitle: "Litho & Crab",
        detail:
            "Lithowanderer muncul di sungai (00:43, diubah dari 00:35 agar Jungler sempat Lv.2) diikuti Little Crab di alcove side lane (±00:42–00:45).",
        focusIds: ["lithowanderer", "gold-crab", "roam-role"],
        accent: "text-teal-300 border-teal-400/35 bg-teal-400/12",
    },
    {
        time: "02:00",
        phase: "Early",
        title: "Healing Turtle Pertama",
        shortTitle: "Turtle Muncul",
        detail:
            "Turtle muncul di sungai selatan (hingga 08:00). Patch 2.2.38: Hadiah setara 1 wave minion, memulihkan HP sekutu sekitar, & bonus Adaptive Attack (25 + 3 × level).",
        focusIds: ["turtle-pit", "exp-lane"],
        accent: "text-emerald-300 border-emerald-400/35 bg-emerald-400/12",
        major: true,
    },
    {
        time: "05:00",
        phase: "Early",
        title: "Shield Turret Menghilang",
        shortTitle: "Shield Hilang",
        detail:
            "Gold Energy Shield Outer Turret & bonus Gold +60% Siege Minion Gold Lane (Honor+) berakhir. Proteksi invasi jungle juga selesai; rotasi gank besar dimulai.",
        focusIds: ["gold-lane", "golden-turret"],
        accent: "text-amber-300 border-amber-400/35 bg-amber-400/12",
        major: true,
    },
    {
        time: "08:00",
        phase: "Mid",
        title: "Lord Pertama (Neutral)",
        shortTitle: "Lord Muncul",
        detail:
            "Turtle digantikan oleh Lord di sungai utara. Amankan prioritas wave Mid & side lane sebelum memulai kontes pit bersama Roamer dan EXP.",
        focusIds: ["lord-pit", "roam-role"],
        accent: "text-purple-300 border-purple-400/35 bg-purple-400/12",
        major: true,
    },
    {
        time: "12:00",
        phase: "Late",
        title: "Mempercepat Minion & Enhanced Lord",
        shortTitle: "Minion Cepat",
        detail:
            "Movement Speed seluruh gelombang minion meningkat sehingga tekanan lane jauh lebih cepat. Lord berevolusi ke fase Enhanced dan menerjang Turret pertama dengan True Damage besar.",
        focusIds: ["lord-pit", "mid-lane"],
        accent: "text-orange-300 border-orange-400/35 bg-orange-400/12",
        major: true,
    },
    {
        time: "18:00+",
        phase: "Endgame",
        title: "Lord Berevolusi & Death Timer Panjang",
        shortTitle: "Lord Evolusi",
        detail:
            "Lord mendapat pengurangan damage masuk & aura tambahan untuk sekutu sekitar. Movement Speed keluar dari Fountain meningkat dan death timer panjang membuat 1 pick-off krusial.",
        focusIds: ["lord-pit", "orange-buff"],
        accent: "text-rose-300 border-rose-400/35 bg-rose-400/12",
        major: true,
    },
];

// Koordinat (x, y) dikalibrasi terhadap peta Sanctum Island (public/images/map/land-of-dawn.jpg, rasio 20:9)
export const MAP_NODES: MapNode[] = [
    // ==================== LANING (5 POSISI RESMI) ====================
    {
        id: "gold-lane",
        name: "Gold Lane (Jalur Carry)",
        shortLabel: "Gold Lane",
        category: "lane",
        modes: ["laning", "honor"],
        recommendedClasses: "Terbaik untuk Marksman",
        x: 29.5,
        y: 16.5,
        spawnTime: "Wave pertama tiba ±00:25",
        respawnTime: "Tiap 30 detik (Siege bonus Gold)",
        patchTag: "2.2.23 Buff",
        effect:
            "[Patch 2.2.23 · Honor+] Bonus Gold Siege Minion Gold Lane dinaikkan dari 40% menjadi 60% hingga menit 05:00 agar Marksman mencapai power spike lebih cepat.",
        proTip:
            "Jangan overextend tanpa melihat posisi Jungler & Roamer musuh di minimap. Prioritaskan last-hit gerobak untuk memaksimalkan bonus Gold sebelum menit 05:00.",
    },
    {
        id: "roam-role",
        name: "Roam (Kontrol Vision & Setup)",
        shortLabel: "Roam",
        category: "lane",
        modes: ["laning"],
        recommendedClasses: "Terbaik untuk Support atau Tank",
        x: 50.0,
        y: 35.0,
        spawnTime: "Aktif sejak 00:00 (Roam Blessing)",
        respawnTime: "Rotasi dinamis antar lane & objektif",
        effect:
            "Menjaga vision sungai/semak, menginisiasi teamfight, dan membantu Jungler maupun Gold/Mid Laner tanpa mengambil EXP/Gold wave utama lewat item Roam.",
        proTip:
            "Buka semak sungai 15 detik sebelum Lithowanderer (00:43) dan Healing Turtle (02:00). Selalu bantu clear Mid wave lebih dulu bersama Mage sebelum rotasi.",
    },
    {
        id: "jungle-role",
        name: "Jungle (Tempo & Objektif)",
        shortLabel: "Jungle",
        category: "lane",
        modes: ["laning"],
        recommendedClasses: "Terbaik untuk Assassin",
        x: 33.5,
        y: 42.5,
        spawnTime: "Buff spawn 00:20 (Retribution)",
        respawnTime: "Rotasi penuh camp tiap 70–75 detik",
        patchTag: "2.2.38 Adjust",
        effect:
            "[Patch 2.2.38] Damage Retribution diubah ke 1.000 + 200 × menit match. Bonus +60% creep setelah menit 5 dihapus; Blessing memberi +2 Adaptive Attack atau +25 Max HP per kill/assist (maks. 40 stack).",
        proTip:
            "Proteksi invasi jungle musuh (+20% damage diterima) kini aktif 5 menit pertama. Amankan farm sisi sendiri & prioritaskan level 4 sebelum kontes Turtle menit 02:00.",
    },
    {
        id: "mid-lane",
        name: "Mid Lane (Poros Rotasi)",
        shortLabel: "Mid Lane",
        category: "lane",
        modes: ["laning"],
        recommendedClasses: "Terbaik untuk Mage",
        x: 43.2,
        y: 51.0,
        spawnTime: "Wave pertama tiba ±00:22",
        respawnTime: "Tiap 30 detik",
        effect:
            "Jalur terpendek antar markas sekaligus poros akses menuju sungai Lord, Turtle, dan kedua sisi Jungle. Kehilangan Outer Turret Mid membuka ruang invasi lawan.",
        proTip:
            "Clear wave Mid secepat mungkin lalu langsung rotasi bersama Roamer ke Gold Lane atau sisi Turtle—jangan hanya diam menunggu wave berikutnya di Mid.",
    },
    {
        id: "exp-lane",
        name: "EXP Lane (Jalur Frontliner)",
        shortLabel: "EXP Lane",
        category: "lane",
        modes: ["laning", "honor"],
        recommendedClasses: "Terbaik untuk Fighter atau Tank",
        x: 77.8,
        y: 70.5,
        spawnTime: "Wave pertama tiba ±00:25",
        respawnTime: "Tiap 30 detik (Siege bonus EXP)",
        patchTag: "2.2.38 Buff",
        effect:
            "[Patch 2.2.38] EXP Siege Minion di EXP Lane dinaikkan signifikan pada menit 2–5 sementara EXP Jungler disesuaikan agar Fighter lebih cepat mencapai power spike saat kontes Turtle.",
        proTip:
            "Menangkan prioritas wave sekitar menit 01:40 untuk mengamankan level 4 dan mengunci posisi di semak dekat Healing Turtle sebelum spawn.",
    },

    // ==================== CREEP & OBJEKTIF (9 TITIK SANCTUM ISLAND) ====================
    {
        id: "lord-pit",
        name: "Lord Pit (Sungai Utara)",
        shortLabel: "Lord Pit",
        category: "objective",
        modes: ["creep"],
        x: 39.4,
        y: 24.8,
        spawnTime: "08:00 (Enhanced 12:00, Evolved 18:00)",
        respawnTime: "3 menit setelah tereliminasi",
        effect:
            "Memanggil Lord untuk mendorong lane pertahanan musuh yang paling lemah. Mulai menit 12, Lord menerjang Turret dengan True Damage besar dan gelombang minion dipercepat.",
        proTip:
            "Bersihkan wave Mid dan side lane sebelum start Lord agar musuh terpaksa memilih antara defend turret atau masuk ke kontes Retribution.",
    },
    {
        id: "turtle-pit",
        name: "Healing Turtle Pit (Sungai Selatan)",
        shortLabel: "Healing Turtle",
        category: "objective",
        modes: ["creep", "honor"],
        x: 66.0,
        y: 56.5,
        spawnTime: "02:00 (Hingga menit 08:00)",
        respawnTime: "2 menit (maks. 3 kali spawn)",
        patchTag: "2.2.38 Adjust",
        effect:
            "Mengeliminasi Healing Turtle memanggil Turtle sekutu di lane terkuat musuh untuk membantu push, memulihkan HP rekan sekitar dengan cepat, serta memberi hadiah setara 1 wave minion dan bonus Adaptive Attack (25 + 3 × level).",
        proTip:
            "Setup semak 15 detik sebelum spawn. Karena efek Healing & bonus Adaptive Attack (Patch 2.2.38) kuat untuk teamfight early, hindari menyerahkan Turtle gratis.",
    },
    {
        id: "purple-buff",
        name: "Purple Buff (Serpent / Blue)",
        shortLabel: "Purple Buff",
        alias: "Thunder Fenrir · Blue",
        category: "buff",
        modes: ["creep"],
        x: 33.7,
        y: 42.2,
        mirror: { x: 68.2, y: 37.0, label: "Purple Buff Musuh" },
        spawnTime: "00:20",
        respawnTime: "75 detik",
        patchTag: "2.2.38 Adjust",
        effect:
            "Mengurangi Cooldown skill 10%, memangkas konsumsi Mana 60% & Energy 25%, serta memulihkan HP setiap eliminasi unit.",
        proTip:
            "Wajib bagi Assassin energi seperti Ling, Fanny, Hayabusa, dan Hirara. Patch 2.2.38: Hati-hati invasi sebelum menit 05:00 karena penalti jungle musuh (+20% damage diterima) aktif lebih lama.",
    },
    {
        id: "orange-buff",
        name: "Orange Buff (Fiend / Red)",
        shortLabel: "Orange Buff",
        alias: "Molten Fiend · Red",
        category: "buff",
        modes: ["creep"],
        x: 50.2,
        y: 63.8,
        mirror: { x: 50.5, y: 20.0, label: "Orange Buff Musuh" },
        spawnTime: "00:20",
        respawnTime: "75 detik",
        effect:
            "Menambah Adaptive Penetration, memberikan ekstra True Damage berkala, dan efek Slow ke musuh (skala lebih kuat untuk Marksman/Mage/Support).",
        proTip:
            "Pada menit 12+, Jungler tipe Tank/Utility idealnya menyerahkan Orange Buff kepada Gold Laner agar DPS saat teamfight dan push Lord maksimal.",
    },
    {
        id: "lithowanderer",
        name: "Lithowanderer (Walkie Grass)",
        shortLabel: "Lithowanderer",
        alias: "Stone Roamer",
        category: "river",
        modes: ["creep"],
        x: 51.4,
        y: 44.8,
        spawnTime: "00:43 (Patch 1.5.88+)",
        respawnTime: "2 menit (di sisi sungai acak)",
        effect:
            "Memberi arus sungai pemulih Mana & bonus Movement Speed (Walkie Grass), sekaligus berubah menjadi Stone Roamer yang membantu patroli vision.",
        proTip:
            "Jangan mengorbankan nyawa untuk kontes Litho pertama; fokus menjaga HP Jungler agar bisa mencapai level 4 tepat waktu sebelum menit 01:40.",
    },
    {
        id: "gold-crab",
        name: "Gold Crab (Scavenger Crab)",
        shortLabel: "Gold Crab",
        alias: "Little Crab · $",
        category: "river",
        modes: ["creep"],
        x: 76.5,
        y: 54.2,
        mirror: { x: 29.0, y: 22.4, label: "Gold Crab Utara" },
        spawnTime: "±00:42–00:45 (Scavenger 03:00)",
        respawnTime: "±70–90 detik",
        effect:
            "Memberikan tambahan Gold berkala kepada hero yang mengeliminasinya; varian kecil (Little Crab) ditingkatkan menjadi Scavenger Crab sekitar menit ke-3.",
        proTip:
            "Ambil di jeda wave tanpa mengorbankan minion gerobak (Siege Minion). Cek semak sungai lebih dulu sebelum turun mengambil Gold Crab.",
    },
    {
        id: "horned-lizard",
        name: "Horned Lizard (Scaled Lizard)",
        shortLabel: "Horned Lizard",
        alias: "Scaled Lizard",
        category: "camp",
        modes: ["creep"],
        x: 26.2,
        y: 35.8,
        mirror: { x: 75.5, y: 42.2, label: "Horned Lizard Musuh" },
        spawnTime: "±00:25–00:31",
        respawnTime: "70 detik",
        effect:
            "Camp jungle kecil di sisi reruntuhan Purple Buff. Memberikan Gold, EXP, dan efek pemulihan HP/Mana saat dikalahkan.",
        proTip:
            "Tarik ke arah semak atau arah jalur keluar buff agar rotasi jungle lebih cepat dan aman dari serangan jarak jauh lawan.",
    },
    {
        id: "fire-beetle",
        name: "Fire Beetle (Crammer)",
        shortLabel: "Fire Beetle",
        alias: "Crammer",
        category: "camp",
        modes: ["creep"],
        x: 40.5,
        y: 61.0,
        mirror: { x: 62.5, y: 25.0, label: "Fire Beetle Musuh" },
        spawnTime: "±00:30–00:40",
        respawnTime: "70 detik",
        effect:
            "Camp jungle kecil di dekat jalur Orange Buff menuju markas. Memberikan Gold, EXP, dan pemulihan HP/Mana singkat untuk menjaga tempo clearing.",
        proTip:
            "Sangat efisien disapu sebelum rotasi menuju sungai Turtle atau saat menunggu wave lane samping terdorong masuk.",
    },
    {
        id: "lava-golem",
        name: "Lava Golem (Rockursa)",
        shortLabel: "Lava Golem",
        alias: "Rockursa",
        category: "camp",
        modes: ["creep"],
        x: 59.5,
        y: 72.5,
        mirror: { x: 42.0, y: 17.5, label: "Lava Golem Musuh" },
        spawnTime: "±00:25–00:31",
        respawnTime: "70 detik",
        effect:
            "Camp jungle berwujud monster batu/api di dekat Orange Buff sisi EXP/Gold. Memberikan Gold, EXP, dan pemulihan HP/Mana saat dieliminasi.",
        proTip:
            "Tahan Retribution hanya jika lawan mengancam kontes Turtle/Litho; gunakan skill AoE untuk membersihkan camp ini cepat saat rotasi.",
    },

    // ==================== MEKANIK HONOR & TAHUNAN ====================
    {
        id: "golden-turret",
        name: "Golden Turret & Gold Energy Shield",
        shortLabel: "Golden Turret",
        category: "mechanic",
        modes: ["honor"],
        x: 20.2,
        y: 38.0,
        spawnTime: "Energy Shield aktif 00:00 – 05:00",
        respawnTime: "Tidak respawn setelah hancur",
        patchTag: "2.2.38 Adjust",
        effect:
            "[Patch 2.2.38] Tambahan HP Inner & Base Turret dihapus dan diganti Hybrid Defense yang berkurang bertahap hingga mendekati nol sekitar menit ke-20. Gold tim saat turret hancur tetap menjadi sumber ekonomi global.",
        proTip:
            "Cicil Gold Plate sebelum menit 05:00 saat lawan recall. Setelah menit 05:00, tekanan objektif beralih ke Outer Turret Mid untuk membuka peta.",
    },
];

// 4 Varian Perubahan Map Tahunan (Annual Map Update Patch 2.2.16+ & penyesuaian 2.2.23/2.2.38)
export const ANNUAL_MAP_CHANGES: AnnualMapEffect[] = [
    {
        id: "golden-turret",
        title: "Golden Turret",
        shortTag: "Ekonomi Tim",
        patchTag: "2.2.38",
        summary:
            "Menghancurkan turret memberikan bonus Gold besar yang dibagikan ke seluruh tim, sekaligus menyeimbangkan pertahanan turret seiring durasi match.",
        keyFacts: [
            "Bonus Gold tim (Patch 2.2.23): Outer Turret 90G, Inner Turret 120G.",
            "Gold Energy Shield Outer Turret aktif selama menit 00:00–05:00.",
            "Patch 2.2.38: Tambahan HP Inner/Base diganti Hybrid Defense yang menipis hingga menit ke-20.",
        ],
        tip: "Amankan Outer Mid lebih cepat untuk membuka akses Jungle lawan sambil mendongkrak ekonomi 5 pemain sekaligus.",
        accent: "gold",
    },
    {
        id: "healing-turtle",
        title: "Healing Turtle",
        shortTag: "Push & Regen",
        patchTag: "2.2.38",
        summary:
            "Menggantikan efek shield lama: mengeliminasi Turtle memanggil Turtle sekutu di lane terkuat musuh dengan aura pemulihan HP cepat.",
        keyFacts: [
            "Spawn 02:00 (respawn 2 menit, maks. 3 kali sebelum diganti Lord di 08:00).",
            "Patch 2.2.23: Hadiah Gold & EXP dinaikkan setara 1 gelombang minion penuh.",
            "Patch 2.2.38: Menambah bonus Adaptive Attack (25 + 3 × level) untuk teamfight early.",
        ],
        tip: "Rapat ke arah Turtle bersama rekan sekitar setelah kill untuk memaksimalkan regen HP & tekanan lane.",
        accent: "emerald",
    },
    {
        id: "flying-cloud",
        title: "Flying Cloud",
        shortTag: "Mobilitas Base",
        patchTag: "2.2.16+",
        summary:
            "Mekanik awan terbang dari area Fountain yang mempercepat kepulangan hero ke lane setelah respawn atau recall untuk bertahan maupun rotasi.",
        keyFacts: [
            "Mendapatkan pembaruan visual & efek animasi pada Annual Map Update.",
            "Aktif membantu hero meninggalkan markas menuju garis depan lebih cepat.",
            "Di menit 18:00+, kecepatan lari keluar Fountain makin ditingkatkan untuk defense late game.",
        ],
        tip: "Gunakan tempo kembali yang lebih cepat untuk langsung menutup lane terdorong saat musuh mencoba split push.",
        accent: "sky",
    },
    {
        id: "revealing-wisp",
        title: "Revealing Wisp",
        shortTag: "Anti-Bush Camp",
        patchTag: "2.2.16+",
        summary:
            "Entitas pengintai yang bisa dipungut di peta; akan mengorbit hero dan mengejar musuh tersembunyi di semak dalam jangkauan untuk mengungkap posisi mereka.",
        keyFacts: [
            "Tersebar di titik rotasi penting sungai dan choke point jungle.",
            "Mengekspos hero lawan yang bersembunyi di semak selama beberapa detik.",
            "Menekan gaya bermain ambush/camping pasif di jalur objektif utama.",
        ],
        tip: "Pungut Wisp sebelum mengecek semak dekat Lord/Turtle atau Purple Buff lawan agar terhindar dari pick-off.",
        accent: "teal",
    },
];

// Ringkasan resmi Medan Tempur Mythical Honor (25★+) pada Patch 2.2.38
export const MYTHICAL_HONOR_ADJUSTMENTS: MythicalHonorAdjustment[] = [
    {
        id: "honor-ixia",
        title: "Ixia — Skill 2 (Star Helix)",
        status: "Aktif di Honor+",
        detail:
            "Penyesuaian khusus Mythical Honor Battlefield Patch 2.2.38: Cooldown Skill 2 diturunkan dari 11–9 detik menjadi 9–7 detik.",
        heroSlug: "ixia",
    },
    {
        id: "honor-melissa",
        title: "Melissa — Dihapus dari Pool Honor",
        status: "Dipindah ke Semua Rank",
        detail:
            "Bonus CD yang sebelumnya khusus Mythical Honor kini berlaku permanen di semua rank (S1: 5–3.5 → 4–2.5 dtk, S2: 9–6 → 7.5–6 dtk).",
        heroSlug: "melissa",
    },
    {
        id: "honor-gold-siege",
        title: "Gold Lane Siege Minion (+60%)",
        status: "Ekonomi Honor+",
        detail:
            "Di rank Mythical Honor ke atas (Patch 2.2.23), bonus Gold Siege Minion Gold Lane dinaikkan dari 40% menjadi 60% hingga menit 05:00.",
    },
    {
        id: "honor-s43-rules",
        title: "Aturan Comeback & Jungle S43",
        status: "Aturan Umum S43",
        detail:
            "Retribution 1.000 + 200 × menit, proteksi invasi jungle (+20% damage) diperpanjang 2 → 5 menit pertama, EXP Siege EXP Lane naik (menit 2–5), dan respawn 0–18 menit dipercepat.",
    },
];

// Koordinat overlay vektor khusus Annual Map Changes (dikalibrasi ke land-of-dawn.jpg)
export const ANNUAL_OVERLAY_POINTS = {
    turrets: [
        { x: 20.4, y: 38.0, side: "ally" as const },
        { x: 20.8, y: 51.5, side: "ally" as const },
        { x: 21.8, y: 65.0, side: "ally" as const },
        { x: 40.2, y: 48.2, side: "ally" as const },
        { x: 35.5, y: 57.5, side: "ally" as const },
        { x: 29.8, y: 69.5, side: "ally" as const },
        { x: 66.0, y: 80.5, side: "ally" as const },
        { x: 50.8, y: 81.2, side: "ally" as const },
        { x: 35.2, y: 81.5, side: "ally" as const },
        { x: 55.2, y: 32.0, side: "enemy" as const },
        { x: 60.4, y: 22.8, side: "enemy" as const },
        { x: 30.2, y: 15.0, side: "enemy" as const },
        { x: 78.6, y: 56.0, side: "enemy" as const },
    ],
    wisps: [
        { x: 31.2, y: 26.2 },
        { x: 44.2, y: 39.2 },
        { x: 59.5, y: 34.8 },
        { x: 56.5, y: 52.0 },
        { x: 46.8, y: 69.8 },
    ],
    fountain: { x: 21.0, y: 76.5 },
    turtle: { x: 66.0, y: 56.5 },
};
