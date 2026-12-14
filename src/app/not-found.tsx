import Link from "next/link";
import { ArrowLeft, Swords } from "lucide-react";

export default function NotFound() {
    return (
        <div className="container-mlbb flex min-h-[65vh] items-center justify-center py-12">
            <div className="surface-panel max-w-md w-full rounded-xl p-6 text-center space-y-4">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-role-gold">
                    404 ? HALAMAN TIDAK DITEMUKAN
                </p>
                <h1 className="font-display text-3xl font-extrabold uppercase tracking-wide text-white leading-none">
                    Data Hero Tidak Tersedia
                </h1>
                <p className="text-xs text-[#9aa5b8] leading-relaxed">
                    Tautan yang kamu buka tidak ditemukan atau nama hero salah ketik.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-white/25 hover:bg-white/10"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>Kembali ke Meta</span>
                    </Link>
                    <Link
                        href="/draft"
                        className="inline-flex items-center gap-1.5 rounded-md bg-role-gold px-3.5 py-2 text-xs font-extrabold uppercase text-[#080a0f] transition hover:bg-[#e8bd6a]"
                    >
                        <Swords className="h-3.5 w-3.5" />
                        <span>Buka Draft 5v5</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
