import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { PLACEHOLDER_LINKS, SITE_CONTENT } from "@/lib/content";
import { WHATSAPP_LINKS, WHATSAPP_NUMBER_DISPLAY } from "@/lib/whatsapp";
import { BRAND_ASSETS } from "@/lib/tokens";
import { Container } from "./Container";
import { Button } from "./Button";
import { OfficialWhatsAppIcon } from "./FloatingWhatsApp";
import { LEGAL_NAV_LINKS } from "./LegalPageLayout";
import {
  IconGoldCheck,
  IconSupport,
  IconTrialClock,
} from "./CustomIcons";

/**
 * Luxury Multi-Column Editorial Footer.
 * - Zero top border line (clean pure-white / pure-black studio canvas transition).
 * - Elevated metallic-gold tinted studio card housing a quick-action top bar,
 *   4 rich navigation & support columns, real legal page routes, and a refined bottom bar.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg)] pt-12 pb-12 sm:pt-14 sm:pb-16">
      <Container>
        {/* Main Elevated Studio Footer Architecture */}
        <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--surface-2)] p-7 shadow-[var(--shadow-panel)] sm:p-10 lg:p-12">
          {/* Soft ambient metallic gold radial sheen */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: "var(--gold-soft-glow)" }}
          />

          {/* Top Brand & Instant-Action Header Strip */}
          <div className="relative z-10 flex flex-col justify-between gap-6 pb-9 lg:flex-row lg:items-center">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-3 py-1"
              aria-label="Strong 8K IPTV Home"
            >
              <Image
                src={BRAND_ASSETS.logoSmallWebp}
                alt="Strong 8K logo"
                width={44}
                height={52}
                className="h-12 w-auto object-contain drop-shadow-[0_6px_14px_rgba(208,142,44,0.32)]"
              />
              <span className="mt-2 font-heading-editorial text-2xl leading-none font-semibold tracking-[-0.02em] text-[var(--text)]">
                Strong <span className="text-gold-metallic font-bold">8K</span>{" "}
                IPTV
              </span>
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" href="/#pricing" showArrow>
                View 8K Subscription Plans
              </Button>
              <Button
                variant="secondary"
                href={WHATSAPP_LINKS.freeTrial}
                showWhatsApp
              >
                24-Hour Free Trial
              </Button>
            </div>
          </div>

          <div className="relative z-10 divider-tapered" />

          {/* 12-Column Main Footer Directory */}
          <div className="relative z-10 mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Column 1 (4 cols): About & Highlights */}
            <div className="space-y-5 sm:col-span-2 lg:col-span-4">
              <p className="max-w-sm text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                {SITE_CONTENT.seo.description}
              </p>

              <ul className="space-y-2.5" role="list">
                {[
                  "HD, Full HD & 4K with Anti-Freeze Technology",
                  "EPG Programme Guide & 7-Day Catch-Up",
                  "Flexible 1, 3, 6 & 12-Month UK Subscriptions",
                ].map((pill) => (
                  <li
                    key={pill}
                    className="flex items-center gap-2.5 text-[length:var(--text-xs)] font-medium text-[var(--text)]"
                  >
                    <IconGoldCheck className="h-4 w-4 shrink-0" />
                    <span>{pill}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2 (2 cols): Explore Sections */}
            <div className="lg:col-span-2">
              <h2 className="micro-index mb-4 font-semibold text-[var(--accent-text)]">
                EXPLORE
              </h2>
              <ul className="space-y-2" role="list">
                {[
                  { label: "Provider Overview", href: "/#overview" },
                  { label: "How Strong 8K Works", href: "/#how-it-works" },
                  { label: "Live Sports & Movies", href: "/#entertainment" },
                  { label: "8 Key Features", href: "/#features" },
                  { label: "4-Step Activation", href: "/#activation" },
                  {
                    label: "Installation Guide",
                    href: "/strong-8k-iptv-installation/",
                  },
                  { label: "Reseller Panel", href: "/strong-8k-reseller-panel/" },
                  { label: "Blogs & Guides", href: "/blogs/" },
                  { label: "Contact & Support", href: "/strong-8k-support/" },
                  { label: "FAQs", href: "/#faq" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="underline-sweep inline-flex min-h-[36px] items-center text-[length:var(--text-sm)] text-[var(--text-2)] transition-colors hover:text-[var(--text)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 (3 cols): Plans & Compatibility */}
            <div className="lg:col-span-3">
              <h2 className="micro-index mb-4 font-semibold text-[var(--accent-text)]">
                PLANS &amp; PLATFORMS
              </h2>
              <ul className="space-y-2" role="list">
                {[
                  {
                    label: "Subscription Plans",
                    href: "/strong-8k-subscription/",
                  },
                  { label: "1 Month Plan — £10", href: "/#pricing" },
                  { label: "3 Months Plan — £20", href: "/#pricing" },
                  { label: "6 Months Plan — £30", href: "/#pricing" },
                  { label: "12 Months Plan — £50 (Save £70)", href: "/#pricing" },
                  { label: "UK Price Comparison", href: "/#uk-comparison" },
                  { label: "Compatible Devices", href: "/#devices" },
                  { label: "Recommended IPTV Players", href: "/#players" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="underline-sweep inline-flex min-h-[36px] items-center text-[length:var(--text-sm)] text-[var(--text-2)] transition-colors hover:text-[var(--text)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4 (3 cols): Legal Pages & Direct Support Cards */}
            <div className="space-y-6 lg:col-span-3">
              <div>
                <h2 className="micro-index mb-4 font-semibold text-[var(--accent-text)]">
                  LEGAL &amp; POLICIES
                </h2>
                <ul className="space-y-2" role="list">
                  {LEGAL_NAV_LINKS.map((doc) => (
                    <li key={doc.href}>
                      <Link
                        href={doc.href}
                        className="group inline-flex min-h-[36px] items-center gap-1.5 text-[length:var(--text-sm)] text-[var(--text-2)] transition-colors hover:text-[var(--text)]"
                      >
                        <span className="underline-sweep">{doc.label}</span>
                        <ArrowUpRight
                          size={13}
                          weight="bold"
                          aria-hidden="true"
                          className="text-[var(--accent-text)] opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tactile Customer Assistance Card */}
              <div className="luxury-card rounded-[var(--radius-md)] p-4">
                <div className="mb-3 inline-flex w-full items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1">
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#25D366]" />
                  <span className="font-mono text-[10px] font-semibold tracking-tight whitespace-nowrap text-[var(--accent-text)]">
                    WHATSAPP · {WHATSAPP_NUMBER_DISPLAY}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <IconSupport className="h-9 w-9 shrink-0" />
                  <span className="font-heading-editorial text-sm font-semibold text-[var(--text)]">
                    Setup &amp; Activation Help
                  </span>
                </div>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  <Link
                    href="/strong-8k-support/"
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--border-strong)] bg-[var(--surface-2)] px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-[var(--text)] transition-colors hover:border-[var(--gold-500)]"
                  >
                    Contact Us
                  </Link>
                  <a
                    href={PLACEHOLDER_LINKS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-metallic inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-[var(--radius-xs)] px-3.5 py-2 text-xs font-semibold whitespace-nowrap"
                  >
                    <OfficialWhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-10 divider-tapered" />

          {/* Independent Trademark Disclaimer & Bottom Bar */}
          <div className="relative z-10 mt-6 space-y-4">
            <p className="text-[length:var(--text-xs)] leading-relaxed text-[var(--text-2)]">
              <strong className="font-semibold text-[var(--text)]">
                Independent Platform Notice:
              </strong>{" "}
              Third-party trademarks, device brands, IPTV player applications,
              and streaming services (including Netflix, Amazon Prime Video,
              Disney+, Apple TV+, Paramount+, Max, and NOW) belong to their
              respective owners and are independent platforms requiring their
              own subscription unless explicitly included in a verified package.
            </p>

            <div className="flex flex-col justify-between gap-4 pt-1 text-[length:var(--text-xs)] text-[var(--text-2)] sm:flex-row sm:items-center">
              <p>© {year} Strong 8K IPTV. All rights reserved.</p>

              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1">
                  <IconTrialClock className="h-4 w-4 shrink-0" />
                  <span className="micro-index text-[10px] font-semibold text-[var(--text)]">
                    24H FREE TRIAL · NO CARD REQUIRED
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
