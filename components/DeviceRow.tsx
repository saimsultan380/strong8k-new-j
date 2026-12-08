import React from "react";

export interface DeviceRowProps {
  indexLabel: string;
  platform: string;
  details: string;
  icon?: React.ReactNode;
  mode?: "card" | "ledger";
  isNote?: boolean;
}

/**
 * Reusable Device & IPTV Player Row component with realistic 3D hardware icon tiles.
 */
export function DeviceRow({
  indexLabel,
  platform,
  details,
  icon,
  mode = "card",
  isNote = false,
}: DeviceRowProps) {
  if (mode === "ledger") {
    const appList = !isNote
      ? details
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      : [];

    return (
      <div
        data-reveal
        className="group grid grid-cols-1 gap-3 border-b border-[var(--border)] py-4 transition-colors duration-[var(--duration-fast)] last:border-b-0 hover:bg-[var(--surface-2)] sm:px-5 md:grid-cols-12 md:items-center md:gap-6"
      >
        <div className="flex items-center gap-3 md:col-span-4">
          <span className="micro-index inline-flex h-6 w-7 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border border-[var(--border-strong)] bg-[var(--surface-2)] text-[11px] font-semibold text-[var(--accent-text)]">
            {indexLabel}
          </span>
          <h3 className="font-heading-editorial text-base font-semibold text-[var(--text)]">
            {platform}
          </h3>
        </div>

        <div className="md:col-span-8">
          {isNote ? (
            <p className="text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
              {details}
            </p>
          ) : (
            <div
              className="flex flex-wrap gap-2"
              aria-label={`Recommended players for ${platform}: ${details}`}
            >
              {appList.map((app, i) => (
                <span
                  key={app}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-1 text-[length:var(--text-xs)] font-medium text-[var(--text)] transition-colors duration-[var(--duration-fast)] group-hover:border-[var(--gold-500)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold-500)]" />
                  {app}
                  {i < appList.length - 1 && (
                    <span className="sr-only">, </span>
                  )}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <article
      data-reveal
      className="luxury-card group relative flex flex-col justify-between gap-5 overflow-hidden rounded-[var(--radius-md)] p-6"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "var(--gold-soft-glow)" }}
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        {icon && (
          <div className="shrink-0 transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:scale-105">
            {icon}
          </div>
        )}
        <span className="micro-index rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1 text-[10px] text-[var(--accent-text)]">
          {indexLabel}
        </span>
      </div>

      <div className="relative z-10 space-y-2">
        <h3 className="font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
          {platform}
        </h3>
        <p className="text-[length:var(--text-sm)] leading-relaxed text-[var(--text-2)]">
          {details}
        </p>
      </div>
    </article>
  );
}
