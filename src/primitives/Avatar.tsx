"use client";

import React, { useState } from "react";

export interface AvatarProps {
  /** Person's name. Its first letter is the fallback. */
  name: string;
  src?: string | null;
  size?: number;
  style?: React.CSSProperties;
  className?: string;
}

/** Round user picture that falls back to a gold initial. */
export function Avatar({ name, src = null, size = 24, style = {}, className }: AvatarProps) {
  const [failed, setFailed] = useState<string | null>(null);
  const base: React.CSSProperties = { width: size, height: size, borderRadius: "50%", flexShrink: 0 };

  if (src && src !== failed) {
    return (
      <img src={src} alt="" width={size} height={size} onError={() => setFailed(src)} className={className}
        style={{ ...base, display: "block", objectFit: "cover", ...style }} />
    );
  }
  return (
    <span aria-hidden className={className} style={{
      ...base, display: "inline-grid", placeItems: "center", background: "var(--accent)", color: "var(--on-accent)",
      fontFamily: "var(--font-mono)", fontSize: size * 0.44, fontWeight: 800, lineHeight: 1, ...style,
    }}>
      {(name.trim()[0] ?? "?").toUpperCase()}
    </span>
  );
}
