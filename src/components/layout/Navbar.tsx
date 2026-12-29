"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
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
import { SYNC_INFO } from "@/data/heroes-lite";
import { cn } from "@/lib/utils";

const GlobalSearch = dynamic(
    () => import("@/components/layout/GlobalSearch").then((m) => m.GlobalSearch),
    { ssr: false }
);

export function BrandLogo({ className = "h-7 w-7" }: { className?: string }) {
    return (
        <svg viewBox="0 0 32 32" fill="none" className={cn("shrink-0", className)} aria-hidden="true">
            <path
                d="M16 3L26.5 8.2V18C26.5 22.8 22.1 26.8 16 29C9.9 26.8 5.5 22.8 5.5 18V8.2L16 3Z"
                fill="#12151c"
                stroke="#d9ab57"
                strokeWidth="1.75"
                strokeLinejoin="round"
            />
            <path
                d="M11 20.5V12.5L16 17L21 12.5V20.5"
                stroke="#eef0f4"
                strokeWidth="2"
                strokeLinecap="square"
                strokeLinejoin="miter"
            />
            <path d="M16 3L18.2 6.8L16 8.6L13.8 6.8L16 3Z" fill="#d9ab57" />
        </svg>
    );
}

export const NAV_LINKS = [
    { href: "/", label: "Meta", shortLabel: "Meta", icon: LayoutGrid },
    { href: "/tier-list", label: "Tier List", shortLabel: "Tier", icon: Trophy },
    { href: "/heroes", label: "Hero", shortLabel: "Hero", icon: Swords },
    {
        href: "/draft",
        label: "Draft 5v5",
        shortLabel: "Draft",
        icon: ShieldAlert,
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

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setSearchOpen((prev) => !prev);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);

    return (
        <>
            <header className="sticky top-0 z-40 border-b border-white/8 bg-[#090a0d]/92 backdrop-blur-md">
                <div className="container-mlbb flex h-14 items-center justify-between gap-3">
                    {/* Brand Wordmark + Desktop Nav */}
                    <div className="flex items-center gap-6 min-w-0">
                        <Link
                            href="/"
                            className="flex items-center gap-2.5 shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-role-gold/70"
                        >
                            <BrandLogo className="h-7 w-7" />
                            <div className="flex flex-col leading-none">
                                <span className="font-display text-xl xs:text-[22px] font-extrabold uppercase tracking-wider text-white">
                                    MLBB<span className="text-role-gold">DRAFT</span>
                                </span>
                                <span className="hidden sm:block font-mono text-[9px] font-medium tracking-[0.18em] text-ink-muted">
                                    ESPORTS ANALYTICS
                                </span>
                            </div>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav
                            aria-label="Navigasi utama"
                            className="hidden lg:flex h-14 items-center gap-1"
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
                                        aria-current={isActive ? "page" : undefined}
                                        className={cn(
                                            "relative inline-flex h-14 items-center gap-1.5 px-3 text-[13px] font-medium tracking-wide whitespace-nowrap transition-colors",
                                            isActive
                                                ? "text-white font-semibold"
                                                : "text-ink-muted hover:text-ink-primary"
                                        )}
                                    >
                                        <Icon
                                            className={cn(
                                                "h-3.5 w-3.5 shrink-0",
                                                isActive ? "text-role-gold" : "text-ink-muted/80"
                                            )}
                                        />
                                        <span>{item.label}</span>
                                        {isActive && (
                                            <span
                                                aria-hidden="true"
                                                className="absolute inset-x-2 bottom-0 h-0.5 bg-role-gold"
                                            />
                                        )}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    {/* Right Controls: Search Trigger + Patch Link */}
                    <div className="flex items-center gap-2 shrink-0">
                        <button
                            type="button"
                            onClick={() => setSearchOpen(true)}
                            className="flex h-9 items-center justify-between gap-3 rounded-md border border-white/10 bg-surface-1 px-2.5 xs:px-3 text-xs text-ink-muted transition hover:border-white/25 hover:text-white sm:w-52 md:w-60"
                            aria-label="Cari hero atau item (Ctrl+K)"
                        >
                            <span className="flex items-center gap-2 min-w-0">
                                <Search className="h-3.5 w-3.5 text-ink-muted shrink-0" />
                                <span className="hidden xs:inline truncate">
                                    Cari hero, item...
                                </span>
                                <span className="xs:hidden">Cari</span>
                            </span>
                            <kbd className="hidden md:inline-block rounded border border-white/10 bg-surface-0 px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                                Ctrl K
                            </kbd>
                        </button>

                        <Link
                            href="/battlefield?tab=patch"
                            className="hidden xl:inline-flex h-9 items-center rounded-md border border-white/10 bg-surface-1 px-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-secondary transition hover:border-white/25 hover:text-white whitespace-nowrap"
                            title={`Lihat Catatan Patch ${SYNC_INFO.patchVersion}`}
                        >
                            Patch {SYNC_INFO.patchVersion}
                        </Link>
                    </div>
                </div>
            </header>

            {searchOpen && <GlobalSearch open={searchOpen} onOpenChange={setSearchOpen} />}
        </>
    );
}
