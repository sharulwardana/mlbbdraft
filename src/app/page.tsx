import type { Metadata } from "next";
import { HEROES, SYNC_INFO } from "@/data/heroes";
import { MetaLeaderboard } from "@/components/home/MetaLeaderboard";

export const metadata: Metadata = {
    title: `MLBBDRAFT — MLBB Patch ${SYNC_INFO.patchVersion} Meta Leaderboard & Draft 5v5`,
    description: `Pantau statistik win rate, ban rate, dan pick rate ${HEROES.length} hero Mobile Legends Patch ${SYNC_INFO.patchVersion} dari Epic hingga Mythical Glory+.`,
};

export default function HomePage() {
    return <MetaLeaderboard />;
}
