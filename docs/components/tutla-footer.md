---
title: "TutlaFooter"
summary: "The footer every Tutla site shares: wordmark, social icons, five link columns (apps, Minecraft, developers, studio, legal) and a bottom bar."
created: "2026-12-26"
updated: "2026-12-26"
isdoc: true
---

# TutlaFooter

`Components` · import from `@tutla/design`

## tutlaFooterColumns

The shared link columns: apps, Minecraft, developers, studio and legal. `home` is tutla.net's address ("" for relative links on tutla.net).

```ts
import { tutlaFooterColumns } from "@tutla/design";
```

The footer every Tutla site shares: wordmark, social icons, five link columns
(apps, Minecraft, developers, studio, legal) and a bottom bar. Data-driven, so a site can add its own columns.

```tsx
<TutlaFooter brandSuffix=" wiki" site="wiki.tutla.net" />
<TutlaFooter home="" site="tutla.net" />   // on tutla.net itself
```

```ts
import { TutlaFooter } from "@tutla/design";
```

## `FooterColumn` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | `string` | yes |  |
| `links` | `NavLink[]` | yes |  |

## `FooterSocial` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | yes |  |
| `href` | `string` | yes |  |
| `icon` | `React.ReactNode` | yes |  |

## `TutlaFooterProps` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `brandSuffix` | `string` |  | Text after the "tutla" wordmark, e.g. ".net" or " wiki". |
| `brandHref` | `string` |  | Where the wordmark links to. |
| `blurb` | `string` |  | Short line under the wordmark. |
| `home` | `string` |  | Base address of tutla.net. Links to tutla.net pages are built from it, so tutla.net itself can pass `""` to get relative links. |
| `columns` | `FooterColumn[]` |  | Replace the shared link columns. Defaults to `tutlaFooterColumns(home)`. |
| `extraColumns` | `FooterColumn[]` |  | Extra columns for this site, placed before the shared ones. |
| `social` | `FooterSocial[]` |  | Replace the icon row. Defaults to `TUTLA_FOOTER_SOCIAL`. |
| `site` | `string` |  | Small label at the bottom right, e.g. the site's domain. |
| `style` | `React.CSSProperties` |  |  |
| `className` | `string` |  |  |
