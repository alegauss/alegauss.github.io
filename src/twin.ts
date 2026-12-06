/* The Markdown twin of every page (index.md beside index.html) and llms.txt (AG6).
   Written from the same data as the pages rather than scraped from their HTML, so an
   agent reading the twin gets every fact the page states and none of its chrome. */

import { SITE } from "./data/site.ts"
import { LINES } from "./data/lines.ts"
import { PROJECTS, type Project } from "./data/projects.ts"
import { absolute, asset, linePath, productPath, productSite } from "./data/links.ts"
import { NUMBERS_AS_OF, numbersOf, recordsOf, shipsOf, shipTitle, type DatedShip } from "./data/records.ts"
import { LAB_FIGURES } from "./data/lab.ts"
import { MARKETPLACE, marketplaceAdd, pluginFor, pluginInstall } from "./data/plugins.ts"
import { ROUTES, routeFor } from "./routes.tsx"
import { changelogShips } from "./pages/Changelog.tsx"
import { METHOD_CORE, METHOD_STEPS, METHOD_TRACKS } from "./pages/Method.tsx"
import { MATURITY_LABELS } from "./data/availability.ts"
import { availabilityAction } from "./components/Availability.tsx"
import { METHOD_CYCLE, METHOD_USES } from "./data/method.ts"
import { homeUpdates } from "./pages/Home.tsx"
import { DEMONSTRATIONS } from "./data/demonstrations.ts"
import { SHOWCASE_IDS } from "./components/HomeShowcase.tsx"
import { developmentRelations } from "./data/relationships.ts"
import { GUIDES } from "./data/guides/index.ts"
import { guideLinks, guideMarkdown, guidePath } from "./data/guide.ts"
import { GETTING_STARTED } from "./data/guides/getting-started.ts"

const link = (text: string, href: string) => `[${text}](${/^https?:/.test(href) ? href : absolute(href)})`
const item = (p: Project) => `- ${link(p.name, productPath(p))} — ${MATURITY_LABELS[p.availability.state]} (${p.availability.channel}). ${p.blurb}`
const ship = (s: DatedShip, product = true) => `- ${s.date ?? "undated"}${product ? ` · ${s.project.name}` : ""} · ${s.id}: ${shipTitle(s)}`

function product(p: Project): string {
  const r = recordsOf(p)
  const n = numbersOf(p)
  const plugin = pluginFor(p.id)
  const site = productSite(p)
  const out = [
    `# ${p.name}`,
    "",
    `${p.kind} · ${p.lines.map((id) => LINES.find((l) => l.id === id)!.name).join(" · ")}`,
    "",
    p.pitch,
    "",
    `Who it is for: ${p.audience}`,
    "",
    `What you get: ${p.outcome}`,
    "",
    `- Availability: ${MATURITY_LABELS[p.availability.state]} (${p.availability.channel}); reviewed ${p.availability.reviewed}. ${p.availability.evidence}`,
    `- Availability source: ${p.availability.source}`,
    `- ${availabilityAction(p).label}: ${p.availability.href.startsWith("#") ? absolute(productPath(p)) + p.availability.href : p.availability.href}`,
    `- Platform: ${p.platform}`,
    `- Licence: ${p.licence}`,
    ...(site ? [`- Product site: ${absolute(site)}`] : []),
    ...(p.docs ? [`- Documentation: ${/^https?:/.test(p.docs) ? p.docs : absolute(asset(p.docs))}`] : []),
    ...(p.download ? [`- Download: ${p.download}`] : []),
    `- Source: ${p.repo}`,
  ]
  const stats = [
    ...(n.stars !== undefined ? [`${n.stars} GitHub stars`] : []),
    ...(n.release ? [`latest release ${n.release.tag}${n.release.date ? ` (${n.release.date})` : ""}${n.release.downloads !== undefined ? `, ${n.release.downloads} downloads` : ""}`] : []),
    ...(n.pypiLastMonth !== undefined ? [`${n.pypiLastMonth} PyPI downloads in the last 30 days`] : []),
  ]
  if (stats.length) out.push("", `Public numbers as of ${NUMBERS_AS_OF}: ${stats.join("; ")}.`)
  const steps = [...(plugin ? [{ label: "Claude Code plugin", command: `${marketplaceAdd}\n${pluginInstall(plugin.name)}` }] : []), ...p.install]
  const relations = developmentRelations(p.id)
  const demo = DEMONSTRATIONS[p.id]
  if (demo) out.push("", `## ${demo.title}`, "", demo.caption, ...demo.images.map((image) => `![${image.alt}](${absolute(image.src)})\n${image.label}. Source: ${image.original}`), "", link(demo.credit, demo.creditUrl), link("Example provenance", demo.source), link("Credits and licences", "/demos/SOURCES.md"))
  if (relations.length) {
    out.push("", "## Development relationships", "", "These describe how we build. Applications run independently; users do not need these development tools.")
    for (const relation of relations) out.push(`- ${relation.type === "built-with" ? "Built with" : "Used to build"}: ${link(relation.related.name, productPath(relation.related))} — ${relation.role} ${link(relation.basis, relation.source)}; reviewed ${relation.reviewed}.`)
  }
  if (steps.length) {
    out.push("", "## Install")
    for (const s of steps) out.push("", `${s.label}:`, "", "```", s.command, "```")
  }
  const guides = guideLinks(GUIDES, p.id)
  if (guides.length) out.push("", "## Learn it in a guide", "", ...guides.map((l) => `- ${link(l.section.title, l.href)} · ${l.guide.title}`))
  out.push("", "## What comes next", "", `From ${r.roadmapFile} at ${r.sha.slice(0, 7)}.`)
  const open = r.blocks.filter((b) => b.open.length)
  if (!open.length) out.push("", "Nothing is open on this product's roadmap right now.")
  for (const b of open) out.push("", `### Block ${b.label} — ${b.title}`, "", ...b.open.map((l) => `- ${l.status} ${l.symptom}`))
  const ships = shipsOf([p]).slice(0, 8)
  if (ships.length) out.push("", "## Recently shipped", "", ...ships.map((s) => ship(s, false)), "", `All entries: ${absolute(`/changelog/${p.id}/`)}`)
  return out.join("\n")
}

function body(path: string): string {
  const route = routeFor(path)
  if (path === "/") {
    const flagship = SITE.flagship ? PROJECTS.find((p) => p.id === SITE.flagship) : undefined
    return [
      `# ${SITE.title}`,
      "",
      SITE.description,
      "",
      `${SITE.heroTitle} ${SITE.heroAccent}`,
      "",
      SITE.positioning,
      "",
      SITE.headline,
      link("Find a product", "/#products"),
      link("How we build", "/method/"),
      "",
      SITE.method,
      "",
      "## AI on your own PC. See the results.",
      "",
      ...SHOWCASE_IDS.flatMap((id) => {
        const demo = DEMONSTRATIONS[id]
        return [item(PROJECTS.find((p) => p.id === id)!), demo.caption, ...demo.images.map((image) => `![${image.alt}](${absolute(image.src)})`), link(demo.credit, demo.creditUrl), link("Example provenance", demo.source), ""]
      }),
      ...(flagship ? [`Flagship: ${link(flagship.name, productPath(flagship))} — ${flagship.blurb}`] : []),
      "",
      "## Product lines",
      "",
      ...LINES.map((l) => `- ${link(l.name, linePath(l.id))} — ${l.promise}`),
      "",
      "## Built with our own tools",
      "",
      SITE.method,
      link(`${GETTING_STARTED.title} (getting-started guide)`, guidePath(GETTING_STARTED)),
      link("Read the method and project evidence", "/method/"),
      "",
      "## Every product",
      "",
      ...PROJECTS.map(item),
      "",
      "## Recent updates",
      "",
      ...homeUpdates().map((s) => `- ${link(s.project.name + " updates", `/changelog/${s.project.id}/`)}${s.date ? ` \u2014 ${s.date}` : ""}`),
      link("Every product's changelog", "/changelog/"),
      "",
      "## About",
      "",
      `Every product here is made by Alexandre Oliveira (alegauss), a software developer in Brazil. He also builds ${link(SITE.orgs.viglet.name, SITE.orgs.viglet.url)}, open-source enterprise search and content tools (Viglet Turing, Viglet Shio and Viglet Dumont), and the ${link(SITE.orgs.japode.name, SITE.orgs.japode.url)} apps. His other sites:`,
      "",
      ...SITE.works.map((w) => `- ${link(w.name, w.url)}: ${w.about}.`),
      "",
      `Elsewhere: ${SITE.profiles.join(", ")}.`,
    ].join("\n")
  }
  const line = LINES.find((l) => linePath(l.id) === path)
  if (line) return [`# ${line.name}`, "", line.promise, "", line.lead, "", ...PROJECTS.filter((p) => p.lines.includes(line.id)).map(item)].join("\n")
  const p = PROJECTS.find((x) => productPath(x) === path)
  if (p) return product(p)
  const guide = GUIDES.find((g) => guidePath(g) === path)
  if (guide) return guideMarkdown(guide)
  if (path.startsWith("/changelog/")) {
    const id = path.split("/")[2]
    const proj = PROJECTS.find((x) => x.id === id)
    const lineOf = LINES.find((l) => path === `/changelog/lines/${l.slug}/`)
    const ships = proj
      ? changelogShips({ kind: "product", project: proj })
      : lineOf
        ? changelogShips({ kind: "line", line: lineOf })
        : changelogShips({ kind: "all" })
    return [`# ${route.title}`, "", route.description, "", ...ships.map((s) => ship(s, !proj))].join("\n")
  }
  if (path === "/method/") {
    return [
      "# The method",
      "",
      route.description,
      "",
      "The applications are independent. Development tools are not runtime requirements.",
      "",
      "## Plan, implement, test, commit. Repeat.",
      "",
      ...METHOD_CYCLE.map((step, i) => `${i + 1}. ${step.title}: ${step.text}`),
      "Tests and commits repeat throughout development; a failed check sends work back through implementation and testing.",
      "",
      "## Documented development use",
      "",
      "Repository evidence is pinned; owner-confirmed practice is identified separately and is not independently verified by configuration files.",
      ...METHOD_USES.map((use) => `- ${link(PROJECTS.find((p) => p.id === use.application)!.name, productPath(use.application))}: ${link(use.tool, productPath(use.tool))} — ${use.role} ${link(use.basis, use.source)}; reviewed ${use.reviewed}.`),
      "",
      "## Suggested tracks",
      "",
      "Possible tool combinations, rather than evidence that each combination shipped.",
      "",
      ...METHOD_TRACKS.flatMap((t, i) => [
        `### Track ${i + 1}: ${t.title}`,
        "",
        t.promise,
        "",
        ...t.tools.map(({ id, role }) => `- ${link(PROJECTS.find((x) => x.id === id)!.name, productPath(id))}: ${role}`),
        `- Plus the shared core: ${METHOD_CORE.map((id) => link(PROJECTS.find((x) => x.id === id)!.name, productPath(id))).join(", ")}`,
        "",
      ]),
      "## The shared core",
      "",
      ...METHOD_STEPS.flatMap((s, i) => [
        `### ${i + 1}. ${s.title}`,
        "",
        s.text,
        "",
        `Tools: ${s.tools.map((id) => link(PROJECTS.find((x) => x.id === id)!.name, productPath(id))).join(", ")}`,
        "",
      ]),
      "## Measured, not claimed",
      "",
      ...LAB_FIGURES.map((f) => `- ${f.value} ${f.label} — “${f.quote}” (${f.url})`),
    ].join("\n")
  }
  if (path === "/plugins/") {
    return [
      "# Claude Code plugins",
      "",
      MARKETPLACE.description,
      "",
      "```",
      marketplaceAdd,
      "```",
      "",
      ...MARKETPLACE.plugins.map((pl) => `- ${pl.name}: \`${pluginInstall(pl.name)}\` — ${pl.description}`),
    ].join("\n")
  }
  return `# ${route.title}\n\n${route.description}`
}

export const twin = (path: string) => `${body(path)}\n`

/** llms.txt: the site's index for a language model, in the llmstxt.org shape. */
export function llmsTxt(): string {
  const sections = ["Site", "Guides", "Product lines", "Products", "Changelog"] as const
  return (
    [
      `# ${SITE.name}`,
      "",
      `> ${SITE.description}`,
      "",
      "Every page has a Markdown twin: append index.md to its URL.",
      ...sections.flatMap((s) => [
        "",
        `## ${s}`,
        "",
        ...ROUTES.filter((r) => r.index && r.section === s).map((r) => `- [${r.title}](${absolute(`${r.path}index.md`)}): ${r.description}`),
      ]),
      "",
      "## Product sites",
      "",
      ...PROJECTS.filter((p) => productSite(p)).map((p) => `- [${p.name}](${absolute(productSite(p)!)}): ${p.blurb}`),
    ].join("\n") + "\n"
  )
}
