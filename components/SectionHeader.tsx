import React from "react";

export interface SectionHeaderProps {
  index: string;
  title: string;
  description?: string;
  align?: "left" | "split";
  className?: string;
  headingId?: string;
}

/**
 * Luxury Editorial Section Header with 3D metallic gold sphere badge.
 */
export function SectionHeader({
  index,
  title,
  description,
  align = "left",
  className = "",
  headingId,
}: SectionHeaderProps) {
  const badge = (
    <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-3.5 py-1.5 shadow-[var(--shadow-card)]">
      <span aria-hidden="true" className="gold-sphere-3d h-2.5 w-2.5" />
      <span className="micro-index font-semibold text-[var(--accent-text)]">
        {index}
      </span>
      <span
        aria-hidden="true"
        className="h-3 w-px bg-[var(--border-strong)]"
      />
      <span className="micro-index text-[var(--text-2)]">STRONG 8K</span>
    </div>
  );

  if (align === "split") {
    return (
      <div
        data-reveal
        className={[
          "grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-[var(--grid-gap)]",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="lg:col-span-7">
          {badge}
          <h2
            id={headingId}
            className="font-heading-editorial text-[length:var(--text-h2)] font-semibold text-[var(--text)]"
          >
            {title}
          </h2>
        </div>
        {description && (
          <div className="lg:col-span-5">
            <p className="max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]">
              {description}
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      data-reveal
      className={["max-w-3xl", className].filter(Boolean).join(" ")}
    >
      {badge}
      <h2
        id={headingId}
        className="font-heading-editorial text-[length:var(--text-h2)] font-semibold text-[var(--text)]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-[var(--measure-body)] text-[length:var(--text-body)] leading-[var(--leading-body)] text-[var(--text-2)]">
          {description}
        </p>
      )}
    </div>
  );
}
