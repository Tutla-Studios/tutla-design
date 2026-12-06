"use client";

import React from "react";
import { SmartLink } from "./SmartLink";

export interface ChipProps {
  children?: React.ReactNode;
  icon?: React.ReactNode;
  size?: "sm" | "md";
  /** Make the chip a link. */
  href?: string;
  /** Show a remove button that calls this. */
  onRemove?: () => void;
  style?: React.CSSProperties;
  className?: string;
}

/** Rounded tag that lifts and warms on hover. Great for tech/keyword lists. */
export function Chip({ children, icon = null, size = "md", href, onRemove, style = {}, className }: ChipProps) {
  const chip = (
    <span
      className={className}
      style={{
        display: "inline-flex", alignItems: "center", gap: "8px",
        fontFamily: "var(--font-mono)", fontSize: size === "sm" ? "0.7rem" : "0.8rem",
        color: "var(--text-body)", padding: size === "sm" ? "4px 10px" : "8px 14px",
        borderRadius: "var(--radius-pill)", border: "1px solid var(--border-1)",
        background: "rgba(255,255,255,0.018)", cursor: href ? "pointer" : "default",
        transition: "transform 300ms var(--ease-spring), color 200ms, border-color 200ms, background 200ms",
        ...style,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = "translateY(-3px)";
        el.style.borderColor = "var(--border-2)";
        el.style.background = "rgba(205,177,127,0.06)";
        el.style.color = "var(--text-primary)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = "translateY(0)";
        el.style.borderColor = "var(--border-1)";
        el.style.background = "rgba(255,255,255,0.018)";
        el.style.color = "var(--text-body)";
      }}
    >
      {icon ? <span style={{ color: "var(--tan-500)", display: "inline-flex" }}>{icon}</span> : null}
      {children}
      {onRemove ? (
        <button type="button" aria-label="Remove" onClick={onRemove} style={{
          background: "none", border: "none", padding: 0, lineHeight: 1, cursor: "pointer",
          color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: "1.2em",
        }}>×</button>
      ) : null}
    </span>
  );
  return href ? <SmartLink href={href} style={{ display: "inline-flex", textDecoration: "none" }}>{chip}</SmartLink> : chip;
}
