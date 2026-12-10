"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Global delegated click tracker for all WhatsApp (wa.me) links across the site.
 * Pushes a structured `whatsapp_click` event to both GTM `dataLayer` and GA4 `gtag`.
 */
export function WhatsAppAnalyticsTracker() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") ?? "";
      if (!href.includes("wa.me/")) return;

      const rawLabel =
        anchor.getAttribute("aria-label") ||
        anchor.textContent?.trim() ||
        "WhatsApp Link";
      const buttonLabel = rawLabel.replace(/\s+/g, " ").slice(0, 120);
      const pagePath = window.location.pathname;

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "whatsapp_click",
        button_text: buttonLabel,
        link_url: href,
        page_path: pagePath,
      });

      if (typeof window.gtag === "function") {
        window.gtag("event", "whatsapp_click", {
          event_category: "engagement",
          event_label: buttonLabel,
          link_url: href,
          page_path: pagePath,
        });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
