import React from "react";
import Image from "next/image";
import { SITE_CONTENT } from "@/lib/content";
import { BRAND_ASSETS } from "@/lib/tokens";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Section 14 — Final Conversion Statement (content.md lines 326–331).
 * 12-Column Split inside an elevated metallic-gold card: verbatim copy & 3 CTAs
 * on the left (7 cols), and the Strong 8K 3D Live/Sports/Movies graphic on the right (5 cols).
 */
export function ClosingCtaSection() {
  const data = SITE_CONTENT.closingCta;

  return (
    <Section id="get-started" topDivider className="overflow-hidden">
      <Container className="relative z-10">
        <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--gold-500)]/65 bg-[var(--surface-2)] p-7 shadow-[var(--shadow-panel)] sm:p-10 lg:p-12">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: "var(--gold-soft-glow)" }}
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left 7 Columns — Verbatim Copy & CTAs */}
            <div className="space-y-6 lg:col-span-7">
              <SectionHeader index={data.index} title={data.heading} />

              <p
                data-reveal
                className="max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
              >
                {data.paragraph}
              </p>

              <p
                data-reveal
                className="font-heading-editorial text-lg font-semibold text-[var(--text)]"
              >
                {data.subline}
              </p>

              <div
                data-reveal
                className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap"
              >
                <Button variant="primary" href={data.plansCta.href} showArrow>
                  {data.plansCta.label}
                </Button>
                <Button
                  variant="secondary"
                  href={data.trialCta.href}
                  showWhatsApp
                >
                  {data.trialCta.label}
                </Button>
                <Button
                  variant="secondary"
                  href={data.contactCta.href}
                  showArrow
                >
                  {data.contactCta.label}
                </Button>
              </div>
            </div>

            {/* Right 5 Columns — Transparent Strong 8K 3D Media Hub Graphic */}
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
  );
}
