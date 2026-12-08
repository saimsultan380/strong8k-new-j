import React from "react";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Motif8K } from "@/components/Motif8K";

/**
 * Custom App Router 404 Page (HTTP 404 + automatic Next.js robots noindex).
 * Matches the Strong 8K pure-white / pure-black + metallic-gold studio design.
 */
export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-[var(--bg)] py-20 sm:py-28">
      <Motif8K
        variant="outline"
        className="pointer-events-none absolute -top-6 right-[-4%] w-[320px] opacity-65 sm:w-[460px]"
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-2xl rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--surface-2)] p-8 text-center shadow-[var(--shadow-panel)] sm:p-12">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-1.5">
            <span aria-hidden="true" className="gold-sphere-3d h-2 w-2" />
            <span className="micro-index font-semibold text-[var(--accent-text)]">
              ERROR 404 · PAGE NOT FOUND
            </span>
          </div>

          <h1 className="font-display-editorial text-5xl font-semibold text-[var(--text)] sm:text-6xl">
            <span className="text-gold-metallic">404</span>
          </h1>

          <p className="mt-4 font-heading-editorial text-xl font-semibold text-[var(--text)] sm:text-2xl">
            This page could not be found
          </p>

          <p className="mx-auto mt-3 max-w-md text-[length:var(--text-body)] leading-relaxed text-[var(--text-2)]">
            The URL you requested is unavailable or has moved. Return to the
            Strong 8K IPTV homepage or jump straight to our subscription plans
            and device guides.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/"
              className="btn-gold-metallic inline-flex min-h-[48px] items-center justify-center rounded-[var(--radius-sm)] border border-[#F5C567]/60 px-6 py-3 text-[length:var(--text-sm)] font-semibold transition-transform duration-[var(--duration-fast)] hover:-translate-y-[2px]"
            >
              Back to Home
            </Link>
            <Link
              href="/#pricing"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--bg)] px-6 py-3 text-[length:var(--text-sm)] font-semibold text-[var(--text)] transition-colors hover:border-[var(--gold-500)]"
            >
              View 8K Subscription Plans
            </Link>
          </div>

          <div className="mt-8 border-t border-[var(--border)] pt-6">
            <ul
              role="list"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[length:var(--text-xs)] font-medium text-[var(--text-2)]"
            >
              <li>
                <Link href="/#entertainment" className="hover:text-[var(--text)]">
                  Entertainment
                </Link>
              </li>
              <li>
                <Link href="/#devices" className="hover:text-[var(--text)]">
                  Compatible Devices
                </Link>
              </li>
              <li>
                <Link href="/#reseller" className="hover:text-[var(--text)]">
                  Reseller Panel
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-[var(--text)]">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
