import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { INSTALLATION_CONTENT } from "@/lib/installation-content";
import { BRAND_ASSETS } from "@/lib/tokens";
import { WHATSAPP_LINKS } from "@/lib/whatsapp";
import { Accordion } from "@/components/Accordion";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { DeviceSetupShowcase } from "@/components/DeviceSetupShowcase";
import { DeviceRow } from "@/components/DeviceRow";
import { DownloaderCodesTable } from "@/components/DownloaderCodesTable";
import { Motif8K } from "@/components/Motif8K";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import {
  IconEasySetup,
  IconFirestick,
  IconGoldCheck,
  IconSupport,
} from "@/components/CustomIcons";

export const metadata: Metadata = {
  title: INSTALLATION_CONTENT.seo.title,
  description: INSTALLATION_CONTENT.seo.description,
  alternates: {
    canonical: INSTALLATION_CONTENT.seo.canonical,
  },
  openGraph: {
    type: "article",
    locale: "en_GB",
    url: INSTALLATION_CONTENT.seo.canonical,
    siteName: "Strong 8K IPTV",
    title: INSTALLATION_CONTENT.seo.title,
    description: INSTALLATION_CONTENT.seo.description,
    images: [
      {
        url: BRAND_ASSETS.ogImagePng,
        width: BRAND_ASSETS.logoDimensions.og.width,
        height: BRAND_ASSETS.logoDimensions.og.height,
        alt: INSTALLATION_CONTENT.seo.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: INSTALLATION_CONTENT.seo.title,
    description: INSTALLATION_CONTENT.seo.description,
    images: [BRAND_ASSETS.ogImagePng],
  },
};

export default function InstallationGuidePage() {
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
        name: INSTALLATION_CONTENT.hero.h1,
        item: INSTALLATION_CONTENT.seo.canonical,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: INSTALLATION_CONTENT.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const d = INSTALLATION_CONTENT;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbJsonLd, faqJsonLd]),
        }}
      />

      {/* 00. Installation Guide Hero (mirrors Homepage Hero polish) */}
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
              Strong <span className="text-gold-metallic">8K</span> IPTV
              Installation Guide: Set Up Your{" "}
              <span className="text-gold-metallic">8K IPTV</span> on Any Device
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
                  href="#downloader-codes"
                  showArrow
                  className="!min-h-[44px] !px-2.5 !py-2.5 !text-[11px] sm:!min-h-[48px] sm:!px-5 sm:!py-3 sm:!text-[13.5px] whitespace-nowrap"
                >
                  View Downloader Codes
                </Button>
                <Button
                  variant="secondary"
                  href={WHATSAPP_LINKS.freeTrial}
                  showWhatsApp
                  className="!min-h-[44px] !px-2.5 !py-2.5 !text-[11px] sm:!min-h-[48px] sm:!px-5 sm:!py-3 sm:!text-[13.5px] whitespace-nowrap"
                >
                  24-Hour Free Trial
                </Button>
              </div>
            </div>

            <div className="relative flex w-full items-center justify-center lg:col-span-6">
              <Image
                src={BRAND_ASSETS.devicesGraphicWebp}
                alt="Strong 8K IPTV compatible devices — Smart TV, Firestick, Android, Apple, and Desktop"
                width={BRAND_ASSETS.logoDimensions.devicesGraphic.width}
                height={BRAND_ASSETS.logoDimensions.devicesGraphic.height}
                priority
                sizes="(max-width: 1024px) 95vw, 560px"
                className="mx-auto block h-auto w-full max-w-[560px] object-contain drop-shadow-[0_24px_48px_rgba(175,104,25,0.20)]"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 01. What You Need Before Installing */}
      <Section id="before-installing">
        <Container>
          <SectionHeader
            index={d.beforeInstalling.index}
            title={d.beforeInstalling.heading}
            description={d.beforeInstalling.intro}
            align="split"
          />

          <ul
            role="list"
            className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3"
          >
            {d.beforeInstalling.items.map((item, idx) => (
              <li
                key={item.title}
                data-reveal
                className="luxury-card rounded-[var(--radius-md)] p-5 sm:p-6"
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
            className="mt-6 flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--gold-500)]/65 bg-[var(--surface-2)] p-5 shadow-[var(--shadow-card)]"
          >
            <span
              aria-hidden="true"
              className="gold-sphere-3d mt-1.5 h-2.5 w-2.5 shrink-0"
            />
            <p className="text-[length:var(--text-sm)] leading-relaxed font-medium text-[var(--text)]">
              {d.beforeInstalling.importantNote}
            </p>
          </div>
        </Container>
      </Section>

      {/* 02. Strong 8K App Download (compact vertical spacing) */}
      <Section id="app-download" className="!py-4 sm:!py-6">
        <Container>
          <div className="luxury-card rounded-[var(--radius-lg)] p-6 sm:p-8">
            <SectionHeader
              index={d.appDownload.index}
              title={d.appDownload.heading}
            />
            <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
              {d.appDownload.paragraphs.map((p) => (
                <p
                  key={p}
                  data-reveal
                  className="text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 03. Strong 8K Downloader Codes */}
      <Section id="downloader-codes">
        <Container>
          <SectionHeader
            index={d.downloaderCodes.index}
            title={d.downloaderCodes.heading}
            description={d.downloaderCodes.intro}
            align="split"
          />

          <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
            {/* Left 7 Columns — Interactive Copy Table */}
            <div data-reveal className="lg:col-span-7">
              <DownloaderCodesTable />
            </div>

            {/* Right 5 Columns — How to Use a Downloader Code + Note */}
            <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
              <div
                data-reveal
                className="luxury-card rounded-[var(--radius-md)] p-6 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <IconEasySetup className="h-11 w-11 shrink-0" />
                  <h3 className="font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
                    {d.downloaderCodes.howToHeading}
                  </h3>
                </div>

                <ol className="mt-5 space-y-3" role="list">
                  {d.downloaderCodes.howToSteps.map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]"
                    >
                      <span className="micro-index mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] text-[11px] font-bold text-[var(--accent-text)]">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div
                data-reveal
                className="rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-2)] p-5 text-[length:var(--text-xs)] leading-relaxed text-[var(--text-2)]"
              >
                {d.downloaderCodes.note}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 04. Firestick & Fire TV 6-Step Setup */}
      <Section id="firestick-guide">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              index={d.firestickGuide.index}
              title={d.firestickGuide.heading}
              description={d.firestickGuide.intro}
            />
            <div data-reveal className="shrink-0">
              <IconFirestick className="h-14 w-14" />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {d.firestickGuide.steps.map((step) => (
              <article
                key={step.number}
                data-reveal
                className="luxury-card flex flex-col justify-between rounded-[var(--radius-md)] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="micro-index rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-1 text-[10px] font-bold text-[var(--accent-text)]">
                      FIRESTICK SETUP
                    </span>
                    <span className="font-display-editorial tabular-figures text-gold-metallic text-3xl font-semibold">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-4 font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
                    {step.title}
                  </h3>

                  {"bullets" in step && step.bullets && (
                    <ul className="mt-3 space-y-2" role="list">
                      {step.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]"
                        >
                          <IconGoldCheck className="mt-1 h-4 w-4 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {"paragraphs" in step && step.paragraphs && (
                    <div className="mt-3 space-y-2.5">
                      {step.paragraphs.map((p) => (
                        <p
                          key={p}
                          className="text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]"
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* 05. Other Compatible Devices (Interactive Sliding Card on Desktop & Mobile) */}
      <Section id="device-guides">
        <Container>
          <SectionHeader
            index={d.otherDevices.index}
            title={d.otherDevices.heading}
          />

          <div data-reveal className="mt-8 lg:mt-10">
            <DeviceSetupShowcase />
          </div>
        </Container>
      </Section>

      {/* 06. Best IPTV Players Matrix */}
      <Section id="compatible-players">
        <Container>
          <SectionHeader
            index={d.playersMatrix.index}
            title={d.playersMatrix.heading}
            description={d.playersMatrix.intro}
            align="split"
          />

          <div
            data-reveal
            className="mt-10 overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-1)] shadow-[var(--shadow-panel)] lg:mt-12"
          >
            <div className="hidden border-b border-[var(--border)] bg-[var(--surface-2)] px-4 py-3.5 md:grid md:grid-cols-12 md:gap-6">
              <div className="micro-index pl-10 font-semibold text-[var(--accent-text)] md:col-span-4">
                {d.playersMatrix.headers.platform}
              </div>
              <div className="micro-index font-semibold text-[var(--accent-text)] md:col-span-8">
                {d.playersMatrix.headers.players}
              </div>
            </div>

            <div className="px-4 sm:px-2">
              {d.playersMatrix.rows.map((row, idx) => (
                <DeviceRow
                  key={row.platform}
                  indexLabel={String(idx + 1).padStart(2, "0")}
                  platform={row.platform}
                  details={row.players}
                  mode="ledger"
                  isNote={"isNote" in row ? row.isNote : false}
                />
              ))}
            </div>
          </div>

          <p
            data-reveal
            className="mt-5 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-2)] px-5 py-4 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]"
          >
            {d.playersMatrix.closingNote}
          </p>
        </Container>
      </Section>

      {/* 07. Troubleshooting 8 Common Problems */}
      <Section id="troubleshooting">
        <Container>
          <SectionHeader
            index={d.troubleshooting.index}
            title={d.troubleshooting.heading}
            description={d.troubleshooting.intro}
            align="split"
          />

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-12">
            {d.troubleshooting.items.map((item) => (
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
        </Container>
      </Section>

      {/* 08. 24/7 Installation Support Band */}
      <Section id="installation-support">
        <Container>
          <div
            data-reveal
            className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--gold-500)]/65 bg-[var(--surface-2)] p-7 shadow-[var(--shadow-panel)] sm:p-10 lg:p-12"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: "var(--gold-soft-glow)" }}
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <SectionHeader
                  index={d.supportBand.index}
                  title={d.supportBand.heading}
                />
                {d.supportBand.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
                  >
                    {p}
                  </p>
                ))}
              </div>

              <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
                <IconSupport className="h-14 w-14" />
                <Button
                  variant="primary"
                  href={d.supportBand.ctaHref}
                  showWhatsApp
                  showArrow
                >
                  {d.supportBand.ctaLabel}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 09. Installation FAQs */}
      <Section id="installation-faq">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
            <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
              <SectionHeader index={d.faq.index} title={d.faq.heading} />
              <div data-reveal className="pt-1">
                <Button variant="text" href="/#pricing" showArrow>
                  View 8K Subscription Plans
                </Button>
              </div>
            </div>

            <div data-reveal className="lg:col-span-8 lg:pl-6">
              <Accordion items={d.faq.items} defaultOpenId="install-faq-1" />
            </div>
          </div>
        </Container>
      </Section>

      {/* 10. Closing CTA */}
      <Section id="installation-cta" className="overflow-hidden">
        <Container>
          <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--gold-500)]/65 bg-[var(--surface-2)] p-7 shadow-[var(--shadow-panel)] sm:p-10 lg:p-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: "var(--gold-soft-glow)" }}
            />

            <div className="relative z-10 max-w-3xl space-y-5">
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

              <p
                data-reveal
                className="font-heading-editorial text-lg font-semibold text-[var(--text)]"
              >
                {d.closingCta.supportPrompt}
              </p>

              <div
                data-reveal
                className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap"
              >
                <Button
                  variant="primary"
                  href={d.closingCta.contactHref}
                  showWhatsApp
                  showArrow
                >
                  {d.closingCta.contactLabel}
                </Button>
                <Button
                  variant="secondary"
                  href={d.closingCta.exploreHref}
                  showArrow
                >
                  {d.closingCta.exploreLabel}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
