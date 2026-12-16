"use client";

import { useEffect, useState } from "react";
import { useDraftStore } from "@/store/useDraftStore";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Compass,
    LayoutGrid,
    Search,
    ShieldAlert,
    Swords,
    Trophy,
} from "lucide-react";
import { SYNC_INFO } from "@/data/heroes";
import { cn } from "@/lib/utils";
import { GlobalSearch } from "@/components/layout/GlobalSearch";

export function BrandLogo({ className = "h-7 w-7" }: { className?: string }) {
    return (
        <svg viewBox="0 0 32 32" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
            <defs>
                <linearGradient id="brandCrestGrad" x1="4" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#f6d285" />
                    <stop offset="55%" stopColor="#e0af54" />
                    <stop offset="100%" stopColor="#a67222" />
                </linearGradient>
            </defs>
            <path d="M16 2.5L27.5 8.5V18.8C27.5 23.6 22.8 27.6 16 29.8C9.2 27.6 4.5 23.6 4.5 18.8V8.5L16 2.5Z" fill="#0d111a" stroke="url(#brandCrestGrad)" strokeWidth="1.8" />
            <path d="M16 6.2L23.5 10.4V18.1C23.5 21.3 20.4 24.1 16 25.8V6.2Z" fill="url(#brandCrestGrad)" fillOpacity="0.2" />
            <path d="M16 2.5L18.4 6.2L16 8L13.6 6.2L16 2.5Z" fill="#fff2cc" />
            <text x="16" y="20.2" textAnchor="middle" fill="url(#brandCrestGrad)" fontSize="12.5" fontWeight="800" fontFamily="system-ui, sans-serif">M</text>
        </svg>
    );
}

export const NAV_LINKS = [
    { href: "/", label: "Meta", shortLabel: "Meta", icon: LayoutGrid },
    { href: "/tier-list", label: "Tier List", shortLabel: "Tier", icon: Trophy },
    { href: "/heroes", label: "Hero", shortLabel: "Hero", icon: Swords },
    {
        href: "/draft",
        label: "Draft Counter",
        shortLabel: "Draft",
        icon: ShieldAlert,
        highlight: true,
    },
    {
        href: "/battlefield",
        label: "Map & Item",
        shortLabel: "Map",
        icon: Compass,
    },
];

export function Navbar() {
    const pathname = usePathname();
    const [searchOpen, setSearchOpen] = useState(false);

    useEffect(() => {
        void useDraftStore.persist.rehydrate();
    }, []);

    return (
        <>
            <header className="sticky top-0 z-40 border-b border-white/8 bg-[#090b10]/82 backdrop-blur-xl">
                <div className="container-mlbb flex h-14 items-center justify-between gap-3">
                    {/* Brand Wordmark + Desktop Nav */}
                    <div className="flex items-center gap-6 min-w-0">
                        <Link
                            href="/"
                            className="flex items-center gap-2.5 shrink-0 group"
                        >
                            <BrandLogo className="h-7 w-7 drop-shadow-[0_0_10px_rgba(224,175,84,0.3)]" />
                            <div className="flex flex-col leading-none">
                                <span className="font-display text-xl xs:text-[22px] font-extrabold uppercase tracking-wider text-white">
                                    MLBB<span className="text-role-gold">DRAFT</span>
                                </span>
                                <span className="hidden sm:block font-mono text-[9px] font-medium tracking-widest text-[#7f8aa0]">
                                    MLBB ANALYTICS
                                </span>
                            </div>
                        </Link>

                        {/* Desktop Pill/Underline Navigation */}
                        <nav
                            aria-label="Navigasi utama"
                            className="hidden lg:flex items-center gap-1"
                        >
                            {NAV_LINKS.map((item) => {
                                const Icon = item.icon;
                                const isActive =
                                    item.href === "/"
                                        ? pathname === "/"
                                        : pathname.startsWith(item.href);

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={cn(
                                            "relative inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs xl:text-[13px] font-semibold tracking-wide transition-all",
                                            isActive
                                                ? "bg-white/8 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                                                : item.highlight
                                                    ? "text-role-gold hover:bg-role-gold/10 hover:text-white"
                                                    : "text-[#8d97aa] hover:bg-white/5 hover:text-white"
                                        )}
                                    >
                                        <Icon
                                            className={cn(
                                                "h-3.5 w-3.5 shrink-0",
                                                isActive
                                                    ? "text-role-gold"
                                                    : item.highlight
                                                        ? "text-role-gold"
                                                        : "text-[#6f798d]"
                                            )}
                                        />
                                        <span>{item.label}</span>
                                        {isActive && (
                                            <span className="absolute inset-x-3 -bottom-2.75 h-0.5 rounded-full bg-role-gold" />
                                        )}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    {/* Right Controls: Command Search + Live Patch Indicator */}
                    <div className="flex items-center gap-2.5 shrink-0">
                        <button
                            type="button"
                            onClick={() => setSearchOpen(true)}
                            className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/4 px-2.5 xs:px-3 py-1.5 text-xs text-[#8d97aa] transition hover:border-role-gold/50 hover:bg-white/7 hover:text-white sm:w-52 md:w-64"
                            aria-label="Cari hero atau item"
                        >
                            <span className="flex items-center gap-2 min-w-0">
                                <Search className="h-3.5 w-3.5 text-role-gold/80 shrink-0" />
                                <span className="hidden xs:inline truncate">
                                    Cari hero, build, item...
                                </span>
                                <span className="xs:hidden">Cari</span>
                            </span>
                            <kbd className="hidden md:inline-block rounded bg-[#080a0f] px-1.5 py-0.5 font-mono text-[10px] text-[#8d97aa] border border-white/10">
                                Ctrl K
                            </kbd>
                        </button>

                        <Link
                            href="/battlefield?tab=patch"
                            className="hidden xl:inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/4 px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#aeb7c9] transition hover:border-white/25 hover:text-white"
                            title={"Lihat Catatan Patch " + SYNC_INFO.patchVersion}
                        >
                            
                            <span>Patch {SYNC_INFO.patchVersion}</span>
                        </Link>
                    </div>
                </div>
            </header>

            <GlobalSearch open={searchOpen} onOpenChange={setSearchOpen} />
        </>
    );
}
