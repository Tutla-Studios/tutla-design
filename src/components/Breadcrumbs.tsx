import React from "react";
import { SmartLink } from "../primitives/SmartLink";

export interface BreadcrumbItem {
  label: string;
  /** Leave out for the current page. */
  href?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  style?: React.CSSProperties;
  className?: string;
}

/** Trail of links to the current page. */
export function Breadcrumbs({ items, style = {}, className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={className} style={{
      display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8, minWidth: 0,
      fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--text-muted)", ...style,
    }}>
      {items.map((it, i) => (
        <React.Fragment key={`${it.label}-${i}`}>
          {i > 0 ? <span aria-hidden>›</span> : null}
          {it.href
            ? <SmartLink href={it.href} className="tutla-link-muted">{it.label}</SmartLink>
            : <span aria-current="page" style={{ color: "var(--text-body)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "100%" }}>{it.label}</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}
