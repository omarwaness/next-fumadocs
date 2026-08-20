import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared"

/**
 * Shared layout options for every Fumadocs layout (docs, home, ...).
 *
 * Customize the navbar title, logo, top-level links and GitHub URL here.
 * Docs: https://fumadocs.dev/docs/guides/customize-ui
 */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: "Fuma",
    },
    links: [
      {
        text: "Documentation",
        url: "/docs",
        active: "nested-url",
      },
    ],
  }
}
