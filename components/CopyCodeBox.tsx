"use client";

import React, { useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";

export interface CopyCodeBoxProps {
  label: string;
  code: string;
  caption?: string;
}

/**
 * Interactive Strong 8K / Downloader Code Card with one-click copy.
 */
export function CopyCodeBox({ label, code, caption }: CopyCodeBoxProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--gold-500)]/65 bg-[var(--surface-2)] p-5 shadow-[var(--shadow-panel)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="micro-index block text-[10px] font-bold text-[var(--accent-text)]">
            {label}
          </span>
          <span className="font-display-editorial tabular-figures text-gold-metallic mt-1 block text-3xl font-semibold sm:text-4xl">
            {code}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy code ${code}`}
          className={[
            "inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] px-4 py-2 text-xs font-semibold transition-all",
            copied
              ? "btn-gold-metallic border border-[#F5C567]/60"
              : "border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--gold-500)]",
          ].join(" ")}
        >
          {copied ? (
            <>
              <Check size={15} weight="bold" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy size={15} weight="regular" aria-hidden="true" />
              <span>Copy code</span>
            </>
          )}
        </button>
      </div>

      {caption && (
        <p className="mt-3 text-[length:var(--text-xs)] text-[var(--text-2)]">
          {caption}
        </p>
      )}
    </div>
  );
}
