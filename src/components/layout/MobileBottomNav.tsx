"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "@/components/layout/Navbar";
import { cn } from "@/lib/utils";

export function MobileBottomNav() {
    const pathname = usePathname();
    // Derived visibility: when pathname changes, dock automatically reappears without setState in effect.
    const [hiddenForPath, setHiddenForPath] = useState<string | null>(null);
    const lastY = useRef(0);
    const hidden = hiddenForPath === pathname;

    useEffect(() => {
        lastY.current = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            const delta = y - lastY.current;
            const nearBottom =
                window.innerHeight + y >= document.documentElement.scrollHeight - 28;

            if (y < 48 || nearBottom) {
                setHiddenForPath(null);
            } else if (delta > 12 && y > 100) {
                setHiddenForPath(pathname);
            } else if (delta < -8) {
                setHiddenForPath(null);
            }
            lastY.current = y;
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [pathname]);

    return (
        <AnimatePresence>
            {!hidden && (
                <motion.nav
                    key="mobile-floating-nav"
                    aria-label="Navigasi mobile"
                    initial={{ y: 48, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 48, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    className="fixed left-0 right-0 bottom-[calc(0.875rem+env(safe-area-inset-bottom))] z-50 mx-auto w-fit lg:hidden"
                >
                    <div className="mobile-dock flex items-center gap-0.5 rounded-full p-1">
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
                                    aria-label={item.label}
                                    aria-current={isActive ? "page" : undefined}
                                    className={cn(
                                        "relative flex h-11 items-center justify-center rounded-full transition-colors active:scale-95",
                                        isActive
                                            ? "gap-1.5 px-3.5 text-role-gold"
                                            : "w-11 text-ink-secondary hover:text-white"
                                    )}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="mobile-floating-pill"
                                            transition={{ type: "spring", stiffness: 440, damping: 36 }}
                                            className="mobile-dock-active absolute inset-0 -z-10 rounded-full"
                                        />
                                    )}
                                    <Icon className="h-[18px] w-[18px] shrink-0" />
                                    {isActive && (
                                        <span className="text-[11px] font-semibold tracking-wide whitespace-nowrap">
                                            {item.shortLabel}
                                        </span>
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                </motion.nav>
            )}
        </AnimatePresence>
    );
}
