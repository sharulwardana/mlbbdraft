import { PatchStatus } from "@/types/mlbb";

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
