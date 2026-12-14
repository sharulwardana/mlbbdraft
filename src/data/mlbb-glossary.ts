export type GlossaryCategory = "atribut" | "cc" | "kosakata";

export type CcTier =
    | "unpurifiable"
    | "high"
    | "basic"
    | "low"
    | "displacement"
    | "movement"
    | "buff";

export interface GlossaryEntry {
    id: string;
    term: string;
    category: GlossaryCategory;
    ccTier?: CcTier;
    description: string;
}

export const CC_TIER_LABELS: Record<CcTier, string> = {
    unpurifiable: "Tidak Bisa Dihapus",
    high: "CC Tingkat Tinggi",
    basic: "CC Tingkat Dasar",
    low: "CC Tingkat Rendah",
    displacement: "Pemindahan Target",
    movement: "Pergerakan",
    buff: "Status Buff / Kebal",
};

export const MLBB_GLOSSARY: GlossaryEntry[] = [
    // ==================== PANDUAN ATRIBUT ====================
    {
        id: "lifesteal",
        term: "Lifesteal",
        category: "atribut",
        description: "Atribut yang memulihkan HP berdasarkan Physical Damage yang diberikan oleh Basic Attack.",
    },
    {
        id: "spell-vamp",
        term: "Spell Vamp",
        category: "atribut",
        description: "Atribut yang memulihkan HP berdasarkan Damage yang diberikan oleh Skill.",
    },
    {
        id: "atribut-hybrid-lifesteal",
        term: "Hybrid Lifesteal",
        category: "atribut",
        description: "Lifesteal (Basic Attack) + Spell Vamp (Skill).",
    },
    {
        id: "physical-defense",
        term: "Physical Defense",
        category: "atribut",
        description: "Atribut yang mengurangi Physical Damage yang diterima.",
    },
    {
        id: "magic-defense",
        term: "Magic Defense",
        category: "atribut",
        description: "Atribut untuk mengurangi Magic Damage yang diterima.",
    },
    {
        id: "physical-penetration",
        term: "Physical Penetration",
        category: "atribut",
        description: "Atribut yang mengurangi Physical Defense lawan.",
    },
    {
        id: "magic-penetration",
        term: "Magic Penetration",
        category: "atribut",
        description: "Atribut yang mengurangi Magic Defense lawan.",
    },
    {
        id: "mana-regen",
        term: "Mana Regen",
        category: "atribut",
        description: "Base Pemulihan Mana setiap detik.",
    },
    {
        id: "hp-regen",
        term: "HP Regen",
        category: "atribut",
        description: "Base Pemulihan HP setiap detik.",
    },
    {
        id: "critical-chance",
        term: "Critical Chance",
        category: "atribut",
        description: "Peluang Basic Attack memberikan damage berlipat ganda.",
    },
    {
        id: "damage-critical",
        term: "Damage Critical",
        category: "atribut",
        description: "Rasio dari Damage Critical ke Base Damage. Rasio awal adalah 200%.",
    },
    {
        id: "pengurangan-cooldown",
        term: "Pengurangan Cooldown",
        category: "atribut",
        description: "Atribut yang mengurangi Cooldown dari Skill Hero. Biasanya dibatasi pada 40%.",
    },
    {
        id: "resilience",
        term: "Resilience",
        category: "atribut",
        description:
            "Atribut yang mengurangi durasi efek Crowd Control yang diterima hero (tidak termasuk Suppress dan Perpindahan).",
    },
    {
        id: "efek-pemulihan",
        term: "Efek Pemulihan",
        category: "atribut",
        description:
            "Atribut yang memengaruhi jumlah Pemulihan dan Shield yang diberikan oleh Hero. Jumlah awalnya adalah 100%.",
    },
    {
        id: "pemulihan-diterima",
        term: "Pemulihan Diterima",
        category: "atribut",
        description:
            "Atribut yang memengaruhi jumlah Pemulihan dan Shield yang diterima oleh Hero. Jumlah awalnya adalah 100%.",
    },
    {
        id: "pemulihan-energy",
        term: "Pemulihan Energy",
        category: "atribut",
        description: "Base Pemulihan Energy setiap detik.",
    },

    // ==================== PANDUAN CC ====================
    {
        id: "suppress",
        term: "Suppress",
        category: "cc",
        ccTier: "unpurifiable",
        description:
            "Efek Crowd Control Tingkat Tinggi: Mencegah target bergerak, dan menggunakan Basic Attack serta skill. Dapat menghentikan banyak skill, dan efek Blink atau Charge. Efek ini tidak dapat dihapus.",
    },
    {
        id: "momen-beku",
        term: "Momen Beku",
        category: "cc",
        ccTier: "unpurifiable",
        description:
            "Crowd Control tingkat lanjut: Mencegah target bergerak, dan menggunakan Basic Attack serta skill, tapi tidak membatalkan skill, efek Blink, atau Charge. Tidak bisa dihapus.",
    },
    {
        id: "airborne",
        term: "Airborne",
        category: "cc",
        ccTier: "high",
        description:
            "Efek Crowd Control Tingkat Tinggi: Mencegah target bergerak, dan menggunakan Basic Attack serta skill. Dapat menghentikan banyak skill, dan efek Blink atau Charge.",
    },
    {
        id: "freeze",
        term: "Freeze",
        category: "cc",
        ccTier: "high",
        description:
            "Efek Crowd Control Tingkat Tinggi: Mencegah target bergerak, dan menggunakan Basic Attack serta skill. Dapat menghentikan banyak skill.",
    },
    {
        id: "petrify",
        term: "Petrify",
        category: "cc",
        ccTier: "high",
        description:
            "Efek Crowd Control Tingkat Tinggi: Mencegah target bergerak, dan menggunakan Basic Attack serta skill. Dapat menghentikan banyak skill.",
    },
    {
        id: "transform",
        term: "Transform",
        category: "cc",
        ccTier: "high",
        description:
            "Efek Crowd Control Tingkat Tinggi: Mencegah target menggunakan Basic Attack dan skill, serta mengubah wujud target. Dapat menghentikan banyak skill.",
    },
    {
        id: "stun",
        term: "Stun",
        category: "cc",
        ccTier: "basic",
        description:
            "Efek Crowd Control Tingkat Dasar: Mencegah target bergerak, dan menggunakan Basic Attack serta skill. Dapat menghentikan skill tertentu.",
    },
    {
        id: "silence",
        term: "Silence",
        category: "cc",
        ccTier: "basic",
        description:
            "Efek Crowd Control Tingkat Dasar: Mencegah target menggunakan skill atau Battle Spell (tidak termasuk Purify). Dapat menghentikan skill tertentu.",
    },
    {
        id: "terrify",
        term: "Terrify",
        category: "cc",
        ccTier: "basic",
        description:
            "Efek Crowd Control Tingkat Dasar: Mencegah target menggunakan Basic Attack dan skill, serta membuat target bergerak secara acak. Dapat menghentikan skill tertentu.",
    },
    {
        id: "taunt",
        term: "Taunt",
        category: "cc",
        ccTier: "basic",
        description:
            "Efek Crowd Control Tingkat Dasar: Memaksa target untuk menggunakan Basic Attack ke pengguna dan mengejarnya, serta mencegah target menggunakan skill. Dapat menghentikan skill tertentu.",
    },
    {
        id: "disarm",
        term: "Disarm",
        category: "cc",
        ccTier: "low",
        description:
            "Efek Crowd Control Tingkat Rendah: Mencegah target menggunakan Basic Attack. Tidak dapat menghentikan skill.",
    },
    {
        id: "restrain",
        term: "Restrain",
        category: "cc",
        ccTier: "low",
        description:
            "Efek Crowd Control Tingkat Rendah: Mencegah target meninggalkan area tertentu. Tidak dapat menghentikan skill.",
    },
    {
        id: "root",
        term: "Root",
        category: "cc",
        ccTier: "low",
        description:
            "Efek Crowd Control Tingkat Rendah: Mencegah target menggunakan Skill Blink atau Charge (tidak termasuk Penguatan Basic Attack yang ditargetkan dengan efek yang sama). Tidak dapat menghentikan skill.",
    },
    {
        id: "immobilize",
        term: "Immobilize",
        category: "cc",
        ccTier: "low",
        description:
            "Efek Crowd Control Tingkat Rendah: Mencegah target untuk bergerak atau menggunakan Skill Blink atau Charge. Tidak dapat menghentikan skill.",
    },
    {
        id: "displacement",
        term: "Displacement",
        category: "cc",
        ccTier: "displacement",
        description:
            "Pemindahan Target: Dapat membatalkan Skill tertentu, efek Blink atau Charge (termasuk namun tidak terbatas pada Knockback, Tarik dan Kumpul).",
    },
    {
        id: "tarik",
        term: "Tarik",
        category: "cc",
        ccTier: "displacement",
        description: "Pemindahan Target: Tidak dapat membatalkan Skill atau Blink.",
    },
    {
        id: "blink",
        term: "Blink",
        category: "cc",
        ccTier: "movement",
        description: "Kemampuan pergerakan yang dapat menembus rintangan.",
    },
    {
        id: "charge",
        term: "Charge",
        category: "cc",
        ccTier: "movement",
        description: "Kemampuan pergerakan yang tidak dapat menembus rintangan.",
    },
    {
        id: "invincible",
        term: "Invincible",
        category: "cc",
        ccTier: "buff",
        description: "Buff: Menjadi Kebal Crowd Control, Kebal Damage, dan menjadi Tidak Dapat Ditargetkan.",
    },
    {
        id: "tidak-dapat-ditargetkan",
        term: "Tidak Dapat Ditargetkan",
        category: "cc",
        ccTier: "buff",
        description:
            "Buff: Menjadi kebal Crowd Control dan efek Damage, namun tidak menghapus efek atau Damage seiring waktu yang ada saat ini.",
    },
    {
        id: "kebal-kematian",
        term: "Kebal Kematian",
        category: "cc",
        ccTier: "buff",
        description: "Buff: HP tidak dapat berada di bawah 1 (tidak dapat tereliminasi).",
    },
    {
        id: "kebal-cc",
        term: "Kebal Crowd Control",
        category: "cc",
        ccTier: "buff",
        description: "Buff: Menjadi kebal Crowd Control dan efek Slow (tidak termasuk Suppress).",
    },
    {
        id: "kebal-damage",
        term: "Kebal Damage",
        category: "cc",
        ccTier: "buff",
        description: "Buff: Menjadi kebal terhadap Damage dan efek dari Basic Attack lawan.",
    },
    {
        id: "kebal-slow",
        term: "Kebal Slow",
        category: "cc",
        ccTier: "buff",
        description: "Buff: Menjadi kebal terhadap efek Slow lawan.",
    },
    {
        id: "dodge",
        term: "Dodge",
        category: "cc",
        ccTier: "buff",
        description: "Buff: Menjadi kebal terhadap Damage dan efek Basic Attack lawan.",
    },
    {
        id: "camouflage",
        term: "Camouflage",
        category: "cc",
        ccTier: "buff",
        description: "Buff: Menjadi setengah tidak terlihat dan tidak dapat ditargetkan dengan Skill.",
    },
    {
        id: "conceal",
        term: "Conceal",
        category: "cc",
        ccTier: "buff",
        description: "Buff: Menjadi tidak terlihat dan tidak dapat ditargetkan dengan Skill.",
    },
    {
        id: "mengabaikan-rintangan",
        term: "Mengabaikan Rintangan",
        category: "cc",
        ccTier: "buff",
        description: "Buff: Dapat bergerak menembus rintangan.",
    },

    // ==================== KOSAKATA UMUM ====================
    {
        id: "hybrid-attack",
        term: "Hybrid Attack",
        category: "kosakata",
        description: "Physical Attack + Magic Power.",
    },
    {
        id: "hybrid-defense",
        term: "Hybrid Defense",
        category: "kosakata",
        description: "Physical + Magic Defense.",
    },
    {
        id: "hybrid-penetration",
        term: "Hybrid Penetration",
        category: "kosakata",
        description: "Physical + Magic Penetration.",
    },
    {
        id: "hybrid-regen",
        term: "Hybrid Regen",
        category: "kosakata",
        description: "Pemulihan HP + Mana.",
    },
    {
        id: "hybrid-lifesteal",
        term: "Hybrid Lifesteal",
        category: "kosakata",
        description: "Lifesteal (Basic Attack) + Spell Vamp (Skill).",
    },
    {
        id: "adaptive-attack",
        term: "Adaptive Attack",
        category: "kosakata",
        description:
            "Meningkatkan Physical Attack sebesar nilai atribut jika Hero memiliki lebih banyak Physical Attack tambahan daripada Magic Power tambahan. Meningkatkan Magic Power sebesar nilai atribut jika Hero memiliki lebih banyak Magic Power tambahan daripada Physical Attack tambahan. (Ditentukan oleh jenis Damage Hero jika dua atribut setara).",
    },
    {
        id: "adaptive-penetration",
        term: "Adaptive Penetration",
        category: "kosakata",
        description:
            "Meningkatkan Physical Penetration sebesar nilai atribut jika Hero memiliki lebih banyak Physical Attack tambahan daripada Magic Power tambahan. Meningkatkan Magic Penetration sebesar nilai atribut jika Hero memiliki lebih banyak Magic Power tambahan daripada Physical Attack tambahan. (Ditentukan oleh jenis Damage Hero jika dua atribut setara).",
    },
    {
        id: "adaptive-damage",
        term: "Adaptive Damage",
        category: "kosakata",
        description:
            "Meningkatkan Physical Damage sebesar nilai atribut jika Hero memiliki lebih banyak Physical Attack tambahan daripada Magic Power tambahan. Meningkatkan Magic Damage sebesar nilai atribut jika Hero memiliki lebih banyak Magic Power tambahan daripada Physical Attack tambahan. (Ditentukan oleh jenis Damage Hero jika dua atribut setara).",
    },
    {
        id: "gank",
        term: "Gank",
        category: "kosakata",
        description: "Roam dan sergap Hero lawan.",
    },
    {
        id: "turtle",
        term: "Turtle",
        category: "kosakata",
        description:
            "Creep yang unik di Battlefield. Hero akan memperoleh BUFF spesial dan Gold setelah mengeliminasinya.",
    },
    {
        id: "lord",
        term: "Lord",
        category: "kosakata",
        description:
            "Creep yang unik di Battlefield. Hero yang mengalahkannya akan menerima Gold, dan Lord akan membantu menyerang Base lawan.",
    },
    {
        id: "emblem",
        term: "Emblem",
        category: "kosakata",
        description: "Item khusus yang dapat meningkatkan Atribut Hero di Battlefield.",
    },
    {
        id: "battle-spell",
        term: "Battle Spell",
        category: "kosakata",
        description: "Hero dapat menggunakan Battle Spell selain Skill mereka sendiri di dalam pertandingan.",
    },
    {
        id: "atribut-dikonversi",
        term: "Atribut yang Dikonversi",
        category: "kosakata",
        description: "Satu Atribut Hero akan meningkat dengan mengurangi yang lainnya.",
    },
    {
        id: "buff-creep",
        term: "Buff Creep",
        category: "kosakata",
        description: "Hero memperoleh BUFF spesial dengan mengeliminasi Creep tertentu.",
    },
    {
        id: "draft-pick",
        term: "Draft Pick",
        category: "kosakata",
        description:
            "Draft Pick terbuka pada Rank Epic. Di Draft Pick, Player harus bergantian melakukan Ban dan memilih Hero dari Hero Pool.",
    },
    {
        id: "pertandingan-invalid",
        term: "Pertandingan Invalid",
        category: "kosakata",
        description:
            "Saat fase Draft Pick, jika Player tidak aktif selama tiga menit pertama, Player lain di tim tersebut dapat memilih untuk menyerah lebih awal. Jika berhasil, pertandingan akan dianggap tidak valid. Player yang tidak aktif dan Player yang membentuk tim bersamanya akan menerima hukuman Rank, namun tidak berlaku untuk Player lainnya.",
    },
];
