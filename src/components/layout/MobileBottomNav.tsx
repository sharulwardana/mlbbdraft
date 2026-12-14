"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "@/components/layout/Navbar";
import { cn } from "@/lib/utils";

export function MobileBottomNav() {
    const pathname = usePathname();
    const [hidden, setHidden] = useState(false);
    const lastY = useRef(0);

    useEffect(() => {
        setHidden(false);
        lastY.current = window.scrollY;
    }, [pathname]);

    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;
            const delta = y - lastY.current;
            const nearBottom =
                window.innerHeight + y >= document.documentElement.scrollHeight - 28;

            if (y < 48 || nearBottom) {
                setHidden(false);
            } else if (delta > 10 && y > 96) {
                setHidden(true);
            } else if (delta < -8) {
                setHidden(false);
            }
            lastY.current = y;
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <AnimatePresence>
            {!hidden && (
                <motion.nav
                    key="mobile-floating-nav"
                    aria-label="Navigasi mobile"
                    initial={{ y: 56, opacity: 0, scale: 0.94 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ y: 56, opacity: 0, scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="fixed left-0 right-0 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 mx-auto w-fit lg:hidden"
                >
                    <div className="liquid-glass-dock flex items-center gap-0.5 rounded-full p-1">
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
                                    className={cn(
                                        "relative flex h-9 items-center justify-center rounded-full transition-colors active:scale-95",
                                        isActive
                                            ? "gap-1.5 px-3 text-[#f6d285]"
                                            : "w-9 text-[#b8c2d6] hover:text-white"
                                    )}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId="mobile-floating-pill"
                                            transition={{ type: "spring", stiffness: 440, damping: 34 }}
                                            className="liquid-glass-active absolute inset-0 -z-10 rounded-full"
                                        />
                                    )}
                                    <Icon className="h-[17px] w-[17px] shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)]" />
                                    {isActive && (
                                        <span className="text-[11px] font-bold tracking-wide whitespace-nowrap drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)]">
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