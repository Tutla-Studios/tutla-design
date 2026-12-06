---
title: "DropdownMenu"
summary: "Button that opens a menu."
created: "2026-12-06"
updated: "2026-12-06"
isdoc: true
---

# DropdownMenu

`Components` · import from `@tutla/design`

Button that opens a menu. Takes the same items as `ContextMenu`.

```ts
import { DropdownMenu } from "@tutla/design";
```

## `DropdownMenuProps` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `trigger` | `React.ReactNode` | yes | Content of the trigger button. |
| `items` | `ContextMenuItem[]` | yes |  |
| `header` | `React.ReactNode` |  | Shown above the items, e.g. account details. |
| `align` | `"left" \| "right"` |  |  |
| `variant` | `ButtonProps["variant"]` |  |  |
| `style` | `React.CSSProperties` |  |  |
| `className` | `string` |  | Applied to the popup menu element. |
