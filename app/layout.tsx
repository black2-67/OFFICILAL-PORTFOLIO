import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/lib/portfolio-context";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { GuideBot } from "@/components/ui/guide-bot";
import { EmberParticles, IntroSplash } from "@/components/ui/attraction";
import { SoundGuide } from "@/components/ui/sound-guide";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "WASI-BAJWA — Developer & Creator",
  description:
    "Personal portfolio of WASI-BAJWA — Developer & Creator from Yazman, Pakistan. 200+ Websites Made, 150+ Apps Made, Dark Gallery, and the 18-character AXO Family Showroom.",
  keywords: [
    "WASI-BAJWA",
    "Developer",
    "Creator",
    "Yazman Pakistan",
    "Web Development",
    "Android Apps",
    "UI Design",
    "AXO Family",
  ],
  openGraph: {
    title: "WASI-BAJWA — Developer & Creator",
    description:
      "200+ Websites Made · 150+ Apps Made · AXO Family Showroom · Yazman, Pakistan.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#050505] font-sans text-[#f5f5f7] antialiased">
        <ScrollProgress />
        <GuideBot />
        <EmberParticles />
        <IntroSplash />
        <SoundGuide />
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
