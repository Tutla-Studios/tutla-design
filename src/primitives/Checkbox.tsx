"use client";

import React from "react";

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  style?: React.CSSProperties;
}

/** Native checkbox in the gold accent, with a clickable label and optional hint. */
export function Checkbox({ label = null, hint = null, disabled = false, style = {}, className, ...rest }: CheckboxProps) {
  return (
    <label
      className={className}
      style={{
        display: "flex", alignItems: "flex-start", gap: 9, fontFamily: "var(--font-mono)",
        fontSize: "0.78rem", lineHeight: 1.5, color: "var(--text-body)",
        cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.55 : 1, ...style,
      }}
    >
      <input
        type="checkbox" disabled={disabled} {...rest}
        style={{ accentColor: "var(--accent)", colorScheme: "dark", width: 15, height: 15, margin: "2px 0 0", flexShrink: 0, cursor: "inherit" }}
      />
      <span>
        {label}
        {hint ? <span style={{ display: "block", fontSize: "0.72rem", color: "var(--text-muted)" }}>{hint}</span> : null}
      </span>
    </label>
  );
}
