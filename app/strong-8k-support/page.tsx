import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { SUPPORT_CONTENT } from "@/lib/support-content";
import { BRAND_ASSETS } from "@/lib/tokens";
import { Accordion } from "@/components/Accordion";
import { Button } from "@/components/Button";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";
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
  IconResellerPanel,
  IconSupport,
  IconTrialClock,
} from "@/components/CustomIcons";

export const metadata: Metadata = {
  title: SUPPORT_CONTENT.seo.title,
  description: SUPPORT_CONTENT.seo.description,
  alternates: {
    canonical: SUPPORT_CONTENT.seo.canonical,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SUPPORT_CONTENT.seo.canonical,
    siteName: "Strong 8K IPTV",
    title: SUPPORT_CONTENT.seo.title,
    description: SUPPORT_CONTENT.seo.description,
    images: [
      {
        url: BRAND_ASSETS.ogImagePng,
        width: BRAND_ASSETS.logoDimensions.og.width,
        height: BRAND_ASSETS.logoDimensions.og.height,
        alt: SUPPORT_CONTENT.seo.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SUPPORT_CONTENT.seo.title,
    description: SUPPORT_CONTENT.seo.description,
    images: [BRAND_ASSETS.ogImagePng],
  },
};

const ENQUIRY_ICONS: Record<string, React.ReactNode> = {
  subscription: <IconFlexiblePlans className="h-12 w-12" />,
  download: <IconLibrary className="h-12 w-12" />,
  installation: <IconEasySetup className="h-12 w-12" />,
  trial: <IconTrialClock className="h-12 w-12" />,
  reseller: <IconResellerPanel className="h-12 w-12" />,
  technical: <IconSupport className="h-12 w-12" />,
};

export default function SupportContactPage() {
  const d = SUPPORT_CONTENT;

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
              Contact Strong <span className="text-gold-metallic">8K</span> IPTV
              for Subscription, Installation &amp; Strong{" "}
              <span className="text-gold-metallic">8K Trial</span> Support
            </h1>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-[var(--grid-gap)]">
            <div className="space-y-5 lg:col-span-6">
              {d.hero.paragraphs.map((p, index) => (
                <p
                  key={p}
                  className={
                    index === 0
                      ? "max-w-[var(--measure-body)] text-[length:var(--text-lead)] leading-relaxed text-[var(--text)]"
                      : index === d.hero.paragraphs.length - 1
                        ? "font-heading-editorial text-base font-semibold text-[var(--text)]"
                        : "max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
                  }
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
                  className="!min-h-[44px] !px-2 !py-2.5 !text-[10.5px] sm:!min-h-[48px] sm:!px-5 sm:!py-3 sm:!text-[13.5px] whitespace-nowrap"
                >
                  {d.hero.primaryCta.label}
                </Button>
                <Button
                  variant="secondary"
                  href={d.hero.secondaryCta.href}
                  showWhatsApp
                  className="!min-h-[44px] !px-2 !py-2.5 !text-[10.5px] sm:!min-h-[48px] sm:!px-5 sm:!py-3 sm:!text-[13.5px] whitespace-nowrap"
                >
                  {d.hero.secondaryCta.label}
                </Button>
              </div>
            </div>

            <div className="relative flex w-full items-center justify-center lg:col-span-6">
              <Image
                src={BRAND_ASSETS.heroGraphicWebp}
                alt="Contact Strong 8K IPTV Support — Subscription, Installation & 24-Hour Free Trial"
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

      {/* 01. One Place for All Your Strong 8K IPTV Enquiries */}
      <Section id="enquiry-areas">
        <Container>
          <SectionHeader
            index={d.enquiryAreas.index}
            title={d.enquiryAreas.heading}
            description={d.enquiryAreas.intro}
            align="split"
          />

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {d.enquiryAreas.items.map((item, idx) => (
              <FeatureBlock
                key={item.id}
                indexLabel={`0${idx + 1} · SUPPORT`}
                title={item.title}
                description={item.description}
                icon={ENQUIRY_ICONS[item.id]}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* 02. Request Your Strong 8K Free Trial for 24 Hours */}
      <Section id="request-trial" className="overflow-hidden">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
            <div className="space-y-5 lg:col-span-6">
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

              {d.freeTrial.paragraphs.map((p) => (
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
                className="text-[length:var(--text-sm)] font-semibold text-[var(--text)]"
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

            <div className="lg:col-span-6 lg:pl-6">
              <div
                data-reveal
                className="luxury-card rounded-[var(--radius-md)] p-6 sm:p-8"
              >
                <h3 className="font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
                  {d.freeTrial.listHeading}
                </h3>

                <ul className="mt-5 space-y-3" role="list">
                  {d.freeTrial.items.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[length:var(--text-sm)] leading-relaxed text-[var(--text)]"
                    >
                      <span className="micro-index mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] text-[11px] font-bold text-[var(--accent-text)]">
                        {idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 03. Device Compatibility & Installation Help */}
      <Section id="device-support">
        <Container>
          <SectionHeader
            index={d.deviceHelp.index}
            title={d.deviceHelp.heading}
            description={d.deviceHelp.intro}
            align="split"
          />

          <p
            data-reveal
            className="mt-8 font-heading-editorial text-base font-semibold text-[var(--text)]"
          >
            {d.deviceHelp.listHeading}
          </p>

          <ul
            role="list"
            className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {d.deviceHelp.items.map((item, idx) => (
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

          <div
            data-reveal
            className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-2)] p-5 sm:flex-row sm:items-center"
          >
            <p className="max-w-3xl text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
              {d.deviceHelp.note}
            </p>
            <Button
              variant="primary"
              href={d.deviceHelp.ctaHref}
              showArrow
              className="shrink-0 whitespace-nowrap"
            >
              {d.deviceHelp.ctaLabel}
            </Button>
          </div>
        </Container>
      </Section>

      {/* 04. Strong 8K IPTV Not Working? Check These Things First */}
      <Section id="checks-first">
        <Container>
          <SectionHeader
            index={d.checksFirst.index}
            title={d.checksFirst.heading}
            description={d.checksFirst.intro}
            align="split"
          />

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {d.checksFirst.items.map((item) => (
              <article
                key={item.title}
                data-reveal
                className="luxury-card rounded-[var(--radius-md)] p-6"
              >
                <h3 className="font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <p
            data-reveal
            className="mt-6 text-[length:var(--text-sm)] font-medium text-[var(--text)]"
          >
            {d.checksFirst.closingLine}
          </p>
        </Container>
      </Section>

      {/* 05. What Information Should You Provide Before Contacting Support? */}
      <Section id="support-info-table">
        <Container>
          <SectionHeader
            index={d.infoTable.index}
            title={d.infoTable.heading}
            description={d.infoTable.intro}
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
                      {d.infoTable.headers.enquiryType}
                    </th>
                    <th
                      scope="col"
                      className="micro-index px-5 py-4 font-semibold text-[var(--accent-text)] sm:px-6"
                    >
                      {d.infoTable.headers.info}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)] bg-[var(--bg)]">
                  {d.infoTable.rows.map((row, idx) => (
                    <tr
                      key={row.type}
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
                          <span>{row.type}</span>
                        </span>
                      </th>
                      <td className="px-5 py-4 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)] sm:px-6">
                        {row.info}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div
            data-reveal
            className="mt-5 flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--gold-500)]/65 bg-[var(--surface-2)] p-5 shadow-[var(--shadow-card)]"
          >
            <span
              aria-hidden="true"
              className="gold-sphere-3d mt-1.5 h-2.5 w-2.5 shrink-0"
            />
            <p className="text-[length:var(--text-sm)] leading-relaxed font-medium text-[var(--text)]">
              {d.infoTable.importantNote}
            </p>
          </div>
        </Container>
      </Section>

      {/* 06. Subscription, Renewal & Account Assistance + Reseller Panel Split */}
      <Section id="account-and-reseller">
        <Container>
          <div className="mb-8">
            <span className="micro-index font-semibold text-[var(--accent-text)]">
              {d.accountAndReseller.index} · ASSISTANCE ROUTES
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-[var(--grid-gap)]">
            {/* Left 6 Columns — Subscription & Account Assistance */}
            <article
              data-reveal
              className="luxury-card flex flex-col justify-between rounded-[var(--radius-md)] p-6 sm:p-8 lg:col-span-6"
            >
              <div>
                <h2 className="font-heading-editorial text-2xl font-semibold text-[var(--text)]">
                  {d.accountAndReseller.subscriptionAssistance.heading}
                </h2>
                <p className="mt-3 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                  {d.accountAndReseller.subscriptionAssistance.intro}
                </p>

                <p className="mt-5 font-heading-editorial text-sm font-semibold text-[var(--text)]">
                  {d.accountAndReseller.subscriptionAssistance.listHeading}
                </p>
                <ul className="mt-3 space-y-2.5" role="list">
                  {d.accountAndReseller.subscriptionAssistance.items.map(
                    (item) => (
                      <li
                        key={item.title}
                        className="flex items-start gap-2.5 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]"
                      >
                        <IconGoldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>
                          <strong className="font-semibold text-[var(--text)]">
                            {item.title}
                          </strong>{" "}
                          {item.detail}
                        </span>
                      </li>
                    )
                  )}
                </ul>

                <p className="mt-4 text-[length:var(--text-xs)] text-[var(--text-2)]">
                  {d.accountAndReseller.subscriptionAssistance.closingLine}
                </p>
              </div>

              <div className="mt-6 pt-2">
                <Button
                  variant="primary"
                  href={d.accountAndReseller.subscriptionAssistance.ctaHref}
                  showArrow
                >
                  {d.accountAndReseller.subscriptionAssistance.ctaLabel}
                </Button>
              </div>
            </article>

            {/* Right 6 Columns — Reseller Panel Enquiries */}
            <article
              data-reveal
              className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--gold-500)]/65 bg-[var(--surface-2)] p-6 shadow-[var(--shadow-panel)] sm:p-8 lg:col-span-6"
            >
              <div>
                <div className="mb-4">
                  <IconResellerPanel className="h-12 w-12" />
                </div>
                <h2 className="font-heading-editorial text-2xl font-semibold text-[var(--text)]">
                  {d.accountAndReseller.resellerEnquiry.heading}
                </h2>
                <p className="mt-3 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                  {d.accountAndReseller.resellerEnquiry.intro}
                </p>

                <p className="mt-5 font-heading-editorial text-sm font-semibold text-[var(--text)]">
                  {d.accountAndReseller.resellerEnquiry.listHeading}
                </p>
                <ul className="mt-3 space-y-2.5" role="list">
                  {d.accountAndReseller.resellerEnquiry.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[length:var(--text-sm)] leading-relaxed text-[var(--text)]"
                    >
                      <IconGoldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-[length:var(--text-xs)] text-[var(--text-2)]">
                  {d.accountAndReseller.resellerEnquiry.closingLine}
                </p>
              </div>

              <div className="mt-6 pt-2">
                <Button
                  variant="secondary"
                  href={d.accountAndReseller.resellerEnquiry.ctaHref}
                  showArrow
                >
                  {d.accountAndReseller.resellerEnquiry.ctaLabel}
                </Button>
              </div>
            </article>
          </div>
        </Container>
      </Section>

      {/* 07. Contact Strong 8K IPTV Support Directly + Enquiry Form */}
      <Section id="contact-form">
        <Container>
          <div className="mb-8">
            <span className="micro-index font-semibold text-[var(--accent-text)]">
              {d.directSupportAndForm.index} · DIRECT CONTACT
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
            {/* Left 5 Columns — Direct WhatsApp Card + Suggested Message */}
            <div data-reveal className="space-y-6 lg:col-span-5">
              <div className="rounded-[var(--radius-lg)] border border-[var(--gold-500)]/65 bg-[var(--surface-2)] p-6 shadow-[var(--shadow-panel)] sm:p-8">
                <div className="flex items-center gap-3.5">
                  <IconSupport className="h-12 w-12 shrink-0" />
                  <div>
                    <span className="micro-index block text-[10px] font-bold text-[var(--accent-text)]">
                      {d.directSupportAndForm.direct.whatsappLabel}
                    </span>
                    <h2 className="font-heading-editorial text-xl font-semibold text-[var(--text)]">
                      {d.directSupportAndForm.direct.heading}
                    </h2>
                  </div>
                </div>

                <p className="mt-4 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                  {d.directSupportAndForm.direct.intro}
                </p>

                <div className="mt-5 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg)] p-4">
                  <span className="micro-index block text-[10px] font-semibold text-[var(--accent-text)]">
                    {d.directSupportAndForm.direct.suggestedHeading}
                  </span>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-2)]">
                    {d.directSupportAndForm.direct.suggestedMessage}
                  </p>
                </div>

                <div className="mt-5">
                  <Button
                    variant="primary"
                    href={d.directSupportAndForm.direct.ctaHref}
                    fullWidth
                    showWhatsApp
                    showArrow
                  >
                    {d.directSupportAndForm.direct.ctaLabel}
                  </Button>
                </div>

                <p className="mt-3 text-center text-[length:var(--text-xs)] text-[var(--text-2)]">
                  {d.directSupportAndForm.direct.belowNote}
                </p>
              </div>
            </div>

            {/* Right 7 Columns — Interactive Contact Enquiry Form */}
            <div data-reveal className="lg:col-span-7">
              <ContactEnquiryForm />
            </div>
          </div>
        </Container>
      </Section>

      {/* 08. Find the Right Strong 8K IPTV Help Page */}
      <Section id="help-pages">
        <Container>
          <SectionHeader
            index={d.helpPages.index}
            title={d.helpPages.heading}
            description={d.helpPages.intro}
            align="split"
          />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {d.helpPages.cards.map((card, idx) => (
              <article
                key={card.title}
                data-reveal
                className="luxury-card flex flex-col justify-between rounded-[var(--radius-md)] p-6"
              >
                <div>
                  <span className="micro-index text-[var(--accent-text)]">
                    0{idx + 1} · PAGE
                  </span>
                  <h3 className="mt-3 font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <Button
                    variant="secondary"
                    href={card.href}
                    fullWidth
                    showArrow
                    className="!text-xs whitespace-nowrap"
                  >
                    {card.ctaLabel}
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* 09. Frequently Asked Questions */}
      <Section id="support-faq">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
            <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              <SectionHeader index={d.faq.index} title={d.faq.heading} />
              <div data-reveal className="pt-1">
                <Button variant="text" href="#contact-form" showArrow>
                  Send Us Your Enquiry
                </Button>
              </div>
            </div>

            <div data-reveal className="lg:col-span-8 lg:pl-6">
              <Accordion items={d.faq.items} defaultOpenId="support-faq-1" />
            </div>
          </div>
        </Container>
      </Section>

      {/* 10. Closing CTA */}
      <Section id="support-closing" className="overflow-hidden">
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
                  alt="Strong 8K IPTV Support — Live TV, Sports, Movies and Series"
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
