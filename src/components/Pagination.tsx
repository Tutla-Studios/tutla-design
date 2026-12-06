import React from "react";
import { Button } from "../primitives/Button";

export interface PaginationProps {
  /** Current page, starting at 1. */
  page: number;
  /** Total pages. Leave out when unknown and pass `hasNext` instead. */
  pageCount?: number;
  hasNext?: boolean;
  /** Build a URL per page (server-rendered lists). */
  getHref?: (page: number) => string;
  /** Handle page changes in state (client lists). */
  onPageChange?: (page: number) => void;
  /** Show "2 / 9" in place of numbered buttons. */
  compact?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

/**
 * Previous / next pager with a window of page numbers. Works in server
 * components with `getHref`, or in client ones with `onPageChange`.
 *
 *   <Pagination page={page} pageCount={9} getHref={(p) => `/search?page=${p}`} />
 */
export function Pagination({ page, pageCount, hasNext, getHref, onPageChange, compact = false, style = {}, className }: PaginationProps) {
  const next = hasNext ?? (pageCount !== undefined && page < pageCount);
  if (page <= 1 && !next) return null;

  const link = (target: number, label: React.ReactNode, disabled = false, aria?: string, current = false) => {
    const shared = {
      size: "sm" as const, variant: current ? ("accent" as const) : ("ghost" as const), magnetic: false, disabled,
      "aria-label": aria, "aria-current": current ? ("page" as const) : undefined,
    };
    return getHref && !disabled
      ? <Button key={`${label}-${target}`} {...shared} href={getHref(target)}>{label}</Button>
      : <Button key={`${label}-${target}`} {...shared} onClick={onPageChange ? () => onPageChange(target) : undefined}>{label}</Button>;
  };
  const text = (key: string, label: React.ReactNode) => (
    <span key={key} style={{ padding: "0 4px", fontSize: "0.74rem", color: "var(--text-muted)" }}>{label}</span>
  );

  const middle: React.ReactNode[] = [];
  if (compact || pageCount === undefined) {
    middle.push(text("at", pageCount === undefined ? `Page ${page}` : `${page} / ${pageCount}`));
  } else {
    let last = 0;
    for (let p = 1; p <= pageCount; p++) {
      if (p !== 1 && p !== pageCount && Math.abs(p - page) > 1) continue;
      if (p - last > 1) middle.push(text(`gap-${p}`, "…"));
      middle.push(link(p, p, false, `Page ${p}`, p === page));
      last = p;
    }
  }

  return (
    <nav aria-label="Pagination" className={className} style={{
      display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 8,
      fontFamily: "var(--font-mono)", ...style,
    }}>
      {link(page - 1, "‹", page <= 1, "Previous page")}
      {middle}
      {link(page + 1, "›", !next, "Next page")}
    </nav>
  );
}
