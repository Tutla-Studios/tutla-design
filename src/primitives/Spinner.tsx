import React from "react";

export interface SpinnerProps {
  size?: number;
  /** Accessible label. */
  label?: string;
  /** Centre the spinner in a padded block, for loading a whole section. */
  block?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

/** Indeterminate loading ring. Inherits `currentColor` inline; gold when `block`. */
export function Spinner({ size = 16, label = "Loading", block = false, style = {}, className }: SpinnerProps) {
  const ring = (
    <span
      role="status" aria-label={label}
      className={["tutla-spin", block ? null : className].filter(Boolean).join(" ")}
      style={{
        display: "inline-block", width: size, height: size, flexShrink: 0, borderRadius: "50%",
        borderWidth: 2, borderStyle: "solid",
        borderColor: "currentColor currentColor currentColor transparent",
        ...(block ? null : style),
      }}
    />
  );
  if (!block) return ring;
  return (
    <div className={className} style={{ display: "flex", justifyContent: "center", padding: "var(--space-10) 0", color: "var(--accent)", ...style }}>
      {ring}
    </div>
  );
}
