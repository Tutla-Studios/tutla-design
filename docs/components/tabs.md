---
title: "Tabs"
summary: "Underlined tab bar that scrolls sideways on narrow screens."
created: "2026-12-06"
updated: "2026-12-06"
isdoc: true
---

# Tabs

`Components` · import from `@tutla/design`

Underlined tab bar that scrolls sideways on narrow screens. Give items an
`href` for URL-driven tabs, or pass `onChange` for local state.

```ts
import { Tabs } from "@tutla/design";
```

## `TabItem` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | yes |  |
| `label` | `string` | yes |  |
| `icon` | `React.ReactNode` |  |  |
| `count` | `React.ReactNode` |  | Small counter pill after the label. |
| `href` | `string` |  | Render this tab as a link, for tabs driven by the URL. |

## `TabsProps` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | `TabItem[]` | yes |  |
| `active` | `string` | yes |  |
| `onChange` | `(id: string) => void` |  |  |
| `style` | `React.CSSProperties` |  |  |
| `className` | `string` |  |  |
