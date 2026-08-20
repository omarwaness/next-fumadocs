# Next.js template

This is a Next.js template with shadcn/ui.

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button";
```

## Documentation (Fumadocs)

Docs live at `/docs` and are powered by [Fumadocs](https://fumadocs.dev).

### Writing content

Add `.md` or `.mdx` files under `content/docs`. Both extensions go through the
same pipeline. Each file needs frontmatter:

```mdx
---
title: My page
description: Shown under the title and in search results.
---
```

`meta.json` in a folder controls its sidebar title and page order.

### Where things live

| File | Purpose |
| ---- | ------- |
| `source.config.ts` | Global MDX options — remark/rehype plugins, Shiki |
| `lib/source.ts` | The `content/docs` collection and its page tree |
| `lib/layout.shared.tsx` | Navbar title, logo and top-level links |
| `components/mdx.tsx` | Components available inside MDX (register your own here) |
| `app/docs/layout.tsx` | The docs shell — sidebar, nav, TOC |
| `app/docs/[[...slug]]/page.tsx` | Renders a single page |
| `app/api/search/route.ts` | Search endpoint backing the search dialog |

### Theming

`app/globals.css` imports `fumadocs-ui/css/shadcn.css`, which maps every
`--color-fd-*` variable onto the shadcn tokens already defined in that file. Change
your shadcn theme and the docs follow. `next-themes` is owned by
`components/theme-provider.tsx`; Fumadocs' own theme provider is disabled in
`app/layout.tsx`.

### Customizing further

1. Pass props to the layouts (`DocsLayout`, `DocsPage`) — most accept JSX.
2. Target the versioned `id` / `data-*` attributes (`#nd-docs-layout`, `#nd-sidebar`, `[data-toc-popover]`) from CSS.
3. Eject component source with `npx @fumadocs/cli@latest customize` when you need full control.

See the [customization guide](https://fumadocs.dev/docs/guides/customize-ui).
