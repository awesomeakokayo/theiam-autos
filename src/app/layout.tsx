import type { Metadata, Viewport } from "next";
import {
  Barlow,
  Barlow_Condensed,
  IBM_Plex_Mono,
} from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const display = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal"],
  display: "swap",
});

const sans = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "TheIAM Autos — Find a car that moves you. Ibadan.",
    template: "%s · TheIAM Autos",
  },
  description:
    "Curated cars and trucks from China, the UK and Nigeria. Inspect in-stock vehicles in Ibadan, or let Akintunde source and deliver the right one to your door.",
  applicationName: "TheIAM Autos",
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "TheIAM Autos",
    title: "TheIAM Autos — Find a car that moves you.",
    description:
      "Curated cars from China, the UK and Nigeria, with a clear, trackable buying process from first message to delivery.",
    images: [
      {
        url: "/images/cars/gle-450-front-night.jpg",
        width: 2000,
        height: 1333,
        alt: "TheIAM Autos — curated cars in Ibadan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TheIAM Autos — Find a car that moves you.",
    description:
      "Curated cars from China, the UK and Nigeria, with a clear, trackable buying process from first message to delivery.",
    images: ["/images/cars/gle-450-front-night.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0e10",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}
    >
      <body className="flex min-h-svh flex-col bg-chalk font-sans text-midnight">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-midnight focus:px-4 focus:py-3 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.18em] focus:text-chalk"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
