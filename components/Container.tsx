import React from "react";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: "div" | "header" | "footer" | "nav";
}

/**
 * 1280px max-width editorial container with responsive gutters.
 */
export function Container({
  as: Tag = "div",
  className = "",
  children,
  ...rest
}: ContainerProps) {
  return (
    <Tag
      className={[
        "mx-auto w-full max-w-[var(--container-max)] px-[var(--container-gutter)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {children}
    </Tag>
  );
}
