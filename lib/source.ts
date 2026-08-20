import { loader } from "fumadocs-core/source"
import { defineDocs } from "fumadocs-mdx/macro"

/**
 * Content collection for `content/docs`.
 *
 * Both `.md` and `.mdx` files are picked up. `meta.json` files in the same
 * folders control sidebar titles and page ordering.
 */
const docs = defineDocs({
  dir: "content/docs",
  docs: {
    files: ["**/*.md", "**/*.mdx"],
  },
})

export const source = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
})
