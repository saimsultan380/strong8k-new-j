import React from "react";
import { SITE_CONTENT } from "@/lib/content";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Motif8K } from "@/components/Motif8K";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { IconGoldCheck, IconTrialClock } from "@/components/CustomIcons";

/**
 * Section 08 — 24-Hour Free Trial (content.md lines 288–298).
 */
export function FreeTrialSection() {
  const data = SITE_CONTENT.freeTrial;

  return (
    <Section id="free-trial" topDivider className="overflow-hidden">
      <Motif8K
        variant="outline"
        className="absolute -bottom-10 -left-10 w-[340px] opacity-65 sm:w-[460px]"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
          {/* Left 5 Columns */}
          <div className="space-y-6 lg:col-span-5">
            <SectionHeader index={data.index} title={data.heading} />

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
              {data.intro}
            </p>

            <div data-reveal className="pt-1">
              <Button
                variant="primary"
                href={data.closingCtaHref}
                showArrow
              >
                {data.closingCtaLabel}
              </Button>
            </div>
          </div>

          {/* Right 7 Columns — 2x3 Deliverable Matrix */}
          <div className="lg:col-span-7 lg:pl-6">
            <h3
              data-reveal
              className="mb-5 font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]"
            >
              {data.listHeading}
            </h3>

            <ul
              role="list"
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {data.items.map((item, idx) => (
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
  );
}
