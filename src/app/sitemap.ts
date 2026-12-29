import type { MetadataRoute } from "next";
import { HEROES, SYNC_INFO } from "@/data/heroes";

function getSiteUrl(): string | null {
    const raw =
        process.env.NEXT_PUBLIC_SITE_URL ??
        (process.env.VERCEL_PROJECT_PRODUCTION_URL
            ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
            : null);
    if (!raw) return null;
    return raw.replace(/\/+$/, "");
}

export default function sitemap(): MetadataRoute.Sitemap {
    const siteUrl = getSiteUrl();
    if (!siteUrl) return [];

    const lastModified = SYNC_INFO.syncedAt ? new Date(SYNC_INFO.syncedAt) : undefined;
    const staticRoutes: MetadataRoute.Sitemap = [
        { url: siteUrl, lastModified, changeFrequency: "daily", priority: 1.0 },
        { url: `${siteUrl}/draft`, lastModified, changeFrequency: "weekly", priority: 0.9 },
        { url: `${siteUrl}/tier-list`, lastModified, changeFrequency: "daily", priority: 0.9 },
        { url: `${siteUrl}/heroes`, lastModified, changeFrequency: "weekly", priority: 0.8 },
        { url: `${siteUrl}/battlefield`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    ];

    const heroRoutes: MetadataRoute.Sitemap = HEROES.map((hero) => ({
        url: `${siteUrl}/heroes/${hero.slug}`,
        lastModified,
        changeFrequency: "weekly",
        priority: 0.7,
    }));

    return [...staticRoutes, ...heroRoutes];
}
