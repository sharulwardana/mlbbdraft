import { PatchAdjustment } from "@/types/mlbb";

export const PATCH_ADJUSTMENTS: PatchAdjustment[] = [
    {
        id: "p2223-popol-revamp",
        version: "Patch 2.2.23 / 2.2.23a",
        date: "Nov–Des 2026 (S42)",
        title: "Hero Revamp + Hotfix 2 Des: Popol & Kupa (Icefield Companions)",
        category: "hero-buff",
        impact: "High",
        summary:
            "Perombakan menyeluruh agar Popol & Kupa jauh lebih lincah dengan mekanik menaiki Kupa, trap penurun Physical Defense, serta buff damage dasar pada hotfix 2 Desember.",
        details: [
            "Pasif (We Are Friends): Max HP Kupa berskala dengan level Popol (3500 + 350*Level), mewarisi 100% atribut & efek equipment, dan memulihkan 10% Max HP/detik di luar kombat.",
            "Skill 1 (Bite 'em, Kupa! — Hotfix 2 Des): Bonus Attack Speed dihapus, diganti kenaikan Base Damage Spear (80–125 → 150–210) dan Bite (40–100 → 100–160).",
            "Skill 2 (Kupa, Help! — Hotfix 2 Des): Popol dapat menaiki Kupa selama 1.5 detik (+250 Movement Speed); Base Shield dinaikkan menjadi 350 flat di semua level dan efek slow saat Kupa kembali dihapus.",
            "Skill 3 (Popol's Surprise): Trap yang terinjak meng-immobilize lawan & menciptakan zona es slow; hingga 4 trap bisa aktif bersamaan.",
            "Ultimate (We Are Angry!): Masuk mode Enraged / Alpha Wolf selama 9 detik, memulihkan penuh HP Kupa, menambah Max HP, dan memperkuat skill Popol & Kupa.",
        ],
    },
    {
        id: "p2223-bf-economy",
        version: "Patch 2.2.23",
        date: "Nov–Des 2026 (S42)",
        title: "Ekonomi Gold Lane, Healing Turtle & Golden Turret",
        category: "battlefield",
        impact: "High",
        summary:
            "Moonton menaikkan pendapatan Gold Lane serta menyeimbangkan Golden Turret dan Healing Turtle agar Marksman murni kembali bersaing dan tim tertinggal tetap punya ruang comeback.",
        details: [
            "Gold Lane Siege Minion (Mythical Honor+): Bonus Gold awal game dinaikkan dari 40% menjadi 60% untuk menekan dominasi Fighter di Gold Lane.",
            "Golden Turret: Base Turret HP dinaikkan dari 1.000 menjadi 2.000; Team Gold Outer Turret diturunkan dari 100 menjadi 90, dan Inner Turret dari 140 menjadi 120.",
            "Healing Turtle: Hadiah Gold & EXP dari mengeliminasi Turtle dinaikkan signifikan agar setara 1 gelombang minion penuh (dibagikan ke sekutu di sekitar).",
        ],
    },
    {
        id: "p2223-items-defense",
        version: "Patch 2.2.23",
        date: "Nov–Des 2026 (S42)",
        title: "Equipment: Antique Cuirass Buff & Chastise Pauldron Nerf",
        category: "item",
        impact: "High",
        summary:
            "Penyeimbangan item Physical Defense setelah Chastise Pauldron (pengganti Twilight Armor) terlalu mendominasi meta anti-Attack Speed.",
        details: [
            "Antique Cuirass (Buff): Pasif Unik Deter kini mengurangi Physical Damage / Attack penyerang sebesar 8% per stack (naik dari 6%, maks. 24% pada 3 stack).",
            "Chastise Pauldron (Nerf): Batas pengurangan Attack Speed dan Attack Speed cap dari pasif Chastise dilonggarkan dari 75% menjadi 80%.",
            "Valkyrie's Shield (ex Athena's Shield, 2150G) dan Dominance Ice (+40 Phys/Magic Def, pasif Fortress Shield + Anti-Heal 40% Lifebane; efek slow Attack Speed kini pindah ke Chastise Pauldron) menjadi fondasi counter magic burst & sustain.",
        ],
    },
    {
        id: "p2223-emblem-spell",
        version: "Patch 2.2.23",
        date: "Nov–Des 2026 (S42)",
        title: "Concussive Blast Nerf (-50% Minion) & Buff Spell Sprint (75s)",
        category: "emblem",
        impact: "High",
        summary:
            "Tank Roamer yang bermigrasi ke EXP Lane dibatasi kecepatan clear wave-nya, sementara mobilitas Spell Sprint didongkrak drastis.",
        details: [
            "Talent Concussive Blast (Adjust/Nerf): Damage ledakan ke minion dikurangi 50% agar Tank murni tidak bisa clear wave lebih cepat dari Fighter EXP Lane; scaling damage ke hero naik tipis dari 100 (+7% Total HP) menjadi 100 (+8% Total HP).",
            "Battle Spell Sprint (Buff): Cooldown dipangkas drastis dari 100 detik menjadi 75 detik — sangat kuat untuk Marksman/Mage tanpa dash maupun Roamer rotasi.",
        ],
    },
    {
        id: "p2223-hero-buffs",
        version: "Patch 2.2.23a",
        date: "2 Des 2026 (S42)",
        title: "Gelombang Buff: Xavier, Lunox, Aldous, Freya, Franco, Joy & Mathilda",
        category: "hero-buff",
        impact: "High",
        summary:
            "Patch 2.2.23 dan hotfix 2 Desember mendongkrak hero Mid, Jungle, dan Roam seperti Xavier, Lunox, Freya, Franco, Joy, Mathilda, Aldous, Kaja, dan Melissa.",
        details: [
            "Xavier & Lunox: Damage Skill 2 Xavier digeser langsung ke aktivasi Mystic Field (440 + 1.3 MP) untuk teamfight lebih responsif; Lunox mendapat buff damage Skill 2 early & fluiditas Ultimate.",
            "Aldous & Freya: Cooldown Skill 2 Aldous distandarisasi menjadi 8 detik di semua level (DR 30%–55%); damage Skill 2 Freya ke creep dinaikkan 50% → 70% pada hotfix 2 Des.",
            "Franco, Joy & Mathilda (Hotfix 2 Des): CD Skill 1 Franco turun 15–11s → 14–10s, Mana Cost turun 95–145, & regen pasif di luar kombat digandakan (2% Max HP/detik); CD Skill 2 Joy turun 8s → 7s; Base Damage Skill 1 Mathilda (Soul Bloom) naik 275–500 → 365–665 dengan Decay Ratio turun 40% → 30%.",
            "Kaja & Melissa: Peningkatan keandalan suppress Ultimate Kaja dan rollback sebagian nerf scaling Melissa.",
        ],
    },
    {
        id: "p2223-hero-nerfs",
        version: "Patch 2.2.23 / 2.2.23a",
        date: "Nov–Des 2026 (S42)",
        title: "Nerf & Penyesuaian: Masha, Gloo, Atlas, Karrie, Lukas & Uranus",
        category: "hero-nerf",
        impact: "High",
        summary:
            "Hero-hero dengan tekanan ban/win rate ekstrem di Mythical Glory+ seperti Gloo, Masha, dan Atlas dipangkas durasi CC dan sustain-nya.",
        details: [
            "Gloo (Nerf): Durasi immobilize Skill 1 dipangkas (0.8s → 0.6s) dan damage ledakan serta potensi sticky dikurangi.",
            "Masha & Atlas (Nerf): Base damage, HP regen, dan efek slow Masha diturunkan; timing/delay Ultimate Atlas disesuaikan agar lebih mudah diantisipasi.",
            "Karrie, Lukas, Uranus & Kagura (Adjust): Skill 1 Karrie difokuskan ke kontrol area & slow + perbaikan bug scaling Skill 2 (2 Des); Lukas dan Uranus diseimbangkan sustain-nya; Kagura mendapat optimasi visual & kelancaran kontrol payung.",
        ],
    },
    {
        id: "p2223-bf-boots-rules",
        version: "Patch 2.2.23",
        date: "Season 42",
        title: "Standarisasi Sepatu 720G & Sistem Blessing",
        category: "battlefield",
        impact: "Medium",
        summary:
            "Seluruh 7 sepatu Tier-2 berharga tepat 720 Gold dengan pengembalian 100% Gold dalam 15 detik awal pertandingan.",
        details: [
            "Penjualan item dalam 15 detik awal mengembalikan 100% Gold; setelahnya mengembalikan 60% Gold (sepatu 20% Gold).",
            "4 Roaming Blessing (Conceal, Encourage, Favor, Dire Hit) dan 3 Jungle Blessing (Flame, Ice, Bloody Retribution) menentukan tempo perebutan Healing Turtle dan Lord.",
        ],
    },
];