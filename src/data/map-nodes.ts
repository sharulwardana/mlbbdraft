import { MapNode } from "@/types/mlbb";

export interface MatchMilestone {
    time: string;
    phase: string;
    title: string;
    detail: string;
    accent: string;
}

export const MATCH_TIMELINE: MatchMilestone[] = [
    {
        time: "00:20",
        phase: "Early",
        title: "Buff & Minion Pertama",
        detail:
            "Purple & Orange Buff muncul. Patch 2.2.38: Proteksi invasi jungle musuh (+20% damage diterima) kini aktif selama 5 menit pertama.",
        accent: "text-sky-300 border-sky-400/35 bg-sky-400/12",
    },
    {
        time: "00:43",
        phase: "Early",
        title: "Lithowanderer (River)",
        detail:
            "Kontes EXP & arus Movement Speed sungai. Jungler level 2–3 sering bentrok di sini bersama Mid & Roam.",
        accent: "text-teal-300 border-teal-400/35 bg-teal-400/12",
    },
    {
        time: "02:00",
        phase: "Early",
        title: "Healing Turtle Pertama",
        detail:
            "Patch 2.2.38: Hadiah Turtle setara 1 wave minion dengan bonus Adaptive Attack 25 + 3 × level untuk membantu teamfight early.",
        accent: "text-emerald-300 border-emerald-400/35 bg-emerald-400/12",
    },
    {
        time: "05:00",
        phase: "Mid",
        title: "Outer Turret Gold Shield Berakhir",
        detail:
            "Bonus Gold +60% Siege Minion Gold Lane & perisai Gold Outer Turret berakhir. Fase rotasi gank besar dimulai.",
        accent: "text-amber-300 border-amber-400/35 bg-amber-400/12",
    },
    {
        time: "08:00",
        phase: "Mid",
        title: "Lord Pertama (Neutral)",
        detail:
            "Turtle digantikan oleh Lord. Pastikan wave side lane aman sebelum kontes pit bersama Roamer & EXP.",
        accent: "text-purple-300 border-purple-400/35 bg-purple-400/12",
    },
    {
        time: "12:00",
        phase: "Late",
        title: "Enhanced Lord (Luminous)",
        detail:
            "Lord kini dapat menerjang (charge) langsung ke Turret pertama yang ditemui dengan True Damage besar.",
        accent: "text-orange-300 border-orange-400/35 bg-orange-400/12",
    },
    {
        time: "18:00+",
        phase: "Endgame",
        title: "Evolved Lord & Death Timer Panjang",
        detail:
            "Lord mendapat aura pengurangan damage masuk & buff minion. Satu kesalahan pick-off berujung Wipe Out.",
        accent: "text-rose-300 border-rose-400/35 bg-rose-400/12",
    },
];

// Koordinat (x, y) dikalibrasi tepat terhadap peta resmi Sanctum Island (public/images/map/land-of-dawn.jpg)
export const MAP_NODES: MapNode[] = [
    {
        id: "lord-pit",
        name: "Lord Pit (Sungai Utara)",
        category: "objective",
        x: 42.3,
        y: 28.5,
        spawnTime: "08:00 (Enhanced 12:00, Evolved 18:00)",
        respawnTime: "3 menit setelah tereliminasi",
        effect:
            "Memanggil Lord untuk mendorong lane paling lemah musuh; mulai menit 12 Lord menerjang Turret dan memperkuat seluruh gelombang minion.",
        proTip:
            "Selalu bersihkan wave Mid dan side lane sebelum start Lord agar musuh terpaksa memilih antara defend turret atau kontes pit.",
    },
    {
        id: "turtle-pit",
        name: "Healing Turtle Pit (Sungai Selatan)",
        category: "objective",
        x: 66.2,
        y: 60.5,
        spawnTime: "02:00 (Hingga menit 08:00)",
        respawnTime: "2 menit (maks. 3 kali spawn)",
        patchTag: "2.2.38 Adjust",
        effect:
            "[Patch 2.2.38] Turtle sekutu mendorong lane terlemah, memulihkan HP rekan sekitar, memberi hadiah setara 1 wave minion, serta bonus Adaptive Attack (25 + 3 × level).",
        proTip:
            "Setup semak 15 detik sebelum spawn. Karena nilai Gold/EXP kini setara 1 wave, jangan biarkan musuh mengambil Healing Turtle secara gratis.",
    },
    {
        id: "purple-buff",
        name: "Purple Buff (Blue / Energi & CDR)",
        category: "buff",
        x: 34.4,
        y: 45.2,
        spawnTime: "00:20",
        respawnTime: "75 detik",
        effect:
            "Mengurangi Cooldown skill 10%, memangkas konsumsi Mana 60% & Energi 25%, serta memulihkan HP tiap eliminasi unit.",
        proTip:
            "Wajib bagi Assassin energi seperti Ling, Fanny, Hayabusa, dan Hirara. Patch 2.2.38: Hati-hati menginvasi sebelum menit 05:00 karena proteksi jungle musuh (+20% damage masuk) aktif lebih lama."
    },
    {
        id: "orange-buff",
        name: "Orange Buff (Red / True Damage & Slow)",
        category: "buff",
        x: 48.6,
        y: 68.5,
        spawnTime: "00:20",
        respawnTime: "75 detik",
        effect:
            "Menambah Adaptive Penetration, memberikan ekstra True Damage berkala, dan efek Slow ke musuh (lebih kuat untuk Marksman/Mage/Support).",
        proTip:
            "Di fase late game (menit 12+), Jungler tipe Tank/Utility sebaiknya menyerahkan Orange Buff ke Gold Laner agar DPS teamfight maksimal.",
    },
    {
        id: "lithowanderer",
        name: "Lithowanderer (River Stream)",
        category: "mechanic",
        x: 52.8,
        y: 44.5,
        spawnTime: "00:43",
        respawnTime: "2 menit (di sisi sungai acak)",
        effect:
            "Memberikan arus pemulih Mana & Movement Speed di sungai serta vision kecil yang mengikuti Jungler.",
        proTip:
            "Bantu Jungler mengamankan Litho pertama tanpa mengorbankan nyawa; fokus dapatkan keunggulan level 4 sebelum menit 01:40.",
    },
    {
        id: "gold-lane",
        name: "Gold Lane (Jalur Carry)",
        category: "lane",
        x: 28.5,
        y: 19.2,
        spawnTime: "Wave pertama tiba ±00:25",
        respawnTime: "Tiap 30 detik (Siege +60% Gold)",
        patchTag: "2.2.23 Buff",
        effect:
            "[Patch 2.2.23] Bonus Gold dari Siege Minion Gold Lane dinaikkan dari 40% menjadi 60% hingga menit 05:00 agar Marksman murni mencapai power spike lebih cepat.",
        proTip:
            "Jangan terlalu maju (overextend) tanpa melihat posisi Jungler & Roamer musuh di minimap. Prioritaskan last-hit gerobak untuk memaksimalkan bonus +60% Gold.",
    },
    {
        id: "mid-lane",
        name: "Mid Lane (Poros Rotasi)",
        category: "lane",
        x: 43.2,
        y: 52.8,
        spawnTime: "Wave pertama tiba ±00:22",
        respawnTime: "Tiap 30 detik",
        effect:
            "Jalur terpendek antar markas. Menguasai Outer Turret Mid membuka akses penuh ke seluruh area Jungle musuh.",
        proTip:
            "Clear wave Mid secepat mungkin lalu langsung rotasi bersama Roamer ke Gold Lane atau sisi Turtle—jangan diam menunggu di Mid.",
    },
    {
        id: "exp-lane",
        name: "EXP Lane (Jalur Frontliner)",
        category: "lane",
        x: 73.8,
        y: 74.5,
        spawnTime: "Wave pertama tiba ±00:25",
        respawnTime: "Tiap 30 detik (Siege bonus EXP)",
        patchTag: "2.2.38 Buff",
        effect:
            "[Patch 2.2.38] Perolehan EXP di EXP Lane ditingkatkan sementara EXP Jungler disesuaikan agar Fighter mencapai level & power spike lebih cepat saat kontes Turtle.",
        proTip:
            "Dengan nerf Concussive Blast di Patch 2.2.23, Fighter kembali unggul clear wave atas Tank. Menangkan prioritas wave pada 01:40 untuk mengunci sungai Turtle.",
    },
    {
        id: "golden-turret",
        name: "Golden Turret & Gold Energy Shield",
        category: "mechanic",
        x: 21.6,
        y: 38.8,
        spawnTime: "Aktif 00:00 – 05:00",
        respawnTime: "Tidak respawn setelah hancur",
        patchTag: "2.2.38 Adjust",
        effect:
            "[Patch 2.2.38] Tambahan HP pada Inner & Base Turret dihapus dan diganti Hybrid Defense yang berkurang bertahap hingga mendekati nol sekitar menit ke-20.",
        proTip:
            "Saat lawan recall atau tereliminasi di Gold Lane, cicil Gold Plate sebelum menit 05:00 untuk menciptakan keunggulan ekonomi tim.",
    },
    {
        id: "vision-wisp",
        name: "Vision Wisp & Cyclone Eye",
        category: "mechanic",
        x: 62.5,
        y: 35.8,
        spawnTime: "Aktif sejak 00:00",
        respawnTime: "Cooldown singkat per aktivasi",
        effect:
            "Entitas pengintai sungai (Revealing Wisp) mengungkap musuh tersembunyi di semak sekitar, sementara Cyclone Eye memberi lonjakan Movement Speed untuk rotasi cepat.",
        proTip:
            "Picu Vision Wisp sebelum mengecek semak area Lord/Purple musuh untuk menghindari sergapan Assassin seperti Hirara atau Hayabusa.",
    },
];
