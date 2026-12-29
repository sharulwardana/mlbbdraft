import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { SYNC_INFO } from "@/data/heroes";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

function resolveMetadataBase(): URL | undefined {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined);
  if (!raw) return undefined;
  try {
    return new URL(raw);
  } catch {
    return undefined;
  }
}

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  applicationName: "MLBBDRAFT",
  title: {
    default: `MLBBDRAFT — MLBB Patch ${SYNC_INFO.patchVersion} Meta Tracker, Draft 5v5 & Build Database`,
    template: "%s — MLBBDRAFT",
  },
  description: `Database statistik meta Mobile Legends Patch ${SYNC_INFO.patchVersion}, tier list lintas rank, simulasi draft counter 5v5, build item & emblem, serta peta Sanctum Island.`,
  keywords: [
    "Mobile Legends",
    "MLBB",
    `Patch ${SYNC_INFO.patchVersion}`,
    "Draft Pick 5v5",
    "Tier List MLBB",
    "Counter Hero MLBB",
    "Build Item MLBB",
    "Emblem MLBB",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "MLBBDRAFT",
    title: `MLBBDRAFT — MLBB Patch ${SYNC_INFO.patchVersion} Meta Tracker & Draft 5v5`,
    description: `Statistik meta Mobile Legends Patch ${SYNC_INFO.patchVersion}, tier list lintas rank, simulasi draft counter 5v5, build item, emblem, dan peta Sanctum Island.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `MLBBDRAFT — MLBB Patch ${SYNC_INFO.patchVersion} Meta & Draft 5v5`,
    description: `Statistik meta Mobile Legends Patch ${SYNC_INFO.patchVersion}, tier list, dan kalkulator draft counter 5v5.`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#090b10",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`dark ${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-dvh bg-background text-foreground font-sans selection:bg-role-gold/30 selection:text-white flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-60 focus:rounded-md focus:bg-role-gold focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#090b10]"
        >
          Lewati ke konten utama
        </a>

        <MotionProvider>
          <TooltipProvider delay={180}>
            <Navbar />

            <main
              id="main-content"
              className="flex-1 min-h-[calc(100dvh-3.5rem)] overflow-x-clip pb-10"
            >
              {children}
            </main>

            <Footer />
            <MobileBottomNav />
          </TooltipProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
