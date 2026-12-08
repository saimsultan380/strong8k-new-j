"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MOTION_TOKENS } from "@/lib/motion";
import { Button } from "./Button";
import { IconGoldCheck } from "./CustomIcons";

export type PricingTierMode = "standard" | "premium";

export interface PlanCardProps {
  tier: PricingTierMode;
  duration: string;
  originalPrice: string;
  discountedPrice: string;
  saveLabel: string;
  features: readonly string[];
  ctaLabel: string;
  href: string;
  note: string;
  featured?: boolean;
}

/**
 * Luxury Subscription Plan Card with animated Standard / Premium 15% OFF rates.
 * Engineered so badges, prices, savings lines, CTA buttons, and notes align on
 * crisp single rows across all 4 columns.
 */
export function PlanCard({
  tier,
  duration,
  originalPrice,
  discountedPrice,
  saveLabel,
  features,
  ctaLabel,
  href,
  note,
  featured = false,
}: PlanCardProps) {
  const isPremium = tier === "premium";

  return (
    <article
      data-reveal
      className={[
        "group relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-md)] p-5 sm:p-6",
        "transition-[transform,border-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-editorial)]",
        "hover:-translate-y-[5px]",
        featured
          ? "border-2 border-[var(--gold-500)] bg-[var(--surface-2)] shadow-[var(--shadow-panel)]"
          : "luxury-card",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {featured && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "var(--gold-soft-glow)" }}
        />
      )}

      <div className="relative z-10">
        {/* Compact Header Row: Duration + Smart Inline Standard / Premium Pill */}
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-heading-editorial text-base font-semibold tracking-[-0.01em] whitespace-nowrap text-[var(--text)] sm:text-[1.0625rem]">
            {duration}
          </h3>

          <span
            className={[
              "micro-index inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[9.5px] font-bold whitespace-nowrap",
              featured
                ? "btn-gold-metallic"
                : isPremium
                  ? "border border-[#E6AE4C]/65 bg-[var(--surface-tint)] text-[var(--accent-text)]"
                  : "border border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text-2)]",
            ].join(" ")}
          >
            {!featured && (
              <span
                aria-hidden="true"
                className="gold-sphere-3d h-1.5 w-1.5 shrink-0"
              />
            )}
            {isPremium ? "PREMIUM" : "STANDARD"}
          </span>
        </div>

        {/* Animated Price Block — Balanced Size + Single-Row Savings Subtitle */}
        <div className="mt-2.5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${tier}-${discountedPrice}`}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{
                duration: 0.18,
                ease: MOTION_TOKENS.ease.framerEditorial,
              }}
            >
              <div className="flex items-baseline gap-2">
                <span
                  className={[
                    "font-display-editorial tabular-figures text-[length:var(--text-price)] font-semibold whitespace-nowrap",
                    featured ? "text-gold-metallic" : "text-[var(--text)]",
                  ].join(" ")}
                >
                  {discountedPrice}
                </span>

                <span className="tabular-figures text-sm font-medium whitespace-nowrap text-[var(--text-2)] line-through opacity-75">
                  {originalPrice}
                </span>
              </div>

              <span className="micro-index mt-1 block truncate text-[10px] font-semibold whitespace-nowrap text-[var(--accent-text)]">
                {saveLabel} · 15% OFF
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="my-4 divider-tapered" />

        <ul className="space-y-2.5" role="list">
          {features.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[length:var(--text-sm)] leading-snug text-[var(--text)]"
            >
              <IconGoldCheck className="mt-0.5 h-[17px] w-[17px] shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-6 pt-3">
        <Button
          variant={featured ? "primary" : "secondary"}
          href={href}
          fullWidth
          showWhatsApp
          showArrow
          className="!px-3.5 !gap-1.5 !text-[13px] whitespace-nowrap"
        >
          {ctaLabel}
        </Button>
        <p className="mt-2.5 truncate text-center text-[11px] whitespace-nowrap text-[var(--text-2)]">
          {note}
        </p>
      </div>
    </article>
  );
}
