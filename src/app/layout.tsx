import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HideOnStudio } from "@/components/HideOnStudio";
import { site } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["700", "800"] });
const dm = DM_Sans({ variable: "--font-dm", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Chinenye Gift Ekene | Business & Workforce Strategist",
  description:
    "Chinenye Gift Ekene is a business and workforce strategist, recruitment consultant and business growth advisor helping people, systems and businesses grow.",
  verification: {
    google: "aChoBuUV6LmZohWGZD4UcM2BUrPA04dng5H0yZbTjUU",
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_NG",
    images: [site.ogImage],
  },
  twitter: { card: "summary_large_image", images: [site.ogImage.url] },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${dm.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-flame focus:px-4 focus:py-2 focus:text-ink-strong"
        >
          Skip to content
        </a>
        <HideOnStudio>
          <Header />
        </HideOnStudio>
        <main id="main" className="flex-1">{children}</main>
        <HideOnStudio>
          <Footer />
        </HideOnStudio>
      </body>
    </html>
  );
}