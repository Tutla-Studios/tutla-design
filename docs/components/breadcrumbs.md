---
title: "Breadcrumbs"
summary: "Trail of links to the current page."
created: "2026-12-06"
updated: "2026-12-06"
isdoc: true
---

# Breadcrumbs

`Components` · import from `@tutla/design`

Trail of links to the current page.

```ts
import { Breadcrumbs } from "@tutla/design";
```

## `BreadcrumbItem` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | yes |  |
| `href` | `string` |  | Leave out for the current page. |

## `BreadcrumbsProps` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | `BreadcrumbItem[]` | yes |  |
| `style` | `React.CSSProperties` |  |  |
| `className` | `string` |  |  |
