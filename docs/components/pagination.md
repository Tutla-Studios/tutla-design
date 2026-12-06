---
title: "Pagination"
summary: "Previous / next pager with a window of page numbers."
created: "2026-12-06"
updated: "2026-12-06"
isdoc: true
---

# Pagination

`Components` · import from `@tutla/design`

Previous / next pager with a window of page numbers. Works in server
components with `getHref`, or in client ones with `onPageChange`.

```tsx
<Pagination page={page} pageCount={9} getHref={(p) => `/search?page=${p}`} />
```

```ts
import { Pagination } from "@tutla/design";
```

## `PaginationProps` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `page` | `number` | yes | Current page, starting at 1. |
| `pageCount` | `number` |  | Total pages. Leave out when unknown and pass `hasNext` instead. |
| `hasNext` | `boolean` |  |  |
| `getHref` | `(page: number) => string` |  | Build a URL per page (server-rendered lists). |
| `onPageChange` | `(page: number) => void` |  | Handle page changes in state (client lists). |
| `compact` | `boolean` |  | Show "2 / 9" in place of numbered buttons. |
| `style` | `React.CSSProperties` |  |  |
| `className` | `string` |  |  |
