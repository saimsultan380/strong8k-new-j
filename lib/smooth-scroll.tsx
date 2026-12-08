"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "./motion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Integrates Lenis smooth scrolling with GSAP ScrollTrigger.
 * Automatically disables smooth scroll hijacking when prefers-reduced-motion is active,
 * and handles hash anchor clicks cleanly without layout jumps.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest("a");
      if (!target) return;
      const rawHref = target.getAttribute("href");
      if (!rawHref || rawHref.endsWith("-placeholder")) return;

      let hash: string | null = null;
      if (rawHref.startsWith("#")) {
        hash = rawHref;
      } else if (
        rawHref.startsWith("/#") &&
        window.location.pathname === "/"
      ) {
        hash = rawHref.slice(1);
      }

      if (!hash || hash.length < 2) return;
      const el = document.querySelector<HTMLElement>(hash);
      if (el) {
        event.preventDefault();
        lenis.scrollTo(el, { offset: -76, duration: 1.0 });
        window.history.pushState(null, "", hash);
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
