---
title: "Sidebar"
summary: "Side navigation for dashboards."
created: "2026-12-06"
updated: "2026-12-06"
isdoc: true
---

# Sidebar

`Components` · import from `@tutla/design`

Side navigation for dashboards. Place it in a `tutla-sidebar-layout` element
next to your content: below 768px it becomes a scrolling bar on top.

```tsx
<div className="tutla-sidebar-layout">
  <Sidebar title="Admin" items={items} />
  <main>…</main>
</div>
```

```ts
import { Sidebar } from "@tutla/design";
```

## `SidebarItem` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | yes |  |
| `href` | `string` | yes |  |
| `icon` | `React.ReactNode` |  |  |
| `active` | `boolean` |  |  |

## `SidebarProps` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | `SidebarItem[]` | yes |  |
| `title` | `string \| null` |  |  |
| `style` | `React.CSSProperties` |  |  |
| `className` | `string` |  |  |
