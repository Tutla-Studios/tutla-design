---
title: "Chip"
summary: "Rounded tag that lifts and warms on hover."
created: "2026-07-07"
updated: "2026-12-06"
isdoc: true
---

# Chip

`Primitives` · import from `@tutla/design`

Rounded tag that lifts and warms on hover. Great for tech/keyword lists.

```ts
import { Chip } from "@tutla/design";
```

## `ChipProps` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` |  |  |
| `icon` | `React.ReactNode` |  |  |
| `size` | `"sm" \| "md"` |  |  |
| `href` | `string` |  | Make the chip a link. |
| `onRemove` | `() => void` |  | Show a remove button that calls this. |
| `style` | `React.CSSProperties` |  |  |
| `className` | `string` |  |  |
