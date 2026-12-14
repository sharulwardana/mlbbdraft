import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/layout/Navbar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MLBBDRAFT — MLBB Patch 2.2.23 Meta Tracker, Draft 5v5 & Build Database",
  description:
    "Database statistik meta Mobile Legends Patch 2.2.23, tier list Mythical Glory+, simulasi draft counter 5v5, build item & emblem resmi, serta peta taktis Sanctum Island.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#080a0f",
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
      className={`dark ${inter.variable} ${barlowCondensed.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground font-sans selection:bg-role-gold/30 selection:text-white flex flex-col">
        <TooltipProvider delay={180}>
          <Navbar />

          <main className="flex-1 min-h-[calc(100vh-3.5rem)] pb-12">
            {children}
          </main>

          <Footer />
          <MobileBottomNav />
        </TooltipProvider>
      </body>
    </html>
  );
}
