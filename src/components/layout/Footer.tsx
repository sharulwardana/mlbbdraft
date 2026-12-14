import Link from "next/link";
import { HEROES, SYNC_INFO } from "@/data/heroes";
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
        <footer className="border-t border-white/8 bg-[#07090d] pb-22 lg:pb-7">
            <div className="container-mlbb py-5 space-y-3">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                            <BrandLogo className="h-5 w-5" />
                            <span className="font-display text-base font-extrabold uppercase tracking-wider text-white">
                                MLBB<span className="text-role-gold">DRAFT</span>
                            </span>
                            <span className="rounded border border-emerald-400/25 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                                PATCH {SYNC_INFO.patchVersion}
                            </span>
                        </div>
                        <p className="font-mono text-[11px] text-[#8a94a6]">
                            {HEROES.length} Hero · {ITEMS.length} Item · Update {syncDate}
                        </p>
                    </div>

                    <nav
                        aria-label="Navigasi footer"
                        className="hidden lg:flex items-center gap-5 text-xs font-medium text-[#9aa5b8]"
                    >
                        {FOOTER_LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="hover:text-role-gold transition-colors whitespace-nowrap"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                <p className="border-t border-white/6 pt-3 text-[11px] text-[#667082] leading-relaxed">
                    Situs komunitas independen &mdash; tidak berafiliasi dengan Moonton atau
                    Mobile Legends: Bang Bang.
                </p>
            </div>
        </footer>
    );
}