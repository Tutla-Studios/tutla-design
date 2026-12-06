import React from "react";
import { SmartLink } from "../primitives/SmartLink";

export interface SidebarItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
  active?: boolean;
}

export interface SidebarProps {
  items: SidebarItem[];
  title?: string | null;
  style?: React.CSSProperties;
  className?: string;
}

/**
 * Side navigation for dashboards. Place it in a `tutla-sidebar-layout` element
 * next to your content: below 768px it becomes a scrolling bar on top.
 *
 *   <div className="tutla-sidebar-layout">
 *     <Sidebar title="Admin" items={items} />
 *     <main>…</main>
 *   </div>
 */
export function Sidebar({ items, title = null, style, className }: SidebarProps) {
  return (
    <aside className={["tutla-sidebar", className].filter(Boolean).join(" ")} style={style}>
      {title ? <div className="tutla-sidebar-title">{title}</div> : null}
      <nav aria-label={title ?? undefined}>
        {items.map((it) => (
          <SmartLink key={it.href} href={it.href} aria-current={it.active ? "page" : undefined}>
            {it.icon}
            {it.label}
          </SmartLink>
        ))}
      </nav>
    </aside>
  );
}
