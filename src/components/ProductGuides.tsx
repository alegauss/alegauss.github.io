import type { Project } from "../data/projects.ts"
import { guideLinks } from "../data/guide.ts"
import { GUIDES } from "../data/guides/index.ts"

/* AG41: where a product is used in a guide, linked to the section itself. */

export function ProductGuides({ project }: Readonly<{ project: Project }>) {
  const links = guideLinks(GUIDES, project.id)
  if (!links.length) return null
  return (
    <section className="mb-10" aria-labelledby="in-a-guide" data-product-guides>
      <h2 id="in-a-guide" className="mb-3 text-lg font-bold">
        Learn it in a guide
      </h2>
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {links.map((l) => (
          <li key={l.href}>
            <a className="underline underline-offset-2" href={l.href}>
              {l.section.title}
            </a>{" "}
            <span className="text-muted-foreground">· {l.guide.title}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
