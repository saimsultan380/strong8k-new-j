import React from "react";
import type { Metadata } from "next";
import { SITE_CONTENT } from "@/lib/content";
import { BRAND_ASSETS } from "@/lib/tokens";
import { WHATSAPP_NUMBER_DISPLAY } from "@/lib/whatsapp";
import { HeroSection } from "@/sections/HeroSection";
import { ProviderOverviewSection } from "@/sections/ProviderOverviewSection";
import { PricingPlansSection } from "@/sections/PricingPlansSection";
import { WhatIsStrongSection } from "@/sections/WhatIsStrongSection";
import { EntertainmentSection } from "@/sections/EntertainmentSection";
import { KeyFeaturesSection } from "@/sections/KeyFeaturesSection";
import { PriceComparisonSection } from "@/sections/PriceComparisonSection";
import { FreeTrialSection } from "@/sections/FreeTrialSection";
import { ActivationStepsSection } from "@/sections/ActivationStepsSection";
import { CompatibleDevicesSection } from "@/sections/CompatibleDevicesSection";
import { CompatiblePlayersSection } from "@/sections/CompatiblePlayersSection";
import { ResellerPanelSection } from "@/sections/ResellerPanelSection";
import { FaqSection } from "@/sections/FaqSection";
import { ClosingCtaSection } from "@/sections/ClosingCtaSection";

const CANONICAL_HOME = "https://strong8kiptv-uk.com/";

export const metadata: Metadata = {
  title: SITE_CONTENT.seo.title,
  description: SITE_CONTENT.seo.description,
  alternates: {
    canonical: CANONICAL_HOME,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: CANONICAL_HOME,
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
};

export default function HomePage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Strong 8K IPTV",
    url: CANONICAL_HOME,
    logo: `https://strong8kiptv-uk.com${BRAND_ASSETS.logoPng}`,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: WHATSAPP_NUMBER_DISPLAY,
        contactType: "customer support",
        availableLanguage: ["English"],
      },
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Strong 8K IPTV",
    url: CANONICAL_HOME,
  };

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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            organizationJsonLd,
            websiteJsonLd,
            faqJsonLd,
          ]),
        }}
      />
      <HeroSection />
      <ProviderOverviewSection />
      <PricingPlansSection />
      <WhatIsStrongSection />
      <EntertainmentSection />
      <KeyFeaturesSection />
      <PriceComparisonSection />
      <FreeTrialSection />
      <ActivationStepsSection />
      <CompatibleDevicesSection />
      <CompatiblePlayersSection />
      <ResellerPanelSection />
      <FaqSection />
      <ClosingCtaSection />
    </>
  );
}
