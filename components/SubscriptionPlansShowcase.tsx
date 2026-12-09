"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SUBSCRIPTION_CONTENT } from "@/lib/subscription-content";
import { MOTION_TOKENS } from "@/lib/motion";
import { PlanCard, type PricingTierMode } from "./PlanCard";

/**
 * Interactive Standard / Premium Pill Toggle + 4 Subscription Plan Cards
 * for /strong-8k-subscription/, matching the homepage pricing showcase.
 */
export function SubscriptionPlansShowcase() {
  const plans = SUBSCRIPTION_CONTENT.packages.plans;
  const [tier, setTier] = useState<PricingTierMode>("standard");

  return (
    <div>
      {/* Centered Smart Rounded Standard / Premium Pill Toggle */}
      <div className="mt-10 flex justify-center lg:mt-12">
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
                    layoutId="subscription-tier-pill"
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
        {plans.map((plan) => {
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
    </div>
  );
}
