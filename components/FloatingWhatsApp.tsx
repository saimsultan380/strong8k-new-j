import React from "react";
import { WHATSAPP_LINKS, WHATSAPP_NUMBER_DISPLAY } from "@/lib/whatsapp";

/**
 * Official WhatsApp Vector Emblem (crisp speech bubble + handset glyph).
 */
export function OfficialWhatsAppIcon({
  className = "h-7 w-7",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.01 3C8.84 3 3.02 8.81 3.02 15.97c0 2.29.6 4.52 1.73 6.49L3 29l6.73-1.76a13 13 0 0 0 6.27 1.6h.01c7.16 0 12.99-5.82 12.99-12.98A12.96 12.96 0 0 0 16.01 3Zm0 23.65h-.01a10.78 10.78 0 0 1-5.5-1.5l-.39-.24-4.09 1.07 1.09-3.98-.26-.41a10.75 10.75 0 0 1-1.65-5.62c0-5.95 4.85-10.79 10.81-10.79 2.89 0 5.6 1.12 7.64 3.16a10.73 10.73 0 0 1 3.16 7.64c0 5.95-4.85 10.79-10.8 10.79Zm5.93-8.08c-.33-.16-1.92-.95-2.22-1.05-.3-.11-.51-.16-.73.16-.21.33-.84 1.06-1.03 1.27-.19.22-.38.25-.7.08-.33-.16-1.37-.5-2.61-1.61-.97-.86-1.62-1.92-1.81-2.25-.19-.32-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.32.33-.54.1-.22.05-.4-.03-.57-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.87.4-.3.33-1.14 1.11-1.14 2.71s1.17 3.14 1.33 3.36c.16.22 2.3 3.51 5.56 4.92.78.34 1.38.54 1.86.69.78.25 1.49.21 2.05.13.63-.1 1.92-.79 2.19-1.55.27-.76.27-1.41.19-1.55-.08-.13-.3-.21-.62-.38Z"
      />
    </svg>
  );
}

/**
 * Floating Official WhatsApp Action Button (bottom-right).
 * Authentic WhatsApp emerald styling (#25D366 -> #128C7E), subtle pulse halo,
 * hover callout badge on desktop, and direct pre-filled Strong 8K IPTV chat link.
 */
export function FloatingWhatsApp() {
  return (
    <div className="fixed right-5 bottom-5 z-[75] sm:right-6 sm:bottom-6">
      <a
        href={WHATSAPP_LINKS.floating}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Strong 8K IPTV on WhatsApp (${WHATSAPP_NUMBER_DISPLAY})`}
        className="group relative flex items-center gap-3"
      >
        {/* Desktop Hover Label Pill */}
        <span className="pointer-events-none hidden translate-x-2 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/95 px-3.5 py-2 text-xs font-semibold text-[var(--text)] opacity-0 shadow-[var(--shadow-float)] backdrop-blur-md transition-all duration-250 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:inline-flex">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#25D366]"
          />
          <span>WhatsApp · {WHATSAPP_NUMBER_DISPLAY}</span>
        </span>

        {/* Official Emerald Floating Circle */}
        <span className="relative inline-flex h-14 w-14 items-center justify-center">
          {/* Gentle ambient pulse halo (disabled under prefers-reduced-motion) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/35 motion-safe:animate-ping"
            style={{ animationDuration: "2.8s" }}
          />

          {/* Tactile 3D Official WhatsApp Button */}
          <span
            className="relative inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/35 text-white transition-transform duration-200 ease-[var(--ease-editorial)] group-hover:scale-108 group-active:scale-98"
            style={{
              background:
                "linear-gradient(180deg, #32E87A 0%, #25D366 48%, #128C7E 100%)",
              boxShadow:
                "0 12px 28px -6px rgba(37, 211, 102, 0.58), 0 4px 10px rgba(0, 0, 0, 0.24), inset 0 1px 1px rgba(255, 255, 255, 0.48)",
            }}
          >
            <OfficialWhatsAppIcon className="h-7 w-7 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]" />
          </span>
        </span>
      </a>
    </div>
  );
}
