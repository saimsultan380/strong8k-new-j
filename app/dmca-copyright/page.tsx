import React from "react";
import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

import { BRAND_ASSETS } from "@/lib/tokens";

const PAGE_URL = "https://strong8kiptv-uk.com/dmca-copyright/";

export const metadata: Metadata = {
  title: "Copyright & Disclaimer Policy | Strong 8K IPTV",
  description:
    "Read the Strong 8K IPTV Copyright, Trademark, and Independent Platform Disclaimer regarding third-party broadcasters, apps, and streaming services.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: PAGE_URL,
    siteName: "Strong 8K IPTV",
    title: "Copyright & Disclaimer Policy | Strong 8K IPTV",
    description:
      "Read the Strong 8K IPTV Copyright, Trademark, and Independent Platform Disclaimer regarding third-party broadcasters, apps, and streaming services.",
    images: [
      {
        url: BRAND_ASSETS.ogImagePng,
        width: BRAND_ASSETS.logoDimensions.og.width,
        height: BRAND_ASSETS.logoDimensions.og.height,
        alt: "Copyright & Disclaimer Policy | Strong 8K IPTV",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Copyright & Disclaimer Policy | Strong 8K IPTV",
    description:
      "Read the Strong 8K IPTV Copyright, Trademark, and Independent Platform Disclaimer regarding third-party broadcasters, apps, and streaming services.",
    images: [BRAND_ASSETS.ogImagePng],
  },
};

const SECTIONS = [
  {
    id: "trademarks",
    number: "01",
    title: "Third-Party Trademarks & Independent Platforms",
    paragraphs: [
      "All third-party brand names, broadcaster names, device trademarks, and streaming platform names referenced on this website remain the exclusive property of their respective owners and are mentioned strictly for informational and compatibility identification purposes.",
      "As noted on our website, digital entertainment platforms such as Netflix, Amazon Prime Video, Disney+, Apple TV+, Paramount+, Max, and NOW are independent platforms and require their own access or subscription unless explicitly included in a verified package.",
    ],
  },
  {
    id: "third-party-players",
    number: "02",
    title: "Third-Party IPTV Player Applications",
    paragraphs: [
      "Strong 8K IPTV is neither affiliated with nor the developer of third-party media player applications such as TiviMate, IPTV Smarters Pro, IBO Player, OTT Navigator, XCIPTV, VLC Media Player, Kodi, MyTVOnline, or Apple/Roku store apps.",
      "Any separate activation fee or store policy enforced by a third-party IPTV player developer is governed solely by that developer's terms.",
    ],
  },
  {
    id: "no-hosting",
    number: "03",
    title: "Content & Broadcast Disclaimer",
    paragraphs: [
      "This website provides subscription management, installation guidance, compatibility documentation, and customer support information. No video or media files are stored or hosted on this web server.",
      "Channel and programme availability varies by package and region and is subject to change.",
    ],
  },
  {
    id: "copyright-notices",
    number: "04",
    title: "Intellectual Property Enquiries",
    paragraphs: [
      "Strong 8K IPTV respects intellectual property rights. Rights holders or authorized representatives wishing to submit a formal trademark or copyright notice regarding website material should contact our compliance desk with verifiable ownership documentation and the exact URL in question for prompt review.",
    ],
  },
] as const;

export default function DmcaCopyrightPage() {
  return (
    <LegalPageLayout
      badge="LEGAL · COPYRIGHT & DISCLAIMER"
      title="Copyright & Disclaimer"
      subtitle="Important disclosures regarding independent streaming platforms, third-party IPTV player applications, trademarks, and intellectual property."
      lastUpdated="December 2026"
      currentPath="/dmca-copyright/"
      sections={SECTIONS}
    />
  );
}
