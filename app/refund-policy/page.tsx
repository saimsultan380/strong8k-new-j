import React from "react";
import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";

import { BRAND_ASSETS } from "@/lib/tokens";

const PAGE_URL = "https://strong8kiptv-uk.com/refund-policy/";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Strong 8K IPTV",
  description:
    "Review the Strong 8K IPTV Refund and Cancellation Policy, including 24-hour free trial evaluation, activation assistance, and refund eligibility.",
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
    title: "Refund & Cancellation Policy | Strong 8K IPTV",
    description:
      "Review the Strong 8K IPTV Refund and Cancellation Policy, including 24-hour free trial evaluation, activation assistance, and refund eligibility.",
    images: [
      {
        url: BRAND_ASSETS.ogImagePng,
        width: BRAND_ASSETS.logoDimensions.og.width,
        height: BRAND_ASSETS.logoDimensions.og.height,
        alt: "Refund & Cancellation Policy | Strong 8K IPTV",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Refund & Cancellation Policy | Strong 8K IPTV",
    description:
      "Review the Strong 8K IPTV Refund and Cancellation Policy, including 24-hour free trial evaluation, activation assistance, and refund eligibility.",
    images: [BRAND_ASSETS.ogImagePng],
  },
};

const SECTIONS = [
  {
    id: "free-trial-first",
    number: "01",
    title: "24-Hour Free Trial Before Purchase",
    paragraphs: [
      "Strong 8K IPTV provides a 24-hour Free Trial with no credit card required and no purchase commitment. We strongly encourage every prospective customer to test channel availability, streaming quality, and device compatibility using the 24-hour trial before purchasing a 1, 3, 6, or 12-month plan.",
      "Evaluating the service on your own internet connection and preferred IPTV player ensures complete confidence before ordering.",
    ],
  },
  {
    id: "support-resolution",
    number: "02",
    title: "Technical Assistance First",
    paragraphs: [
      "If you experience any difficulty configuring your login credentials or IPTV application after payment confirmation, please contact our customer support team first. Most setup questions on Firestick, Android TV, Smart TVs, iOS, or MAG boxes are resolved quickly with step-by-step guidance.",
    ],
  },
  {
    id: "eligibility",
    number: "03",
    title: "Refund Eligibility Conditions",
    paragraphs: [
      "Because Strong 8K IPTV delivers digital access credentials that are provisioned immediately upon activation, refund requests are evaluated under the following transparent criteria:",
    ],
    bullets: [
      "Full refund if we are unable to deliver working subscription credentials after confirmed payment.",
      "Eligible resolution or pro-rata consideration within 48 hours of initial activation if a verified server-side fault prevents streaming and our support team cannot resolve it.",
      "No refund applies where streaming issues stem from incompatible user hardware, insufficient local internet bandwidth, ISP/VPN blocks, third-party paid player app fees (e.g., TiviMate or IBO Player activation licenses), or breach of single-stream rules.",
    ],
  },
  {
    id: "cancellation",
    number: "04",
    title: "Cancellations & Non-Auto-Renewing Plans",
    paragraphs: [
      "All Strong 8K IPTV 1, 3, 6, and 12-month plans are fixed-duration passes. You will not be billed automatically at the end of your term, so no manual cancellation is required to prevent future charges.",
      "Reseller panel credit packages are non-refundable once credits have been allocated to a reseller account.",
    ],
  },
  {
    id: "how-to-request",
    number: "05",
    title: "How to Submit a Billing Request",
    paragraphs: [
      "To request billing support or a refund review, contact our customer care team with your order reference, registered contact details, and a brief description of the technical issue encountered so our engineers can verify and assist promptly.",
    ],
  },
] as const;

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      badge="LEGAL · REFUND POLICY"
      title="Refund & Cancellation Policy"
      subtitle="Fair, straightforward guidelines covering our 24-hour risk-free trial, digital credential activation, technical support, and refund eligibility."
      lastUpdated="December 2026"
      currentPath="/refund-policy/"
      sections={SECTIONS}
    />
  );
}
