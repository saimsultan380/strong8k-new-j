"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { INSTALLATION_CONTENT } from "@/lib/installation-content";
import { MOTION_TOKENS } from "@/lib/motion";
import {
  IconAndroidPhone,
  IconAppleDevice,
  IconDesktopLaptop,
  IconReceiver,
  IconRoku,
  IconSmartTv,
  IconStbMag,
  IconTvBox,
} from "./CustomIcons";

const DEVICE_GUIDE_ICONS: Record<string, React.ReactNode> = {
  "android-tv": <IconTvBox className="h-12 w-12 shrink-0" />,
  samsung: <IconSmartTv className="h-12 w-12 shrink-0" />,
  lg: <IconSmartTv className="h-12 w-12 shrink-0" />,
  "android-mobile": <IconAndroidPhone className="h-12 w-12 shrink-0" />,
  "iphone-ipad": <IconAppleDevice className="h-12 w-12 shrink-0" />,
  "apple-tv": <IconAppleDevice className="h-12 w-12 shrink-0" />,
  windows: <IconDesktopLaptop className="h-12 w-12 shrink-0" />,
  macos: <IconDesktopLaptop className="h-12 w-12 shrink-0" />,
  roku: <IconRoku className="h-12 w-12 shrink-0" />,
  "mag-stb": <IconStbMag className="h-12 w-12 shrink-0" />,
  formuler: <IconStbMag className="h-12 w-12 shrink-0" />,
  enigma2: <IconReceiver className="h-12 w-12 shrink-0" />,
};

/**
 * Interactive Device Setup Card Slider for both Desktop and Mobile.
 * Selecting any device pill or Prev/Next arrow slides smoothly to that device's setup card.
 */
export function DeviceSetupShowcase() {
  const devices = INSTALLATION_CONTENT.otherDevices.devices;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const activeDevice = devices[activeIndex] ?? devices[0];

  const selectIndex = (nextIdx: number) => {
    const normalized = (nextIdx + devices.length) % devices.length;
    setDirection(normalized >= activeIndex ? 1 : -1);
    setActiveIndex(normalized);
  };

  return (
    <div className="space-y-6">
      {/* Device Selector Pills (horizontally scrollable on narrow mobile, wrapped on tablet/desktop) */}
      <div
        role="tablist"
        aria-label="Select device installation guide"
        className="flex flex-wrap gap-2"
      >
        {devices.map((dev, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={dev.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => selectIndex(idx)}
              className={[
                "inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-[var(--duration-fast)]",
                active
                  ? "btn-gold-metallic border border-[#F5C567]/60"
                  : "border border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text-2)] hover:border-[var(--gold-500)] hover:text-[var(--text)]",
              ].join(" ")}
            >
              <span>{dev.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Sliding Active Device Card */}
      <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--surface-1)] p-6 shadow-[var(--shadow-panel)] sm:p-8 lg:p-10">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.article
            key={activeDevice.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -28 }}
            transition={{
              duration: 0.24,
              ease: MOTION_TOKENS.ease.framerEditorial,
            }}
            role="tabpanel"
            aria-label={activeDevice.heading}
          >
            {/* Card Header: Icon + Label + Prev/Next Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
              <div className="flex items-center gap-3.5">
                {DEVICE_GUIDE_ICONS[activeDevice.id]}
                <div>
                  <span className="micro-index block text-[10px] font-bold text-[var(--accent-text)]">
                    DEVICE {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(devices.length).padStart(2, "0")}
                  </span>
                  <span className="font-heading-editorial text-sm font-semibold text-[var(--text)] sm:text-base">
                    {activeDevice.shortLabel} Setup Guide
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => selectIndex(activeIndex - 1)}
                  aria-label="Previous device guide"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text)] transition-colors hover:border-[var(--gold-500)]"
                >
                  <CaretLeft size={17} weight="bold" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => selectIndex(activeIndex + 1)}
                  aria-label="Next device guide"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text)] transition-colors hover:border-[var(--gold-500)]"
                >
                  <CaretRight size={17} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Card Body: Verbatim Heading, Intro, Steps, Note */}
            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="space-y-4 lg:col-span-5">
                <h3 className="font-heading-editorial text-xl font-semibold text-[var(--text)] sm:text-2xl">
                  {activeDevice.heading}
                </h3>

                <p className="text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]">
                  {activeDevice.intro}
                </p>

                <p className="rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-2)] p-4 text-[length:var(--text-xs)] leading-relaxed text-[var(--text-2)]">
                  {activeDevice.note}
                </p>
              </div>

              <div className="lg:col-span-7">
                <ol className="space-y-2.5" role="list">
                  {activeDevice.steps.map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[length:var(--text-sm)] leading-relaxed text-[var(--text)]"
                    >
                      <span className="micro-index mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] text-[11px] font-bold text-[var(--accent-text)]">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
