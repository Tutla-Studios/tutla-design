"use client";

import React, { useEffect, useRef, useState } from "react";
import { Button, type ButtonProps } from "../primitives/Button";
import { MenuItems, type ContextMenuItem } from "./ContextMenu";

export interface DropdownMenuProps {
  /** Content of the trigger button. */
  trigger: React.ReactNode;
  items: ContextMenuItem[];
  /** Shown above the items, e.g. account details. */
  header?: React.ReactNode;
  align?: "left" | "right";
  variant?: ButtonProps["variant"];
  style?: React.CSSProperties;
  /** Applied to the popup menu element. */
  className?: string;
}

/** Button that opens a menu. Takes the same items as `ContextMenu`. */
export function DropdownMenu({ trigger, items, header = null, align = "right", variant = "ghost", style = {}, className }: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
      <Button size="sm" variant={variant} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>{trigger}</Button>
      {open ? (
        <div role="menu" className={className} style={{
          position: "absolute", top: "calc(100% + 10px)", [align]: 0, zIndex: 60, minWidth: 210, maxWidth: "min(320px, 90vw)",
          padding: 6, background: "var(--ink-surface)", border: "1px solid var(--border-2)", borderRadius: "var(--radius-md)",
          boxShadow: "var(--shadow-float)", fontFamily: "var(--font-mono)", ...style,
        }}>
          {header ? <div style={{ padding: "8px 10px", marginBottom: 6, borderBottom: "1px solid var(--border-1)", overflow: "hidden", textOverflow: "ellipsis" }}>{header}</div> : null}
          <MenuItems items={items} onSelect={() => setOpen(false)} />
        </div>
      ) : null}
    </div>
  );
}
