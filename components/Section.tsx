"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_TOKENS, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string;
  surface?: "bg" | "surface-1" | "surface-2";
  bleed?: boolean;
  topDivider?: boolean;
  disableReveal?: boolean;
}

/**
 * Semantic section wrapper with optional full-bleed surface rhythm break,
 * tapered top divider, and restrained one-time GSAP ScrollTrigger entrance
 * (fade + 24px rise, 0.7s, power3.out, transform & opacity only).
 */
export function Section({
  id,
  surface = "bg",
  bleed = false,
  topDivider = false,
  disableReveal = false,
  className = "",
  children,
  ...rest
}: SectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (disableReveal || !sectionRef.current) return;

    const el = sectionRef.current;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll<HTMLElement>("[data-reveal]");
      const animTargets = targets.length > 0 ? Array.from(targets) : [el];

      gsap.fromTo(
        animTargets,
        {
          opacity: 0,
          y: reduced ? 0 : MOTION_TOKENS.sectionReveal.y,
        },
        {
          opacity: 1,
          y: 0,
          duration: reduced ? 0.35 : MOTION_TOKENS.sectionReveal.duration,
          stagger: reduced ? 0 : MOTION_TOKENS.sectionReveal.stagger,
          ease: MOTION_TOKENS.ease.gsapEditorial,
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: MOTION_TOKENS.sectionReveal.start,
            once: true,
          },
        }
      );
    }, el);

    return () => {
      ctx.revert();
    };
  }, [disableReveal]);

  const surfaceClass =
    surface === "surface-1"
      ? "bg-[var(--surface-1)]"
      : surface === "surface-2"
        ? "bg-[var(--surface-2)]"
        : "bg-[var(--bg)]";

  return (
    <section
      ref={sectionRef}
      id={id}
      className={[
        "relative py-[var(--section-py)]",
        surfaceClass,
        bleed ? "border-y border-[var(--border)]" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {children}
    </section>
  );
}
