---
title: "Spinner"
summary: "Indeterminate loading ring."
created: "2026-12-06"
updated: "2026-12-06"
isdoc: true
---

# Spinner

`Primitives` · import from `@tutla/design`

Indeterminate loading ring. Inherits `currentColor` inline; gold when `block`.

```ts
import { Spinner } from "@tutla/design";
```

## `SpinnerProps` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `size` | `number` |  |  |
| `label` | `string` |  | Accessible label. |
| `block` | `boolean` |  | Centre the spinner in a padded block, for loading a whole section. |
| `style` | `React.CSSProperties` |  |  |
| `className` | `string` |  |  |
