import { ImageResponse } from "next/og";
import { HERO_LITE_MAP, SYNC_INFO } from "@/data/heroes-lite";
import { ROLE_META } from "@/data/emblems";

export const alt = "Profil Hero MLBBDRAFT";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TIER_BG: Record<string, { bg: string; fg: string }> = {
    "S+": { bg: "#d6a954", fg: "#090b10" },
    S: { bg: "#2b161b", fg: "#ee7c88" },
    A: { bg: "#132030", fg: "#73b4ed" },
    B: { bg: "#11221c", fg: "#5cc49f" },
    C: { bg: "#1c222e", fg: "#adb6c4" },
};

export default async function HeroOpenGraphImage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const hero = HERO_LITE_MAP[slug];

    if (!hero) {
        return new ImageResponse(
            (
                <div
                    style={{
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "#090b10",
                        color: "#eef1f5",
                        fontSize: 48,
                        fontWeight: 800,
                        fontFamily: "sans-serif",
                    }}
                >
                    MLBBDRAFT — Hero Tidak Ditemukan
                </div>
            ),
            size
        );
    }

    const tierStyle = TIER_BG[hero.tier] ?? TIER_BG.A;
    const roleLabels = hero.roles.map((r) => ROLE_META[r].label).join(" · ");

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    backgroundColor: "#090b10",
                    color: "#eef1f5",
                    padding: "64px 72px",
                    fontFamily: "sans-serif",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", fontSize: 28, fontWeight: 800, letterSpacing: "0.08em" }}>
                        <span>MLBB</span>
                        <span style={{ color: "#d6a954" }}>DRAFT</span>
                    </div>
                    <div
                        style={{
                            display: "flex",
                            border: "1px solid rgba(255,255,255,0.14)",
                            backgroundColor: "#0f1218",
                            color: "#adb6c4",
                            padding: "8px 18px",
                            borderRadius: 6,
                            fontSize: 18,
                            fontWeight: 600,
                            letterSpacing: "0.08em",
                        }}
                    >
                        {`PATCH ${SYNC_INFO.patchVersion} · HERO DOSSIER`}
                    </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                        <div
                            style={{
                                display: "flex",
                                fontSize: 82,
                                fontWeight: 800,
                                lineHeight: 1,
                                color: "#eef1f5",
                            }}
                        >
                            {hero.name.toUpperCase()}
                        </div>
                        <div
                            style={{
                                display: "flex",
                                backgroundColor: tierStyle.bg,
                                color: tierStyle.fg,
                                padding: "12px 24px",
                                borderRadius: 8,
                                fontSize: 38,
                                fontWeight: 800,
                            }}
                        >
                            {hero.tier}
                        </div>
                    </div>
                    <div style={{ display: "flex", fontSize: 28, color: "#adb6c4", gap: 16 }}>
                        <span>{hero.classes.join(" / ")}</span>
                        <span style={{ color: "#d6a954" }}>•</span>
                        <span>{roleLabels}</span>
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        gap: 20,
                        borderTop: "1px solid rgba(255,255,255,0.1)",
                        paddingTop: 26,
                    }}
                >
                    {[
                        { label: "WIN RATE", val: `${hero.stats.winRate.toFixed(1)}%`, color: "#4db386" },
                        { label: "BAN RATE", val: `${hero.stats.banRate.toFixed(1)}%`, color: "#d96b75" },
                        { label: "PICK RATE", val: `${hero.stats.pickRate.toFixed(1)}%`, color: "#5da1e0" },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            style={{
                                display: "flex",
                                flex: 1,
                                flexDirection: "column",
                                gap: 6,
                                border: "1px solid rgba(255,255,255,0.1)",
                                backgroundColor: "#0f1218",
                                borderRadius: 8,
                                padding: "20px 24px",
                            }}
                        >
                            <div style={{ display: "flex", fontSize: 15, color: "#848f9f", fontWeight: 700, letterSpacing: "0.1em" }}>
                                {stat.label}
                            </div>
                            <div style={{ display: "flex", fontSize: 44, fontWeight: 800, color: stat.color }}>
                                {stat.val}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        ),
        size
    );
}
