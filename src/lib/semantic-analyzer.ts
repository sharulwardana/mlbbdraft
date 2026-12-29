import { EMBLEM_SETS, EMBLEM_TALENTS } from "@/data/emblems";
import { ITEMS } from "@/data/items";
import { EmblemSet, EmblemTalent, Hero, Item, LaneRole } from "@/types/mlbb";

const ARROW = "\u2192";
const DOT = "\u00b7";
const DASH = "\u2014";

export type ItemCapability =
    | "anti-heal"
    | "anti-aspd"
    | "anti-crit"
    | "anti-phys-skill"
    | "anti-magic-burst"
    | "anti-magic-dps"
    | "hp-shred"
    | "phys-pen"
    | "magic-pen"
    | "active-phys-immune"
    | "active-freeze"
    | "emergency-shield"
    | "revive"
    | "resilience-boots"
    | "phys-def-boots"
    | "magic-def-boots"
    | "heal-amp";

export interface IndexedItem {
    item: Item;
    capabilities: Set<ItemCapability>;
    uniquePassiveGroups: Set<string>;
}

export interface HeroDNAProfile {
    needsAttackSpeed: boolean;
    needsCrit: boolean;
    needsCdr: boolean;
    needsHpScaling: boolean;
    needsMana: boolean;
    hasTrueDamage: boolean;
    hasHealShield: boolean;
    hasBasicAttackEmpower: boolean;
    isSkillCaster: boolean;
    traits: string[];
}

export interface SemanticThreatCounts {
    physicalCount: number;
    magicCount: number;
    magicBurstCount: number;
    magicDpsCount: number;
    physSkillBurstCount: number;
    atkSpeedCount: number;
    critCount: number;
    healShieldCount: number;
    heavyCcCount: number;
    suppressCount: number;
    tankyCount: number;
    highMobilityCount: number;
}

/**
 * Strip kalimat negatif agar catatan perpindahan pasif tidak terbaca salah.
 */
function sanitizePassiveText(text: string): string {
    return text
        .replace(/tidak lagi[^.;]*/gi, "")
        .replace(/pindah ke[^.;]*/gi, "")
        .replace(/dihapus[^.;]*/gi, "");
}

function buildItemIndex(): IndexedItem[] {
    return ITEMS.map((item) => {
        const passiveText = sanitizePassiveText(
            [item.passiveName ?? "", item.passiveDesc ?? "", item.uniqueAttribute ?? ""].join(" ")
        ).toLowerCase();
        const statsText = (item.statsSummary ?? "").toLowerCase();
        const combined = passiveText + " " + statsText;
        const caps = new Set<ItemCapability>();
        const uniquePassiveGroups = new Set<string>();

        // 0. Deteksi otomatis seluruh grup Pasif Unik bernama (mis. Lifebane, Armor Buster, Impulse)
        if (item.passiveName) {
            for (const part of item.passiveName.split(/\s*&\s*/)) {
                const normalized = part.trim().toLowerCase();
                if (normalized === "lifebane" || normalized === "armor buster" || normalized === "impulse") {
                    uniquePassiveGroups.add(normalized);
                }
            }
        }

        // 1. Anti-Heal / Lifebane
        if (/lifebane|anti-heal|mengurangi.*(?:pemulihan|heal|shield|hp regen).*(?:40%|50%|60%)/i.test(passiveText)) {
            caps.add("anti-heal");
            uniquePassiveGroups.add("lifebane");
        }

        // 2. Defense counters (khusus category: defense)
        if (item.category === "defense") {
            if (/membatasi.*attack speed|attack speed.*80%|mengurangi.*attack speed.*penyerang|cold iron/i.test(passiveText)) {
                caps.add("anti-aspd");
            }
            if (/crit(?:ical)?\s*damage\s*reduction|mengurangi.*crit|memantulkan\s*physical\s*damage/i.test(combined)) {
                caps.add("anti-crit");
            }
            if (/deter|mengurangi.*physical\s*(?:damage|attack).*(?:musuh|penyerang)/i.test(passiveText)) {
                caps.add("anti-phys-skill");
            }
            if (
                /holy blessing|stack.*magic defense|magic defense.*(?:bertambah|meningkat.*stack)|menerima magic damage memberikan.*magic defense/i.test(
                    passiveText
                )
            ) {
                caps.add("anti-magic-dps");
            } else if (
                /mengurangi.*(?:seluruh\s*)?magic damage.*(?:25%|instan|burst|diterima)|perisai.*mengurangi.*magic damage/i.test(
                    passiveText
                )
            ) {
                caps.add("anti-magic-burst");
            }
        }

        // 3. % HP Shred Anti-Tank (khusus item ofensif yang memberi damage berbasis % HP target)
        if (
            (item.category === "attack" || item.category === "magic") &&
            /(?:physical|magic)\s*damage\s*(?:tambahan\s*)?sebesar\s*\d+%\s*dari\s*hp\s*target/i.test(passiveText)
        ) {
            caps.add("hp-shred");
        }

        // 4. % Penetration Anti-Tank (hanya % PEN, tidak bocor ke flat PEN early game)
        if (
            item.category === "attack" &&
            /%\s*physical\s*pen|physical\s*penetration\s*sebesar\s*\d+%/i.test(combined)
        ) {
            caps.add("phys-pen");
        }
        if (
            item.category === "magic" &&
            /%\s*magic\s*pen|magic\s*penetration\s*sebesar\s*\d+%/i.test(combined)
        ) {
            caps.add("magic-pen");
        }

        // 5. Skill Aktif Survival (Wind Chant & Frozen)
        if (item.effectType === "active" && /kebal.*physical|immune.*physical|wind chant/i.test(passiveText)) {
            caps.add("active-phys-immune");
        }
        if (item.effectType === "active" && /freeze|beku|frozen/i.test(passiveText)) {
            caps.add("active-freeze");
        }

        // 6. Emergency Shield, Revive, & Heal Amplifier
        if (
            /lifeline|menurunkan hp di bawah 30%.*shield|hp-nya di bawah 35%.*shield|perisai.*hp.*di bawah/i.test(
                passiveText
            )
        ) {
            caps.add("emergency-shield");
        }
        if (/bangkit kembali|hidup kembali|resurrect|\bimmortal\b/i.test(passiveText)) {
            caps.add("revive");
        }
        if (/efek pemulihan|efek healing|healing effect/i.test(combined)) {
            caps.add("heal-amp");
        }

        // 7. Kategori Sepatu (Movement)
        if (item.category === "movement") {
            if (/resilience|fortitude|durasi\s*(?:cc|crowd control)|mengurangi\s*durasi\s*(?:cc|crowd control)/i.test(combined)) {
                caps.add("resilience-boots");
            }
            if ((item.statTotals?.physicalDefense ?? 0) > 0 || /physical defense/i.test(statsText)) {
                caps.add("phys-def-boots");
            }
            if ((item.statTotals?.magicDefense ?? 0) > 0 || /magic defense/i.test(statsText)) {
                caps.add("magic-def-boots");
            }
        }

        return { item, capabilities: caps, uniquePassiveGroups };
    });
}

export const INDEXED_ITEMS: IndexedItem[] = buildItemIndex();
export const INDEXED_ITEM_MAP: Record<string, IndexedItem> = Object.fromEntries(
    INDEXED_ITEMS.map((entry) => [entry.item.slug, entry])
);

const BURST_SKILL_MARKSMEN = new Set(["granger", "brody", "clint", "lesley", "beatrix"]);

/**
 * Memindai Pasif + Skill 1-4 milik hero sendiri untuk mengekstrak DNA mekanik.
 */
export function analyzeHeroDNA(hero: Hero): HeroDNAProfile {
    const skillText = hero.skills
        .map((s) => [s.slot, s.name, s.usage, s.tip].join(" "))
        .join(" ")
        .toLowerCase();

    const selfHpText = skillText.replace(
        /(?:max\s*hp|hp\s*maksimal|hp\s*saat\s*ini|hp)\s*(?:target|musuh|lawan)/gi,
        ""
    );

    const isBurstMm = BURST_SKILL_MARKSMEN.has(hero.slug);
    const needsAttackSpeed =
        (hero.classes.includes("Marksman") && !isBurstMm) ||
        /attack speed|kecepatan serangan|on-hit|efek serangan|basic attack.*cepat/.test(skillText);
    const needsCrit = /critical|crit chance|crit damage/.test(skillText);
    const needsCdr =
        /pengurangan cooldown|cooldown reduction|reset cooldown|spam skill/.test(skillText) ||
        hero.classes.includes("Mage") ||
        hero.classes.includes("Support");
    const needsHpScaling =
        /(?:max\s*hp|hp\s*tambahan|extra\s*hp)\s*(?:sendiri|pengguna|hero)|berdasarkan\s*(?:max\s*)?hp\s*(?:sendiri|tambahan)|persentase\s*hp\s*sendiri/.test(
            selfHpText
        ) || hero.classes.includes("Tank");
    const needsMana = /konsumsi mana|memulihkan mana|boros mana|mana tinggi/.test(skillText);
    const hasTrueDamage = hero.damageType === "true" || /true damage/.test(skillText);
    const hasHealShield =
        hero.tags.includes("shield-heal") ||
        /memulihkan.*hp.*rekan|memberikan.*shield|perisai.*rekan|heal.*rekan/.test(skillText);
    const hasBasicAttackEmpower =
        /basic attack berikutnya|enhanced basic attack|memperkuat basic attack/.test(skillText);
    const isSkillCaster =
        !needsAttackSpeed || hero.classes.includes("Mage") || hero.classes.includes("Assassin");

    const traits: string[] = [];
    if (needsHpScaling) traits.push("Scaling HP");
    if (needsAttackSpeed) traits.push("Basic Attack / ASPD");
    if (needsCrit) traits.push("Critical");
    if (hasBasicAttackEmpower) traits.push("Enhanced BA");
    if (hasTrueDamage) traits.push("True Damage");
    if (hasHealShield) traits.push("Heal/Shield");
    if (needsCdr) traits.push("CDR/Spam Skill");
    if (needsMana) traits.push("Butuh Mana");

    return {
        needsAttackSpeed,
        needsCrit,
        needsCdr,
        needsHpScaling,
        needsMana,
        hasTrueDamage,
        hasHealShield,
        hasBasicAttackEmpower,
        isSkillCaster,
        traits: traits.slice(0, 3),
    };
}

/**
 * Cek apakah memasukkan candidateSlug akan menumpuk Pasif Unik non-stack
 * (Lifebane, Armor Buster, Impulse).
 */
export function hasDuplicateUniquePassive(existingSlugs: string[], candidateSlug: string): boolean {
    const cand = INDEXED_ITEM_MAP[candidateSlug];
    if (!cand || cand.uniquePassiveGroups.size === 0) return false;
    return existingSlugs.some((slug) => {
        if (slug === candidateSlug) return false;
        const other = INDEXED_ITEM_MAP[slug];
        if (!other || other.uniquePassiveGroups.size === 0) return false;
        for (const group of cand.uniquePassiveGroups) {
            if (other.uniquePassiveGroups.has(group)) return true;
        }
        return false;
    });
}

/**
 * Mencari indeks item di build aktif yang sudah memenuhi capability tertentu (untuk dikunci agar tidak tertimpa).
 */
export function findExistingSlotForNeed(existingSlugs: string[], need: ItemCapability): number {
    return existingSlugs.findIndex((slug) => INDEXED_ITEM_MAP[slug]?.capabilities.has(need));
}

/**
 * Mendeteksi item defense "mati" (mis. item pure Magic Def lawan 0 Magic, atau pure Phys Def lawan 0 Physical).
 */
export function isDeadDefenseSlot(slug: string, threats: SemanticThreatCounts): boolean {
    const entry = INDEXED_ITEM_MAP[slug];
    if (!entry) return false;
    const it = entry.item;
    const st = it.statTotals ?? {};
    if (threats.magicCount === 0 && it.category === "defense" && it.slug !== "cursed-helmet") {
        if ((st.magicDefense ?? 0) > 0 && (st.physicalDefense ?? 0) === 0) return true;
    }
    if (threats.physicalCount === 0) {
        if (it.slug === "wind-of-nature") return true;
        if (it.category === "defense" && it.slug !== "immortality" && it.slug !== "bruteforce-breastplate") {
            if ((st.physicalDefense ?? 0) > 0 && (st.magicDefense ?? 0) === 0) return true;
        }
    }
    return false;
}

function formatItemPassiveTag(item: Item): string {
    const kind = item.effectType === "active" ? "Aktif Unik" : "Pasif Unik";
    return item.passiveName ? "[" + kind + ": " + item.passiveName + "]" : "[" + kind + "]";
}

function summarizePassive(item: Item): string {
    const clean = (item.passiveDesc || item.statsSummary || "").replace(/\s+/g, " ").trim();
    const firstSentence = clean.split(/(?<=\.)\s+/)[0] ?? clean;
    return firstSentence.length > 130 ? firstSentence.slice(0, 127) + "..." : firstSentence;
}

/**
 * Memilih sepatu terbaik dari ITEMS (category: movement) secara data-driven.
 */
export function pickBestBootsForMatchup(opts: {
    currentBootsSlug: string;
    threats: SemanticThreatCounts;
    isFrontliner: boolean;
}): { slug: string; reason: string } | null {
    const { currentBootsSlug, threats, isFrontliner } = opts;
    const needsMagicResBoots = isFrontliner
        ? threats.heavyCcCount >= 2 ||
          threats.magicCount >= 2 ||
          (threats.physicalCount === 0 && threats.magicCount >= 1)
        : threats.heavyCcCount >= 3 ||
          threats.magicCount >= 3 ||
          (threats.physicalCount === 0 && threats.magicCount >= 1);

    if (needsMagicResBoots) {
        const resBoots =
            INDEXED_ITEMS.find(
                (e) => e.capabilities.has("resilience-boots") && e.capabilities.has("magic-def-boots")
            )?.item ?? INDEXED_ITEMS.find((e) => e.capabilities.has("resilience-boots"))?.item;
        if (resBoots && resBoots.slug !== currentBootsSlug) {
            const context =
                threats.physicalCount === 0
                    ? "Musuh 0 Physical (full Magic)"
                    : `Musuh punya ${threats.heavyCcCount} CC berat / ${threats.magicCount} Magic`;
            return {
                slug: resBoots.slug,
                reason:
                    formatItemPassiveTag(resBoots) +
                    " (Resilience kurangi CC non-Suppress/Displacement) " +
                    context +
                    " " +
                    DASH +
                    " " +
                    summarizePassive(resBoots),
            };
        }
        return null;
    }

    const needsPhysBoots =
        (isFrontliner &&
            (threats.magicCount === 0 ||
                (threats.physicalCount >= 4 && threats.heavyCcCount <= 1) ||
                (threats.atkSpeedCount >= 2 && threats.heavyCcCount <= 1) ||
                threats.physSkillBurstCount >= 3)) ||
        (currentBootsSlug === "tough-boots" &&
            threats.magicCount === 0 &&
            threats.heavyCcCount <= 1 &&
            threats.physicalCount >= 4);

    if (needsPhysBoots) {
        const physBoots = INDEXED_ITEMS.find((e) => e.capabilities.has("phys-def-boots"))?.item;
        if (physBoots && physBoots.slug !== currentBootsSlug) {
            return {
                slug: physBoots.slug,
                reason:
                    formatItemPassiveTag(physBoots) +
                    " Tekanan Physical musuh dominan (" +
                    threats.physicalCount +
                    " hero) " +
                    DASH +
                    " " +
                    summarizePassive(physBoots),
            };
        }
    }
    return null;
}

/**
 * Memilih item counter terbaik langsung dari indeks ITEMS berdasarkan Pasif Unik, Aktif Unik,
 * atribut numerik statTotals, dan DNA pasif/skill milik hero kamu.
 */
export function pickBestItemForNeed(
    need: ItemCapability,
    opts: {
        hero: Hero;
        heroDNA: HeroDNAProfile;
        role: LaneRole;
        existingSlugs: string[];
        isFrontliner: boolean;
        isMagicUser: boolean;
        isMarksman: boolean;
        isHealerSupport: boolean;
        contextNote: string;
    }
): { slug: string; reason: string } | null {
    const {
        hero,
        heroDNA,
        existingSlugs,
        isFrontliner,
        isMagicUser,
        isMarksman,
        isHealerSupport,
        contextNote,
    } = opts;

    // Jika build sudah memiliki item dengan capability ini, jangan timpa atau dobel
    if (findExistingSlotForNeed(existingSlugs, need) !== -1) {
        return null;
    }

    const isStrictMagic = isMagicUser || hero.classes.includes("Mage");
    const isStrictPhysical = !isStrictMagic && hero.damageType === "physical";
    const isPureTank =
        hero.classes[0] === "Tank" &&
        !hero.classes.includes("Fighter") &&
        !hero.classes.includes("Marksman") &&
        !hero.classes.includes("Mage");

    const candidates = INDEXED_ITEMS.filter((entry) => {
        if (!entry.capabilities.has(need)) return false;
        if (existingSlugs.includes(entry.item.slug)) return false;
        if (hasDuplicateUniquePassive(existingSlugs, entry.item.slug)) return false;
        if (isStrictMagic && entry.item.category === "attack") return false;
        // Izinkan Winter Crown (Adaptive Attack) jika memang mencari active-freeze
        if (isStrictPhysical && entry.item.category === "magic" && entry.item.slug !== "winter-crown") return false;
        if (isPureTank && (need === "phys-pen" || need === "magic-pen" || need === "hp-shred")) return false;
        if (need === "phys-pen" && hero.damageType === "true") return false;
        if (need === "hp-shred" && !isStrictMagic && (!heroDNA.needsAttackSpeed || heroDNA.needsCrit)) return false;
        return true;
    });
    if (candidates.length === 0) return null;

    let best: { entry: IndexedItem; score: number } | null = null;

    for (const entry of candidates) {
        const it = entry.item;
        const st = it.statTotals ?? {};
        let score = 0;

        // 1. Kecocokan kategori & tipe damage hero
        if (isFrontliner) {
            if (it.category === "defense") score += 45;
            else if (isMagicUser && it.category === "magic") score += 20;
            else if (!isMagicUser && it.category === "attack") score += 10;
            else score -= 35;
        } else if (isHealerSupport) {
            if (it.category === "defense") score += 35;
            else if (it.category === "magic") score += 28;
            else score -= 40;
        } else if (isMagicUser) {
            if (it.category === "magic") score += 45;
            else if (it.category === "defense") score += 22;
            else score -= 50;
        } else {
            if (it.category === "attack") score += 45;
            else if (it.category === "defense") score += 18;
            else if (it.slug === "winter-crown" && need === "active-freeze") score += 35;
            else score -= 50;
        }

        // 2. Sinergi dengan DNA Pasif & Skill hero kamu
        if (heroDNA.needsHpScaling && (st.hp ?? 0) > 0) score += 12;
        if (heroDNA.needsAttackSpeed && (st.attackSpeed ?? 0) > 0) score += 14;
        if (heroDNA.needsCrit && (st.critChance ?? 0) > 0) score += 12;

        const emblemCdr =
            (/support/i.test(hero.emblem.mainEmblem) ? 10 : /mage/i.test(hero.emblem.mainEmblem) ? 5 : 0) +
            (/inspire/i.test(hero.emblem.talents[0] ?? "") ? 5 : 0);
        const currentCdr =
            emblemCdr +
            existingSlugs.reduce(
                (sum, sl) => sum + (INDEXED_ITEM_MAP[sl]?.item.statTotals?.cdr ?? 0),
                0
            );
        const cdrCap = existingSlugs.includes("enchanted-talisman") ? 45 : 40;
        if (heroDNA.needsCdr && (st.cdr ?? 0) > 0) {
            score += currentCdr >= cdrCap ? -8 : 10;
        }

        if (heroDNA.needsMana && (st.mana ?? 0) > 0) score += 8;
        if (!isMagicUser && heroDNA.needsAttackSpeed && (st.lifesteal ?? 0) > 0) score += 8;
        if (heroDNA.isSkillCaster && (st.spellVamp ?? 0) > 0) score += 8;
        if (
            isMarksman &&
            heroDNA.needsAttackSpeed &&
            /jangkauan|range|attack speed/i.test(it.passiveDesc + " " + it.statsSummary)
        ) {
            score += 18;
        }
        if (
            (!isMarksman || !heroDNA.needsAttackSpeed) &&
            hero.damageType === "physical" &&
            (st.physicalAttack ?? 0) >= 60
        ) {
            score += 12;
        }
        if (isFrontliner && ((st.physicalDefense ?? 0) > 0 || (st.magicDefense ?? 0) > 0)) {
            score += 10;
        }
        if (it.effectType === "active" && (need === "active-freeze" || need === "active-phys-immune")) {
            score += 20;
        }

        if (!best || score > best.score) {
            best = { entry, score };
        }
    }

    if (!best || best.score < 0) return null;
    const picked = best.entry.item;
    return {
        slug: picked.slug,
        reason:
            formatItemPassiveTag(picked) +
            " " +
            contextNote +
            " " +
            DASH +
            " " +
            summarizePassive(picked),
    };
}

const TALENT_BY_SLUG = new Map<string, EmblemTalent>(
    EMBLEM_TALENTS.map((t) => [t.slug, t])
);

const EMBLEM_SET_BY_ID = new Map<string, EmblemSet>(
    EMBLEM_SETS.map((e) => [e.id, e])
);

function getTalentBySlug(slug: string): EmblemTalent | undefined {
    return TALENT_BY_SLUG.get(slug);
}

function getEmblemSetById(id: string): EmblemSet | undefined {
    return EMBLEM_SET_BY_ID.get(id);
}

/**
 * Menilai Main Emblem & Talent Tier 1-3 secara deterministik berdasarkan slug resmi EMBLEM_SETS
 * dan EMBLEM_TALENTS, dipadukan dengan Hero DNA (pasif/skill sendiri), 5 musuh, dan 4 rekan tim.
 */
export function scoreDynamicEmblem5v5(opts: {
    hero: Hero;
    heroDNA: HeroDNAProfile;
    role: LaneRole;
    threats: SemanticThreatCounts;
    allyHeroes: Hero[];
    isFrontliner: boolean;
    isMagicUser: boolean;
    isMarksman: boolean;
    isCarry: boolean;
}): {
    mainEmblem: string;
    talents: [string, string, string];
    changed: boolean;
    reason: string;
} {
    const {
        hero,
        heroDNA,
        role,
        threats,
        allyHeroes,
        isFrontliner,
        isMagicUser,
        isMarksman,
        isCarry,
    } = opts;

    let mainEmblem = hero.emblem.mainEmblem;
    const talents: [string, string, string] = [...hero.emblem.talents] as [string, string, string];
    const changes: string[] = [];

    const totalBurst = threats.physSkillBurstCount + threats.magicBurstCount;
    const allyHasTank = allyHeroes.some(
        (a) => a.tags.includes("tanky-frontline") || a.classes.includes("Tank")
    );
    const isCritOrTrue = heroDNA.needsCrit || hero.damageType === "true";
    const isSupportHealer =
        hero.classes[0] === "Support" &&
        hero.tags.includes("shield-heal") &&
        !hero.tags.includes("tanky-frontline");

    // 1. Adaptasi Main Emblem dari ID resmi EMBLEM_SETS (skenario komposisi ekstrem 5v5)
    if (
        role === "exp" &&
        hero.classes.includes("Fighter") &&
        allyHeroes.length >= 2 &&
        !allyHasTank &&
        totalBurst >= 3 &&
        !/tank/i.test(mainEmblem)
    ) {
        const tankSet = getEmblemSetById("tank");
        if (tankSet) {
            mainEmblem = tankSet.name;
            changes.push(
                "Main " +
                    ARROW +
                    " " +
                    tankSet.name +
                    " (" +
                    tankSet.attributes.slice(0, 2).join(", ") +
                    " karena tim tanpa Tank utama)"
            );
        }
    } else if (
        isCarry &&
        threats.tankyCount >= 3 &&
        !isMagicUser &&
        !isCritOrTrue &&
        !/assassin/i.test(mainEmblem) &&
        !heroDNA.needsAttackSpeed
    ) {
        const asnSet = getEmblemSetById("assassin");
        if (asnSet) {
            mainEmblem = asnSet.name;
            changes.push("Main " + ARROW + " " + asnSet.name + " (" + asnSet.attributes[0] + " tembus 3+ Tank)");
        }
    } else if (
        !isSupportHealer &&
        isMagicUser &&
        heroDNA.needsMana &&
        heroDNA.needsCdr &&
        threats.tankyCount >= 2 &&
        !/mage|common/i.test(mainEmblem)
    ) {
        const commonSet = getEmblemSetById("common");
        if (commonSet) {
            mainEmblem = commonSet.name;
            changes.push("Main " + ARROW + " " + commonSet.name + " (" + commonSet.attributes[0] + " untuk sustain mana duel panjang)");
        }
    }

    // 2. Tier 1 — lookup pasti berdasarkan slug resmi
    const t1Pen = getTalentBySlug("rupture");
    const t1Def = getTalentBySlug("firmness");
    const t1Hp = getTalentBySlug("vitality");
    const t1Cdr = getTalentBySlug("inspire");
    const t1Move = getTalentBySlug("agility");

    if (
        threats.tankyCount >= 2 &&
        isCarry &&
        t1Pen &&
        talents[0] !== t1Pen.name &&
        !heroDNA.needsAttackSpeed &&
        !isCritOrTrue
    ) {
        talents[0] = t1Pen.name;
        changes.push("T1 " + ARROW + " " + t1Pen.name + " (" + t1Pen.effect + ")");
    } else if (isFrontliner && totalBurst >= 3 && t1Def && talents[0] !== t1Def.name) {
        talents[0] = t1Def.name;
        changes.push("T1 " + ARROW + " " + t1Def.name + " (" + t1Def.effect + ")");
    } else if (
        isFrontliner &&
        heroDNA.needsHpScaling &&
        threats.tankyCount >= 2 &&
        t1Hp &&
        talents[0] !== t1Hp.name &&
        totalBurst < 3
    ) {
        talents[0] = t1Hp.name;
        changes.push("T1 " + ARROW + " " + t1Hp.name + " (sinergi Scaling HP pasif: " + t1Hp.effect + ")");
    } else if (
        heroDNA.needsMana &&
        heroDNA.needsCdr &&
        isMagicUser &&
        t1Cdr &&
        talents[0] !== t1Cdr.name &&
        threats.tankyCount < 2
    ) {
        talents[0] = t1Cdr.name;
        changes.push("T1 " + ARROW + " " + t1Cdr.name + " (" + t1Cdr.effect + ")");
    } else if (
        (role === "roam" || role === "mid") &&
        threats.highMobilityCount >= 3 &&
        totalBurst < 3 &&
        t1Move &&
        talents[0] !== t1Move.name &&
        !heroDNA.needsMana
    ) {
        talents[0] = t1Move.name;
        changes.push("T1 " + ARROW + " " + t1Move.name + " (imbangi rotasi cepat: " + t1Move.effect + ")");
    }

    // 3. Tier 2 — lookup pasti berdasarkan slug resmi (memperbaiki bug Wilderness Blessing vs Seasoned Hunter!)
    const t2Pyt = getTalentBySlug("pull-yourself-together");
    const t2Obj = getTalentBySlug("seasoned-hunter");
    const t2Tenacity = getTalentBySlug("tenacity");
    const t2Fob = getTalentBySlug("festival-of-blood");

    const canUsePyt = role !== "jungle" && (role === "roam" || isFrontliner);
    const canUseTenacity = role !== "jungle" && (isFrontliner || role === "exp" || role === "roam");
    if (threats.suppressCount > 0 && canUsePyt && t2Pyt && talents[1] !== t2Pyt.name) {
        talents[1] = t2Pyt.name;
        changes.push("T2 " + ARROW + " " + t2Pyt.name + " (CD spell/aktif cepat lawan Suppress: " + t2Pyt.effect + ")");
    } else if (role === "jungle" && threats.tankyCount >= 2 && t2Obj && talents[1] !== t2Obj.name) {
        talents[1] = t2Obj.name;
        changes.push("T2 " + ARROW + " " + t2Obj.name + " (kontes objektif: " + t2Obj.effect + ")");
    } else if (totalBurst >= 3 && canUseTenacity && t2Tenacity && talents[1] !== t2Tenacity.name) {
        talents[1] = t2Tenacity.name;
        changes.push("T2 " + ARROW + " " + t2Tenacity.name + " (frontline tahan kombo burst: " + t2Tenacity.effect + ")");
    } else if (
        role === "exp" &&
        hero.classes.includes("Fighter") &&
        hero.tags.includes("sustain-regen") &&
        threats.tankyCount >= 2 &&
        totalBurst < 3 &&
        t2Fob &&
        talents[1] !== t2Fob.name
    ) {
        talents[1] = t2Fob.name;
        changes.push("T2 " + ARROW + " " + t2Fob.name + " (sustain duel panjang EXP: " + t2Fob.effect + ")");
    }

    // 4. Tier 3 — lookup pasti berdasarkan slug resmi (memperbaiki bug Impure Rage vs Brave Smite!)
    const t3Brave = getTalentBySlug("brave-smite");
    const t3Impure = getTalentBySlug("impure-rage");
    const t3Quantum = getTalentBySlug("quantum-charge");

    if (role === "exp" && /concussive/i.test(talents[2]) && t3Brave) {
        talents[2] = t3Brave.name;
        changes.push("T3 " + ARROW + " " + t3Brave.name + " (ganti Concussive nerf EXP: " + t3Brave.effect + ")");
    } else if (isMagicUser && threats.tankyCount >= 2 && /lethal ignition/i.test(talents[2]) && t3Impure) {
        talents[2] = t3Impure.name;
        changes.push("T3 " + ARROW + " " + t3Impure.name + " (lawan 2+ Tank: " + t3Impure.effect + ")");
    } else if (
        (isMarksman || heroDNA.needsAttackSpeed) &&
        threats.highMobilityCount >= 2 &&
        /weakness finder/i.test(talents[2]) &&
        t3Quantum
    ) {
        talents[2] = t3Quantum.name;
        changes.push("T3 " + ARROW + " " + t3Quantum.name + " (kiting hero lincah: " + t3Quantum.effect + ")");
    }

    const dnaBadge = heroDNA.traits.length > 0 ? "DNA Hero [" + heroDNA.traits.join(" " + DOT + " ") + "]: " : "";
    const changed = changes.length > 0;
    const reason = changed
        ? dnaBadge + changes.join(" " + DOT + " ")
        : dnaBadge + hero.emblem.note;

    return { mainEmblem, talents, changed, reason };
}
