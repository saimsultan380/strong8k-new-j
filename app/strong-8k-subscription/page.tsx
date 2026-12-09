import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { SUBSCRIPTION_CONTENT } from "@/lib/subscription-content";
import { BRAND_ASSETS } from "@/lib/tokens";
import { Accordion } from "@/components/Accordion";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { FeatureBlock } from "@/components/FeatureBlock";
import { Motif8K } from "@/components/Motif8K";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { SubscriptionPlansShowcase } from "@/components/SubscriptionPlansShowcase";
import {
  IconEasySetup,
  IconFlexiblePlans,
  IconGoldCheck,
  IconLibrary,
  IconMultiDevice,
  IconStreamQuality,
  IconSupport,
  IconTrialClock,
} from "@/components/CustomIcons";

export const metadata: Metadata = {
  title: SUBSCRIPTION_CONTENT.seo.title,
  description: SUBSCRIPTION_CONTENT.seo.description,
  alternates: {
    canonical: SUBSCRIPTION_CONTENT.seo.canonical,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SUBSCRIPTION_CONTENT.seo.canonical,
    siteName: "Strong 8K IPTV",
    title: SUBSCRIPTION_CONTENT.seo.title,
    description: SUBSCRIPTION_CONTENT.seo.description,
    images: [
      {
        url: BRAND_ASSETS.ogImagePng,
        width: BRAND_ASSETS.logoDimensions.og.width,
        height: BRAND_ASSETS.logoDimensions.og.height,
        alt: SUBSCRIPTION_CONTENT.seo.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SUBSCRIPTION_CONTENT.seo.title,
    description: SUBSCRIPTION_CONTENT.seo.description,
    images: [BRAND_ASSETS.ogImagePng],
  },
};

const INCLUDED_ICONS: Record<string, React.ReactNode> = {
  "live-tv": <IconStreamQuality className="h-12 w-12" />,
  movies: <IconLibrary className="h-12 w-12" />,
  qualities: <IconStreamQuality className="h-12 w-12" />,
  devices: <IconMultiDevice className="h-12 w-12" />,
  guidance: <IconEasySetup className="h-12 w-12" />,
  assistance: <IconSupport className="h-12 w-12" />,
};

const STEP_ICONS = [
  <IconFlexiblePlans key="s1" className="h-12 w-12" />,
  <IconLibrary key="s2" className="h-12 w-12" />,
  <IconEasySetup key="s3" className="h-12 w-12" />,
  <IconStreamQuality key="s4" className="h-12 w-12" />,
];

export default function SubscriptionPlansPage() {
  const d = SUBSCRIPTION_CONTENT;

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
              Strong <span className="text-gold-metallic">8K</span>{" "}
              Subscription Plans UK - Choose the Best Strong{" "}
              <span className="text-gold-metallic">8K IPTV</span> Plans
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
                  showArrow
                  className="!min-h-[44px] !px-2.5 !py-2.5 !text-[11px] sm:!min-h-[48px] sm:!px-5 sm:!py-3 sm:!text-[13.5px] whitespace-nowrap"
                >
                  {d.hero.primaryCta.label}
                </Button>
                <Button
                  variant="secondary"
                  href={d.hero.secondaryCta.href}
                  showWhatsApp
                  className="!min-h-[44px] !px-2.5 !py-2.5 !text-[11px] sm:!min-h-[48px] sm:!px-5 sm:!py-3 sm:!text-[13.5px] whitespace-nowrap"
                >
                  {d.hero.secondaryCta.label}
                </Button>
              </div>
            </div>

            <div className="relative flex w-full items-center justify-center lg:col-span-6">
              <Image
                src={BRAND_ASSETS.heroGraphicWebp}
                alt="Strong 8K IPTV Subscription Plans — Live TV, Sports, Movies and Series"
                width={BRAND_ASSETS.logoDimensions.heroGraphic.width}
                height={BRAND_ASSETS.logoDimensions.heroGraphic.height}
                priority
                sizes="(max-width: 1024px) 92vw, 540px"
                className="mx-auto block h-auto w-full max-w-[540px] object-contain drop-shadow-[0_24px_48px_rgba(175,104,25,0.22)]"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 01. A Convenient Way to Enjoy 8K Strong IPTV in the UK */}
      <Section id="convenient-iptv">
        <Container>
          <div className="luxury-card rounded-[var(--radius-lg)] p-6 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <SectionHeader
                  index={d.convenientWay.index}
                  title={d.convenientWay.heading}
                />
                {d.convenientWay.paragraphs.map((p) => (
                  <p
                    key={p}
                    data-reveal
                    className="max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
                  >
                    {p}
                  </p>
                ))}
              </div>

              <div
                data-reveal
                className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end"
              >
                <IconFlexiblePlans className="h-14 w-14" />
                <Button
                  variant="primary"
                  href={d.convenientWay.ctaHref}
                  showArrow
                >
                  {d.convenientWay.ctaLabel}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 02. Explore Strong 8K IPTV Subscription Prices and Packages */}
      <Section id="subscription-packages">
        <Container>
          <SectionHeader
            index={d.packages.index}
            title={d.packages.heading}
            description={d.packages.intro}
            align="split"
          />

          <SubscriptionPlansShowcase />

          <div
            data-reveal
            className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap"
          >
            <Button
              variant="primary"
              href={d.packages.buyNowHref}
              showWhatsApp
              showArrow
            >
              {d.packages.buyNowLabel}
            </Button>
            <Button variant="secondary" href={d.packages.viewPricingHref}>
              {d.packages.viewPricingLabel}
            </Button>
          </div>
        </Container>
      </Section>

      {/* 03. Which Strong 8K Subscription Duration Suits Your Viewing Habits? */}
      <Section id="subscription-durations">
        <Container>
          <SectionHeader
            index={d.durations.index}
            title={d.durations.heading}
            description={d.durations.intro}
            align="split"
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-12">
            {d.durations.items.map((item) => (
              <article
                key={item.number}
                data-reveal
                className="luxury-card flex flex-col justify-between gap-4 rounded-[var(--radius-md)] p-6 sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="micro-index rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-1 text-[10px] font-bold text-[var(--accent-text)]">
                    DURATION {item.number}
                  </span>
                  <span className="font-display-editorial tabular-figures text-gold-metallic text-2xl font-semibold">
                    {item.number}
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* 04. Compare 8K IPTV UK Subscription Prices + 12-Month Spotlight */}
      <Section id="uk-price-table">
        <Container>
          <SectionHeader
            index={d.priceComparison.index}
            title={d.priceComparison.heading}
          />

          <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
            {/* Left 7 Columns — Price Table */}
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
                        className="micro-index px-5 py-4 font-semibold text-[var(--accent-text)]"
                      >
                        {d.priceComparison.headers.subscription}
                      </th>
                      <th
                        scope="col"
                        className="micro-index px-5 py-4 font-semibold text-[var(--accent-text)]"
                      >
                        {d.priceComparison.headers.price}
                      </th>
                      <th
                        scope="col"
                        className="micro-index px-5 py-4 font-semibold text-[var(--accent-text)]"
                      >
                        {d.priceComparison.headers.monthlyEquivalent}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)] bg-[var(--bg)]">
                    {d.priceComparison.rows.map((row) => {
                      const isFeatured = "featured" in row && row.featured;
                      return (
                        <tr
                          key={row.subscription}
                          className={[
                            "transition-colors duration-[var(--duration-fast)]",
                            isFeatured
                              ? "bg-[var(--surface-2)]"
                              : "hover:bg-[var(--surface-2)]/65",
                          ].join(" ")}
                        >
                          <th
                            scope="row"
                            className="px-5 py-4 font-heading-editorial text-[length:var(--text-sm)] font-semibold text-[var(--text)]"
                          >
                            <span className="inline-flex items-center gap-2.5">
                              {isFeatured && (
                                <span
                                  aria-hidden="true"
                                  className="gold-sphere-3d h-2.5 w-2.5"
                                />
                              )}
                              {row.subscription}
                            </span>
                          </th>
                          <td className="tabular-figures px-5 py-4 font-heading-editorial text-base font-semibold text-[var(--text)]">
                            {row.price}
                          </td>
                          <td
                            className={[
                              "tabular-figures px-5 py-4 text-[length:var(--text-sm)] font-semibold",
                              isFeatured
                                ? "text-[var(--accent-text)]"
                                : "text-[var(--text)]",
                            ].join(" ")}
                          >
                            {row.monthlyEquivalent}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right 5 Columns — 12-Month Spotlight */}
            <aside
              data-reveal
              className="relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-md)] border-2 border-[var(--gold-500)] bg-[var(--surface-2)] p-6 shadow-[var(--shadow-panel)] sm:p-7 lg:col-span-5"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ background: "var(--gold-soft-glow)" }}
              />

              <div className="relative z-10 space-y-3">
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] pb-4">
                  <div>
                    <span className="micro-index block text-[var(--text-2)]">
                      ANNUAL EQUIVALENT
                    </span>
                    <span className="font-display-editorial tabular-figures text-gold-metallic mt-1 block text-3xl font-semibold">
                      £4.17
                      <span className="text-base font-normal text-[var(--text-2)]">
                        /mo
                      </span>
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="micro-index block text-[var(--text-2)]">
                      SAVE
                    </span>
                    <span className="font-display-editorial tabular-figures text-gold-metallic mt-1 block text-3xl font-semibold">
                      £70
                    </span>
                  </div>
                </div>

                <h3 className="pt-2 font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
                  {d.priceComparison.yearlySpotlight.heading}
                </h3>

                {d.priceComparison.yearlySpotlight.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]"
                  >
                    {p}
                  </p>
                ))}
              </div>

              <div className="relative z-10 mt-6 pt-2">
                <Button
                  variant="primary"
                  href={d.priceComparison.yearlySpotlight.ctaHref}
                  fullWidth
                  showWhatsApp
                  showArrow
                  className="!text-xs sm:!text-[13px]"
                >
                  {d.priceComparison.yearlySpotlight.ctaLabel}
                </Button>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {/* 05. What You Get with a Strong 8K IPTV Subscription */}
      <Section id="what-you-get">
        <Container>
          <SectionHeader
            index={d.includedFeatures.index}
            title={d.includedFeatures.heading}
            description={d.includedFeatures.intro}
            align="split"
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {d.includedFeatures.items.map((item, idx) => (
              <FeatureBlock
                key={item.id}
                indexLabel={`0${idx + 1} · INCLUDED`}
                title={item.title}
                description={item.description}
                icon={INCLUDED_ICONS[item.id]}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* 06. From 8K Plan Selection to Streaming: How to Buy */}
      <Section id="how-to-buy">
        <Container>
          <SectionHeader
            index={d.buyingSteps.index}
            title={d.buyingSteps.heading}
            description={d.buyingSteps.intro}
            align="split"
          />

          <ol
            role="list"
            className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-[var(--grid-gap)]"
          >
            {d.buyingSteps.steps.map((step, idx) => (
              <li
                key={step.number}
                data-reveal
                className="luxury-card flex flex-col justify-between rounded-[var(--radius-md)] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    {STEP_ICONS[idx]}
                    <span className="font-display-editorial tabular-figures text-gold-metallic text-3xl font-semibold">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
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

      {/* 07. What Makes Our Strong 8K IPTV Subscription Worth Considering? */}
      <Section id="worth-considering">
        <Container>
          <SectionHeader
            index={d.worthConsidering.index}
            title={d.worthConsidering.heading}
            description={d.worthConsidering.intro}
            align="split"
          />

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {d.worthConsidering.items.map((item, idx) => (
              <article
                key={item.title}
                data-reveal
                className="luxury-card rounded-[var(--radius-md)] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <IconGoldCheck className="h-5 w-5 shrink-0" />
                  <span className="micro-index text-[var(--accent-text)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-4 font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* 08. Experience a 24-Hour Free Strong 8K Trial */}
      <Section id="subscription-free-trial" className="overflow-hidden">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
            <div className="space-y-6 lg:col-span-5">
              <SectionHeader
                index={d.freeTrial.index}
                title={d.freeTrial.heading}
              />

              <div
                data-reveal
                className="inline-flex items-center gap-3.5 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-3 shadow-[var(--shadow-card)]"
              >
                <IconTrialClock className="h-11 w-11 shrink-0" />
                <div>
                  <span className="micro-index block font-semibold text-[var(--accent-text)]">
                    24-HOUR ACCESS
                  </span>
                  <span className="text-xs font-medium text-[var(--text-2)]">
                    No Credit Card Required
                  </span>
                </div>
              </div>

              <p
                data-reveal
                className="max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
              >
                {d.freeTrial.intro}
              </p>

              <p
                data-reveal
                className="font-heading-editorial text-sm font-semibold text-[var(--text)]"
              >
                {d.freeTrial.closingLine}
              </p>

              <div data-reveal>
                <Button
                  variant="primary"
                  href={d.freeTrial.ctaHref}
                  showWhatsApp
                  showArrow
                >
                  {d.freeTrial.ctaLabel}
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pl-6">
              <h3
                data-reveal
                className="mb-5 font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]"
              >
                {d.freeTrial.listHeading}
              </h3>

              <ul role="list" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {d.freeTrial.items.map((item, idx) => (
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

      {/* 09. Frequently Asked Questions */}
      <Section id="subscription-faq">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
            <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              <SectionHeader index={d.faq.index} title={d.faq.heading} />
              <div data-reveal className="pt-1">
                <Button variant="text" href="#subscription-packages" showArrow>
                  View Subscription Plans
                </Button>
              </div>
            </div>

            <div data-reveal className="lg:col-span-8 lg:pl-6">
              <Accordion items={d.faq.items} defaultOpenId="sub-faq-1" />
            </div>
          </div>
        </Container>
      </Section>

      {/* 10. Closing CTA */}
      <Section id="subscription-closing" className="overflow-hidden">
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
