"use client";

import React from "react";
import { SmartLink } from "../primitives/SmartLink";

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  /** Small counter pill after the label. */
  count?: React.ReactNode;
  /** Render this tab as a link, for tabs driven by the URL. */
  href?: string;
}

export interface TabsProps {
  items: TabItem[];
  active: string;
  onChange?: (id: string) => void;
  style?: React.CSSProperties;
  className?: string;
}

/**
 * Underlined tab bar that scrolls sideways on narrow screens. Give items an
 * `href` for URL-driven tabs, or pass `onChange` for local state.
 */
export function Tabs({ items, active, onChange, style = {}, className }: TabsProps) {
  return (
    <nav
      className={["tutla-tabs", className].filter(Boolean).join(" ")}
      style={{ display: "flex", overflowX: "auto", borderBottom: "1px solid var(--border-1)", fontFamily: "var(--font-mono)", ...style }}
    >
      {items.map((t) => {
        const on = t.id === active;
        const tab: React.CSSProperties = {
          display: "inline-flex", alignItems: "center", gap: 7, padding: "11px 14px", flexShrink: 0,
          fontFamily: "var(--font-mono)", fontSize: "0.74rem", fontWeight: 600, whiteSpace: "nowrap",
          textDecoration: "none", cursor: "pointer", background: "transparent",
          borderWidth: "0 0 2px", borderStyle: "solid", borderColor: on ? "var(--accent)" : "transparent",
          color: on ? "var(--text-gold)" : "var(--text-muted)", transition: "color 200ms, border-color 200ms",
        };
        const body = (
          <>
            {t.icon}
            {t.label}
            {t.count !== undefined && t.count !== null ? (
              <span style={{
                padding: "1px 6px", borderRadius: "var(--radius-pill)", border: "1px solid var(--border-1)",
                background: "var(--ink-surface2)", fontSize: "0.62rem", color: "var(--text-muted)",
              }}>{t.count}</span>
            ) : null}
          </>
        );
        return t.href ? (
          <SmartLink key={t.id} href={t.href} aria-current={on ? "page" : undefined} style={tab}>{body}</SmartLink>
        ) : (
          <button key={t.id} type="button" aria-pressed={on} onClick={() => onChange?.(t.id)} style={tab}>{body}</button>
        );
      })}
    </nav>
  );
}
