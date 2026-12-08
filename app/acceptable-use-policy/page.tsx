import React from "react";
import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

import { BRAND_ASSETS } from "@/lib/tokens";

const PAGE_URL = "https://strong8kiptv-uk.com/acceptable-use-policy/";

export const metadata: Metadata = {
  title: "Acceptable Use Policy | Strong 8K IPTV",
  description:
    "Acceptable Use Policy for Strong 8K IPTV subscribers and Strong 8K Reseller Panel operators, covering connection limits, security, and fair usage.",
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
    title: "Acceptable Use Policy | Strong 8K IPTV",
    description:
      "Acceptable Use Policy for Strong 8K IPTV subscribers and Strong 8K Reseller Panel operators, covering connection limits, security, and fair usage.",
    images: [
      {
        url: BRAND_ASSETS.ogImagePng,
        width: BRAND_ASSETS.logoDimensions.og.width,
        height: BRAND_ASSETS.logoDimensions.og.height,
        alt: "Acceptable Use Policy | Strong 8K IPTV",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Acceptable Use Policy | Strong 8K IPTV",
    description:
      "Acceptable Use Policy for Strong 8K IPTV subscribers and Strong 8K Reseller Panel operators, covering connection limits, security, and fair usage.",
    images: [BRAND_ASSETS.ogImagePng],
  },
};

const SECTIONS = [
  {
    id: "personal-use",
    number: "01",
    title: "Personal & Household Streaming Use",
    paragraphs: [
      "Standard Strong 8K IPTV subscriptions (1, 3, 6, and 12 months) are licensed strictly for private, non-commercial personal viewing in accordance with your subscription's connection limit.",
      "Public exhibition, commercial venue rebroadcasting, or restreaming feeds to external servers is strictly prohibited.",
    ],
  },
  {
    id: "stream-limits",
    number: "02",
    title: "Single Active Stream Enforcement",
    paragraphs: [
      "Each standard subscription includes one account with one active stream. Running concurrent streams on multiple devices simultaneously or distributing playlist/login credentials online will trigger automated stream protection and temporary or permanent line suspension.",
    ],
    bullets: [
      "One active stream per standard account at any given moment.",
      "Do not publish or share M3U / Xtream login credentials in public forums or groups.",
      "Disconnect active playback on one device before switching to another device.",
    ],
  },
  {
    id: "network-integrity",
    number: "03",
    title: "Network Security & Anti-Abuse",
    paragraphs: [
      "Subscribers and resellers must not probe, scrape, overload, or attempt automated credential brute-forcing against Strong 8K servers or panel endpoints. Anti-freeze and load-protection systems actively block abusive automated traffic.",
    ],
  },
  {
    id: "reseller-conduct",
    number: "04",
    title: "Reseller Panel Conduct",
    paragraphs: [
      "Approved Strong 8K reseller panel operators must represent subscription durations, single-stream rules, and device compatibility accurately to their customers, and must never engage in deceptive billing, spam marketing, or unauthorized sub-panel tampering.",
    ],
  },
] as const;

export default function AcceptableUsePolicyPage() {
  return (
    <LegalPageLayout
      badge="LEGAL · ACCEPTABLE USE"
      title="Acceptable Use Policy"
      subtitle="Fair-use, single-stream connection rules, account security standards, and reseller panel compliance guidelines for Strong 8K IPTV."
      lastUpdated="December 2026"
      currentPath="/acceptable-use-policy/"
      sections={SECTIONS}
    />
  );
}
