import { ImageResponse } from "next/og";
import { HEROES_LITE, SYNC_INFO } from "@/data/heroes-lite";

export const alt = `MLBBDRAFT — MLBB Patch ${SYNC_INFO.patchVersion} Meta Tracker & Draft 5v5`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
                    border: "1px solid rgba(255,255,255,0.08)",
                    fontFamily: "sans-serif",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <div
                            style={{
                                width: 18,
                                height: 18,
                                backgroundColor: "#d6a954",
                                borderRadius: 3,
                            }}
                        />
                        <div style={{ display: "flex", fontSize: 30, fontWeight: 800, letterSpacing: "0.08em" }}>
                            <span>MLBB</span>
                            <span style={{ color: "#d6a954" }}>DRAFT</span>
                        </div>
                    </div>
                    <div
                        style={{
                            display: "flex",
                            border: "1px solid rgba(214,169,84,0.45)",
                            backgroundColor: "rgba(214,169,84,0.12)",
                            color: "#d6a954",
                            padding: "8px 18px",
                            borderRadius: 6,
                            fontSize: 18,
                            fontWeight: 700,
                            letterSpacing: "0.1em",
                        }}
                    >
                        {`PATCH ${SYNC_INFO.patchVersion}`}
                    </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                    <div
                        style={{
                            display: "flex",
                            fontSize: 18,
                            color: "#848f9f",
                            letterSpacing: "0.16em",
                            fontWeight: 600,
                        }}
                    >
                        ESPORTS ANALYTICS PLATFORM
                    </div>
                    <div
                        style={{
                            display: "flex",
                            fontSize: 70,
                            fontWeight: 800,
                            lineHeight: 1.02,
                            letterSpacing: "-0.02em",
                            color: "#eef1f5",
                        }}
                    >
                        Meta Leaderboard &amp; Draft 5v5
                    </div>
                    <div
                        style={{
                            display: "flex",
                            fontSize: 26,
                            color: "#adb6c4",
                            lineHeight: 1.35,
                            maxWidth: 960,
                        }}
                    >
                        Statistik win rate, ban rate, counter pick adaptif, build item, emblem, dan peta Sanctum Island.
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderTop: "1px solid rgba(255,255,255,0.1)",
                        paddingTop: 26,
                        fontSize: 20,
                        color: "#adb6c4",
                    }}
                >
                    <div style={{ display: "flex", gap: 40 }}>
                        <span>{`${HEROES_LITE.length} Hero Resmi`}</span>
                        <span>5 Bracket Rank</span>
                        <span>Live GMS Meta</span>
                    </div>
                    <div style={{ display: "flex", color: "#d6a954", fontWeight: 700 }}>
                        Epic · Legend · Mythic · Honor · Glory+
                    </div>
                </div>
            </div>
        ),
        size
    );
}
