"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { SITE_CONTENT } from "@/lib/content";
import { MOTION_TOKENS, prefersReducedMotion } from "@/lib/motion";
import { BRAND_ASSETS } from "@/lib/tokens";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Motif8K } from "@/components/Motif8K";

/**
 * Section 01 — Editorial Hero with Wide Title, Subtle 8K Background Watermark,
 * and Official Strong 8K 3D Glass & Metallic-Gold Graphic.
 */
export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!heroRef.current) return;
    const el = heroRef.current;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const lines = el.querySelectorAll<HTMLElement>("[data-hero-line]");
      const copyItems = el.querySelectorAll<HTMLElement>("[data-hero-copy]");
      const stage = el.querySelector<HTMLElement>("[data-hero-stage]");

      if (reduced) {
        gsap.fromTo(
          [lines, copyItems, stage],
          { opacity: 0 },
          { opacity: 1, duration: 0.4, ease: MOTION_TOKENS.ease.gsapEditorial }
        );
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: MOTION_TOKENS.ease.gsapEditorial },
      });

      tl.fromTo(
        lines,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: MOTION_TOKENS.intro.heroLineDuration,
          stagger: MOTION_TOKENS.intro.heroLineStagger,
          clearProps: "transform",
        },
        0
      )
        .fromTo(
          copyItems,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: MOTION_TOKENS.intro.subcopyDuration,
            stagger: 0.06,
            clearProps: "transform",
          },
          MOTION_TOKENS.intro.subcopyDelay
        )
        .fromTo(
          stage,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            clearProps: "transform",
          },
          0.2
        );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative overflow-hidden bg-[var(--bg)] pt-8 pb-20 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28"
    >
      {/* Soft warm-gold studio top spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{ background: "var(--gold-soft-glow)" }}
      />

      <Container className="relative z-10">
        {/* Wide-Width Title Area with Architectural 8K Watermark Behind */}
        <div className="relative w-full">
          <Motif8K
            variant="filled"
            className="pointer-events-none absolute -top-6 right-0 w-[300px] opacity-75 sm:-top-10 sm:right-4 sm:w-[460px] lg:-top-12 lg:right-0 lg:w-[620px]"
          />

          <div
            data-hero-copy
            className="relative z-10 mb-3.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-0.5 shadow-[var(--shadow-card)] sm:mb-5 sm:gap-2.5 sm:px-4 sm:py-1.5"
          >
            <span
              aria-hidden="true"
              className="gold-sphere-3d h-1.5 w-1.5 shrink-0 sm:h-2.5 sm:w-2.5"
            />
            <span className="micro-index text-[9.5px] font-semibold tracking-[0.04em] text-[var(--text)] sm:text-[length:var(--text-micro)] sm:tracking-[var(--tracking-micro)]">
              STRONG 8K IPTV · OFFICIAL STREAMING &amp; PANEL
            </span>
          </div>

          <h1 className="relative z-10 w-full font-display-editorial text-[25px] leading-[1.14] font-semibold text-[var(--text)] sm:text-4xl lg:text-[length:var(--text-display-hero)] lg:leading-[var(--leading-display)]">
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block">
                Strong <span className="text-gold-metallic">8K</span> IPTV: Buy
                Strong 8K Panel
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block">
                Subscription - Get{" "}
                <span className="text-gold-metallic">8K Strong</span> at a
                Discounted Price
              </span>
            </span>
          </h1>
        </div>

        {/* Asymmetric 12-Column Split: Copy Ledger (6 cols) + Uploaded Strong 8K 3D Graphic (6 cols) */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-[var(--grid-gap)]">
          {/* Left 6 Columns: Verbatim Narrative & Same-Row CTAs */}
          <div className="space-y-5 lg:col-span-6">
            {SITE_CONTENT.hero.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                data-hero-copy
                className={
                  index === 0
                    ? "max-w-[var(--measure-body)] text-[length:var(--text-lead)] leading-relaxed text-[var(--text)]"
                    : "max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]"
                }
              >
                {paragraph}
              </p>
            ))}

            <p
              data-hero-copy
              className="flex items-start gap-2.5 text-[length:var(--text-sm)] font-semibold text-[var(--text)]"
            >
              <span
                aria-hidden="true"
                className="gold-sphere-3d mt-1.5 h-2.5 w-2.5 shrink-0"
              />
              <span>{SITE_CONTENT.hero.officialCallout}</span>
            </p>

            <div
              data-hero-copy
              className="grid grid-cols-2 gap-2 pt-2 sm:flex sm:flex-row sm:flex-nowrap sm:items-center sm:gap-3"
            >
              <Button
                variant="primary"
                href={SITE_CONTENT.hero.primaryCta.href}
                showArrow
                className="!min-h-[44px] !px-2.5 !py-2.5 !text-[11px] sm:!min-h-[48px] sm:!px-5 sm:!py-3 sm:!text-[13.5px] whitespace-nowrap"
              >
                {SITE_CONTENT.hero.primaryCta.label}
              </Button>
              <Button
                variant="secondary"
                href={SITE_CONTENT.hero.secondaryCta.href}
                showWhatsApp
                className="!min-h-[44px] !px-2.5 !py-2.5 !text-[11px] sm:!min-h-[48px] sm:!px-5 sm:!py-3 sm:!text-[13.5px] whitespace-nowrap"
              >
                {SITE_CONTENT.hero.secondaryCta.label}
              </Button>
            </div>
          </div>

          {/* Right 6 Columns: Reduced-Size Centered Strong 8K 3D Graphic */}
          <div
            data-hero-stage
            className="relative flex w-full items-center justify-center lg:col-span-6"
          >
            <Image
              src={BRAND_ASSETS.heroGraphicWebp}
              alt="Strong 8K IPTV — Live TV, Sports, Movies and Series"
              width={BRAND_ASSETS.logoDimensions.heroGraphic.width}
              height={BRAND_ASSETS.logoDimensions.heroGraphic.height}
              priority
              sizes="(max-width: 1024px) 92vw, 540px"
              className="mx-auto block h-auto w-full max-w-[540px] object-contain drop-shadow-[0_24px_48px_rgba(175,104,25,0.22)]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
