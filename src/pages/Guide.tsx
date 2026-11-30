import { Fragment } from "react"
import { Island } from "../islands.tsx"
import { projectById } from "../data/projects.ts"
import { productPath } from "../data/links.ts"
import { guideJsonLd, type Guide as GuideData, type GuideBlock, type Inline } from "../data/guide.ts"
import { ProjectTile, accentStyle } from "../components/ProjectTile.tsx"

/* AG37: renders a guide's blocks to HTML. Its Markdown twin is guideMarkdown in
   src/data/guide.ts, over the same data; a new block kind is added to both. */

function Runs({ runs }: Readonly<{ runs: Inline[] }>) {
  return (
    <>
      {runs.map((r, i) =>
        typeof r === "string" ? (
          <Fragment key={i}>{r}</Fragment>
        ) : "code" in r ? (
          <code key={i}>{r.code}</code>
        ) : "product" in r ? (
          <a key={i} className="underline underline-offset-2" href={productPath(r.product)}>
            {projectById(r.product).name}
          </a>
        ) : (
          <a key={i} className="underline underline-offset-2" href={r.href}>
            {r.text}
          </a>
        ),
      )}
    </>
  )
}

function Code({ code, label, wrap }: Readonly<{ code: string; label: string; wrap?: boolean }>) {
  return (
    <div className="hub-code">
      <pre className={wrap ? "hub-wrap" : undefined}>{code}</pre>
      <Island name="copy" props={{ text: code, label }} />
    </div>
  )
}

function Block({ block }: Readonly<{ block: GuideBlock }>) {
  switch (block.kind) {
    case "paragraph":
      return (
        <p className="m-0 leading-relaxed">
          <Runs runs={block.runs} />
        </p>
      )
    case "steps":
      return (
        <ol className="m-0 flex list-none flex-col gap-4 p-0" data-guide-steps>
          {block.steps.map((s, i) => (
            <li key={s.title} className="hub-card">
              <span className="hub-kind">Step {i + 1}</span>
              <h3 className="m-0 text-lg font-bold">{s.title}</h3>
              <p className="m-0 leading-relaxed text-muted-foreground">
                <Runs runs={s.runs} />
              </p>
              {s.code ? <Code code={s.code} label={`Copy the command for step ${i + 1}`} /> : null}
            </li>
          ))}
        </ol>
      )
    case "code":
      return (
        <figure className="m-0 flex flex-col gap-2">
          {block.caption ? <figcaption className="text-sm text-muted-foreground">{block.caption}</figcaption> : null}
          <Code code={block.code} label="Copy the command" />
        </figure>
      )
    case "prompt":
      return (
        <figure className="m-0 flex flex-col gap-2" data-guide-prompt>
          <figcaption className="text-xs font-bold tracking-[0.08em] text-muted-foreground uppercase">Type to the agent</figcaption>
          <Code code={block.text} label="Copy the prompt" wrap />
        </figure>
      )
    case "note":
      return (
        <aside className="hub-card" role="note">
          <b>{block.tone === "warning" ? "Warning" : "Note"}</b>
          <p className="m-0 leading-relaxed text-muted-foreground">
            <Runs runs={block.runs} />
          </p>
        </aside>
      )
    case "table":
      return (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col" className="border-b border-border p-2 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} className="border-b border-border p-2 align-top">
                      <Runs runs={[cell]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case "products":
      return <ProductCards items={block.items} />
    case "stages":
      return (
        <ol className="m-0 flex list-none flex-col gap-4 p-0" data-guide-stages>
          {block.stages.map((s, i) => (
            <li key={s.title} className="hub-card">
              <span className="hub-kind">Stage {i + 1}</span>
              <h3 className="m-0 text-xl font-bold">{s.title}</h3>
              <p className="m-0 leading-relaxed text-muted-foreground">{s.text}</p>
              <ProductCards items={s.items} />
            </li>
          ))}
        </ol>
      )
  }
}

function ProductCards({ items }: Readonly<{ items: { id: string; role: string }[] }>) {
  return (
    <ul className="hub-above m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-3 p-0">
      {items.map(({ id, role }) => {
        const p = projectById(id)
        return (
          <li key={id}>
            <a href={productPath(p)} className="hub-accent flex h-full items-start gap-3 rounded-[var(--vg-radius-control)] border border-border bg-card p-3 hover:border-[var(--vg-brand-light)]" style={accentStyle(p)}>
              <ProjectTile project={p} />
              <span className="min-w-0">
                <b className="block">{p.name}</b>
                <small className="block leading-snug text-muted-foreground">{role}</small>
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export function Guide({ guide }: Readonly<{ guide: GuideData }>) {
  return (
    <article className="hub-prose" data-guide={guide.slug}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd(guide)).replace(/</g, "\\u003c") }} />
      <header className="vg-site-wrap max-w-[820px]! pt-16! pb-6!">
        <div className="vg-site-eyebrow">{guide.eyebrow}</div>
        <h1 className="m-0 mb-4 text-5xl font-black tracking-tight">{guide.title}</h1>
        <p className="m-0 text-lg leading-relaxed text-muted-foreground">{guide.description}</p>
        <p className="m-0 mt-3 text-sm text-muted-foreground">Last walked through: {guide.reviewed}</p>
      </header>
      {guide.sections.map((s) => (
        <section key={s.id} className="vg-site-wrap max-w-[820px]! flex flex-col gap-4 py-6!" aria-labelledby={s.id}>
          <h2 id={s.id} className="m-0 text-3xl font-extrabold tracking-tight">
            {s.title}
          </h2>
          {s.blocks.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </section>
      ))}
    </article>
  )
}
