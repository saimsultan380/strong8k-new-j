import React from "react";
import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

import { BRAND_ASSETS } from "@/lib/tokens";

const PAGE_URL = "https://strong8kiptv-uk.com/privacy-policy/";

export const metadata: Metadata = {
  title: "Privacy Policy | Strong 8K IPTV",
  description:
    "Learn how Strong 8K IPTV protects your privacy, handles order activation details, respects UK GDPR data rights, and keeps browsing preferences secure.",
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
    title: "Privacy Policy | Strong 8K IPTV",
    description:
      "Learn how Strong 8K IPTV protects your privacy, handles order activation details, respects UK GDPR data rights, and keeps browsing preferences secure.",
    images: [
      {
        url: BRAND_ASSETS.ogImagePng,
        width: BRAND_ASSETS.logoDimensions.og.width,
        height: BRAND_ASSETS.logoDimensions.og.height,
        alt: "Privacy Policy | Strong 8K IPTV",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Strong 8K IPTV",
    description:
      "Learn how Strong 8K IPTV protects your privacy, handles order activation details, respects UK GDPR data rights, and keeps browsing preferences secure.",
    images: [BRAND_ASSETS.ogImagePng],
  },
};

const SECTIONS = [
  {
    id: "data-collected",
    number: "01",
    title: "Information We Collect",
    paragraphs: [
      "Strong 8K IPTV collects only the minimum information necessary to deliver your subscription credentials, process 24-hour free trial requests, provide technical setup assistance, or provision a Strong 8K reseller panel.",
      "Notice that requesting our 24-hour Strong 8K Free Trial requires no credit card details.",
    ],
    bullets: [
      "Contact details you provide (such as email address or messaging handle for credential delivery and customer support).",
      "Order reference and chosen plan duration (1, 3, 6, or 12 months) for subscription activation.",
      "Device or IPTV player type when voluntarily shared during installation support.",
    ],
  },
  {
    id: "how-we-use",
    number: "02",
    title: "How We Use Your Information",
    paragraphs: [
      "Your details are used strictly to activate and manage your Strong 8K subscription, send setup instructions, respond to support enquiries, and prevent unauthorized multi-connection abuse.",
      "We never sell, rent, or trade customer contact lists to third-party marketing brokers.",
    ],
  },
  {
    id: "payment-security",
    number: "03",
    title: "Payment Processing & Security",
    paragraphs: [
      "All subscription payments are handled through external payment gateways or verified payment channels. Strong 8K IPTV does not store raw credit or debit card numbers on this website.",
      "We apply strict access controls around account credentials and reseller management records.",
    ],
  },
  {
    id: "cookies-storage",
    number: "04",
    title: "Cookies & Local Browser Preferences",
    paragraphs: [
      "Our website uses minimal local browser storage — specifically a lightweight theme key ('strong8k-theme') to remember whether you prefer Light or Dark viewing mode without tracking you across external sites.",
      "You may clear browser storage or cookies at any time through your browser settings without affecting your IPTV player login.",
    ],
  },
  {
    id: "retention-rights",
    number: "05",
    title: "Data Retention & Your Privacy Rights",
    paragraphs: [
      "We retain order and account records only for as long as needed to maintain your active subscription, assist with renewals, and meet applicable accounting or anti-fraud obligations.",
      "In accordance with UK GDPR and international privacy standards, you may contact our support team to request access to, correction of, or deletion of your personal contact details.",
    ],
  },
] as const;

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      badge="LEGAL · PRIVACY POLICY"
      title="Privacy Policy"
      subtitle="How Strong 8K IPTV collects, safeguards, and minimizes personal data across subscriptions, 24-hour free trials, and customer support."
      lastUpdated="December 2026"
      currentPath="/privacy-policy/"
      sections={SECTIONS}
    />
  );
}
