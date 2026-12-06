---
title: "Avatar"
summary: "Round user picture that falls back to a gold initial."
created: "2026-12-06"
updated: "2026-12-06"
isdoc: true
---

# Avatar

`Primitives` · import from `@tutla/design`

Round user picture that falls back to a gold initial.

```ts
import { Avatar } from "@tutla/design";
```

## `AvatarProps` props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | yes | Person's name. Its first letter is the fallback. |
| `src` | `string \| null` |  |  |
| `size` | `number` |  |  |
| `style` | `React.CSSProperties` |  |  |
| `className` | `string` |  |  |
