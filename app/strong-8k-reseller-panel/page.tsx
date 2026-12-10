import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { RESELLER_CONTENT } from "@/lib/reseller-content";
import { BRAND_ASSETS } from "@/lib/tokens";
import { Accordion } from "@/components/Accordion";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { FeatureBlock } from "@/components/FeatureBlock";
import { Motif8K } from "@/components/Motif8K";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import {
  IconEasySetup,
  IconFlexiblePlans,
  IconGoldCheck,
  IconLibrary,
  IconMultiDevice,
  IconResellerPanel,
  IconStreamQuality,
  IconSupport,
  IconTrialClock,
} from "@/components/CustomIcons";

export const metadata: Metadata = {
  title: RESELLER_CONTENT.seo.title,
  description: RESELLER_CONTENT.seo.description,
  alternates: {
    canonical: RESELLER_CONTENT.seo.canonical,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: RESELLER_CONTENT.seo.canonical,
    siteName: "Strong 8K IPTV",
    title: RESELLER_CONTENT.seo.title,
    description: RESELLER_CONTENT.seo.description,
    images: [
      {
        url: BRAND_ASSETS.ogImagePng,
        width: BRAND_ASSETS.logoDimensions.og.width,
        height: BRAND_ASSETS.logoDimensions.og.height,
        alt: RESELLER_CONTENT.seo.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: RESELLER_CONTENT.seo.title,
    description: RESELLER_CONTENT.seo.description,
    images: [BRAND_ASSETS.ogImagePng],
  },
};

const WHY_CHOOSE_ICONS: Record<string, React.ReactNode> = {
  credits: <IconFlexiblePlans className="h-12 w-12" />,
  dashboard: <IconResellerPanel className="h-12 w-12" />,
  management: <IconEasySetup className="h-12 w-12" />,
  beginners: <IconTrialClock className="h-12 w-12" />,
  scalable: <IconStreamQuality className="h-12 w-12" />,
  assistance: <IconSupport className="h-12 w-12" />,
  balance: <IconLibrary className="h-12 w-12" />,
  planning: <IconMultiDevice className="h-12 w-12" />,
};

export default function ResellerPanelPage() {
  const d = RESELLER_CONTENT;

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
        name: d.hero.h1,
        item: d.seo.canonical,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faq.items.map((item) => ({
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
          __html: JSON.stringify([breadcrumbJsonLd, faqJsonLd]),
        }}
      />

      {/* Hero Section (mirrors Homepage Hero polish) */}
      <section className="relative overflow-hidden bg-[var(--bg)] pt-8 pb-20 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
          style={{ background: "var(--gold-soft-glow)" }}
        />

        <Container className="relative z-10">
          <div className="relative w-full">
            <Motif8K
              variant="filled"
              className="pointer-events-none absolute -top-6 right-0 w-[300px] opacity-75 sm:-top-10 sm:right-4 sm:w-[460px] lg:-top-12 lg:right-0 lg:w-[620px]"
            />

            <div className="relative z-10 mb-3.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-0.5 shadow-[var(--shadow-card)] sm:mb-5 sm:gap-2.5 sm:px-4 sm:py-1.5">
              <span
                aria-hidden="true"
                className="gold-sphere-3d h-1.5 w-1.5 shrink-0 sm:h-2.5 sm:w-2.5"
              />
              <span className="micro-index text-[9.5px] font-semibold tracking-[0.04em] text-[var(--text)] sm:text-[length:var(--text-micro)] sm:tracking-[var(--tracking-micro)]">
                {d.hero.badge}
              </span>
            </div>

            <h1 className="relative z-10 w-full font-display-editorial text-[25px] leading-[1.14] font-semibold text-[var(--text)] sm:text-4xl lg:text-[length:var(--text-display-hero)] lg:leading-[var(--leading-display)]">
              Strong8k Reseller Panel: Buy Strong{" "}
              <span className="text-gold-metallic">8K Panel</span> &amp; Become
              IPTV <span className="text-gold-metallic">8K Reseller</span> in
              the UK
            </h1>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-[var(--grid-gap)]">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-heading-editorial text-xl font-semibold text-[var(--text)] sm:text-2xl">
                {d.hero.subheading}
              </h2>

              {d.hero.paragraphs.map((p) => (
                <p
                  key={p}
                  className="max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
                >
                  {p}
                </p>
              ))}

              <div className="grid grid-cols-2 gap-2 pt-2 sm:flex sm:flex-row sm:flex-nowrap sm:items-center sm:gap-3">
                <Button
                  variant="primary"
                  href={d.hero.primaryCta.href}
                  showWhatsApp
                  showArrow
                  className="!min-h-[44px] !px-2.5 !py-2.5 !text-[11px] sm:!min-h-[48px] sm:!px-5 sm:!py-3 sm:!text-[13.5px] whitespace-nowrap"
                >
                  {d.hero.primaryCta.label}
                </Button>
                <Button
                  variant="secondary"
                  href={d.hero.secondaryCta.href}
                  className="!min-h-[44px] !px-2.5 !py-2.5 !text-[11px] sm:!min-h-[48px] sm:!px-5 sm:!py-3 sm:!text-[13.5px] whitespace-nowrap"
                >
                  {d.hero.secondaryCta.label}
                </Button>
              </div>
            </div>

            <div className="relative flex w-full items-center justify-center lg:col-span-6">
              <Image
                src={BRAND_ASSETS.resellerGraphicWebp}
                alt="Strong 8K IPTV Reseller Panel — manage customer subscriptions, credits, and client base"
                width={BRAND_ASSETS.logoDimensions.resellerGraphic.width}
                height={BRAND_ASSETS.logoDimensions.resellerGraphic.height}
                priority
                sizes="(max-width: 1024px) 90vw, 440px"
                className="mx-auto block h-auto w-full max-w-[440px] object-contain drop-shadow-[0_24px_48px_rgba(175,104,25,0.22)]"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 01. Reseller Programme & What You Get */}
      <Section id="reseller-programme">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
            <div className="space-y-5 lg:col-span-5">
              <SectionHeader
                index={d.programme.index}
                title={d.programme.heading}
              />

              {d.programme.paragraphs.map((p) => (
                <p
                  key={p}
                  data-reveal
                  className="max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
                >
                  {p}
                </p>
              ))}

              <div data-reveal className="pt-2">
                <Button
                  variant="primary"
                  href={d.programme.ctaHref}
                  showWhatsApp
                  showArrow
                >
                  {d.programme.ctaLabel}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-6">
              <h3
                data-reveal
                className="mb-5 font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]"
              >
                {d.programme.listHeading}
              </h3>

              <ul role="list" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {d.programme.items.map((item, idx) => (
                  <li
                    key={item.title}
                    data-reveal
                    className="luxury-card rounded-[var(--radius-md)] p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <IconGoldCheck className="h-5 w-5 shrink-0" />
                      <span className="micro-index text-[var(--accent-text)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-3 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                      <strong className="font-heading-editorial font-semibold text-[var(--text)]">
                        {item.title}
                      </strong>{" "}
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* 02. Choose Your Strong 8K Panel Credit Package */}
      <Section id="reseller-packages">
        <Container>
          <SectionHeader
            index={d.creditPackages.index}
            title={d.creditPackages.heading}
          />

          <div
            data-reveal
            className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2"
          >
            {d.creditPackages.paragraphs.map((p) => (
              <p
                key={p}
                className="text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
              >
                {p}
              </p>
            ))}
          </div>

          <div
            data-reveal
            className="mt-10 flex items-center justify-between border-b border-[var(--border)] pb-3"
          >
            <h3 className="font-heading-editorial text-lg font-semibold text-[var(--text)]">
              {d.creditPackages.subheading}
            </h3>
            <span className="micro-index font-semibold text-[var(--accent-text)]">
              CREDIT PACKAGES
            </span>
          </div>

          {/* 4-Column Credit Package Cards */}
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {d.creditPackages.packages.map((pkg, idx) => (
              <article
                key={pkg.credits}
                data-reveal
                className={[
                  "group relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-md)] p-6 transition-[transform,border-color,box-shadow] duration-[var(--duration-base)] hover:-translate-y-[5px]",
                  pkg.featured
                    ? "border-2 border-[var(--gold-500)] bg-[var(--surface-2)] shadow-[var(--shadow-panel)]"
                    : "luxury-card",
                ].join(" ")}
              >
                {pkg.featured && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{ background: "var(--gold-soft-glow)" }}
                  />
                )}

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="micro-index text-[var(--accent-text)]">
                      PACKAGE {String(idx + 1).padStart(2, "0")}
                    </span>
                    {pkg.featured ? (
                      <span className="micro-index btn-gold-metallic rounded-full px-2.5 py-0.5 text-[9.5px] font-bold">
                        MAX VOLUME
                      </span>
                    ) : (
                      <span className="gold-sphere-3d h-2 w-2" />
                    )}
                  </div>

                  <h4
                    className={[
                      "mt-4 font-display-editorial text-3xl font-semibold",
                      pkg.featured
                        ? "text-gold-metallic"
                        : "text-[var(--text)]",
                    ].join(" ")}
                  >
                    {pkg.credits}
                  </h4>

                  <p className="mt-2 text-[length:var(--text-sm)] text-[var(--text-2)]">
                    <strong className="font-semibold text-[var(--text)]">
                      {d.creditPackages.headers.suitedFor}:
                    </strong>{" "}
                    {pkg.suitedFor}
                  </p>
                </div>

                <div className="relative z-10 mt-6 pt-3">
                  <Button
                    variant={pkg.featured ? "primary" : "secondary"}
                    href={pkg.href}
                    fullWidth
                    showWhatsApp
                    showArrow
                    className="!text-[13px] whitespace-nowrap"
                  >
                    {pkg.actionLabel}
                  </Button>
                </div>
              </article>
            ))}
          </div>

          {/* Credit System + Unused Credits 7/5 Split */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
            <div
              data-reveal
              className="luxury-card rounded-[var(--radius-md)] p-6 sm:p-8 lg:col-span-7"
            >
              <div className="flex items-center gap-3">
                <IconResellerPanel className="h-11 w-11 shrink-0" />
                <h3 className="font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
                  {d.creditPackages.creditSystem.heading}
                </h3>
              </div>

              <div className="mt-4 space-y-3">
                {d.creditPackages.creditSystem.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]"
                  >
                    {p}
                  </p>
                ))}
              </div>

              <p className="mt-5 font-heading-editorial text-sm font-semibold text-[var(--text)]">
                {d.creditPackages.creditSystem.listHeading}
              </p>

              <ol className="mt-3 space-y-2.5" role="list">
                {d.creditPackages.creditSystem.steps.map((s, idx) => (
                  <li
                    key={s.title}
                    className="flex items-start gap-3 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]"
                  >
                    <span className="micro-index mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] text-[11px] font-bold text-[var(--accent-text)]">
                      {idx + 1}
                    </span>
                    <span>
                      <strong className="font-semibold text-[var(--text)]">
                        {s.title}
                      </strong>{" "}
                      {s.detail}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <aside
              data-reveal
              className="rounded-[var(--radius-md)] border border-[var(--gold-500)]/65 bg-[var(--surface-2)] p-6 shadow-[var(--shadow-panel)] sm:p-8 lg:col-span-5"
            >
              <h3 className="font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
                {d.creditPackages.unusedCredits.heading}
              </h3>

              <div className="mt-4 space-y-3">
                {d.creditPackages.unusedCredits.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]"
                  >
                    {p}
                  </p>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  variant="primary"
                  href={d.creditPackages.unusedCredits.primaryHref}
                  showWhatsApp
                  showArrow
                >
                  {d.creditPackages.unusedCredits.primaryLabel}
                </Button>
                <Button
                  variant="secondary"
                  href={d.creditPackages.unusedCredits.secondaryHref}
                >
                  {d.creditPackages.unusedCredits.secondaryLabel}
                </Button>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {/* 03. Why Choose Our Strong 8K IPTV Reseller Panel? */}
      <Section id="why-reseller">
        <Container>
          <SectionHeader index={d.whyChoose.index} title={d.whyChoose.heading} />

          <div
            data-reveal
            className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2"
          >
            {d.whyChoose.paragraphs.map((p) => (
              <p
                key={p}
                className="text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
              >
                {p}
              </p>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {d.whyChoose.items.map((item, idx) => (
              <FeatureBlock
                key={item.id}
                indexLabel={`0${idx + 1} · PANEL`}
                title={item.title}
                description={item.description}
                icon={WHY_CHOOSE_ICONS[item.id]}
              />
            ))}
          </div>

          <div data-reveal className="mt-8 flex justify-center">
            <Button variant="primary" href={d.whyChoose.ctaHref} showArrow>
              {d.whyChoose.ctaLabel}
            </Button>
          </div>
        </Container>
      </Section>

      {/* 04. What Do You Need to Become a Strong 8K Reseller? */}
      <Section id="reseller-requirements">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
            <div className="space-y-5 lg:sticky lg:top-24 lg:col-span-5">
              <SectionHeader
                index={d.requirements.index}
                title={d.requirements.heading}
              />

              {d.requirements.paragraphs.map((p) => (
                <p
                  key={p}
                  data-reveal
                  className="text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
                >
                  {p}
                </p>
              ))}

              <p
                data-reveal
                className="text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]"
              >
                {d.requirements.closingParagraph}
              </p>

              <div data-reveal className="pt-1">
                <Button
                  variant="primary"
                  href={d.requirements.ctaHref}
                  showWhatsApp
                  showArrow
                >
                  {d.requirements.ctaLabel}
                </Button>
              </div>
            </div>

            <div
              data-reveal
              className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-1)] shadow-[var(--shadow-panel)] lg:col-span-7"
            >
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]">
                      <th
                        scope="col"
                        className="micro-index w-2/5 px-5 py-4 font-semibold text-[var(--accent-text)]"
                      >
                        {d.requirements.headers.requirement}
                      </th>
                      <th
                        scope="col"
                        className="micro-index px-5 py-4 font-semibold text-[var(--accent-text)]"
                      >
                        {d.requirements.headers.whyItMatters}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)] bg-[var(--bg)]">
                    {d.requirements.rows.map((row) => (
                      <tr
                        key={row.requirement}
                        className="transition-colors hover:bg-[var(--surface-2)]/70"
                      >
                        <th
                          scope="row"
                          className="px-5 py-4 font-heading-editorial text-[length:var(--text-sm)] font-semibold text-[var(--text)]"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <IconGoldCheck className="h-[18px] w-[18px] shrink-0" />
                            <span>{row.requirement}</span>
                          </span>
                        </th>
                        <td className="px-5 py-4 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                          {row.whyItMatters}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 05. How to Buy a Strong 8K Panel and Get Started */}
      <Section id="how-to-buy-panel">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              index={d.howToBuy.index}
              title={d.howToBuy.heading}
              description={d.howToBuy.intro}
            />

            <div
              data-reveal
              className="flex shrink-0 flex-wrap items-center gap-3"
            >
              <Button
                variant="primary"
                href={d.howToBuy.primaryHref}
                showWhatsApp
                showArrow
              >
                {d.howToBuy.primaryLabel}
              </Button>
              <Button variant="secondary" href={d.howToBuy.secondaryHref}>
                {d.howToBuy.secondaryLabel}
              </Button>
            </div>
          </div>

          <ol
            role="list"
            className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3"
          >
            {d.howToBuy.steps.map((step) => (
              <li
                key={step.number}
                data-reveal
                className="luxury-card flex flex-col justify-between rounded-[var(--radius-md)] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="micro-index rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-1 text-[10px] font-bold text-[var(--accent-text)]">
                      RESELLER SETUP
                    </span>
                    <span className="font-display-editorial tabular-figures text-gold-metallic text-3xl font-semibold">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* 06. Strong 8K Reseller Panel Features for Easier Business Management */}
      <Section id="panel-features">
        <Container>
          <SectionHeader
            index={d.panelFeatures.index}
            title={d.panelFeatures.heading}
            description={d.panelFeatures.intro}
            align="split"
          />

          <p
            data-reveal
            className="mt-8 font-heading-editorial text-base font-semibold text-[var(--text)]"
          >
            {d.panelFeatures.subheading}
          </p>

          <div
            data-reveal
            className="mt-4 overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-1)] shadow-[var(--shadow-panel)]"
          >
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]">
                    <th
                      scope="col"
                      className="micro-index w-2/5 px-5 py-4 font-semibold text-[var(--accent-text)] sm:px-6"
                    >
                      {d.panelFeatures.headers.feature}
                    </th>
                    <th
                      scope="col"
                      className="micro-index px-5 py-4 font-semibold text-[var(--accent-text)] sm:px-6"
                    >
                      {d.panelFeatures.headers.howItHelps}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)] bg-[var(--bg)]">
                  {d.panelFeatures.rows.map((row) => (
                    <tr
                      key={row.feature}
                      className="transition-colors hover:bg-[var(--surface-2)]/70"
                    >
                      <th
                        scope="row"
                        className="px-5 py-4 font-heading-editorial text-[length:var(--text-sm)] font-semibold text-[var(--text)] sm:px-6"
                      >
                        {row.feature}
                      </th>
                      <td className="px-5 py-4 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)] sm:px-6">
                        {row.howItHelps}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p
            data-reveal
            className="mt-4 text-[length:var(--text-sm)] text-[var(--text-2)]"
          >
            {d.panelFeatures.closingNote}
          </p>
        </Container>
      </Section>

      {/* 07. Grow Your Business with the Strong 8K IPTV Reseller Programme */}
      <Section id="grow-business">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
            <div className="space-y-5 lg:col-span-6">
              <SectionHeader
                index={d.growBusiness.index}
                title={d.growBusiness.heading}
              />
              {d.growBusiness.paragraphs.map((p) => (
                <p
                  key={p}
                  data-reveal
                  className="max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
                >
                  {p}
                </p>
              ))}
              <p
                data-reveal
                className="text-[length:var(--text-sm)] text-[var(--text-2)]"
              >
                {d.growBusiness.closingNote}
              </p>
              <div data-reveal className="pt-1">
                <Button
                  variant="primary"
                  href={d.growBusiness.ctaHref}
                  showWhatsApp
                  showArrow
                >
                  {d.growBusiness.ctaLabel}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-4">
              <h3
                data-reveal
                className="mb-5 font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]"
              >
                {d.growBusiness.listHeading}
              </h3>
              <ul role="list" className="space-y-3.5">
                {d.growBusiness.opportunities.map((opp, idx) => (
                  <li
                    key={opp.title}
                    data-reveal
                    className="luxury-card flex items-start gap-4 rounded-[var(--radius-md)] p-5"
                  >
                    <span className="font-display-editorial tabular-figures text-gold-metallic text-xl font-semibold">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                      <strong className="font-heading-editorial font-semibold text-[var(--text)]">
                        {opp.title}
                      </strong>{" "}
                      {opp.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* 08. Reseller Support Team */}
      <Section id="reseller-support">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
            <div className="space-y-5 lg:col-span-5">
              <SectionHeader
                index={d.supportTeam.index}
                title={d.supportTeam.heading}
              />
              <p
                data-reveal
                className="text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
              >
                {d.supportTeam.intro}
              </p>
              <p
                data-reveal
                className="text-[length:var(--text-sm)] text-[var(--text-2)]"
              >
                {d.supportTeam.closingNote}
              </p>
              <div data-reveal className="flex items-center gap-4 pt-1">
                <IconSupport className="h-12 w-12 shrink-0" />
                <Button
                  variant="primary"
                  href={d.supportTeam.ctaHref}
                  showWhatsApp
                  showArrow
                >
                  {d.supportTeam.ctaLabel}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-6">
              <h3
                data-reveal
                className="mb-5 font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]"
              >
                {d.supportTeam.listHeading}
              </h3>
              <ul role="list" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {d.supportTeam.items.map((item, idx) => (
                  <li
                    key={item.title}
                    data-reveal
                    className="luxury-card rounded-[var(--radius-md)] p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <IconGoldCheck className="h-5 w-5 shrink-0" />
                      <span className="micro-index text-[var(--accent-text)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-3 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                      <strong className="font-heading-editorial font-semibold text-[var(--text)]">
                        {item.title}
                      </strong>{" "}
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* 09. Practical Tips to Manage Your Strong8K Reseller Business */}
      <Section id="reseller-tips">
        <Container>
          <SectionHeader
            index={d.practicalTips.index}
            title={d.practicalTips.heading}
            description={d.practicalTips.intro}
            align="split"
          />

          <div
            data-reveal
            className="mt-10 overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-1)] shadow-[var(--shadow-panel)] lg:mt-12"
          >
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]">
                    <th
                      scope="col"
                      className="micro-index w-2/5 px-5 py-4 font-semibold text-[var(--accent-text)] sm:px-6"
                    >
                      {d.practicalTips.headers.practice}
                    </th>
                    <th
                      scope="col"
                      className="micro-index px-5 py-4 font-semibold text-[var(--accent-text)] sm:px-6"
                    >
                      {d.practicalTips.headers.importance}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)] bg-[var(--bg)]">
                  {d.practicalTips.rows.map((row, idx) => (
                    <tr
                      key={row.practice}
                      className="transition-colors hover:bg-[var(--surface-2)]/70"
                    >
                      <th
                        scope="row"
                        className="px-5 py-4 font-heading-editorial text-[length:var(--text-sm)] font-semibold text-[var(--text)] sm:px-6"
                      >
                        <span className="inline-flex items-center gap-3">
                          <span className="micro-index text-[11px] font-semibold text-[var(--accent-text)]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span>{row.practice}</span>
                        </span>
                      </th>
                      <td className="px-5 py-4 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)] sm:px-6">
                        {row.importance}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p
            data-reveal
            className="mt-4 text-[length:var(--text-sm)] text-[var(--text-2)]"
          >
            {d.practicalTips.closingNote}
          </p>
        </Container>
      </Section>

      {/* 10. Frequently Asked Questions */}
      <Section id="reseller-faq">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
            <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              <SectionHeader index={d.faq.index} title={d.faq.heading} />
              <div data-reveal className="pt-1">
                <Button variant="text" href="#reseller-packages" showArrow>
                  View Reseller Packages
                </Button>
              </div>
            </div>

            <div data-reveal className="lg:col-span-8 lg:pl-6">
              <Accordion items={d.faq.items} defaultOpenId="reseller-faq-1" />
            </div>
          </div>
        </Container>
      </Section>

      {/* 11. Closing CTA */}
      <Section id="reseller-closing" className="overflow-hidden">
        <Container>
          <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--gold-500)]/65 bg-[var(--surface-2)] p-7 shadow-[var(--shadow-panel)] sm:p-10 lg:p-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: "var(--gold-soft-glow)" }}
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <SectionHeader
                  index={d.closingCta.index}
                  title={d.closingCta.heading}
                />

                {d.closingCta.paragraphs.map((p) => (
                  <p
                    key={p}
                    data-reveal
                    className="max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
                  >
                    {p}
                  </p>
                ))}

                <div
                  data-reveal
                  className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap"
                >
                  <Button
                    variant="primary"
                    href={d.closingCta.primaryHref}
                    showWhatsApp
                    showArrow
                  >
                    {d.closingCta.primaryLabel}
                  </Button>
                  <Button
                    variant="secondary"
                    href={d.closingCta.secondaryHref}
                    showWhatsApp
                    showArrow
                  >
                    {d.closingCta.secondaryLabel}
                  </Button>
                </div>
              </div>

              <div
                data-reveal
                className="flex items-center justify-center lg:col-span-5"
              >
                <Image
                  src={BRAND_ASSETS.closingGraphicWebp}
                  alt="Strong 8K IPTV — Live TV, Sports, Movies and Series"
                  width={BRAND_ASSETS.logoDimensions.closingGraphic.width}
                  height={BRAND_ASSETS.logoDimensions.closingGraphic.height}
                  sizes="(max-width: 1024px) 85vw, 330px"
                  className="mx-auto h-auto w-full max-w-[330px] object-contain drop-shadow-[0_20px_40px_rgba(175,104,25,0.22)]"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
