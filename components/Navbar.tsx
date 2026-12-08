"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CaretRight, List, X } from "@phosphor-icons/react";
import { SITE_CONTENT } from "@/lib/content";
import { BRAND_ASSETS } from "@/lib/tokens";
import { MOTION_TOKENS } from "@/lib/motion";
import { Container } from "./Container";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Luxury Compact Navbar + Fixed Slide-Over Mobile Sidebar Drawer.
 * - Drawer overlays from the right (position: fixed outside <header> so backdrop-filter
 *   never clips it and opening the menu never shifts or pushes the Hero down).
 * - Clean navigation items with zero index counts.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={[
          "sticky top-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-[var(--duration-base)]",
          scrolled
            ? "border-b border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-lg"
            : "border-b border-transparent bg-transparent",
        ].join(" ")}
      >
        <Container
          as="nav"
          aria-label="Primary navigation"
          className="flex h-[var(--nav-height)] items-center justify-between gap-4"
        >
          <a
            href="/#top"
            className="inline-flex min-h-[44px] items-center gap-3 py-1"
            aria-label="Strong 8K IPTV — Home"
          >
            <Image
              src={BRAND_ASSETS.logoSmallWebp}
              alt="Strong 8K logo"
              width={40}
              height={48}
              priority
              className="h-11 w-auto object-contain drop-shadow-[0_4px_10px_rgba(208,142,44,0.28)]"
            />
            <span className="mt-2 font-heading-editorial text-xl leading-none font-semibold tracking-[-0.02em] text-[var(--text)]">
              Strong <span className="text-gold-metallic font-bold">8K</span>
            </span>
          </a>

          <ul className="hidden items-center gap-5 lg:flex" role="list">
            {SITE_CONTENT.nav.items.map((item) => (
              <li key={item.href}>
                <a
                  href={`/${item.href}`}
                  className="underline-sweep inline-flex min-h-[44px] items-center text-[length:var(--text-sm)] font-medium text-[var(--text-2)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--text)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/strong-8k-iptv-installation/"
                className="underline-sweep inline-flex min-h-[44px] items-center text-[length:var(--text-sm)] font-medium text-[var(--text-2)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--text)]"
              >
                Guide
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />

            <a
              href="/#pricing"
              className="btn-gold-metallic hidden min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] border border-[#F5C567]/60 px-4.5 py-2 text-[length:var(--text-sm)] font-semibold transition-transform duration-[var(--duration-fast)] ease-[var(--ease-editorial)] hover:-translate-y-[2px] sm:inline-flex"
            >
              View Plans
            </a>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--gold-500)] lg:hidden"
            >
              <List size={21} weight="regular" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      {/* Fixed Slide-Over Mobile Sidebar & Backdrop (zero Hero layout push) */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-[90] lg:hidden">
            {/* Dimmed Glass Backdrop */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            />

            {/* Right Slide-Over Sidebar Panel */}
            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: 0.28,
                ease: MOTION_TOKENS.ease.framerEditorial,
              }}
              className="fixed inset-y-0 right-0 z-10 flex w-[86vw] max-w-[340px] flex-col justify-between border-l border-[var(--border-strong)] bg-[var(--bg)] p-6 shadow-2xl"
            >
              <div>
                {/* Sidebar Header */}
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                  <a
                    href="/#top"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center gap-2.5"
                  >
                    <Image
                      src={BRAND_ASSETS.logoSmallWebp}
                      alt="Strong 8K logo"
                      width={32}
                      height={38}
                      className="h-9 w-auto object-contain"
                    />
                    <span className="mt-1.5 font-heading-editorial text-lg leading-none font-semibold text-[var(--text)]">
                      Strong{" "}
                      <span className="text-gold-metallic font-bold">8K</span>
                    </span>
                  </a>

                  <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text)] transition-colors hover:border-[var(--gold-500)]"
                  >
                    <X size={18} weight="bold" aria-hidden="true" />
                  </button>
                </div>

                {/* Clean Navigation List (no count numbers) */}
                <nav aria-label="Mobile sections" className="mt-4">
                  <ul className="space-y-1" role="list">
                    {SITE_CONTENT.nav.items.map((item) => (
                      <li key={item.href}>
                        <a
                          href={`/${item.href}`}
                          onClick={() => setMenuOpen(false)}
                          className="group flex min-h-[46px] items-center justify-between rounded-[var(--radius-sm)] px-3.5 py-2.5 text-[15px] font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--accent-text)]"
                        >
                          <span>{item.label}</span>
                          <CaretRight
                            size={15}
                            weight="bold"
                            aria-hidden="true"
                            className="text-[var(--text-2)] opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent-text)] group-hover:opacity-100"
                          />
                        </a>
                      </li>
                    ))}
                    <li>
                      <a
                        href="/strong-8k-iptv-installation/"
                        onClick={() => setMenuOpen(false)}
                        className="group flex min-h-[46px] items-center justify-between rounded-[var(--radius-sm)] px-3.5 py-2.5 text-[15px] font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--accent-text)]"
                      >
                        <span>Installation Guide</span>
                        <CaretRight
                          size={15}
                          weight="bold"
                          aria-hidden="true"
                          className="text-[var(--text-2)] opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent-text)] group-hover:opacity-100"
                        />
                      </a>
                    </li>
                  </ul>
                </nav>
              </div>

              {/* Bottom Sidebar Actions */}
              <div className="space-y-2.5 border-t border-[var(--border)] pt-5">
                <a
                  href="/#pricing"
                  onClick={() => setMenuOpen(false)}
                  className="btn-gold-metallic flex min-h-[46px] w-full items-center justify-center rounded-[var(--radius-sm)] border border-[#F5C567]/60 px-4 py-2.5 text-[length:var(--text-sm)] font-semibold"
                >
                  {SITE_CONTENT.hero.primaryCta.label}
                </a>
                <a
                  href={SITE_CONTENT.hero.secondaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[46px] w-full items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-2)] px-4 py-2.5 text-[length:var(--text-sm)] font-semibold text-[var(--text)] transition-colors hover:border-[var(--gold-500)]"
                >
                  {SITE_CONTENT.hero.secondaryCta.label}
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
