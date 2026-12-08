/**
 * Restrained editorial motion tokens for GSAP + ScrollTrigger & small UI states.
 * Rules from prompt.md:
 * - Page intro under 1.2s, never blocks content
 * - Hero headline: masked line-by-line reveal
 * - Sections: fade + 24px rise, 0.7s, ease power3.out, triggered once
 * - Animate transform and opacity only (60fps)
 * - Respect prefers-reduced-motion: disable pinning & parallax, simple fades
 */
export const MOTION_TOKENS = {
  ease: {
    gsapEditorial: "power3.out",
    framerEditorial: [0.215, 0.61, 0.355, 1] as const,
  },
  intro: {
    maxTotalDuration: 1.1,
    heroLineDuration: 0.78,
    heroLineStagger: 0.08,
    subcopyDelay: 0.24,
    subcopyDuration: 0.65,
  },
  sectionReveal: {
    y: 24,
    duration: 0.7,
    stagger: 0.07,
    start: "top 86%",
    once: true,
  },
  ui: {
    accordionDuration: 0.26,
    menuDuration: 0.22,
    toggleDuration: 0.2,
    hoverLiftPx: -4,
  },
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
