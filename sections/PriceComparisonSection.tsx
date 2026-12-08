import React from "react";
import { SITE_CONTENT } from "@/lib/content";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Section 07 — UK Price Comparison & 12-Month Value Ledger (content.md lines 133–159).
 */
export function PriceComparisonSection() {
  const data = SITE_CONTENT.priceComparison;

  return (
    <Section id="uk-comparison" topDivider>
      <Container>
        <SectionHeader
          index={data.index}
          title={data.heading}
          description={data.intro}
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12 lg:items-stretch lg:gap-[var(--grid-gap)]">
          {/* Left 8 Columns — Tabular UK Comparison Sheet */}
          <div
            data-reveal
            className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-1)] shadow-[var(--shadow-panel)] lg:col-span-8"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]">
                    <th
                      scope="col"
                      className="micro-index px-5 py-4 font-semibold text-[var(--accent-text)]"
                    >
                      {data.headers.subscription}
                    </th>
                    <th
                      scope="col"
                      className="micro-index px-5 py-4 font-semibold text-[var(--accent-text)]"
                    >
                      {data.headers.price}
                    </th>
                    <th
                      scope="col"
                      className="micro-index px-5 py-4 font-semibold text-[var(--accent-text)]"
                    >
                      {data.headers.monthlyEquivalent}
                    </th>
                    <th
                      scope="col"
                      className="micro-index px-5 py-4 font-semibold text-[var(--accent-text)]"
                    >
                      {data.headers.suitableFor}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)] bg-[var(--bg)]">
                  {data.rows.map((row) => {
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
                          className="whitespace-nowrap px-5 py-4 font-heading-editorial text-[length:var(--text-sm)] font-semibold text-[var(--text)]"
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
                        <td className="tabular-figures whitespace-nowrap px-5 py-4 font-heading-editorial text-base font-semibold text-[var(--text)]">
                          {row.price}
                        </td>
                        <td
                          className={[
                            "tabular-figures whitespace-nowrap px-5 py-4 text-[length:var(--text-sm)] font-semibold",
                            isFeatured
                              ? "text-[var(--accent-text)]"
                              : "text-[var(--text)]",
                          ].join(" ")}
                        >
                          {row.monthlyEquivalent}
                        </td>
                        <td className="px-5 py-4 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                          {row.suitableFor}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right 4 Columns — 12-Month Value Callout */}
          <aside
            data-reveal
            className="relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-md)] border-2 border-[var(--gold-500)] bg-[var(--surface-2)] p-6 shadow-[var(--shadow-panel)] sm:p-7 lg:col-span-4"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: "var(--gold-soft-glow)" }}
            />

            <div className="relative z-10">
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

              <h3 className="mt-5 font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
                {data.valueCallout.heading}
              </h3>

              <p className="mt-3 text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
                {data.valueCallout.paragraph}
              </p>
            </div>

            <div className="relative z-10 mt-6 pt-2">
              <Button
                variant="primary"
                href={data.valueCallout.ctaHref}
                fullWidth
                showArrow
              >
                {data.valueCallout.ctaLabel}
              </Button>
            </div>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
