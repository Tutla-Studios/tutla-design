import React from "react";
import { SmartLink } from "../primitives/SmartLink";
import type { NavLink } from "./Navbar";

export interface FooterProps {
  children?: React.ReactNode;
  links?: NavLink[];
  style?: React.CSSProperties;
  className?: string;
}

/** Slim page footer: copy on the left, links on the right. */
export function Footer({ children, links = [], style = {}, className }: FooterProps) {
  return (
    <footer className={className} style={{ borderTop: "1px solid var(--border-1)", fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "var(--text-muted)", ...style }}>
      <div style={{
        maxWidth: "var(--container-max)", margin: "0 auto", padding: "24px var(--container-pad)",
        display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16,
      }}>
        <div>{children}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
          {links.map((l) => <SmartLink key={l.label} href={l.href} external={l.external} className="tutla-link-muted">{l.label}</SmartLink>)}
        </div>
      </div>
    </footer>
  );
}
