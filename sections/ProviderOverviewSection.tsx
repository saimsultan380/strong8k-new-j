import React from "react";
import { SITE_CONTENT } from "@/lib/content";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { IconGoldCheck } from "@/components/CustomIcons";

/**
 * Section 02 — Provider Value Proposition (content.md lines 27–40).
 * 5 / 7 Asymmetric Split with tactile metallic-gold check cards.
 */
export function ProviderOverviewSection() {
  const data = SITE_CONTENT.providerOverview;

  return (
    <Section id="overview" topDivider>
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-[var(--grid-gap)]">
          {/* Left 5 Columns */}
          <div className="space-y-6 lg:col-span-5">
            <SectionHeader index={data.index} title={data.heading} />

            <p
              data-reveal
              className="max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
            >
              {data.paragraph}
            </p>

            <p
              data-reveal
              className="font-heading-editorial text-base font-semibold text-[var(--text)]"
            >
              {data.closingLine}
            </p>

            <div data-reveal className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                variant="primary"
                href={data.contactCta.href}
                isPlaceholder={data.contactCta.isPlaceholder}
                showArrow
              >
                {data.contactCta.label}
              </Button>
              <Button
                variant="secondary"
                href={data.whatsappCta.href}
                showWhatsApp
                showArrow
              >
                {data.whatsappCta.label}
              </Button>
            </div>
          </div>

          {/* Right 7 Columns — 5 Luxury Tactile Cards */}
          <div className="lg:col-span-7 lg:pl-8">
            <ul role="list" className="space-y-3.5">
              {data.bullets.map((bullet, idx) => (
                <li
                  key={bullet}
                  data-reveal
                  className="luxury-card group flex items-center justify-between gap-4 rounded-[var(--radius-md)] px-5 py-4 sm:px-6 sm:py-5"
                >
                  <div className="flex items-center gap-4">
                    <IconGoldCheck className="h-6 w-6 shrink-0" />
                    <span className="font-heading-editorial text-base font-semibold text-[var(--text)] sm:text-lg">
                      {bullet}
                    </span>
                  </div>
                  <span className="font-display-editorial tabular-figures text-xl font-semibold text-gold-metallic sm:text-2xl">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
