import type { MetadataRoute } from "next";

function getSiteUrl(): string | null {
    const raw =
        process.env.NEXT_PUBLIC_SITE_URL ??
        (process.env.VERCEL_PROJECT_PRODUCTION_URL
            ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
            : null);
    if (!raw) return null;
    return raw.replace(/\/+$/, "");
}

export default function robots(): MetadataRoute.Robots {
    const siteUrl = getSiteUrl();
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            disallow: ["/api/"],
        },
        ...(siteUrl ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
    };
}
