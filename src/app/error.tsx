"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function AppError({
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
        <div className="container-mlbb py-16 md:py-24">
            <div className="mx-auto max-w-lg surface-panel rounded-lg p-6 sm:p-8 text-center space-y-4">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-enemy/40 bg-enemy/12 text-enemy">
                    <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                </div>

                <div className="space-y-1.5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
                        Terjadi Kendala Runtime
                    </p>
                    <h1 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                        Halaman Gagal Dimuat
                    </h1>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                        Terjadi kesalahan tak terduga saat memuat data. Silakan coba muat ulang
                        halaman ini atau kembali ke beranda meta.
                    </p>
                    {digest && (
                        <p className="pt-1 font-mono text-[11px] text-ink-muted">
                            Kode referensi: {digest}
                        </p>
                    )}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                    <button
                        type="button"
                        onClick={() => retry()}
                        className="inline-flex items-center gap-1.5 rounded-md bg-role-gold px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#090b10] transition hover:brightness-110"
                    >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Coba Lagi</span>
                    </button>
                    <Link
                        href="/"
                        className="inline-flex items-center rounded-md border border-white/12 bg-surface-2 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:border-white/25"
                    >
                        Kembali ke Meta
                    </Link>
                </div>
            </div>
        </div>
    );
}
