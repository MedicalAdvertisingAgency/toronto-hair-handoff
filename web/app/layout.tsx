import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Cormorant_Infant,
  Inter_Tight,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/chrome/SiteChrome";
import { MegaFooter } from "@/components/chrome/MegaFooter";
import { StructuredData } from "@/components/seo/StructuredData";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const cormorantInfant = Cormorant_Infant({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-infant",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://toronto.hair"),
  title: {
    default: "Toronto Hair Transplant Expert | Dr. Robert Jones | Canada's Top Hair Transplantation Team",
    template: "%s | Toronto.Hair",
  },
  description:
    "Toronto hair transplant by Dr. Robert Jones, ABHRS Diplomate, ISHRS Fellow. 25 years, 6,000+ procedures, 631+ reviews at 4.6/5. Call (905) 236-1048 for a free consultation.",
  applicationName: "Toronto.Hair",
  authors: [{ name: "Dr. Robert Jones", url: "https://toronto.hair/why-toronto-hair/medical-director" }],
  generator: "Next.js",
  keywords: [
    "Toronto hair transplant",
    "hair transplant Toronto",
    "best hair transplant Toronto",
    "hair transplant surgeon Toronto",
    "hair transplant clinic Toronto",
    "FUE hair transplant Toronto",
    "FUT hair transplant Toronto",
    "no-shave FUE Toronto",
    "large session FUE Toronto",
    "eyebrow transplant Toronto",
    "beard transplant Toronto",
    "female hair transplant Toronto",
    "hair transplant repair Toronto",
    "hair restoration Toronto",
    "hair restoration Canada",
    "hair transplant Canada",
    "best hair transplant surgeon Canada",
    "Dr Robert Jones hair transplant",
    "Dr Robert Jones Oakville",
    "Oakville hair transplant",
    "Mississauga hair transplant",
    "Hamilton hair transplant",
    "Burlington hair transplant",
    "ABHRS Diplomate Canada",
    "ISHRS Fellow Canada",
    "PRP hair Toronto",
    "exosomes hair Toronto",
    "combined regenerative treatment Toronto",
    "hair loss treatment Toronto",
    "hairline design Toronto",
  ],
  referrer: "origin-when-cross-origin",
  creator: "Toronto.Hair",
  publisher: "Toronto.Hair",
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Toronto Hair Transplant Expert | Dr. Robert Jones | Canada's Top Hair Transplantation Team",
    description:
      "Surgeon-led hair transplant in Toronto by Dr. Robert Jones, ABHRS Diplomate and ISHRS Fellow. 25 years, 6,000+ procedures, 631+ reviews at 4.6/5. Call (905) 236-1048.",
    url: "https://toronto.hair",
    siteName: "Toronto.Hair",
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Toronto Hair Transplant Expert | Dr. Robert Jones | ABHRS Diplomate",
    description:
      "Toronto hair transplant by Dr. Robert Jones, ABHRS Diplomate, ISHRS Fellow. 25 years, 6,000+ procedures, 631+ reviews at 4.6/5. Call (905) 236-1048.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
    shortcut: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
  category: "Medical · Hair Restoration · Surgical",
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#0A0907",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVars = [
    cormorantGaramond.variable,
    cormorantInfant.variable,
    interTight.variable,
    plexMono.variable,
  ].join(" ");

  return (
    <html lang="en-CA" className={fontVars}>
      <head>
        {/* Preload hero image to fix LCP — served as WebP on modern browsers, fallback JPG on old. */}
        <link
          rel="preload"
          as="image"
          href="/hero/hero-main.webp"
          type="image/webp"
          // @ts-expect-error — fetchpriority is valid HTML but not yet in React types
          fetchpriority="high"
          media="(min-width: 769px)"
        />
        <link
          rel="preload"
          as="image"
          href="/hero/hero-main-mobile.webp"
          type="image/webp"
          // @ts-expect-error — fetchpriority is valid HTML but not yet in React types
          fetchpriority="high"
          media="(max-width: 768px)"
        />
        {/* Google tag (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-TCWJBVBN46"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-TCWJBVBN46');
    `
          }}
        />
      </head>
      <body>
        <StructuredData />
        <SiteChrome />
        {children}
        <MegaFooter />
      </body>
    </html>
  );
}
