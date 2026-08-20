---
title: Markdown example
description: A plain .md file, rendered by the same pipeline.
---

This file is plain **Markdown** (`.md`), not MDX. It is picked up by the same
collection and rendered with the same components.

## Lists and code

1. Frontmatter sets the title and description.
2. Headings feed the table of contents on the right.
3. Code blocks get Shiki highlighting.

```bash
pnpm dev
```

> Blockquotes, tables and links all inherit the shadcn palette.

| Extension | Supported |
| --------- | --------- |
| `.md`     | yes       |
| `.mdx`    | yes       |
