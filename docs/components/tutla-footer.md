---
title: "TutlaFooter"
summary: "The footer every Tutla site shares."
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

The footer every Tutla site shares. A site puts its own columns first with
`siteColumns`, beside the wordmark; the shared studio columns (apps,
Minecraft, developers, studio, legal) then sit in a row of their own below.
Without site columns, the shared columns sit beside the wordmark.

```tsx
<TutlaFooter home="" site="tutla.net" />   // on tutla.net itself
<TutlaFooter
  brandSuffix=" wiki" brandHref="/" site="wiki.tutla.net"
  siteColumns={[{ title: "Wiki", links: [{ label: "Getting started", href: "/tutla-wiki" }] }]}
/>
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
| `brand` | `string` |  | The wordmark. Defaults to "tutla"; a product can use its own name, e.g. "tuskcord". |
| `brandSuffix` | `string` |  | Text after the wordmark, e.g. ".net", " wiki" or ".tutla.net". |
| `brandHref` | `string` |  | Where the wordmark links to. |
| `blurb` | `string` |  | Short line under the wordmark. |
| `home` | `string` |  | Base address of tutla.net. Links to tutla.net pages are built from it, so tutla.net itself can pass `""` to get relative links. |
| `siteColumns` | `FooterColumn[]` |  | This site's own columns, as many as it needs. They come first, beside the wordmark, and the shared studio columns move to a row of their own below. |
| `hideShared` | `string[]` |  | Titles of shared columns to leave out on this site, e.g. `["Legal"]`. |
| `sharedColumns` | `FooterColumn[]` |  | Replace the shared studio columns. Defaults to `tutlaFooterColumns(home)`. |
| `sharedTitle` | `string` |  | Heading over the shared row when the site has its own columns. |
| `extraColumns` | `FooterColumn[]` |  | @deprecated Use `siteColumns`. |
| `columns` | `FooterColumn[]` |  | @deprecated Use `sharedColumns`. |
| `social` | `FooterSocial[]` |  | Replace the icon row. Defaults to `TUTLA_FOOTER_SOCIAL`. |
| `copyright` | `React.ReactNode` |  | Text at the bottom left. Defaults to "© <year> Tutla. Useful, open, and actually good." |
| `site` | `string` |  | This site's domain, e.g. "wiki.tutla.net". Shown in the bottom bar, and shared links that point to this site's own home page are left out. |
| `style` | `React.CSSProperties` |  |  |
| `className` | `string` |  |  |
