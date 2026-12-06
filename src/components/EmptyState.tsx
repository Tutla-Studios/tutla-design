import React from "react";

export interface EmptyStateProps {
  children?: React.ReactNode;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

/** Dashed placeholder for a list with nothing in it. */
export function EmptyState({ children, icon = null, action = null, style = {}, className }: EmptyStateProps) {
  return (
    <div className={className} style={{
      display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: "48px 32px", textAlign: "center",
      border: "1px dashed var(--border-2)", borderRadius: "var(--radius-card)",
      fontFamily: "var(--font-mono)", fontSize: "0.84rem", color: "var(--text-muted)", ...style,
    }}>
      {icon ? <span style={{ color: "var(--tan-500)", display: "inline-flex" }}>{icon}</span> : null}
      {children ? <div>{children}</div> : null}
      {action}
    </div>
  );
}
