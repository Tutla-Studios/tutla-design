import React from "react";
import { Panel } from "../primitives/Panel";
import type { ProjectAccent } from "../styles/tokens";

export interface StatCardProps {
  label: string;
  value: React.ReactNode;
  accent?: ProjectAccent | "gold";
  style?: React.CSSProperties;
  className?: string;
}

/** A single headline number with its label. */
export function StatCard({ label, value, accent = "gold", style = {}, className }: StatCardProps) {
  return (
    <Panel className={className} style={style}>
      <div style={{ fontSize: "1.7rem", fontWeight: 800, lineHeight: 1.2, color: accent === "gold" ? "var(--text-gold)" : `var(--proj-${accent}-text)` }}>{value}</div>
      <div style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>{label}</div>
    </Panel>
  );
}
