import React from "react";
import { SITE_CONTENT } from "@/lib/content";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { IconGoldCheck } from "@/components/CustomIcons";

/**
 * Section 03 — What Is Strong 8K IPTV & What's Included (content.md lines 102–131).
 */
export function WhatIsStrongSection() {
  const data = SITE_CONTENT.whatIsStrong;

  return (
    <Section id="how-it-works" topDivider>
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]">
          {/* Left 5 Columns — Sticky Narrative */}
          <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
            <SectionHeader index={data.index} title={data.heading} />

            {data.paragraphs.map((p) => (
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
              className="luxury-card relative overflow-hidden rounded-[var(--radius-md)] p-6"
            >
              <p className="font-heading-editorial text-lg font-semibold text-[var(--text)]">
                {data.closingQuestion}
              </p>
              <p className="mt-2 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                {data.closingPrompt}
              </p>
              <div className="mt-4">
                <Button variant="primary" href="#pricing" showArrow>
                  {SITE_CONTENT.hero.primaryCta.label}
                </Button>
              </div>
            </div>
          </div>

          {/* Right 7 Columns — 7-Row Specification Sheet */}
          <div className="lg:col-span-7 lg:pl-6">
            <div
              data-reveal
              className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-1)] shadow-[var(--shadow-panel)]"
            >
              <div className="border-b border-[var(--border)] bg-[var(--surface-2)] px-5 py-4 sm:px-6">
                <h3 className="font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
                  {data.subheading}
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]/60">
                      <th
                        scope="col"
                        className="micro-index w-2/5 px-5 py-3.5 font-semibold text-[var(--accent-text)] sm:px-6"
                      >
                        {data.tableHeaders.feature}
                      </th>
                      <th
                        scope="col"
                        className="micro-index px-5 py-3.5 font-semibold text-[var(--accent-text)] sm:px-6"
                      >
                        {data.tableHeaders.details}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    {data.rows.map((row) => (
                      <tr
                        key={row.feature}
                        className="transition-colors duration-[var(--duration-fast)] hover:bg-[var(--surface-2)]"
                      >
                        <th
                          scope="row"
                          className="align-top px-5 py-4 font-heading-editorial text-[length:var(--text-sm)] font-semibold text-[var(--text)] sm:px-6 sm:text-base"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <IconGoldCheck className="h-[18px] w-[18px] shrink-0" />
                            <span>{row.feature}</span>
                          </span>
                        </th>
                        <td className="align-top px-5 py-4 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)] sm:px-6">
                          {row.details}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
