---
title: "Prose"
summary: "Styles raw HTML such as rendered markdown: headings, lists, links, code, quotes and tables."
created: "2026-12-06"
updated: "2026-12-06"
isdoc: true
---

# Prose

`Primitives` · import from `@tutla/design`

Styles raw HTML such as rendered markdown: headings, lists, links, code,
quotes and tables. Styling lives in `components.css` under `.tutla-prose`.

```tsx
<Prose><ReactMarkdown>{source}</ReactMarkdown></Prose>
```

```ts
import { Prose } from "@tutla/design";
```

## `ProseProps` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` |  |  |
| `style` | `React.CSSProperties` |  |  |
| `className` | `string` |  |  |
