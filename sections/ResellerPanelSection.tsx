import React from "react";
import Image from "next/image";
import { SITE_CONTENT } from "@/lib/content";
import { BRAND_ASSETS } from "@/lib/tokens";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Section 12 — Strong 8K Reseller Panel (content.md lines 284–286).
 * 6 / 6 Editorial B2B Split pairing the verbatim reseller copy with the
 * uploaded Strong 8K Reseller Panel 3D metallic-gold graphic.
 */
export function ResellerPanelSection() {
  const data = SITE_CONTENT.resellerPanel;

  return (
    <Section id="reseller" topDivider>
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-[var(--grid-gap)]">
          {/* Left 6 Columns */}
          <div className="space-y-6 lg:col-span-6">
            <SectionHeader index={data.index} title={data.heading} />

            <p
              data-reveal
              className="max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
            >
              {data.paragraph}
            </p>

            <div data-reveal className="pt-2">
              <Button
                variant="primary"
                href={data.ctaHref}
                showWhatsApp
                showArrow
              >
                {data.ctaLine}
              </Button>
            </div>
          </div>

          {/* Right 6 Columns — Transparent Strong 8K Reseller Panel 3D Graphic */}
          <div
            data-reveal
            className="flex items-center justify-center lg:col-span-6 lg:pl-4"
          >
            <Image
              src={BRAND_ASSETS.resellerGraphicWebp}
              alt="Strong 8K IPTV Reseller Panel — manage customer subscriptions, orders, and client base"
              width={BRAND_ASSETS.logoDimensions.resellerGraphic.width}
              height={BRAND_ASSETS.logoDimensions.resellerGraphic.height}
              sizes="(max-width: 1024px) 90vw, 420px"
              className="mx-auto h-auto w-full max-w-[420px] object-contain drop-shadow-[0_20px_40px_rgba(175,104,25,0.22)]"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
