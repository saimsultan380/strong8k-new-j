import React from "react";
import { SITE_CONTENT } from "@/lib/content";
import { Accordion } from "@/components/Accordion";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Section 13 — Frequently Asked Questions (content.md lines 300–324).
 * 4 / 8 Sticky Header + Keyboard-Accessible 12-Item Accordion.
 */
export function FaqSection() {
  const data = SITE_CONTENT.faq;

  return (
    <Section id="faq" topDivider>
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
          {/* Left 4 Columns — Sticky Heading */}
          <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
            <SectionHeader index={data.index} title={data.heading} />
            <div data-reveal className="pt-1">
              <Button variant="text" href="#pricing" showArrow>
                {SITE_CONTENT.hero.primaryCta.label}
              </Button>
            </div>
          </div>

          {/* Right 8 Columns — 12 Verbatim Q&As */}
          <div data-reveal className="lg:col-span-8 lg:pl-6">
            <Accordion items={data.items} defaultOpenId="faq-1" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
