import { defineConfig } from "fumadocs-mdx/config"

/**
 * Global Fumadocs MDX options.
 *
 * This is the place to add remark/rehype plugins, tweak Shiki syntax
 * highlighting, or swap the MDX preset. Collections themselves live in
 * `lib/source.ts` (via the `defineDocs` macro).
 *
 * Docs: https://fumadocs.dev/docs/mdx/global
 */
export default defineConfig({
  mdxOptions: {
    // remarkPlugins: [],
    // rehypePlugins: (v) => [...v],
  },
})
