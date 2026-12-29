import type { MetadataRoute } from "next";
import { SYNC_INFO } from "@/data/heroes";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "MLBBDRAFT - Meta Tracker & Draft Counter 5v5",
        short_name: "MLBBDRAFT",
        description: `Statistik meta Patch ${SYNC_INFO.patchVersion}, tier list lintas rank, peta Sanctum Island, dan kalkulator draft counter 5v5 Mobile Legends.`,
        start_url: "/",
        display: "standalone",
        background_color: "#090b10",
        theme_color: "#090b10",
        icons: [
            {
                src: "/icon.svg",
                sizes: "any",
                type: "image/svg+xml",
            },
        ],
    };
}
