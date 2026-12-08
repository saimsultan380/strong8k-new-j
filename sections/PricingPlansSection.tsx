"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SITE_CONTENT } from "@/lib/content";
import { MOTION_TOKENS } from "@/lib/motion";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PlanCard, type PricingTierMode } from "@/components/PlanCard";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Section 02 (2nd position right below Hero) — Subscription Plans with
 * Smart Rounded Standard / Premium Pill Toggle & 15% Discount Rates.
 */
export function PricingPlansSection() {
  const data = SITE_CONTENT.pricingPlans;
  const [tier, setTier] = useState<PricingTierMode>("standard");

  return (
    <Section id="pricing">
      <Container>
        <SectionHeader
          index={data.index}
          title={data.heading}
          description={data.intro}
          align="split"
        />

        {/* Centered Smart Rounded Standard / Premium Pill Toggle */}
        <div
          id="pricing-grid"
          data-reveal
          className="mt-10 flex justify-center lg:mt-12"
        >
          <div
            role="tablist"
            aria-label="Select Standard or Premium pricing tier"
            className="relative inline-flex items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg)] p-1.5 shadow-[inset_0_2px_5px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_2px_7px_rgba(0,0,0,0.75)]"
          >
            {(
              [
                { id: "standard", label: "Standard" },
                { id: "premium", label: "Premium" },
              ] as const
            ).map((option) => {
              const active = tier === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTier(option.id)}
                  className={[
                    "relative z-10 inline-flex min-h-[40px] min-w-[122px] cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2 text-[length:var(--text-sm)] font-semibold transition-colors duration-200 select-none",
                    active
                      ? "text-[#14110B]"
                      : "text-[var(--text-2)] hover:text-[var(--text)]",
                  ].join(" ")}
                >
                  {active && (
                    <motion.span
                      layoutId="pricing-tier-pill"
                      transition={{
                        duration: 0.28,
                        ease: MOTION_TOKENS.ease.framerEditorial,
                      }}
                      className="btn-gold-metallic pointer-events-none absolute inset-0 -z-10 rounded-full border border-[#FFE5A3]/75"
                    />
                  )}
                  <span>{option.label}</span>
                  {option.id === "premium" && (
                    <span
                      className={[
                        "micro-index rounded-full px-1.5 py-0.5 text-[9px] font-bold",
                        active
                          ? "bg-[#14110B]/15 text-[#14110B]"
                          : "bg-[var(--surface-2)] text-[var(--accent-text)]",
                      ].join(" ")}
                    >
                      VIP
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Column Subscription Cards */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {data.plans.map((plan) => {
            const activeTier = plan.tiers[tier];
            return (
              <PlanCard
                key={plan.id}
                tier={tier}
                duration={plan.duration}
                originalPrice={activeTier.originalPrice}
                discountedPrice={activeTier.discountedPrice}
                saveLabel={activeTier.saveLabel}
                features={plan.features}
                ctaLabel={plan.ctaLabel}
                href={activeTier.href}
                note={plan.note}
                featured={plan.featured}
              />
            );
          })}
        </div>

        {/* Post-Plans Conversion Banner (content.md lines 97–100) */}
        <div
          data-reveal
          className="relative mt-10 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[var(--radius-md)] border border-[var(--gold-500)]/65 bg-[var(--surface-2)] p-6 shadow-[var(--shadow-panel)] sm:p-8 lg:grid-cols-12 lg:gap-8"
        >
          <div className="space-y-2 lg:col-span-7">
            <h3 className="font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
              {data.readyBanner.heading}
            </h3>
            <p className="max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]">
              {data.readyBanner.paragraph}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end">
            <Button
              variant="primary"
              href={data.readyBanner.primaryCta.href}
              showWhatsApp
              showArrow
            >
              {data.readyBanner.primaryCta.label}
            </Button>
            <Button
              variant="secondary"
              href={data.readyBanner.secondaryCta.href}
            >
              {data.readyBanner.secondaryCta.label}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
