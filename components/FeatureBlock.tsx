import React from "react";

export interface FeatureBlockProps {
  indexLabel?: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  featured?: boolean;
  layout?: "vertical" | "horizontal";
  className?: string;
}

/**
 * Luxury Bento Feature Card with realistic 3D metallic-gold icon tile.
 */
export function FeatureBlock({
  indexLabel,
  title,
  description,
  icon,
  featured = false,
  layout = "vertical",
  className = "",
}: FeatureBlockProps) {
  return (
    <article
      data-reveal
      className={[
        "group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-md)] p-6 sm:p-7",
        featured
          ? "border border-[var(--gold-500)] bg-[var(--surface-2)] shadow-[var(--shadow-card-hover)] transition-transform duration-[var(--duration-base)] ease-[var(--ease-editorial)] hover:-translate-y-[4px]"
          : "luxury-card",
        layout === "horizontal"
          ? "md:flex-row md:items-center md:justify-between md:gap-8"
          : "gap-6",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "var(--gold-soft-glow)" }}
      />

      <div className="relative z-10 flex items-center justify-between gap-4">
        {icon && (
          <div className="shrink-0 transition-transform duration-300 ease-[var(--ease-editorial)] group-hover:scale-105">
            {icon}
          </div>
        )}
        {indexLabel && (
          <span className="micro-index rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-2.5 py-1 text-[10px] text-[var(--accent-text)]">
            {indexLabel}
          </span>
        )}
      </div>

      <div
        className={[
          "relative z-10",
          layout === "horizontal"
            ? "flex flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-8"
            : "space-y-2.5",
        ].join(" ")}
      >
        <h3 className="font-heading-editorial text-[length:var(--text-h3)] font-semibold text-[var(--text)]">
          {title}
        </h3>
        <p className="max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]">
          {description}
        </p>
      </div>
    </article>
  );
}
