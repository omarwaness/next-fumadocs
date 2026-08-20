import { Accordion, Accordions } from "fumadocs-ui/components/accordion"
import { Step, Steps } from "fumadocs-ui/components/steps"
import { Tab, Tabs } from "fumadocs-ui/components/tabs"
import defaultMdxComponents from "fumadocs-ui/mdx"
import type { MDXComponents } from "mdx/types"

/**
 * Components available to every `.md` / `.mdx` file.
 *
 * `defaultMdxComponents` covers headings, links, tables, code blocks, `Callout`
 * and `Card`/`Cards`. Anything else has to be registered here — including your
 * own shadcn components:
 *
 *   import { Button } from "@/components/ui/button"
 *   ...
 *   return { ...defaultMdxComponents, Button, ...components }
 *
 * You can also override an HTML element, e.g. `h1: MyHeading`.
 */
export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    Accordion,
    Accordions,
    Step,
    Steps,
    Tab,
    Tabs,
    ...components,
  }
}

export const useMDXComponents = getMDXComponents
