import React from "react";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { Container } from "./Container";
import { Button } from "./Button";

export interface LegalSectionItem {
  id: string;
  number: string;
  title: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}

export interface LegalPageLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  currentPath: string;
  sections: readonly LegalSectionItem[];
}

export const LEGAL_NAV_LINKS = [
  { label: "Terms of Service", href: "/terms-of-service/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Refund Policy", href: "/refund-policy/" },
  { label: "Copyright & Disclaimer", href: "/dmca-copyright/" },
  { label: "Acceptable Use Policy", href: "/acceptable-use-policy/" },
] as const;

/**
 * Luxury Editorial Legal Document Layout.
 * Pure white (#FFFFFF) in Light Theme, pure black (#000000) in Dark Theme,
 * with sticky table-of-contents and cross-document navigation tabs.
 */
export function LegalPageLayout({
  badge,
  title,
  subtitle,
  lastUpdated,
  currentPath,
  sections,
}: LegalPageLayoutProps) {
  const normalizedCurrentPath = currentPath.endsWith("/")
    ? currentPath
    : `${currentPath}/`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://strong8kiptv-uk.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: title,
        item: `https://strong8kiptv-uk.com${normalizedCurrentPath}`,
      },
    ],
  };

  return (
    <div className="bg-[var(--bg)] pt-8 pb-20 sm:pt-12 sm:pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Container>
        {/* Back to Home & Cross-Legal Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 text-[length:var(--text-sm)] font-medium text-[var(--text-2)] transition-colors hover:text-[var(--text)]"
          >
            <ArrowLeft size={16} weight="bold" aria-hidden="true" />
            <span>Back to Strong 8K Home</span>
          </Link>

          <span className="micro-index text-[var(--text-2)]">
            LAST UPDATED: {lastUpdated}
          </span>
        </div>

        {/* Document Header Card */}
        <div className="relative mt-6 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--surface-2)] p-7 shadow-[var(--shadow-panel)] sm:p-10 lg:p-12">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: "var(--gold-soft-glow)" }}
          />

          <div className="relative z-10 max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-1.5 shadow-[var(--shadow-card)]">
              <span aria-hidden="true" className="gold-sphere-3d h-2.5 w-2.5" />
              <span className="micro-index font-semibold text-[var(--accent-text)]">
                {badge}
              </span>
            </div>

            <h1 className="font-display-editorial text-3xl font-semibold text-[var(--text)] sm:text-5xl">
              {title}
            </h1>

            <p className="mt-4 max-w-[var(--measure-body)] text-[length:var(--text-lead)] leading-relaxed text-[var(--text-2)]">
              {subtitle}
            </p>
          </div>

          {/* Legal Document Switcher Pills */}
          <nav
            aria-label="Legal documents"
            className="relative z-10 mt-8 flex flex-wrap gap-2"
          >
            {LEGAL_NAV_LINKS.map((item) => {
              const active = item.href === normalizedCurrentPath;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={[
                    "inline-flex min-h-[40px] items-center rounded-full px-4 py-1.5 text-[length:var(--text-xs)] font-semibold transition-all duration-[var(--duration-fast)]",
                    active
                      ? "btn-gold-metallic border border-[#F5C567]/60"
                      : "border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text-2)] hover:border-[var(--gold-500)] hover:text-[var(--text)]",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* 12-Column Editorial Legal Body: Sticky TOC (4 cols) + Clauses (8 cols) */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
          {/* Left 4 Columns — Sticky Contents & Support Card */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
            <div className="luxury-card rounded-[var(--radius-md)] p-6">
              <h2 className="micro-index mb-4 font-semibold text-[var(--accent-text)]">
                ON THIS PAGE
              </h2>
              <ol className="space-y-2" role="list">
                {sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="flex items-baseline gap-2.5 py-1 text-[length:var(--text-sm)] text-[var(--text-2)] transition-colors hover:text-[var(--text)]"
                    >
                      <span className="micro-index shrink-0 text-[11px] font-semibold text-[var(--accent-text)]">
                        {sec.number}
                      </span>
                      <span>{sec.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-2)] p-6">
              <h2 className="font-heading-editorial text-base font-semibold text-[var(--text)]">
                Questions About Our Policies?
              </h2>
              <p className="mt-2 text-[length:var(--text-xs)] leading-relaxed text-[var(--text-2)]">
                Contact our support team for clarification on subscriptions,
                24-hour free trials, device compatibility, or reseller panel
                terms.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Button variant="primary" href="/#pricing" showArrow>
                  View Plans
                </Button>
                <Button variant="secondary" href="/#faq">
                  Read FAQs
                </Button>
              </div>
            </div>
          </aside>

          {/* Right 8 Columns — Clause Cards */}
          <div className="space-y-6 lg:col-span-8">
            {sections.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                className="luxury-card scroll-mt-24 rounded-[var(--radius-md)] p-6 sm:p-8"
              >
                <div className="mb-3 inline-flex items-center gap-2">
                  <span className="micro-index rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-text)]">
                    SECTION {sec.number}
                  </span>
                </div>

                <h2 className="font-heading-editorial text-xl font-semibold text-[var(--text)] sm:text-2xl">
                  {sec.title}
                </h2>

                <div className="mt-4 space-y-3.5">
                  {sec.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
                    >
                      {p}
                    </p>
                  ))}
                </div>

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5" role="list">
                    {sec.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-[length:var(--text-sm)] leading-relaxed text-[var(--text)]"
                      >
                        <span
                          aria-hidden="true"
                          className="gold-sphere-3d mt-1.5 h-2 w-2 shrink-0"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
