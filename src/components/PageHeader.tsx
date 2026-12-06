import React from "react";

export interface PageHeaderProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  /** Buttons shown on the right. */
  actions?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

/** Page title row with an optional icon, description and actions. */
export function PageHeader({ title, description = null, icon = null, actions = null, style = {}, className }: PageHeaderProps) {
  return (
    <header className={className} style={{
      display: "flex", alignItems: "flex-start", flexWrap: "wrap", gap: 18, marginBottom: 28,
      fontFamily: "var(--font-mono)", ...style,
    }}>
      {icon}
      <div style={{ flex: "1 1 220px", minWidth: 0 }}>
        <h1 style={{ margin: 0, fontSize: "var(--fs-h3)", fontWeight: 800, lineHeight: "var(--lh-tight)", letterSpacing: "var(--ls-heading)", color: "var(--text-strong)", overflowWrap: "anywhere" }}>{title}</h1>
        {description ? <div style={{ marginTop: 6, fontSize: "var(--fs-body)", color: "var(--text-body)" }}>{description}</div> : null}
      </div>
      {actions ? <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 10 }}>{actions}</div> : null}
    </header>
  );
}
