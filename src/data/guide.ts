/* AG37: a long-form guide as typed data. The page (src/pages/Guide.tsx) and its Markdown
   twin (guideMarkdown, below) are both rendered from one Guide, so an article is one file
   under src/data/guides/ and the two copies cannot drift. The route, sitemap row,
   llms.txt line and OG card come from the route table, as they do for products, and
   scripts/verify.mjs checks that every product a guide names is in the catalogue. */

import { PROJECTS } from "./projects.ts"
import { absolute, productPath } from "./links.ts"
import { SITE } from "./site.ts"

/** A run of inline text: plain words, inline code, an outside link or a product's name
 *  linked to its page. */
export type Inline = string | { code: string } | { text: string; href: string } | { product: string }

export type GuideBlock =
  | { kind: "paragraph"; runs: Inline[] }
  /** Numbered steps, each a short title and what to do; `code` is typed in a terminal. */
  | { kind: "steps"; steps: { title: string; runs: Inline[]; code?: string }[] }
  | { kind: "code"; code: string; lang?: string; caption?: string }
  /** Words the reader types to the coding agent, as opposed to a shell command. */
  | { kind: "prompt"; text: string }
  | { kind: "note"; tone: "note" | "warning"; runs: Inline[] }
  | { kind: "table"; head: string[]; rows: Inline[][] }
  /** Product cards: each links the product page, with the role it plays in this guide. */
  | { kind: "products"; items: { id: string; role: string }[] }
  /** AG39: a workflow as ordered stages, each naming the products that serve it and the
   *  one thing each does there. It describes what each tool does, not an integration. */
  | { kind: "stages"; stages: { title: string; text: string; items: { id: string; role: string }[] }[] }

export interface GuideSection {
  /** The heading's anchor, unique within the guide. */
  id: string
  title: string
  blocks: GuideBlock[]
}

export interface Guide {
  /** Served at /guides/<slug>/. */
  slug: string
  /** The page's h1, and the start of its title tag. */
  title: string
  /** One or two sentences under the title, also the meta description. */
  description: string
  eyebrow: string
  /** The OG card's two lines: the title and its accented ending. */
  card: { title: string; accent: string; line: string }
  /** When the steps were last walked through end to end, YYYY-MM-DD. */
  reviewed: string
  sections: GuideSection[]
}

export const guidePath = (g: Guide | string) => `/guides/${typeof g === "string" ? g : g.slug}/`

const nameOf = (id: string) => PROJECTS.find((p) => p.id === id)?.name ?? id

/** Every product id one section names, in cards or inline, once each, in order. */
export function sectionProducts(s: GuideSection): string[] {
  const ids: string[] = []
  const runs = (rs: Inline[]) => {
    for (const r of rs) if (typeof r === "object" && "product" in r) ids.push(r.product)
  }
  for (const b of s.blocks) {
    if (b.kind === "paragraph" || b.kind === "note") runs(b.runs)
    else if (b.kind === "steps") b.steps.forEach((st) => runs(st.runs))
    else if (b.kind === "table") b.rows.forEach((row) => row.forEach((cell) => runs([cell])))
    else if (b.kind === "products") ids.push(...b.items.map((i) => i.id))
    else if (b.kind === "stages") b.stages.forEach((st) => ids.push(...st.items.map((i) => i.id)))
  }
  return [...new Set(ids)]
}

/** Every product id a guide names, once each, in order. */
export const guideProducts = (g: Guide): string[] => [...new Set(g.sections.flatMap(sectionProducts))]

export interface GuideLink {
  guide: Guide
  section: GuideSection
  href: string
}

/** AG41: the guide sections that name a product, for its page's back links. Derived from
 *  the guides themselves, so a guide edit cannot leave a stale link behind. */
export const guideLinks = (guides: Guide[], productId: string): GuideLink[] =>
  guides.flatMap((guide) => guide.sections.filter((section) => sectionProducts(section).includes(productId)).map((section) => ({ guide, section, href: `${guidePath(guide)}#${section.id}` })))

const fence = (code: string, lang = "") => {
  const ticks = "`".repeat(Math.max(3, ...[...code.matchAll(/`+/g)].map((m) => m[0].length + 1)))
  return `${ticks}${lang}\n${code}\n${ticks}`
}

export const inlineMarkdown = (rs: Inline[]) =>
  rs
    .map((r) => {
      if (typeof r === "string") return r
      if ("code" in r) return `\`${r.code}\``
      if ("product" in r) return `[${nameOf(r.product)}](${absolute(productPath(r.product))})`
      return `[${r.text}](${/^https?:/.test(r.href) ? r.href : absolute(r.href)})`
    })
    .join("")

const productList = (items: { id: string; role: string }[]) => items.map((i) => `- [${nameOf(i.id)}](${absolute(productPath(i.id))}): ${i.role}`).join("\n")

function blockMarkdown(b: GuideBlock): string {
  switch (b.kind) {
    case "paragraph":
      return inlineMarkdown(b.runs)
    case "steps":
      return b.steps.map((s, i) => [`${i + 1}. **${s.title}** ${inlineMarkdown(s.runs)}`, ...(s.code ? ["", fence(s.code).replace(/^/gm, "   ")] : [])].join("\n")).join("\n")
    case "code":
      return [...(b.caption ? [b.caption, ""] : []), fence(b.code, b.lang)].join("\n")
    case "prompt":
      return `Type to the agent:\n\n${b.text.replace(/^/gm, "> ")}`
    case "note":
      return `> **${b.tone === "warning" ? "Warning" : "Note"}:** ${inlineMarkdown(b.runs)}`
    case "table": {
      const cell = (s: string) => s.replace(/\|/g, "\\|")
      return [`| ${b.head.map(cell).join(" | ")} |`, `| ${b.head.map(() => "---").join(" | ")} |`, ...b.rows.map((row) => `| ${row.map((c) => cell(inlineMarkdown([c]))).join(" | ")} |`)].join("\n")
    }
    case "products":
      return productList(b.items)
    case "stages":
      return b.stages.map((s, i) => [`### ${i + 1}. ${s.title}`, "", s.text, "", productList(s.items)].join("\n")).join("\n\n")
  }
}

const plain = (rs: Inline[]) =>
  rs.map((r) => (typeof r === "string" ? r : "code" in r ? r.code : "product" in r ? nameOf(r.product) : r.text)).join("")

/** A section's prose in plain text: its paragraphs and notes, and the titles of its steps. */
export function sectionText(s: GuideSection): string {
  const parts: string[] = []
  for (const b of s.blocks) {
    if (b.kind === "paragraph" || b.kind === "note") parts.push(plain(b.runs))
    else if (b.kind === "steps") parts.push(b.steps.map((st) => st.title).join(" "))
    else if (b.kind === "stages") parts.push(b.stages.map((st) => `${st.title}: ${st.text}`).join(" "))
  }
  return parts.join(" ").replace(/\s+/g, " ").trim()
}

/** AG42: schema.org for a guide — a TechArticle for the page and a HowTo whose steps are
 *  its numbered sections, each pointing at its own heading. */
export function guideJsonLd(g: Guide) {
  const url = absolute(guidePath(g))
  const author = { "@type": "Person", name: SITE.author, url: SITE.origin }
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "TechArticle", headline: g.title, description: g.description, url, dateModified: g.reviewed, author, inLanguage: "en" },
      {
        "@type": "HowTo",
        name: g.title,
        description: g.description,
        url,
        step: g.sections.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: sectionText(s) || s.title, url: `${url}#${s.id}` })),
      },
    ],
  }
}

/** The guide's Markdown twin: the same sections and blocks the page renders. */
export function guideMarkdown(g: Guide): string {
  return [
    `# ${g.title}`,
    "",
    g.description,
    "",
    `Last walked through: ${g.reviewed}`,
    ...g.sections.flatMap((s) => ["", `## ${s.title}`, ...s.blocks.flatMap((b) => ["", blockMarkdown(b)])]),
  ].join("\n")
}
