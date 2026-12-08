"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_CONTENT } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/motion";
import { BRAND_ASSETS } from "@/lib/tokens";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { SectionHeader } from "@/components/SectionHeader";
import { IconSmartTv } from "@/components/CustomIcons";

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 04 — Entertainment Categories (content.md lines 231–248).
 * Signature GSAP ScrollTrigger Moment:
 * Pins a realistic Metallic-Gold-Bezel 16:9 8K OLED Smart TV on a brushed-gold V-stand
 * while the 8 verbatim entertainment chapters scroll beside it.
 */
export function EntertainmentSection() {
  const data = SITE_CONTENT.entertainment;
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pinTargetRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  const handleSelectChannel = (idx: number) => {
    setActiveIndex(idx);
    const targetCard = cardRefs.current[idx];
    if (!targetCard) return;
    const top =
      targetCard.getBoundingClientRect().top + window.scrollY - 92;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    if (!trackRef.current || !pinTargetRef.current) return;
    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const pinEl = pinTargetRef.current;
      if (!track || !pinEl) return;

      const items = gsap.utils.toArray<HTMLElement>(
        "[data-entertainment-item]",
        track
      );

      ScrollTrigger.create({
        trigger: track,
        start: "top 112px",
        end: "bottom bottom",
        pin: pinEl,
        pinSpacing: false,
      });

      items.forEach((item, index) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 48%",
          end: "bottom 48%",
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  const current = data.categories[activeIndex] ?? data.categories[0];

  return (
    <Section id="entertainment" topDivider>
      <Container>
        <SectionHeader
          index={data.index}
          title={data.heading}
          description={data.intro}
          align="split"
        />

        <div
          ref={trackRef}
          className="mt-14 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:items-start lg:gap-[var(--grid-gap)]"
        >
          {/* Left 6 Columns (2nd on mobile, 1st on desktop) — 8 Verbatim Entertainment Chapters */}
          <div className="order-2 space-y-4 lg:order-1 lg:col-span-6">
            {data.categories.map((cat, idx) => {
              const isActive = idx === activeIndex;
              const isDisclaimer =
                "isDisclaimerItem" in cat && cat.isDisclaimerItem;

              return (
                <article
                  key={cat.number}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  data-entertainment-item
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={[
                    "rounded-[var(--radius-md)] p-6 transition-all duration-[var(--duration-base)] sm:p-7",
                    isActive
                      ? "border border-[var(--gold-500)] bg-[var(--surface-2)] shadow-[var(--shadow-card-hover)]"
                      : "luxury-card",
                  ].join(" ")}
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={[
                          "h-2 w-2 rounded-full",
                          isActive
                            ? "gold-sphere-3d"
                            : "bg-[var(--border-strong)]",
                        ].join(" ")}
                      />
                      <span
                        className={[
                          "micro-index font-semibold",
                          isActive
                            ? "text-[var(--accent-text)]"
                            : "text-[var(--text-2)]",
                        ].join(" ")}
                      >
                        CHANNEL GROUP {cat.number} / 08
                      </span>
                    </span>
                    {isDisclaimer && (
                      <span className="micro-index rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 py-0.5 text-[10px] text-[var(--text-2)]">
                        INDEPENDENT PLATFORMS
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
                    {cat.title}
                  </h3>

                  <p className="mt-2.5 max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]">
                    {cat.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Right 6 Columns (1st right below title/intro on mobile, 2nd pinned on desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-6 lg:pl-6">
            <div ref={pinTargetRef} className="w-full">
              <div className="rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--surface-2)] p-4 shadow-[var(--shadow-panel)] sm:p-6">
                {/* TV Studio Header */}
                <div className="mb-3.5 flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5">
                    <IconSmartTv className="h-9 w-9 shrink-0" />
                    <div>
                      <span className="micro-index block font-semibold text-[var(--text)]">
                        STRONG 8K SMART TV
                      </span>
                      <span className="block text-[11px] text-[var(--text-2)]">
                        Interactive Category Preview
                      </span>
                    </div>
                  </div>
                  <span className="btn-gold-metallic micro-index rounded-full px-3 py-1 text-[11px] font-bold">
                    {current.number} / 08
                  </span>
                </div>

                {/* Realistic Ultra-Thin Metallic-Gold-Rim 16:9 OLED Screen */}
                <div
                  aria-live="polite"
                  className="relative flex aspect-video w-full flex-col justify-between overflow-hidden rounded-[var(--radius-md)] border-2 border-[#E6AE4C]/70 bg-gradient-to-br from-[#1C160C] via-[#0E0B07] to-[#040302] p-5 text-[#F7F3EA] shadow-2xl sm:p-7"
                >
                  {/* Glossy OLED Screen Diagonal Reflection */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -left-16 h-56 w-80 rotate-12 bg-gradient-to-b from-white/12 to-transparent"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFDD88]/40 bg-black/55 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#FFDD88] uppercase">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FFDD88]" />
                      {current.placeholderTag}
                    </span>
                    <Image
                      src={BRAND_ASSETS.logoSmallWebp}
                      alt=""
                      width={28}
                      height={34}
                      className="h-8 w-auto object-contain"
                    />
                  </div>

                  <div className="relative z-10 my-auto py-2">
                    <span
                      className="font-display-editorial text-3xl font-bold sm:text-4xl"
                      style={{
                        background:
                          "linear-gradient(180deg,#FFE6A3 0%,#E6AE4C 55%,#C47E20 100%)",
                        WebkitBackgroundClip: "text",
                        color: "transparent",
                      }}
                    >
                      {current.number}
                    </span>
                    <p className="mt-1 font-heading-editorial text-lg font-semibold text-white sm:text-xl">
                      {current.title}
                    </p>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#D5CCBA] sm:text-sm">
                      {current.description}
                    </p>
                  </div>

                  <div className="relative z-10 space-y-2">
                    <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${((activeIndex + 1) / data.categories.length) * 100}%`,
                          background: "var(--gold-metallic)",
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[#ACA392]">
                      <span>HD · Full HD · 4K where supported</span>
                      <span className="micro-index text-[10px] text-[#FFDD88]">
                        STRONG 8K EPG
                      </span>
                    </div>
                  </div>
                </div>

                {/* Brushed Metallic Gold TV Pedestal Neck & Base */}
                <div aria-hidden="true" className="flex flex-col items-center">
                  <div
                    className="h-2.5 w-1.5"
                    style={{ background: "var(--gold-metallic)" }}
                  />
                  <div
                    className="h-[3px] w-28 rounded-full"
                    style={{ background: "var(--gold-metallic)" }}
                  />
                </div>

                {/* Tactile 01..08 Remote Channel Selector Buttons */}
                <div
                  role="tablist"
                  aria-label="Preview entertainment category screen"
                  className="mt-4 grid grid-cols-4 gap-1.5 sm:grid-cols-8"
                >
                  {data.categories.map((cat, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <button
                        key={cat.number}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-label={`Preview ${cat.title}`}
                        onClick={() => handleSelectChannel(idx)}
                        className={[
                          "micro-index min-h-[44px] cursor-pointer rounded-[var(--radius-xs)] font-semibold transition-all duration-[var(--duration-fast)]",
                          selected
                            ? "btn-gold-metallic border border-[#F5C567]/60"
                            : "border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text-2)] hover:border-[var(--gold-500)] hover:text-[var(--text)]",
                        ].join(" ")}
                      >
                        {cat.number}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
