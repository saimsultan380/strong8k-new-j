import React from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { OfficialWhatsAppIcon } from "./FloatingWhatsApp";

export type ButtonVariant = "primary" | "secondary" | "text";

export interface ButtonProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  href: string;
  isPlaceholder?: boolean;
  showArrow?: boolean;
  showWhatsApp?: boolean;
  fullWidth?: boolean;
}

/**
 * Luxury Strong 8K Editorial CTA Button.
 * Automatically opens external WhatsApp / HTTPS links safely in a new tab.
 */
export function Button({
  variant = "primary",
  href,
  isPlaceholder = false,
  showArrow = false,
  showWhatsApp = false,
  fullWidth = false,
  className = "",
  children,
  target,
  rel,
  ...rest
}: ButtonProps) {
  const isExternal = /^https?:\/\//.test(href);
  const resolvedTarget = target ?? (isExternal ? "_blank" : undefined);
  const resolvedRel =
    rel ?? (resolvedTarget === "_blank" ? "noopener noreferrer" : undefined);

  const baseInteractive =
    "group inline-flex items-center justify-center gap-2 font-semibold transition-[transform,background,border-color,box-shadow,color] duration-[var(--duration-fast)] ease-[var(--ease-editorial)] select-none";

  const variantStyles: Record<ButtonVariant, string> = {
    primary: [
      "min-h-[48px] rounded-[var(--radius-sm)] px-6 py-3",
      "btn-gold-metallic",
      "border border-[#F5C567]/60",
      "hover:-translate-y-[2px]",
      "active:translate-y-0",
    ].join(" "),
    secondary: [
      "min-h-[48px] rounded-[var(--radius-sm)] px-6 py-3",
      "bg-[var(--surface-1)] text-[var(--text)]",
      "border border-[var(--border-strong)] shadow-[var(--shadow-card)]",
      "hover:border-[var(--gold-500)] hover:bg-[var(--surface-2)] hover:-translate-y-[2px]",
      "active:translate-y-0",
    ].join(" "),
    text: [
      "min-h-[44px] px-1 py-2",
      "text-[var(--accent-text)] underline-sweep",
    ].join(" "),
  };

  return (
    <a
      href={href}
      target={resolvedTarget}
      rel={resolvedRel}
      data-placeholder={isPlaceholder ? "true" : undefined}
      className={[
        baseInteractive,
        variantStyles[variant],
        fullWidth ? "w-full" : "",
        "text-[length:var(--text-sm)] tracking-[-0.01em]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {showWhatsApp && (
        <OfficialWhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-[#25D366]" />
      )}
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          size={17}
          weight="bold"
          aria-hidden="true"
          className="shrink-0 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-editorial)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </a>
  );
}
