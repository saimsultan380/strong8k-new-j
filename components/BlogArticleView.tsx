import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle,
  Devices,
  ImageSquare,
  ListBullets,
  WarningCircle,
} from "@phosphor-icons/react/dist/ssr";
import type { BlogArticleData, BlogSection } from "@/lib/blogs-content";
import { BRAND_ASSETS } from "@/lib/tokens";
import { WHATSAPP_LINKS } from "@/lib/whatsapp";
import { Accordion } from "@/components/Accordion";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";

function renderSection(section: BlogSection) {
  switch (section.type) {
    case "bullets":
      return (
        <section
          key={section.id}
          id={section.id}
          className="luxury-card scroll-mt-24 rounded-[var(--radius-lg)] p-6 sm:p-8"
        >
          <h2 className="font-heading-editorial text-xl font-semibold text-[var(--text)] sm:text-2xl">
            {section.title}
          </h2>

          {section.intro && (
            <p className="mt-3 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]">
              {section.intro}
            </p>
          )}

          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2" role="list">
            {section.bullets.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]"
              >
                <CheckCircle
                  size={18}
                  weight="fill"
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[var(--accent-text)]"
                />
                <span>
                  {item.label && (
                    <strong className="font-semibold text-[var(--text)]">
                      {item.label}{" "}
                    </strong>
                  )}
                  {item.text}
                </span>
              </li>
            ))}
          </ul>

          {section.outro && (
            <p className="mt-5 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]">
              {section.outro}
            </p>
          )}

          {section.cta && (
            <div className="mt-5">
              <Button
                variant="primary"
                href={section.cta.href}
                showArrow
                className="text-xs uppercase tracking-wider"
              >
                {section.cta.label}
              </Button>
            </div>
          )}
        </section>
      );

    case "prose":
      return (
        <section
          key={section.id}
          id={section.id}
          className="luxury-card scroll-mt-24 rounded-[var(--radius-lg)] p-6 sm:p-8"
        >
          <h2 className="font-heading-editorial text-xl font-semibold text-[var(--text)] sm:text-2xl">
            {section.title}
          </h2>
          <div className="mt-4 space-y-3 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]">
            {section.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {section.subsections && section.subsections.length > 0 && (
            <div className="mt-6 space-y-5">
              {section.subsections.map((sub) => (
                <div
                  key={sub.heading}
                  className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-2)] p-5"
                >
                  <h3 className="font-heading-editorial text-lg font-semibold text-[var(--text)]">
                    {sub.heading}
                  </h3>
                  <div className="mt-2.5 space-y-2.5 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                    {sub.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {sub.bullets && sub.bullets.length > 0 && (
                    <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2" role="list">
                      {sub.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-[length:var(--text-sm)] text-[var(--text-2)]"
                        >
                          <CheckCircle
                            size={16}
                            weight="fill"
                            aria-hidden="true"
                            className="mt-0.5 shrink-0 text-[var(--accent-text)]"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {sub.outro && (
                    <p className="mt-3 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                      {sub.outro}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      );

    case "table":
      return (
        <section
          key={section.id}
          id={section.id}
          className="luxury-card scroll-mt-24 rounded-[var(--radius-lg)] p-6 sm:p-8"
        >
          <h2 className="font-heading-editorial text-xl font-semibold text-[var(--text)] sm:text-2xl">
            {section.title}
          </h2>
          {section.intro && (
            <p className="mt-3 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]">
              {section.intro}
            </p>
          )}

          <div className="mt-5 overflow-x-auto rounded-[var(--radius-md)] border border-[var(--border)]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]">
                  {section.headers.map((header) => (
                    <th
                      key={header}
                      className="micro-index px-4 py-3 text-[11px] font-semibold text-[var(--accent-text)]"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {section.rows.map((row) => (
                  <tr
                    key={row[0]}
                    className="transition-colors hover:bg-[var(--surface-2)]/70"
                  >
                    {row.map((cell, idx) => (
                      <td
                        key={`${row[0]}-${idx}`}
                        className={`px-4 py-3 text-[length:var(--text-sm)] ${
                          idx === 0
                            ? "font-semibold text-[var(--text)]"
                            : "text-[var(--text-2)]"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {section.paragraphs && section.paragraphs.length > 0 && (
            <div className="mt-4 space-y-3 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]">
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          )}

          {section.note && (
            <p className="mt-4 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
              {section.note}
            </p>
          )}

          {section.cta && (
            <div className="mt-5">
              <Button
                variant="secondary"
                href={section.cta.href}
                showArrow
                className="text-xs uppercase tracking-wider"
              >
                {section.cta.label}
              </Button>
            </div>
          )}
        </section>
      );

    case "steps":
      return (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-24 space-y-6"
        >
          <div>
            <div className="mb-2 inline-flex items-center gap-2">
              <Devices
                size={18}
                weight="duotone"
                aria-hidden="true"
                className="text-[var(--accent-text)]"
              />
              <span className="micro-index font-semibold text-[var(--accent-text)]">
                {section.badge ?? "STEP-BY-STEP GUIDE"}
              </span>
            </div>
            <h2 className="font-heading-editorial text-xl font-semibold text-[var(--text)] sm:text-2xl">
              {section.title}
            </h2>
            <p className="mt-2 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]">
              {section.intro}
            </p>
          </div>

          <div className="space-y-4">
            {section.steps.map((step) => (
              <div
                key={step.number}
                className="luxury-card rounded-[var(--radius-lg)] p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="micro-index inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--gold-500)]/50 bg-[var(--surface-2)] text-xs font-bold text-[var(--accent-text)]">
                    {step.number}
                  </span>
                  <div className="min-w-0 flex-1 space-y-2">
                    <h3 className="font-heading-editorial text-lg font-semibold text-[var(--text)]">
                      {step.title}
                    </h3>
                    {step.paragraphs?.map((p) => (
                      <p
                        key={p}
                        className="text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]"
                      >
                        {p}
                      </p>
                    ))}
                    {step.bullets && step.bullets.length > 0 && (
                      <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2" role="list">
                        {step.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2 text-[length:var(--text-sm)] text-[var(--text-2)]"
                          >
                            <CheckCircle
                              size={16}
                              weight="fill"
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-[var(--accent-text)]"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {step.table && (
                      <div className="mt-3 overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)]">
                        <table className="w-full border-collapse text-left">
                          <thead>
                            <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]">
                              <th className="micro-index px-4 py-2.5 text-[11px] font-semibold text-[var(--accent-text)]">
                                {step.table.headers[0]}
                              </th>
                              <th className="micro-index px-4 py-2.5 text-[11px] font-semibold text-[var(--accent-text)]">
                                {step.table.headers[1]}
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[var(--border)]">
                            {step.table.rows.map(([c1, c2]) => (
                              <tr key={c1}>
                                <td className="px-4 py-2.5 text-[length:var(--text-sm)] font-semibold text-[var(--text)]">
                                  {c1}
                                </td>
                                <td className="px-4 py-2.5 text-[length:var(--text-sm)] text-[var(--text-2)]">
                                  {c2}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    {step.note && (
                      <p className="mt-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                        {step.note}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {section.guideLink && (
            <div className="rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-2)] px-5 py-4">
              <Link
                href={section.guideLink.href}
                className="inline-flex items-center gap-2 text-[length:var(--text-sm)] font-semibold text-[var(--accent-text)] transition-opacity hover:opacity-80"
              >
                <span>{section.guideLink.label}</span>
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          )}
        </section>
      );

    case "troubleshooting":
      return (
        <section
          key={section.id}
          id={section.id}
          className="luxury-card scroll-mt-24 rounded-[var(--radius-lg)] p-6 sm:p-8"
        >
          <div className="mb-2 flex items-center gap-2">
            <WarningCircle
              size={20}
              weight="duotone"
              aria-hidden="true"
              className="text-[var(--accent-text)]"
            />
            <span className="micro-index font-semibold text-[var(--accent-text)]">
              CONNECTION TROUBLESHOOTING
            </span>
          </div>
          <h2 className="font-heading-editorial text-xl font-semibold text-[var(--text)] sm:text-2xl">
            {section.title}
          </h2>

          <div className="mt-3 space-y-3 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]">
            {section.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {section.stepsHeading && (
            <p className="mt-5 text-[length:var(--text-sm)] font-semibold text-[var(--text)]">
              {section.stepsHeading}
            </p>
          )}

          {section.steps && section.steps.length > 0 && (
            <ol className="mt-3 space-y-2.5">
              {section.steps.map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3 text-[length:var(--text-sm)] text-[var(--text-2)]"
                >
                  <span className="micro-index mt-0.5 text-[11px] font-bold text-[var(--accent-text)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          )}

          {section.items && section.items.length > 0 && (
            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {section.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-2)] p-4"
                >
                  <h3 className="font-heading-editorial text-base font-semibold text-[var(--text)]">
                    {item.title}
                  </h3>
                  <div className="mt-1.5 space-y-1.5 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                    {item.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {section.note && (
            <p className="mt-4 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
              {section.note}
            </p>
          )}
        </section>
      );

    case "trial":
      return (
        <section
          key={section.id}
          id={section.id}
          className="relative scroll-mt-24 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--gold-500)]/60 bg-[var(--surface-2)] p-6 shadow-[var(--shadow-panel)] sm:p-8"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: "var(--gold-soft-glow)" }}
          />
          <div className="relative z-10">
            <h2 className="font-heading-editorial text-xl font-semibold text-[var(--text)] sm:text-2xl">
              {section.title}
            </h2>
            <div className="mt-3 space-y-3 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]">
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <ul
              className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
              role="list"
            >
              {section.bullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[length:var(--text-sm)] text-[var(--text-2)]"
                >
                  <CheckCircle
                    size={18}
                    weight="fill"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[var(--accent-text)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {section.outro && (
              <p className="mt-4 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                {section.outro}
              </p>
            )}

            <div className="mt-6">
              <Button
                variant="primary"
                href={WHATSAPP_LINKS.freeTrial}
                showWhatsApp
                className="text-xs uppercase tracking-wider"
              >
                {section.ctaLabel}
              </Button>
            </div>
          </div>
        </section>
      );
  }
}

export function BlogArticleView({ article }: { article: BlogArticleData }) {
  const imageUrl = article.image
    ? `https://strong8kiptv-uk.com${article.image}`
    : `https://strong8kiptv-uk.com${BRAND_ASSETS.ogImagePng}`;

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
        name: "Blogs",
        item: "https://strong8kiptv-uk.com/blogs/",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.cardTitle,
        item: article.canonical,
      },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.h1,
    description: article.metaDescription,
    datePublished: article.publishedDate,
    dateModified: article.publishedDate,
    mainEntityOfPage: article.canonical,
    image: imageUrl,
    author: {
      "@type": "Organization",
      name: "Strong 8K IPTV",
      url: "https://strong8kiptv-uk.com/",
    },
    publisher: {
      "@type": "Organization",
      name: "Strong 8K IPTV",
      url: "https://strong8kiptv-uk.com/",
    },
  };

  const faqJsonLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  const jsonLdScripts = faqJsonLd
    ? [breadcrumbJsonLd, articleJsonLd, faqJsonLd]
    : [breadcrumbJsonLd, articleJsonLd];

  const secondaryHref = article.ctaBand.secondaryCta.isWhatsApp
    ? WHATSAPP_LINKS.freeTrial
    : article.ctaBand.secondaryCta.href;

  return (
    <article className="bg-[var(--bg)] pt-8 pb-20 sm:pt-12 sm:pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdScripts),
        }}
      />

      <Container>
        {/* Top Back Link & Reading Meta */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/blogs/"
            className="inline-flex min-h-[44px] items-center gap-2 text-[length:var(--text-sm)] font-medium text-[var(--text-2)] transition-colors hover:text-[var(--text)]"
          >
            <ArrowLeft size={16} weight="bold" aria-hidden="true" />
            <span>Back to All Blogs</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="micro-index rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-1 text-[10px] font-bold text-[var(--accent-text)]">
              {article.category}
            </span>
            <span className="micro-index text-[11px] text-[var(--text-2)]">
              {article.readTime}
            </span>
          </div>
        </div>

        {/* Article Hero Header + 16:9 Featured Thumbnail */}
        <header className="mt-6 rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--surface-2)] p-6 shadow-[var(--shadow-panel)] sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-4 lg:col-span-7">
              <h1 className="font-display-editorial text-2xl leading-tight font-semibold text-[var(--text)] sm:text-4xl lg:text-[2.75rem]">
                {article.h1}
              </h1>

              {article.heroParagraphs.map((p) => (
                <p
                  key={p}
                  className="text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
                >
                  {p}
                </p>
              ))}

              {article.heroCta && (
                <div className="pt-2">
                  <Button
                    variant="primary"
                    href={article.heroCta.href}
                    showArrow
                    className="text-xs uppercase tracking-wider"
                  >
                    {article.heroCta.label}
                  </Button>
                </div>
              )}
            </div>

            <div className="lg:col-span-5">
              {article.image ? (
                <div className="relative aspect-video w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg)] shadow-[var(--shadow-card)]">
                  <Image
                    src={article.image}
                    alt={article.imageAlt ?? article.h1}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex aspect-video w-full flex-col items-center justify-center rounded-[var(--radius-md)] border border-dashed border-[var(--border-strong)] bg-[var(--bg)] p-6 text-center">
                  <ImageSquare
                    size={40}
                    weight="thin"
                    aria-hidden="true"
                    className="text-[var(--accent-text)] opacity-55"
                  />
                  <span className="micro-index mt-3 text-[11px] font-semibold text-[var(--text-2)]">
                    FEATURED IMAGE SLOT (16:9)
                  </span>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main 12-Col Layout: Sticky TOC + Content */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Sticky Table of Contents */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <nav
                aria-label="Article table of contents"
                className="luxury-card rounded-[var(--radius-lg)] p-6"
              >
                <div className="mb-4 flex items-center gap-2">
                  <ListBullets
                    size={18}
                    weight="bold"
                    aria-hidden="true"
                    className="text-[var(--accent-text)]"
                  />
                  <span className="micro-index font-semibold text-[var(--accent-text)]">
                    IN THIS GUIDE
                  </span>
                </div>
                <ol className="space-y-2 text-[length:var(--text-sm)]">
                  {article.tocItems.map((item, idx) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="flex items-start gap-2.5 rounded-[var(--radius-sm)] px-2.5 py-1.5 text-[var(--text-2)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
                      >
                        <span className="micro-index mt-0.5 text-[11px] font-semibold text-[var(--accent-text)]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              {/* Sidebar Strong 8K Quick Card */}
              <div className="rounded-[var(--radius-lg)] border border-[var(--gold-500)]/55 bg-[var(--surface-2)] p-6 shadow-[var(--shadow-card)]">
                <span className="micro-index font-semibold text-[var(--accent-text)]">
                  STRONG 8K IPTV
                </span>
                <h2 className="mt-2 font-heading-editorial text-lg font-semibold text-[var(--text)]">
                  Need Subscription or Setup Help?
                </h2>
                <p className="mt-2 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                  Message our team on WhatsApp to confirm device compatibility,
                  subscription options, or request a 24-hour free trial.
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <Button
                    variant="primary"
                    href="/strong-8k-subscription/"
                    fullWidth
                    showArrow
                    className="!text-xs"
                  >
                    View 8K Subscription Plans
                  </Button>
                  <Button
                    variant="secondary"
                    href={WHATSAPP_LINKS.freeTrial}
                    showWhatsApp
                    fullWidth
                    className="!text-xs"
                  >
                    Request 24-Hour Free Trial
                  </Button>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Article Body */}
          <div className="space-y-10 lg:col-span-8">
            {article.sections.map((section) => renderSection(section))}

            {/* Optional FAQs */}
            {article.faqs && article.faqs.length > 0 && (
              <section id="faqs" className="scroll-mt-24 space-y-5">
                <h2 className="font-heading-editorial text-xl font-semibold text-[var(--text)] sm:text-2xl">
                  Frequently Asked Questions
                </h2>
                <Accordion
                  items={article.faqs.map((faq) => ({
                    id: faq.id,
                    question: faq.question,
                    answer: faq.answer,
                  }))}
                />
              </section>
            )}

            {/* Bottom Strong 8K IPTV CTA Band */}
            <section className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--gold-500)]/65 bg-[var(--surface-2)] p-7 shadow-[var(--shadow-panel)] sm:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ background: "var(--gold-soft-glow)" }}
              />
              <div className="relative z-10 space-y-4">
                <span className="micro-index font-semibold text-[var(--accent-text)]">
                  {article.ctaBand.badge}
                </span>
                <h2 className="font-heading-editorial text-2xl font-semibold text-[var(--text)] sm:text-3xl">
                  {article.ctaBand.title}
                </h2>
                <div className="space-y-3 text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]">
                  {article.ctaBand.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button
                    variant="primary"
                    href={article.ctaBand.primaryCta.href}
                    showArrow
                    className="text-xs uppercase tracking-wider"
                  >
                    {article.ctaBand.primaryCta.label}
                  </Button>
                  <Button
                    variant="secondary"
                    href={secondaryHref}
                    showArrow={!article.ctaBand.secondaryCta.isWhatsApp}
                    showWhatsApp={Boolean(article.ctaBand.secondaryCta.isWhatsApp)}
                    className="text-xs uppercase tracking-wider"
                  >
                    {article.ctaBand.secondaryCta.label}
                  </Button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </Container>
    </article>
  );
}
