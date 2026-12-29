import type {
    DraftRecommendation,
    EnemyThreatSummary,
    LaneRole,
    PartyMode,
    PickSide,
    PickSlot,
    TierRank,
} from "@/types/mlbb";

export interface DraftApiLaneAssignment {
    role: LaneRole;
    isManual: boolean;
    isFlex: boolean;
    isOffRole: boolean;
    possibleRoles: LaneRole[];
}

export interface DraftApiLaneMatchup {
    opponentSlug: string;
    opponentName: string;
    role: LaneRole;
    verdict: "Unggul Lane" | "Seimbang" | "Kalah Lane";
    scoreDelta: number;
    earlyDiff: number;
    headline: string;
    tip: string;
}

export interface DraftApiTeamPowerCurve {
    early: number;
    mid: number;
    late: number;
}

export interface DraftApiMatchupAnalysis {
    allyCurve: DraftApiTeamPowerCurve | null;
    enemyCurve: DraftApiTeamPowerCurve | null;
    earlyDiff: number;
    midDiff: number;
    lateDiff: number;
    tempoVerdict: string;
    warnings: string[];
    strengths: string[];
    allyCount: number;
    enemyCount: number;
    includesPreviewPick: boolean;
}

export interface DraftApiRecommendation {
    heroSlug: string;
    heroName: string;
    tier: TierRank;
    score: number;
    matchRating: DraftRecommendation["matchRating"];
    tagBadge: DraftRecommendation["tagBadge"];
    draftTip: string;
    reasons: string[];
    risks: string[];
    recommendedSpell: string;
    spellReason: string;
    recommendedEmblem: {
        mainEmblem: string;
        talents: [string, string, string];
        changed: boolean;
        reason: string;
        baseMainEmblem: string;
        baseTalents: [string, string, string];
        baseNote: string;
    };
    recommendedBuild: {
        itemSlugs: string[];
        swappedIn: { slug: string; reason: string; priority?: "Early" | "Core" | "Late" }[];
        reserveItems: { slug: string; tag: string; reason: string }[];
        roamBlessing?: { blessing: "Favor" | "Conceal" | "Encourage" | "Dire Hit"; reason: string } | null;
        emblemTweaks: string[];
    };
    laneMatchup: DraftApiLaneMatchup | null;
    situationalItems: { itemSlug: string; reason: string }[];
}

export interface DraftApiResponse {
    meta: {
        patchVersion: string;
        dataSource: "live" | "snapshot";
        syncedAt: string | null;
        rankBasis: string;
        userRole: LaneRole;
        partyMode: PartyMode;
        pickSide: PickSide;
        pickSlot: PickSlot;
        returned: number;
    };
    threats: EnemyThreatSummary;
    suppressSlugs: string[];
    laneAssignments: Record<string, DraftApiLaneAssignment>;
    matchupAnalysis: DraftApiMatchupAnalysis;
    recommendations: DraftApiRecommendation[];
}
