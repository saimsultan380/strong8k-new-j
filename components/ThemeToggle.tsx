"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/lib/theme";
import { MOTION_TOKENS } from "@/lib/motion";

export interface ThemeToggleProps {
  className?: string;
}

/**
 * Luxury Dual-Slot Sliding Metallic-Gold Pill Theme Toggle.
 * - Recessed porcelain (Light) / obsidian (Dark) capsule track.
 * - Brushed Strong 8K metallic-gold sliding orb thumb glides smoothly between Sun and Moon.
 */
export function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={mounted ? isDark : false}
      onClick={toggleTheme}
      aria-label={
        mounted
          ? isDark
            ? "Switch to light theme"
            : "Switch to dark theme"
          : "Toggle color theme"
      }
      title={
        mounted
          ? isDark
            ? "Switch to light theme"
            : "Switch to dark theme"
          : "Toggle color theme"
      }
      className={[
        "group relative inline-flex h-11 items-center justify-center px-0.5",
        "cursor-pointer select-none",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Recessed Pill Track */}
      <span
        className={[
          "relative flex h-10 w-[80px] items-center justify-between rounded-full p-1",
          "border border-[var(--border-strong)] bg-[var(--surface-2)]",
          "shadow-[inset_0_2px_5px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_2px_6px_rgba(0,0,0,0.75)]",
          "transition-colors duration-[var(--duration-base)] group-hover:border-[var(--gold-500)]",
        ].join(" ")}
      >
        {/* Sliding 3D Metallic-Gold Orb Thumb */}
        {mounted && (
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{ x: isDark ? 38 : 0 }}
            transition={{
              duration: 0.28,
              ease: MOTION_TOKENS.ease.framerEditorial,
            }}
            className="btn-gold-metallic pointer-events-none absolute top-1 left-1 h-[30px] w-[32px] rounded-full border border-[#FFE5A3]/75"
          />
        )}

        {/* Left Slot: Sun (Light Mode) */}
        <span
          aria-hidden="true"
          className={[
            "relative z-10 flex h-[30px] w-[32px] items-center justify-center rounded-full transition-colors duration-200",
            mounted && !isDark
              ? "text-[#14110B]"
              : "text-[var(--text-2)] group-hover:text-[var(--text)]",
          ].join(" ")}
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className={[
              "h-4 w-4 transition-transform duration-300",
              mounted && !isDark ? "scale-105 rotate-0" : "scale-95 -rotate-12",
            ].join(" ")}
          >
            <circle
              cx="10"
              cy="10"
              r="3.6"
              fill="currentColor"
              fillOpacity={mounted && !isDark ? "0.95" : "0.2"}
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M10 2.3V4.1M10 15.9V17.7M17.7 10H15.9M4.1 10H2.3M15.45 4.55L14.18 5.82M5.82 14.18L4.55 15.45M15.45 15.45L14.18 14.18M5.82 5.82L4.55 4.55"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </span>

        {/* Right Slot: Crescent Moon (Dark Mode) */}
        <span
          aria-hidden="true"
          className={[
            "relative z-10 flex h-[30px] w-[32px] items-center justify-center rounded-full transition-colors duration-200",
            mounted && isDark
              ? "text-[#14110B]"
              : "text-[var(--text-2)] group-hover:text-[var(--text)]",
          ].join(" ")}
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className={[
              "h-4 w-4 transition-transform duration-300",
              mounted && isDark ? "scale-105 rotate-0" : "scale-95 rotate-12",
            ].join(" ")}
          >
            <path
              d="M15.6 12.35A6.2 6.2 0 0 1 7.65 4.4a6.2 6.2 0 1 0 7.95 7.95Z"
              fill="currentColor"
              fillOpacity={mounted && isDark ? "0.95" : "0.2"}
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="14.6" cy="5.4" r="1" fill="currentColor" />
          </svg>
        </span>
      </span>
    </button>
  );
}
