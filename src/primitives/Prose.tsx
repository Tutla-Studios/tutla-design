import React from "react";

export interface ProseProps {
  children?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

/**
 * Styles raw HTML such as rendered markdown: headings, lists, links, code,
 * quotes and tables. Styling lives in `components.css` under `.tutla-prose`.
 *
 *   <Prose><ReactMarkdown>{source}</ReactMarkdown></Prose>
 */
export function Prose({ children, style, className }: ProseProps) {
  return <div className={["tutla-prose", className].filter(Boolean).join(" ")} style={style}>{children}</div>;
}
