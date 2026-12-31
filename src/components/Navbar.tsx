"use client";

import React, { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { SmartLink } from "../primitives/SmartLink";

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
  /** Colour the link gold. */
  accent?: boolean;
}

export interface SocialLink {
  href: string;
  icon: React.ReactNode;
}

export interface NavbarProps {
  brand?: string;
  brandSuffix?: string;
  /** Where the brand links to. */
  brandHref?: string;
  links?: NavLink[];
  social?: SocialLink[];
  action?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

/** The menu button always shows below this width, even if the links would fit. Keep in step with components.css. */
const PHONE = "(max-width: 767px)";

// Measuring before the browser paints avoids a flash; on the server there is nothing to measure.
const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Fixed top navigation. Transparent at the top of the page, frosts on scroll.
 * The links and social icons move into a hamburger drawer on phones, and on any
 * wider screen where they don't fit in one row. Fully data-driven: pass your
 * own `links`, `social` icons and an `action` (e.g. a sign-in `Button`), which
 * stays in the bar at every size.
 */
export function Navbar({
  brand = "tutla", brandSuffix = ".net", brandHref = "#", links = [], social = [], action = null, style = {}, className,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  /** Null until measured. The stylesheet decides by screen width until then, so phones never flash the full bar. */
  const [collapsed, setCollapsed] = useState<boolean | null>(null);
  const row = useRef<HTMLDivElement>(null);
  const drawerId = useId();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  // Collapsed links keep their size out of sight, so the same sum works in both states and can't flip back and forth.
  useBeforePaint(() => {
    const el = row.current;
    if (!el) return;
    const phone = window.matchMedia(PHONE);
    const parts = Array.from(el.querySelectorAll<HTMLElement>("[data-nav-fit]"));
    const check = () => {
      const css = getComputedStyle(el);
      const room = el.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight);
      const gap = parseFloat(css.getPropertyValue("--nav-gap")) || 0;
      const shown = parts.filter((part) => part.scrollWidth > 0);
      const needed = shown.reduce((sum, part) => sum + Math.max(part.offsetWidth, part.scrollWidth), gap * (shown.length - 1));
      const next = phone.matches || needed > room;
      setCollapsed(next);
      if (!next) setOpen(false);
    };
    check();
    const observer = new ResizeObserver(check);
    [el, ...parts].forEach((part) => observer.observe(part));
    return () => observer.disconnect();
  }, [links.length, social.length, Boolean(action)]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const frosted = scrolled || open;

  return (
    <nav
      className={["tutla-nav", className].filter(Boolean).join(" ")}
      data-collapsed={collapsed ?? undefined}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, fontFamily: "var(--font-mono)",
        transition: "background 300ms, backdrop-filter 300ms, border-color 300ms",
        background: frosted ? "var(--nav-frost)" : "transparent",
        backdropFilter: frosted ? "var(--blur-nav)" : "none",
        WebkitBackdropFilter: frosted ? "var(--blur-nav)" : "none",
        borderBottom: frosted ? "1px solid var(--border-1)" : "1px solid transparent",
        ...style,
      }}
    >
      <div ref={row} className="tutla-nav-row">
        <SmartLink href={brandHref} className="tutla-nav-brand" data-nav-fit="">
          <span style={{ fontWeight: 800, fontSize: "1.18rem", letterSpacing: "-0.02em" }}>{brand}</span>
          <span className="tutla-nav-suffix">{brandSuffix}</span>
        </SmartLink>

        <div className="tutla-nav-links" data-nav-fit="">
          {links.map((l) => (
            <SmartLink key={l.label} href={l.href} external={l.external}
              className="tutla-nav-lnk"
              style={{
                position: "relative", fontSize: "0.7rem", fontWeight: 600, textTransform: "uppercase",
                letterSpacing: "0.16em", padding: "10px 14px", borderRadius: 8, textDecoration: "none",
                color: l.accent ? "var(--text-gold-soft)" : "var(--text-body)", transition: "color 200ms",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--tan-100)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = l.accent ? "var(--text-gold-soft)" : "var(--text-body)"; }}>
              {l.label}
            </SmartLink>
          ))}
        </div>

        {social.length > 0 && (
          <div className="tutla-nav-social" data-nav-fit="">
            {social.map((s, i) => (
              <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                style={{ display: "grid", placeItems: "center", width: 38, height: 38, borderRadius: 9, color: "var(--text-body)", textDecoration: "none", transition: "all 200ms" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--tan-100)"; (e.currentTarget as HTMLElement).style.background = "var(--ink-surface)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-body)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}>
                {s.icon}
              </a>
            ))}
          </div>
        )}

        {action ? <div className="tutla-nav-action" data-nav-fit="">{action}</div> : null}

        <button
          type="button" className="tutla-nav-toggle" aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open} aria-controls={drawerId} onClick={() => setOpen((v) => !v)}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            {open ? (
              <>
                <line x1="3" y1="3" x2="13" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="13" y1="3" x2="3" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </>
            ) : (
              <>
                <line x1="2" y1="4.5" x2="14" y2="4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <line x1="2" y1="11.5" x2="14" y2="11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      <div id={drawerId} className="tutla-nav-drawer" data-open={open}>
        <div className="tutla-nav-drawer-inner">
          {links.map((l) => (
            <SmartLink key={l.label} href={l.href} external={l.external}
              onClick={() => setOpen(false)}
              style={{
                fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.14em",
                padding: "13px 0", textDecoration: "none", color: l.accent ? "var(--text-gold-soft)" : "var(--text-body)",
                borderBottom: "1px solid var(--border-1)", display: "flex", alignItems: "center",
                justifyContent: "space-between", transition: "color 200ms",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--tan-100)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = l.accent ? "var(--text-gold-soft)" : "var(--text-body)"; }}
            >
              {l.label}
              <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{l.external ? "↗" : "›"}</span>
            </SmartLink>
          ))}
          {social.length > 0 && (
            <div style={{ display: "flex", gap: 8, paddingTop: 16 }}>
              {social.map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{
                    display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: 9,
                    color: "var(--text-body)", textDecoration: "none", border: "1px solid var(--border-1)",
                    transition: "color 200ms, border-color 200ms, background 200ms",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--tan-100)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--border-2)"; (e.currentTarget as HTMLElement).style.background = "var(--ink-surface)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text-body)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--border-1)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}>
                  {s.icon}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
