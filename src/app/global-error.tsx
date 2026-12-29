"use client";

export default function GlobalError({
    error,
    retry,
}: {
    error: unknown;
    retry: () => void;
}) {
    const digest =
        error instanceof Error && "digest" in error && typeof error.digest === "string"
            ? error.digest
            : null;

    return (
        <html lang="id" className="dark">
            <body
                style={{
                    margin: 0,
                    minHeight: "100dvh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "1.5rem",
                    backgroundColor: "#090b10",
                    color: "#eef1f5",
                    fontFamily: "system-ui, -apple-system, sans-serif",
                }}
            >
                <div
                    style={{
                        maxWidth: "28rem",
                        width: "100%",
                        borderRadius: "0.5rem",
                        border: "1px solid rgba(255,255,255,0.1)",
                        backgroundColor: "#0f1218",
                        padding: "2rem",
                        textAlign: "center",
                    }}
                >
                    <title>Kesalahan Sistem — MLBBDRAFT</title>
                    <h1 style={{ margin: "0 0 0.75rem", fontSize: "1.5rem", fontWeight: 800 }}>
                        Aplikasi Mengalami Kesalahan
                    </h1>
                    <p
                        style={{
                            margin: "0 0 1.25rem",
                            fontSize: "0.875rem",
                            lineHeight: 1.6,
                            color: "#adb6c4",
                        }}
                    >
                        Sistem gagal memulihkan layout utama. Tekan tombol di bawah untuk mencoba
                        memuat ulang.
                    </p>
                    {digest && (
                        <p
                            style={{
                                margin: "0 0 1.25rem",
                                fontSize: "0.75rem",
                                color: "#848f9f",
                                fontFamily: "ui-monospace, monospace",
                            }}
                        >
                            Referensi: {digest}
                        </p>
                    )}
                    <button
                        type="button"
                        onClick={() => retry()}
                        style={{
                            border: 0,
                            borderRadius: "0.375rem",
                            backgroundColor: "#d6a954",
                            color: "#090b10",
                            padding: "0.625rem 1.25rem",
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            textTransform: "uppercase",
                            letterSpacing: "0.04em",
                            cursor: "pointer",
                        }}
                    >
                        Muat Ulang
                    </button>
                </div>
            </body>
        </html>
    );
}
