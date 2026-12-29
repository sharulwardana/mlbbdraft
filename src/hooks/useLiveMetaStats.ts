"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
    HERO_RANK_STATS,
    type HeroRankStats,
    type RankBracket,
    SYNC_INFO,
    computeRankHealth,
    resolveDefaultMetaRank,
} from "@/data/heroes-lite";

type RankStatsMap = Record<string, Partial<Record<RankBracket, HeroRankStats>>>;

interface LiveMetaPayload {
    source?: "live" | "snapshot";
    syncedAt?: string | null;
    defaultRank?: RankBracket;
    rankStats?: RankStatsMap;
}

const POLL_INTERVAL_MS = 5 * 60 * 1000;

export function useLiveMetaStats() {
    const [rankStats, setRankStats] = useState<RankStatsMap>(HERO_RANK_STATS);
    const [syncedAt, setSyncedAt] = useState<string | null>(SYNC_INFO.syncedAt ?? null);
    const [source, setSource] = useState<"live" | "snapshot">("snapshot");
    const [isRefreshing, setIsRefreshing] = useState(false);

    const rankHealth = useMemo(() => computeRankHealth(rankStats), [rankStats]);
    const defaultRank = useMemo(() => resolveDefaultMetaRank(rankHealth), [rankHealth]);

    const applyPayload = useCallback((json: LiveMetaPayload) => {
        if (!json.rankStats || Object.keys(json.rankStats).length < 50) return;
        setRankStats((prev) => {
            const merged: RankStatsMap = { ...prev };
            for (const [slug, brackets] of Object.entries(json.rankStats!)) {
                merged[slug] = { ...(prev[slug] ?? {}), ...brackets };
            }
            return merged;
        });
        if (json.syncedAt) setSyncedAt(json.syncedAt);
        if (json.source === "live" || json.source === "snapshot") {
            setSource(json.source);
        }
    }, []);

    useEffect(() => {
        let cancelled = false;

        const syncOnce = async () => {
            try {
                const res = await fetch("/api/meta/live", { cache: "no-store" });
                if (!res.ok || cancelled) return;
                const json = (await res.json()) as LiveMetaPayload;
                if (!cancelled) applyPayload(json);
            } catch {
                // Keep snapshot gracefully if offline or blocked.
            }
        };

        void syncOnce();

        const interval = window.setInterval(() => {
            if (document.visibilityState === "visible") {
                void syncOnce();
            }
        }, POLL_INTERVAL_MS);

        return () => {
            cancelled = true;
            window.clearInterval(interval);
        };
    }, [applyPayload]);

    const refresh = useCallback(async () => {
        setIsRefreshing(true);
        try {
            const res = await fetch("/api/meta/live?refresh=1", { cache: "no-store" });
            if (!res.ok) return;
            const json = (await res.json()) as LiveMetaPayload;
            applyPayload(json);
        } catch {
            // Keep existing data gracefully.
        } finally {
            setIsRefreshing(false);
        }
    }, [applyPayload]);

    return {
        rankStats,
        rankHealth,
        defaultRank,
        syncedAt,
        source,
        isRefreshing,
        refresh,
    };
}
