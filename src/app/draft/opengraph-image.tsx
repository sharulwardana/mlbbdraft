import { ImageResponse } from "next/og";
import { HEROES_LITE, SYNC_INFO } from "@/data/heroes-lite";

export const alt = `MLBBDRAFT — Kalkulator Draft Pick 5v5 & Counter Patch ${SYNC_INFO.patchVersion}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function DraftOpenGraphImage() {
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
                            border: "1px solid rgba(93,161,224,0.45)",
                            backgroundColor: "rgba(93,161,224,0.12)",
                            color: "#73b4ed",
                            padding: "8px 18px",
                            borderRadius: 6,
                            fontSize: 18,
                            fontWeight: 700,
                            letterSpacing: "0.08em",
                        }}
                    >
                        {`WORKSTATION 5V5 · PATCH ${SYNC_INFO.patchVersion}`}
                    </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                    <div style={{ display: "flex", fontSize: 66, fontWeight: 800, lineHeight: 1.04 }}>
                        Draft Counter &amp; Priority Ban
                    </div>
                    <div style={{ display: "flex", fontSize: 26, color: "#adb6c4", maxWidth: 940, lineHeight: 1.35 }}>
                        Rekomendasi hero, counter build anti-duplikat Pasif Unik, emblem 5v5, dan battle spell adaptif untuk seluruh {HEROES_LITE.length} hero.
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        gap: 18,
                        borderTop: "1px solid rgba(255,255,255,0.1)",
                        paddingTop: 26,
                    }}
                >
                    {[
                        { label: "COUNTER BUILD", val: "Lifebane · Armor Buster · Impulse", color: "#4db386" },
                        { label: "BATTLE SPELL", val: "Suppress-Aware · Retribution", color: "#d6a954" },
                        { label: "EMBLEM 5V5", val: "Hero DNA · Deterministic", color: "#a386d4" },
                    ].map((item) => (
                        <div
                            key={item.label}
                            style={{
                                display: "flex",
                                flex: 1,
                                flexDirection: "column",
                                gap: 6,
                                border: "1px solid rgba(255,255,255,0.1)",
                                backgroundColor: "#0f1218",
                                borderRadius: 8,
                                padding: "18px 20px",
                            }}
                        >
                            <div style={{ display: "flex", fontSize: 13, fontWeight: 700, color: item.color, letterSpacing: "0.1em" }}>
                                {item.label}
                            </div>
                            <div style={{ display: "flex", fontSize: 19, fontWeight: 600, color: "#eef1f5" }}>
                                {item.val}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        ),
        size
    );
}
