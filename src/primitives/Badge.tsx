import React from "react";
import type { ProjectAccent } from "../styles/tokens";

export interface BadgeProps {
  children?: React.ReactNode;
  variant?: "gold" | "outline";
  /** Project accent for the outline variant (violet, green, red, …). */
  accent?: ProjectAccent | null;
  /** Semantic colour for the outline variant. Wins over `accent`. */
  tone?: "success" | "warning" | "error" | "muted" | null;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

/** Tiny uppercase pill label. Solid gold, or an accent-tinted outline. */
export function Badge({ children, variant = "gold", accent = null, tone = null, icon = null, style = {}, className }: BadgeProps) {
  const base: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    whiteSpace: "nowrap",
    lineHeight: 1.5,
    fontFamily: "var(--font-mono)",
    fontSize: "0.58rem",
    fontWeight: 800,
    textTransform: "uppercase",
    letterSpacing: "0.12em",
    padding: "4px 9px",
    borderRadius: "var(--radius-pill)",
  };
  if (variant === "gold") {
    return <span className={className} style={{ ...base, background: "var(--accent)", color: "var(--on-accent)", ...style }}>{icon}{children}</span>;
  }
  const text = tone === "muted" ? "var(--text-muted)" : tone ? `var(--state-${tone}-text)` : accent ? `var(--proj-${accent}-text)` : "var(--text-gold-soft)";
  const border = tone === "muted" ? "var(--border-1)" : tone ? `var(--state-${tone}-border)` : accent ? `var(--proj-${accent}-border)` : "var(--border-2)";
  return (
    <span className={className} style={{ ...base, color: text, border: `1px solid ${border}`, background: tone && tone !== "muted" ? `var(--state-${tone}-bg)` : "rgba(255,255,255,0.02)", fontWeight: 700, ...style }}>
      {icon}
      {children}
    </span>
  );
}
