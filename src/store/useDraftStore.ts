"use client";

import { create } from "zustand";
import { createJSONStorage, persist, type StateStorage } from "zustand/middleware";
import { LaneRole, PartyMode, PickSide, PickSlot } from "@/types/mlbb";

const safeStorage: StateStorage = {
    getItem: (name) => {
        try {
            return window.localStorage.getItem(name);
        } catch {
            return null;
        }
    },
    setItem: (name, value) => {
        try {
            window.localStorage.setItem(name, value);
        } catch {
            // Storage unavailable or quota exceeded in private browsing.
        }
    },
    removeItem: (name) => {
        try {
            window.localStorage.removeItem(name);
        } catch {
            // Storage unavailable.
        }
    },
};

interface DraftState {
    selectedRole: LaneRole;
    partyMode: PartyMode;
    pickSide: PickSide;
    pickSlot: PickSlot;
    allySlugs: string[];
    enemySlugs: string[];
    bannedSlugs: string[];
    enemyLaneOverrides: Partial<Record<string, LaneRole>>;
    setSelectedRole: (role: LaneRole) => void;
    setPartyMode: (mode: PartyMode) => void;
    setPickSide: (side: PickSide) => void;
    setPickSlot: (slot: PickSlot) => void;
    toggleAllyHero: (slug: string) => void;
    removeAllyHero: (slug: string) => void;
    toggleEnemyHero: (slug: string) => void;
    removeEnemyHero: (slug: string) => void;
    toggleBannedHero: (slug: string) => void;
    setEnemyLaneOverride: (slug: string, role: LaneRole) => void;
    clearEnemyLaneOverrides: () => void;
    hydrateDraft: (snapshot: Partial<Pick<DraftState, "selectedRole" | "partyMode" | "pickSide" | "pickSlot" | "allySlugs" | "enemySlugs" | "bannedSlugs" | "enemyLaneOverrides">>) => void;
    resetDraft: () => void;
}

export const useDraftStore = create<DraftState>()(
    persist(
        (set) => ({
            selectedRole: "gold",
            partyMode: "solo",
            pickSide: "second",
            pickSlot: "mid",
            allySlugs: [],
            enemySlugs: [],
            bannedSlugs: [],
            enemyLaneOverrides: {},

            setSelectedRole: (role) => set({ selectedRole: role }),
            setPartyMode: (mode) => set({ partyMode: mode }),
            setPickSide: (side) =>
                set((state) => ({
                    pickSide: side,
                    pickSlot:
                        side === "first" && state.enemySlugs.length === 0
                            ? "early"
                            : state.pickSlot,
                })),
            setPickSlot: (slot) => set({ pickSlot: slot }),

            toggleAllyHero: (slug) =>
                set((state) => {
                    if (state.allySlugs.includes(slug)) {
                        return {
                            allySlugs: state.allySlugs.filter((s) => s !== slug),
                        };
                    }
                    if (state.allySlugs.length >= 4) {
                        return state;
                    }
                    return {
                        allySlugs: [...state.allySlugs, slug],
                        enemySlugs: state.enemySlugs.filter((s) => s !== slug),
                        bannedSlugs: state.bannedSlugs.filter((s) => s !== slug),
                    };
                }),

            removeAllyHero: (slug) =>
                set((state) => ({
                    allySlugs: state.allySlugs.filter((s) => s !== slug),
                })),

            toggleEnemyHero: (slug) =>
                set((state) => {
                    if (state.enemySlugs.includes(slug)) {
                        const nextOverrides = { ...state.enemyLaneOverrides };
                        delete nextOverrides[slug];
                        return {
                            enemySlugs: state.enemySlugs.filter((s) => s !== slug),
                            enemyLaneOverrides: nextOverrides,
                        };
                    }
                    if (state.enemySlugs.length >= 5) {
                        return state;
                    }
                    const nextEnemies = [...state.enemySlugs, slug];
                    const nextSlot: PickSlot =
                        nextEnemies.length >= 4
                            ? "last"
                            : nextEnemies.length >= 1 && state.pickSlot === "early"
                                ? "mid"
                                : state.pickSlot;

                    return {
                        enemySlugs: nextEnemies,
                        pickSlot: nextSlot,
                        allySlugs: state.allySlugs.filter((s) => s !== slug),
                        bannedSlugs: state.bannedSlugs.filter((s) => s !== slug),
                    };
                }),

            removeEnemyHero: (slug) =>
                set((state) => {
                    const nextOverrides = { ...state.enemyLaneOverrides };
                    delete nextOverrides[slug];
                    return {
                        enemySlugs: state.enemySlugs.filter((s) => s !== slug),
                        enemyLaneOverrides: nextOverrides,
                    };
                }),

            toggleBannedHero: (slug) =>
                set((state) => {
                    if (state.bannedSlugs.includes(slug)) {
                        return {
                            bannedSlugs: state.bannedSlugs.filter((s) => s !== slug),
                        };
                    }
                    if (state.bannedSlugs.length >= 10) {
                        return state;
                    }
                    const nextOverrides = { ...state.enemyLaneOverrides };
                    delete nextOverrides[slug];
                    return {
                        bannedSlugs: [...state.bannedSlugs, slug],
                        allySlugs: state.allySlugs.filter((s) => s !== slug),
                        enemySlugs: state.enemySlugs.filter((s) => s !== slug),
                        enemyLaneOverrides: nextOverrides,
                    };
                }),

            setEnemyLaneOverride: (slug, role) =>
                set((state) => {
                    const updated: Partial<Record<string, LaneRole>> = {
                        ...state.enemyLaneOverrides,
                    };
                    for (const [otherSlug, otherRole] of Object.entries(updated)) {
                        if (otherSlug !== slug && otherRole === role) {
                            delete updated[otherSlug];
                        }
                    }
                    updated[slug] = role;
                    return { enemyLaneOverrides: updated };
                }),

            clearEnemyLaneOverrides: () => set({ enemyLaneOverrides: {} }),

            hydrateDraft: (snapshot) =>
                set((state) => ({
                    selectedRole: snapshot.selectedRole ?? state.selectedRole,
                    partyMode: snapshot.partyMode ?? state.partyMode,
                    pickSide: snapshot.pickSide ?? state.pickSide,
                    pickSlot: snapshot.pickSlot ?? state.pickSlot,
                    allySlugs: snapshot.allySlugs ?? state.allySlugs,
                    enemySlugs: snapshot.enemySlugs ?? state.enemySlugs,
                    bannedSlugs: snapshot.bannedSlugs ?? state.bannedSlugs,
                    enemyLaneOverrides: snapshot.enemyLaneOverrides ?? state.enemyLaneOverrides,
                })),

            resetDraft: () =>
                set({
                    allySlugs: [],
                    enemySlugs: [],
                    bannedSlugs: [],
                    enemyLaneOverrides: {},
                    pickSlot: "mid",
                }),
        }),
        {
            name: "mlbbdraft-session-v1",
            storage: createJSONStorage(() => safeStorage),
            skipHydration: true,
            partialize: (state) => ({
                selectedRole: state.selectedRole,
                partyMode: state.partyMode,
                pickSide: state.pickSide,
                pickSlot: state.pickSlot,
                allySlugs: state.allySlugs,
                enemySlugs: state.enemySlugs,
                bannedSlugs: state.bannedSlugs,
                enemyLaneOverrides: state.enemyLaneOverrides,
            }),
        }
    )
);
