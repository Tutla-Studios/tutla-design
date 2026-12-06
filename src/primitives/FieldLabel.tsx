import React from "react";

export interface FieldLabelProps {
  children?: React.ReactNode;
  /** `id` of the field this labels. */
  htmlFor?: string;
  style?: React.CSSProperties;
  className?: string;
}

/**
 * The label used by form fields, standalone. For controls without a `label`
 * prop of their own, such as a `CategoryBar`.
 */
export function FieldLabel({ children, htmlFor, style = {}, className }: FieldLabelProps) {
  const label: React.CSSProperties = {
      fontFamily: "var(--font-mono)", fontSize: "0.66rem", fontWeight: 700, textTransform: "uppercase",
      letterSpacing: "0.18em", color: "var(--text-muted)", ...style,
  };
  return htmlFor
    ? <label htmlFor={htmlFor} className={className} style={label}>{children}</label>
    : <span className={className} style={label}>{children}</span>;
}
