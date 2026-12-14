import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "MLBBDRAFT - Meta Tracker & Draft Counter 5v5",
        short_name: "MLBBDRAFT",
        description:
            "Statistik meta Mythic & Glory+, tier list, dan kalkulator draft counter 5v5 Mobile Legends.",
        start_url: "/",
        display: "standalone",
        background_color: "#080a0f",
        theme_color: "#080a0f",
        icons: [
            {
                src: "/icon.svg",
                sizes: "any",
                type: "image/svg+xml",
            },
        ],
    };
}
