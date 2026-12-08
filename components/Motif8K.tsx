import React from "react";

export interface Motif8KProps {
  variant?: "outline" | "filled";
  className?: string;
}

/**
 * Oversized architectural "8K" vector motif.
 * Rendered solely in surface fills and 1px hairline strokes (--motif-stroke / --motif-fill)
 * so it acts as a quiet structural backbone without decorative noise.
 */
export function Motif8K({ variant = "outline", className = "" }: Motif8KProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 540 280"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={["pointer-events-none select-none", className]
        .filter(Boolean)
        .join(" ")}
    >
      <g
        fill={variant === "filled" ? "var(--motif-fill)" : "none"}
        stroke="var(--motif-stroke)"
        strokeWidth="1.5"
      >
        {/* Architectural '8' outer & counter forms */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M116 20C64.085 20 22 51.34 22 90C22 113.18 37.04 133.73 60.22 146.46C31.93 159.43 14 182.93 14 209.5C14 251.75 59.667 266 116 266C172.333 266 218 251.75 218 209.5C218 182.93 200.07 159.43 171.78 146.46C194.96 133.73 210 113.18 210 90C210 51.34 167.915 20 116 20ZM116 64C88.938 64 67 76.536 67 92C67 107.464 88.938 120 116 120C143.062 120 165 107.464 165 92C165 76.536 143.062 64 116 64ZM116 168C84.52 168 59 182.775 59 201C59 219.225 84.52 234 116 234C147.48 234 173 219.225 173 201C173 182.775 147.48 168 116 168Z"
        />
        {/* Architectural 'K' */}
        <path
          d="M268 24H328V126L424 24H502L392 136L514 262H434L328 152V262H268V24Z"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
