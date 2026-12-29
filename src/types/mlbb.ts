export type LaneRole = "gold" | "exp" | "mid" | "jungle" | "roam";

export type TierRank = "S+" | "S" | "A" | "B" | "C";

export type DamageType = "physical" | "magic" | "true" | "mixed";

export type PatchStatus = "Revamp" | "Buff" | "Nerf" | "Adjust" | "New";

export type PartyMode = "solo" | "duo" | "trio" | "five";
export type PickSide = "first" | "second";
export type PickSlot = "early" | "mid" | "last";

export type HeroClass =
    | "Tank"
    | "Fighter"
    | "Assassin"
    | "Mage"
    | "Marksman"
    | "Support";

export type PlaystyleTag =
    | "high-mobility"
    | "anti-tank"
    | "burst-damage"
    | "heavy-cc"
    | "dive-assassin"
    | "sustain-regen"
    | "poke-range"
    | "cc-immune"
    | "anti-dash"
    | "tanky-frontline"
    | "shield-heal";

export interface RoleMeta {
    id: LaneRole;
    label: string;
    shortLabel: string;
    colorClass: string;
    bgClass: string;
    borderClass: string;
    description: string;
}

export interface HeroSkill {
    slot: "Passive" | "Skill 1" | "Skill 2" | "Skill 3" | "Ultimate" | "Combo";
    name: string;
    icon?: string;
    cooldown?: string;
    usage: string;
    tip: string;
}

export interface HeroCounterRef {
    heroSlug: string;
    reason: string;
}

export interface HeroSynergyRef {
    heroSlug: string;
    winRate: number;
    delta: number;
}

export interface HeroDurationPoint {
    phase: string;
    winRate: number;
}

export interface HeroBuild {
    label: string;
    description: string;
    itemSlugs: string[];
    situationalSlugs: string[];
}

export interface HeroEmblemSetup {
    mainEmblem: string;
    talents: [string, string, string];
    battleSpells: string[];
    note: string;
}

export interface Hero {
    id: number;
    slug: string;
    name: string;
    title: string;
    classes: HeroClass[];
    roles: LaneRole[];
    releaseYear: number;
    dataStatus: "complete" | "basic";
    patchStatus?: PatchStatus;
    patchSummary?: string;
    specialty: string[];
    damageType: DamageType;
    tier: TierRank;
    difficulty: 1 | 2 | 3;
    accentColor: string;
    image?: string;
    stats: {
        winRate: number;
        pickRate: number;
        banRate: number;
        mustBanReason?: string;
    };
    winRateByDuration?: HeroDurationPoint[];
    synergies?: HeroSynergyRef[];
    tags: PlaystyleTag[];
    strongAgainstTags: PlaystyleTag[];
    weakAgainstTags: PlaystyleTag[];
    skills: HeroSkill[];
    counters: {
        strongAgainst: HeroCounterRef[];
        weakAgainst: HeroCounterRef[];
    };
    builds: HeroBuild[];
    emblem: HeroEmblemSetup;
}

export interface Item {
    slug: string;
    name: string;
    formerName?: string;
    category: "movement" | "attack" | "magic" | "defense";
    price: number;
    image?: string;
    patchNote?: string;
    statsSummary: string;
    uniqueAttribute?: string;
    effectType?: "passive" | "active";
    passiveName?: string;
    passiveDesc: string;
    bestAgainst?: string;
    statTotals?: {
        physicalAttack?: number;
        magicPower?: number;
        hp?: number;
        mana?: number;
        physicalDefense?: number;
        magicDefense?: number;
        attackSpeed?: number;
        critChance?: number;
        cdr?: number;
        moveSpeed?: number;
        moveSpeedPct?: number;
        lifesteal?: number;
        spellVamp?: number;
    };
}

export interface ItemComponent {
    slug: string;
    name: string;
    price: number;
    upgradePrice: number;
    bonus: string;
    image?: string;
    recipe: string[];
}

export interface ItemRecipe {
    upgradePrice: number;
    recipe: string[];
}

export interface ItemBlessing {
    slug: string;
    name: string;
    type: "roam" | "jungle";
    image?: string;
    effect: string;
}

export interface ItemMechanicRule {
    id: string;
    title: string;
    description: string;
}

export interface EmblemSet {
    id: string;
    name: string;
    image?: string;
    roleFocus: string;
    attributes: string[];
}

export interface EmblemTalent {
    slug: string;
    name: string;
    tier: 1 | 2 | 3;
    group: string;
    image?: string;
    effect: string;
    patchNote?: string;
}

export interface BattleSpell {
    id: string;
    name: string;
    image?: string;
    cooldown: string;
    patchNote?: string;
    usage: string;
}

export interface EnemyThreatSummary {
    totalEnemies: number;
    physicalCount: number;
    magicCount: number;
    heavyCCCount: number;
    suppressCount?: number;
    diveCount: number;
    tankyCount: number;
    sustainCount: number;
    highMobilityCount: number;
    warnings: string[];
}

export interface DraftRecommendation {
    hero: Hero;
    score: number;
    matchRating: "Sangat Cocok" | "Solid" | "Situasional" | "Berisiko";
    tagBadge:
    | "Meta Rusak / OP"
    | "Counter Telak"
    | "Blind Pick Aman"
    | "Kombo Tim"
    | "Solid Pick";
    draftTip: string;
    reasons: string[];
    risks: string[];
    recommendedSpell: string;
    spellReason: string;
    situationalItems: {
        itemSlug: string;
        reason: string;
    }[];
}

export type MapMode = "laning" | "creep" | "honor";

export interface MapNode {
    id: string;
    name: string;
    shortLabel?: string;
    alias?: string;
    category: "objective" | "buff" | "lane" | "mechanic" | "river" | "camp";
    modes?: MapMode[];
    recommendedClasses?: string;
    x: number; // persentase 0 - 100 relatif terhadap viewport peta Sanctum Island
    y: number; // persentase 0 - 100
    mirror?: { x: number; y: number; label: string };
    spawnTime: string;
    respawnTime: string;
    patchTag?: string;
    effect: string;
    proTip: string;
}

export interface AnnualMapEffect {
    id: "golden-turret" | "healing-turtle" | "flying-cloud" | "revealing-wisp";
    title: string;
    shortTag: string;
    patchTag: string;
    summary: string;
    keyFacts: string[];
    tip: string;
    accent: "gold" | "emerald" | "sky" | "teal";
}

export interface MythicalHonorAdjustment {
    id: string;
    title: string;
    status: "Aktif di Honor+" | "Dipindah ke Semua Rank" | "Ekonomi Honor+" | "Aturan Umum S43";
    detail: string;
    heroSlug?: string;
}

export interface PatchAdjustment {
    id: string;
    version: string;
    date: string;
    title: string;
    category: "battlefield" | "hero-buff" | "hero-nerf" | "item" | "emblem";
    impact: "High" | "Medium" | "Low";
    summary: string;
    details: string[];
}

export interface DraftOptions {
    userRole: LaneRole;
    enemySlugs: string[];
    bannedSlugs?: string[];
    allySlugs?: string[];
    partyMode?: PartyMode;
    pickSide?: PickSide;
    pickSlot?: PickSlot;
}
