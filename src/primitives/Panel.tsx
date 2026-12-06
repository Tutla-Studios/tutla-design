import React from "react";
import { SmartLink } from "./SmartLink";

export interface PanelProps {
  children?: React.ReactNode;
  /** Tint the border with the gold accent. */
  accent?: boolean;
  /** Make the whole panel a link. */
  href?: string;
  /** With `href`: open in a new tab. */
  external?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

/**
 * Base surface container — a raised, bordered card. The default building block
 * for grouping content. (Merged from account.tutla.net's `Panel`, retokenised.)
 */
export function Panel({ children, accent = false, href, external, style = {}, className }: PanelProps) {
  const surface: React.CSSProperties = {
    background: "var(--ink-surface)",
    borderRadius: "var(--radius-lg)",
    padding: "20px",
    border: `1px solid ${accent ? "var(--border-2)" : "var(--border-1)"}`,
    fontFamily: "var(--font-mono)",
    ...style,
  };
  if (href) {
    return (
      <SmartLink href={href} external={external} className={["tutla-panel-link", className].filter(Boolean).join(" ")} style={surface}>
        {children}
      </SmartLink>
    );
  }
  return <div className={className} style={surface}>{children}</div>;
}
