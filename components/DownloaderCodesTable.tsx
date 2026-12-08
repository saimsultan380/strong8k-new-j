"use client";

import React, { useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";
import { INSTALLATION_CONTENT } from "@/lib/installation-content";

/**
 * Interactive Strong 8K Downloader Codes Table with one-click copy per code.
 */
export function DownloaderCodesTable() {
  const data = INSTALLATION_CONTENT.downloaderCodes;
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = async (code: string) => {
    const primaryCode = code.split("/")[0].trim();
    try {
      await navigator.clipboard.writeText(primaryCode);
      setCopiedCode(code);
      setTimeout(() => {
        setCopiedCode((prev) => (prev === code ? null : prev));
      }, 1800);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  return (
    <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface-1)] shadow-[var(--shadow-panel)]">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--surface-2)]">
              <th
                scope="col"
                className="micro-index px-5 py-4 font-semibold text-[var(--accent-text)] sm:px-6"
              >
                {data.headers.player}
              </th>
              <th
                scope="col"
                className="micro-index px-5 py-4 text-right font-semibold text-[var(--accent-text)] sm:px-6"
              >
                {data.headers.code}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)] bg-[var(--bg)]">
            {data.rows.map((row, idx) => {
              const isCopied = copiedCode === row.code;
              return (
                <tr
                  key={row.player}
                  className="transition-colors duration-[var(--duration-fast)] hover:bg-[var(--surface-2)]/70"
                >
                  <th
                    scope="row"
                    className="px-5 py-3.5 font-heading-editorial text-[length:var(--text-sm)] font-semibold text-[var(--text)] sm:px-6 sm:text-base"
                  >
                    <span className="inline-flex items-center gap-3">
                      <span className="micro-index text-[11px] font-semibold text-[var(--accent-text)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{row.player}</span>
                    </span>
                  </th>
                  <td className="px-5 py-3.5 text-right sm:px-6">
                    <div className="inline-flex items-center justify-end gap-2">
                      <code className="tabular-figures rounded-[var(--radius-xs)] border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--text)] sm:text-sm">
                        {row.code}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopy(row.code)}
                        aria-label={`Copy Downloader code ${row.code} for ${row.player}`}
                        className={[
                          "inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-xs)] border transition-colors",
                          isCopied
                            ? "border-[var(--gold-500)] bg-[var(--accent-fill)] text-[#14110B]"
                            : "border-[var(--border-strong)] bg-[var(--surface-2)] text-[var(--text-2)] hover:border-[var(--gold-500)] hover:text-[var(--text)]",
                        ].join(" ")}
                      >
                        {isCopied ? (
                          <Check size={14} weight="bold" aria-hidden="true" />
                        ) : (
                          <Copy size={14} weight="regular" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
