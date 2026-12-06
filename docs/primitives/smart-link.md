---
title: "SmartLink"
summary: "Unstyled anchor used by every linking component."
created: "2026-12-06"
updated: "2026-12-06"
isdoc: true
---

# SmartLink

`Primitives` · import from `@tutla/design`

## LinkProvider

Makes every link in the system use your router's link component, so internal
navigation stays client-side. Without it, links are plain `<a>` tags. Call it
from a client component.

```tsx
<LinkProvider component={Link}>{children}</LinkProvider>
```

```ts
import { LinkProvider } from "@tutla/design";
```

Unstyled anchor used by every linking component. Renders the `LinkProvider`
component for internal URLs and a plain `<a>` for absolute or external ones.

```ts
import { SmartLink } from "@tutla/design";
```

## `LinkProviderProps` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `component` | `React.ElementType` | yes | Router link to render for internal URLs, e.g. `next/link`. |
| `children` | `React.ReactNode` |  |  |

## `SmartLinkProps` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `href` | `string` | yes |  |
| `external` | `boolean` |  | Open in a new tab. |
| `innerRef` | `React.Ref<HTMLAnchorElement>` |  |  |
