---
title: "ContextMenu"
summary: "Right-click menu that flips to stay on-screen."
created: "2026-07-07"
updated: "2026-12-06"
isdoc: true
---

# ContextMenu

`Components` · import from `@tutla/design`

Right-click menu that flips to stay on-screen. Supports labels, separators, shortcuts and danger items.

```ts
import { ContextMenu } from "@tutla/design";
```

## MenuItems

The item list shared by `ContextMenu` and `DropdownMenu`.

```ts
import { MenuItems } from "@tutla/design";
```

## `ContextMenuItem` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` |  |  |
| `type` | `"separator" \| "label"` |  |  |
| `label` | `string` |  |  |
| `icon` | `React.ReactNode` |  |  |
| `shortcut` | `string` |  |  |
| `onSelect` | `() => void` |  |  |
| `href` | `string` |  | Render the item as a link. |
| `danger` | `boolean` |  |  |
| `disabled` | `boolean` |  |  |

## `ContextMenuProps` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | `ContextMenuItem[]` |  |  |
| `children` | `React.ReactNode` | yes |  |
| `style` | `React.CSSProperties` |  |  |
| `className` | `string` |  | Applied to the popup menu element. |

## `MenuItemsProps` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | `ContextMenuItem[]` | yes |  |
| `onSelect` | `() => void` |  | Called after any item is chosen; use it to close the menu. |
