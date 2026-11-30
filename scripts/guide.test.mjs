import { test } from "node:test"
import assert from "node:assert/strict"
import { guideJsonLd, guideLinks, guideMarkdown, guidePath, guideProducts } from "../src/data/guide.ts"

const fixture = {
  slug: "fixture",
  title: "A fixture guide",
  description: "Exercises every block kind.",
  eyebrow: "Guide",
  card: { title: "A fixture", accent: "guide.", line: "Every block kind." },
  reviewed: "2026-11-30",
  sections: [
    {
      id: "start",
      title: "Start",
      blocks: [
        { kind: "paragraph", runs: ["Install ", { product: "roadkeep" }, " and run ", { code: "npm test" }, "; see ", { text: "the docs", href: "https://example.com/docs" }, "."] },
        { kind: "steps", steps: [{ title: "Clone.", runs: ["Get the code."], code: "git clone x" }, { title: "Commit.", runs: ["With ", { product: "commitclerk" }, "."] }] },
        { kind: "prompt", text: "Pick the next task\nand ship it" },
      ],
    },
    {
      id: "then",
      title: "Then",
      blocks: [
        { kind: "code", code: "echo ```", lang: "sh", caption: "A fence inside code." },
        { kind: "note", tone: "warning", runs: ["Mind the ", { code: "a|b" }, " pipe."] },
        { kind: "table", head: ["Tool", "Job"], rows: [[{ product: "winwright" }, "Drives a|b"]] },
        { kind: "products", items: [{ id: "roadkeep", role: "Keeps the backlog." }, { id: "freeharbor", role: "Runs containers." }] },
        { kind: "stages", stages: [{ title: "Plan", text: "Decide the work.", items: [{ id: "roadkeep", role: "Files it." }] }, { title: "Observe", text: "Watch the cost.", items: [{ id: "claude-tray", role: "Shows usage." }] }] },
      ],
    },
  ],
}

test("AG37: a guide is served under /guides/<slug>/", () => {
  assert.equal(guidePath(fixture), "/guides/fixture/")
  assert.equal(guidePath("x"), "/guides/x/")
})

test("AG37: every product a guide names is listed once, cards and inline alike", () => {
  assert.deepEqual(guideProducts(fixture), ["roadkeep", "commitclerk", "winwright", "freeharbor", "claude-tray"])
})

test("AG37: the Markdown twin renders every block from the same data", () => {
  const md = guideMarkdown(fixture)
  assert.ok(md.startsWith("# A fixture guide\n\nExercises every block kind.\n\nLast walked through: 2026-11-30"))
  assert.ok(md.includes("## Start") && md.includes("## Then"))
  assert.ok(md.includes("Install [roadkeep](https://alegauss.com/products/roadkeep/) and run `npm test`; see [the docs](https://example.com/docs)."))
  assert.ok(md.includes("1. **Clone.** Get the code.\n\n   ```\n   git clone x\n   ```"))
  assert.ok(md.includes("2. **Commit.** With [commitclerk]"))
  assert.ok(md.includes("Type to the agent:\n\n> Pick the next task\n> and ship it"))
  assert.ok(md.includes("A fence inside code.\n\n````sh\necho ```\n````"), "a fence longer than any run of backticks in the code")
  assert.ok(md.includes("> **Warning:** Mind the `a|b` pipe."))
  assert.ok(md.includes("| Tool | Job |\n| --- | --- |\n| [winwright](https://alegauss.com/products/winwright/) | Drives a\\|b |"))
  assert.ok(md.includes("- [FreeHarbor](https://alegauss.com/products/freeharbor/): Runs containers."))
})

test("AG41: a product links back to each guide section that names it, and only those", () => {
  assert.deepEqual(guideLinks([fixture], "roadkeep").map((l) => l.href), ["/guides/fixture/#start", "/guides/fixture/#then"])
  assert.deepEqual(guideLinks([fixture], "commitclerk").map((l) => l.href), ["/guides/fixture/#start"])
  assert.deepEqual(guideLinks([fixture], "modelado"), [])
})

test("AG42: a guide publishes a TechArticle and a HowTo whose steps are its sections", () => {
  const [article, howTo] = guideJsonLd(fixture)["@graph"]
  assert.equal(article["@type"], "TechArticle")
  assert.equal(article.headline, fixture.title)
  assert.equal(article.dateModified, "2026-11-30")
  assert.equal(article.author.name, "Alexandre Oliveira")
  assert.equal(howTo["@type"], "HowTo")
  assert.deepEqual(howTo.step.map((s) => [s.position, s.name, s.url]), [[1, "Start", "https://alegauss.com/guides/fixture/#start"], [2, "Then", "https://alegauss.com/guides/fixture/#then"]])
  assert.ok(howTo.step[0].text.startsWith("Install roadkeep and run npm test; see the docs. Clone. Commit."))
})

test("AG39: a stages map renders each stage in order with the products that serve it", () => {
  const md = guideMarkdown(fixture)
  assert.ok(md.includes("### 1. Plan\n\nDecide the work.\n\n- [roadkeep](https://alegauss.com/products/roadkeep/): Files it.\n\n### 2. Observe"))
})
