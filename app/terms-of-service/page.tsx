import React from "react";
import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

import { BRAND_ASSETS } from "@/lib/tokens";

const PAGE_URL = "https://strong8kiptv-uk.com/terms-of-service/";

export const metadata: Metadata = {
  title: "Terms of Service | Strong 8K IPTV",
  description:
    "Read the Strong 8K IPTV Terms of Service covering subscription plans, account activation, single-stream usage, compatible devices, and reseller panel terms.",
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
    title: "Terms of Service | Strong 8K IPTV",
    description:
      "Read the Strong 8K IPTV Terms of Service covering subscription plans, account activation, single-stream usage, compatible devices, and reseller panel terms.",
    images: [
      {
        url: BRAND_ASSETS.ogImagePng,
        width: BRAND_ASSETS.logoDimensions.og.width,
        height: BRAND_ASSETS.logoDimensions.og.height,
        alt: "Terms of Service | Strong 8K IPTV",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | Strong 8K IPTV",
    description:
      "Read the Strong 8K IPTV Terms of Service covering subscription plans, account activation, single-stream usage, compatible devices, and reseller panel terms.",
    images: [BRAND_ASSETS.ogImagePng],
  },
};

const SECTIONS = [
  {
    id: "overview",
    number: "01",
    title: "Service Overview & Acceptance",
    paragraphs: [
      "Welcome to Strong 8K IPTV. By requesting a 24-hour free trial, purchasing a Strong 8K subscription plan, or accessing the Strong 8K reseller panel, you agree to comply with and be bound by these Terms of Service.",
      "Strong 8K IPTV provides internet-based streaming access that works with compatible third-party IPTV applications on supported devices, including Smart TVs, Amazon Firestick, Android devices, Apple devices, Windows, macOS, MAG/STB, and Enigma2 receivers.",
    ],
  },
  {
    id: "subscriptions",
    number: "02",
    title: "Subscriptions, Pricing & Activation",
    paragraphs: [
      "Strong 8K IPTV offers fixed-duration subscription plans of 1 Month (£10), 3 Months (£20), 6 Months (£30), and 12 Months (£50), alongside a 24-hour evaluation trial with no credit card required.",
      "Subscription credentials and installation instructions are issued after payment confirmation. Fixed-term subscriptions run for the selected period and do not automatically charge recurring fees unless explicitly arranged at renewal.",
    ],
    bullets: [
      "1 Month, 3 Months, 6 Months, and 12 Months fixed duration options.",
      "Activation begins upon payment confirmation and credential delivery.",
      "Users are encouraged to verify device compatibility and test via the 24-hour free trial prior to ordering.",
    ],
  },
  {
    id: "connections",
    number: "03",
    title: "Account Credentials & Stream Limits",
    paragraphs: [
      "Each standard Strong 8K IPTV subscription plan includes one account with one active stream at a time. You may configure your credentials on multiple compatible devices, provided only one stream is active concurrently.",
      "You are responsible for keeping your login details confidential. Simultaneous streaming from multiple IP addresses or public sharing of credentials may trigger automated anti-abuse suspension.",
    ],
  },
  {
    id: "quality-compatibility",
    number: "04",
    title: "Streaming Quality, Content & Device Requirements",
    paragraphs: [
      "Available picture quality — including HD, Full HD, and 4K where supported — depends on the specific broadcast or video source, your display hardware, chosen IPTV player, and your internet connection speed and stability.",
      "Channel line-ups, live sporting events, on-demand movies, series, and EPG / 7-day catch-up availability may be updated periodically without prior notice.",
    ],
  },
  {
    id: "reseller-panel",
    number: "05",
    title: "Strong 8K Reseller Panel Terms",
    paragraphs: [
      "Access to the Strong 8K reseller panel is intended strictly for approved resellers managing legitimate customer subscriptions and orders, subject to panel availability and package terms.",
      "Resellers are independently responsible for providing accurate information and first-line customer assistance to their own clients and must adhere to our Acceptable Use Policy at all times.",
    ],
  },
  {
    id: "liability",
    number: "06",
    title: "Limitation of Liability & Modifications",
    paragraphs: [
      "Strong 8K IPTV is provided on an 'as-available' basis. We are not liable for interruptions caused by third-party ISP throttling, local home network routing, third-party IPTV player updates, or device firmware restrictions (such as limited app availability on Roku).",
      "We reserve the right to update these Terms of Service to reflect operational, technical, or legal updates. Continued use of the service constitutes acceptance of the revised terms.",
    ],
  },
] as const;

export default function TermsOfServicePage() {
  return (
    <LegalPageLayout
      badge="LEGAL · TERMS OF SERVICE"
      title="Terms of Service"
      subtitle="Clear, transparent terms governing Strong 8K IPTV subscriptions, 24-hour free trials, compatible device usage, and reseller panel accounts."
      lastUpdated="December 2026"
      currentPath="/terms-of-service/"
      sections={SECTIONS}
    />
  );
}
