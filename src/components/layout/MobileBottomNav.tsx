"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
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
        <nav
            aria-label="Navigasi mobile"
            className="pointer-events-none fixed inset-x-0 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-50 flex justify-center px-3 lg:hidden"
        >
            <motion.div
                initial={false}
                animate={{
                    y: hidden ? 88 : 0,
                    opacity: hidden ? 0 : 1,
                    scale: hidden ? 0.96 : 1,
                }}
                transition={{ type: "spring", stiffness: 360, damping: 32 }}
                className={cn(
                    "flex items-center gap-1 rounded-full border border-white/12 bg-[#0b0e16]/84 p-1.5 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.09)] backdrop-blur-2xl",
                    hidden ? "pointer-events-none" : "pointer-events-auto"
                )}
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
                            aria-label={item.label}
                            className={cn(
                                "relative flex h-10 items-center justify-center rounded-full transition-colors",
                                isActive
                                    ? "gap-1.5 px-3.5 text-role-gold"
                                    : "w-10 text-[#8a94a6] hover:text-white"
                            )}
                        >
                            {isActive && (
                                <motion.span
                                    layoutId="mobile-floating-pill"
                                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                                    className="absolute inset-0 -z-10 rounded-full border border-role-gold/35 bg-role-gold/14"
                                />
                            )}
                            <Icon className="h-[18px] w-[18px] shrink-0" />
                            {isActive && (
                                <span className="text-[11px] font-bold tracking-wide whitespace-nowrap">
                                    {item.shortLabel}
                                </span>
                            )}
                        </Link>
                    );
                })}
            </motion.div>
        </nav>
    );
}