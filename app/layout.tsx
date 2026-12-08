import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariablesClassName } from "@/lib/fonts";
import { SITE_CONTENT } from "@/lib/content";
import { BRAND_ASSETS, THEME_PALETTES } from "@/lib/tokens";
import { ThemeProvider, ThemeScript } from "@/lib/theme";
import { SmoothScrollProvider } from "@/lib/smooth-scroll";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://strong8k-iptv.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_CONTENT.seo.title,
  description: SITE_CONTENT.seo.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: "Strong 8K IPTV",
    title: SITE_CONTENT.seo.title,
    description: SITE_CONTENT.seo.description,
    images: [
      {
        url: BRAND_ASSETS.ogImagePng,
        width: BRAND_ASSETS.logoDimensions.og.width,
        height: BRAND_ASSETS.logoDimensions.og.height,
        alt: SITE_CONTENT.seo.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONTENT.seo.title,
    description: SITE_CONTENT.seo.description,
    images: [BRAND_ASSETS.ogImagePng],
  },
  icons: {
    icon: [
      { url: BRAND_ASSETS.faviconIco, sizes: "any" },
      { url: "/brand/icon.png", type: "image/png", sizes: "64x64" },
    ],
    apple: [
      { url: "/brand/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: THEME_PALETTES.light.themeColorMeta,
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: THEME_PALETTES.dark.themeColorMeta,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SITE_CONTENT.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={fontVariablesClassName}
    >
      <head>
        <ThemeScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-[var(--radius-sm)] focus:bg-[var(--accent-fill)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[var(--accent-on-fill)]"
        >
          Skip to main content
        </a>

        <ThemeProvider>
          <SmoothScrollProvider>
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
            <FloatingWhatsApp />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
