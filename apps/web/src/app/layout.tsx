import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { TopNav } from "@/components/TopNav";
import { SiteFooter } from "@/components/SiteFooter";
import { GafferCopilot } from "@/components/GafferCopilot";
import { MotionLayer } from "@/components/MotionLayer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", weight: ["400", "500", "600", "700"], display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", weight: ["400", "500", "600"], display: "swap" });

export const viewport = { themeColor: "#FFFFFF", colorScheme: "light" as const };

export const metadata: Metadata = {
  title: "GAFFER: The Football Intelligence Operating System",
  description:
    "100% free open-source football intelligence OS by TTECHNOLOGIES. Upload match film & records, dissect player weaknesses & strengths, and command 19 unique AI backroom agents.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${jetbrains.variable}`}>
      <body className="flex min-h-screen flex-col bg-canvas font-sans text-ink antialiased">
        <MotionLayer />
        <TopNav />
        <main className="relative z-[1] flex-1">{children}</main>
        <SiteFooter />
        <GafferCopilot />
      </body>
    </html>
  );
}
