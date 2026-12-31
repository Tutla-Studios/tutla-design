---
title: "Navbar"
summary: "Fixed top navigation."
created: "2026-07-07"
updated: "2026-12-31"
isdoc: true
---

# Navbar

`Components` · import from `@tutla/design`

Fixed top navigation. Transparent at the top of the page, frosts on scroll.
The links and social icons move into a hamburger drawer on phones, and on any
wider screen where they don't fit in one row. Fully data-driven: pass your
own `links`, `social` icons and an `action` (e.g. a sign-in `Button`), which
stays in the bar at every size.

```ts
import { Navbar } from "@tutla/design";
```

## `NavLink` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | yes |  |
| `href` | `string` | yes |  |
| `external` | `boolean` |  |  |
| `accent` | `boolean` |  | Colour the link gold. |

## `SocialLink` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `href` | `string` | yes |  |
| `icon` | `React.ReactNode` | yes |  |

## `NavbarProps` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `brand` | `string` |  |  |
| `brandSuffix` | `string` |  |  |
| `brandHref` | `string` |  | Where the brand links to. |
| `links` | `NavLink[]` |  |  |
| `social` | `SocialLink[]` |  |  |
| `action` | `React.ReactNode` |  |  |
| `style` | `React.CSSProperties` |  |  |
| `className` | `string` |  |  |
