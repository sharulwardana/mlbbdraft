import { cn } from "@/lib/utils";

export function GoldCoinIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 20 20"
            fill="none"
            className={cn("shrink-0", className)}
            aria-hidden="true"
        >
            <circle cx="10" cy="10" r="8" fill="#f5b942" stroke="#ffe49e" strokeWidth="1.3" />
            <circle cx="10" cy="10" r="5.5" stroke="#9e6412" strokeWidth="1.1" strokeOpacity="0.65" />
            <path
                d="M10 6.2V13.8M12.2 8.1C12.2 7.3 11.2 6.8 10 6.8C8.7 6.8 7.8 7.4 7.8 8.2C7.8 9.1 8.8 9.5 10.1 9.9C11.4 10.3 12.3 10.8 12.3 11.8C12.3 12.7 11.3 13.2 10 13.2C8.6 13.2 7.7 12.6 7.7 11.8"
                stroke="#4a2b04"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function GoldPrice({
    amount,
    suffix = "G",
    localeFormat = false,
    className,
    iconClassName = "h-3.5 w-3.5",
}: {
    amount: number;
    suffix?: string;
    localeFormat?: boolean;
    className?: string;
    iconClassName?: string;
}) {
    const formatted = localeFormat ? amount.toLocaleString("id-ID") : String(amount);
    return (
        <span className={cn("inline-flex items-center gap-1 tabular-nums", className)}>
            <GoldCoinIcon className={iconClassName} />
            <span>
                {formatted}
                {suffix ? ` ${suffix}` : ""}
            </span>
        </span>
    );
}
