---
title: "FieldLabel"
summary: "The label used by form fields, standalone."
created: "2026-12-06"
updated: "2026-12-06"
isdoc: true
---

# FieldLabel

`Primitives` · import from `@tutla/design`

The label used by form fields, standalone. For controls without a `label`
prop of their own, such as a `CategoryBar`.

```ts
import { FieldLabel } from "@tutla/design";
```

## `FieldLabelProps` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` |  |  |
| `htmlFor` | `string` |  | `id` of the field this labels. |
| `style` | `React.CSSProperties` |  |  |
| `className` | `string` |  |  |
