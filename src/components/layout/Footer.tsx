import Link from "next/link";
import { HEROES_LITE as HEROES, SYNC_INFO } from "@/data/heroes-lite";
import { ITEMS } from "@/data/items";
import { BrandLogo } from "@/components/layout/Navbar";

const FOOTER_LINKS = [
    { href: "/", label: "Meta" },
    { href: "/tier-list", label: "Tier List" },
    { href: "/heroes", label: "Hero" },
    { href: "/draft", label: "Draft 5v5" },
    { href: "/battlefield", label: "Map & Item" },
];

export function Footer() {
    const syncDate = SYNC_INFO.syncedAt
        ? new Date(SYNC_INFO.syncedAt).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "short",
              year: "numeric",
          })
        : "Des 2026";

    return (
        <footer className="border-t border-white/8 bg-[#07080b] pb-24 lg:pb-7">
            <div className="container-mlbb py-6 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                            <BrandLogo className="h-5 w-5" />
                            <span className="font-display text-base font-extrabold uppercase tracking-wider text-white">
                                MLBB<span className="text-role-gold">DRAFT</span>
                            </span>
                            <span className="rounded border border-white/10 bg-surface-1 px-1.5 py-0.5 font-mono text-[10px] font-medium text-ink-secondary">
                                PATCH {SYNC_INFO.patchVersion}
                            </span>
                        </div>
                        <p className="font-mono text-[11px] text-ink-muted">
                            {HEROES.length} Hero · {ITEMS.length} Item · Sinkron {syncDate}
                        </p>
                    </div>

                    <nav
                        aria-label="Navigasi footer"
                        className="hidden md:flex items-center gap-5 text-xs font-medium text-ink-secondary"
                    >
                        {FOOTER_LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="hover:text-white transition-colors whitespace-nowrap"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                <p className="border-t border-white/6 pt-3.5 text-[11px] text-ink-muted leading-relaxed">
                    Situs komunitas independen &mdash; tidak berafiliasi dengan Moonton atau
                    Mobile Legends: Bang Bang.
                </p>
            </div>
        </footer>
    );
}
