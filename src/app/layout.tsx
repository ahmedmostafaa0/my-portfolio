import type { Metadata, Viewport } from "next";
import { Archivo_Black, Space_Grotesk, JetBrains_Mono, Caveat } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Marquee } from "@/components/marquee";
import { LayerProvider } from "@/components/layer-context";
import { profile, tickerItems } from "@/content/portfolio";

const archivo = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-site-ahmeds-projects-4ba2076a.vercel.app"),
  title: {
    default: "Ahmed Mostafa — Case File №001 · Full-Stack Developer",
    template: "%s · Ahmed Mostafa",
  },
  description:
    "Case file on Ahmed Mostafa, Cairo-based junior full-stack developer (React, Next.js, TypeScript, Node.js). Exhibits: 3 deployed apps with authentication, Stripe payments and real-time features across MongoDB and PostgreSQL. All live, all checkable.",
  keywords: [
    "Ahmed Mostafa",
    "Full-Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "PostgreSQL",
    "Stripe",
    "Socket.IO",
    "Cairo",
    "Egypt",
  ],
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolio-site-ahmeds-projects-4ba2076a.vercel.app",
    siteName: "Ahmed Mostafa — Case File №001",
    title: "Ahmed Mostafa — Full-Stack Developer · Case File №001",
    description:
      "3 deployed full-stack apps with auth, Stripe payments and real-time features. React · Next.js · TypeScript · Node.js · MongoDB · PostgreSQL. All exhibits live — click and check.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmed Mostafa — Full-Stack Developer",
    description:
      "Junior full-stack developer in Cairo. 3 deployed apps, 2 databases, payments + real-time. Inspect the evidence.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16130e",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${grotesk.variable} ${jetbrains.variable} ${caveat.variable}`}>
      <body className="font-sans antialiased" suppressHydrationWarning={true}>
        <a
          href="#exhibits"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[110] focus:border-[3px] focus:border-ink focus:bg-case-yellow focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
        >
          Skip to exhibits
        </a>

        <Marquee items={tickerItems} />

        <Nav />

        <LayerProvider>{children}</LayerProvider>

        <footer className="border-t border-[#3a352a] bg-ink py-7 font-mono text-[0.82rem] text-[#9b917b]">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-3.5 px-[22px]">
            <span>FILE_001 · © {new Date().getFullYear()} {profile.name} · {profile.location} · All exhibits live at time of filing</span>
            <span>
              <a className="ml-[18px] text-[#cfc6ae] no-underline hover:text-case-yellow" href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a className="ml-[18px] text-[#cfc6ae] no-underline hover:text-case-yellow" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a className="ml-[18px] text-[#cfc6ae] no-underline hover:text-case-yellow" href="#top">
                Back to top ↑
              </a>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
