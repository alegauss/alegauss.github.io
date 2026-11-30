# Improvements

## Block A — A catalogue crawlers can read

## Block B — Proof from the projects' own records

## Block C — A vendor's reach

### §AG12 A domain of its own

A CNAME on `alegauss.github.io` makes GitHub serve the project sites under the same
domain (`<domain>/<repo>/`) and redirect the old addresses. The cost is a Search Console
property, GA4 hostnames and visibility's `products.json` hosts updated in one move,
which is cheaper while the sites have little ranking to lose.

Choosing the domain is the owner's decision and comes first.

Done when every page answers on the new domain, every old github.io address redirects,
and visibility collects under the new hosts.

### §AG14 Site search on Turing

Once there are product, line, changelog and method pages, a visitor needs search. The
sponsor's product does that, and viglet.org already uses it on itself
(`src/lib/site-search.ts`, `@viglet/turing-sdk`).

The change is the same: index the built pages in a Turing site and search them from the
header. Anything Turing cannot do here is filed in Turing's roadmap, not worked around
on the hub.

Done when the header search returns product and changelog pages, and the page states
that search runs on Viglet Turing.

## Block D — Independent AI products, built with our own tools

## Block E — Visual hierarchy and first-visit confidence

## Block F — A starting guide that connects every project

### §AG37 Guides as data

The method page shows the cost: Method.tsx and a branch in twin.ts state the same facts
twice, and nothing checks that they agree. A guide is a list of sections, each a list of
typed blocks (paragraph runs, steps, code, a prompt to type, a note, a table, product
cards). One component renders the blocks to HTML and one function renders the same
blocks to the Markdown twin, so a new guide is one file under src/data/guides/, and its
route, sitemap row, llms.txt line and OG card follow from the route table as they do for
products. verify checks that every product a guide names exists in the catalogue.

### §AG38 Getting started guide

Written for a developer with nothing installed: winget installs, Claude Code and its VS
Code extension, Docker through FreeHarbor, git identity and a new repository, the hub's
plugin marketplace with roadkeep, a first roadmap, permission settings that stop a
prompt per file, commits through commitclerk, the first task, a run of tasks, and
parallel sessions in VS Code tabs, worktrees and windows. Every command can be copied,
and every claim about Claude Code was checked against its documentation on 2026-11-30.

### §AG39 Project map

The map is data: one stage per step of the workflow, each naming the catalogue projects
that serve it and the one thing each does there. It renders in the guide and in its
twin, and every project it names links to its product page, so one page reaches every
workbench, lab and utility project. It describes what each tool does today and claims no
runtime integration between them.

### §AG40 Entrance to the guide

The header NAV and footer FOOT in Layout.tsx gain a Guides entry, and the home page's
method section (#our-method) gains a third card that opens the getting-started guide.
verify keeps the AG24 order of the home sections.

### §AG41 Guide back links

Each product a guide names, in a product card or a link, gets a "Learn it in a guide"
link on its product page and in its twin, pointing at the section that uses it. The
links are derived from the guide data, so a guide edit cannot leave a stale back link.

### §AG42 Guide structured data

A guide page publishes TechArticle data with its title, description, review date and
author, and HowTo data whose steps are the guide's numbered sections, inline as
Product.tsx publishes SoftwareApplication.

### §AG35 Tests in the deploy gate

.github/workflows/deploy.yml installs Node and Python, builds and uploads dist, and runs
on push, by hand and every day. scripts/*.test.mjs runs only when someone types npm
test. A step that runs npm test before the build makes the existing filter tests and any
guide content test a gate on what publishes.

### §AG36 A project skill for this site

.claude/skills/roadkeep-gui-roadmap-docs/SKILL.md was copied from roadkeep-gui: it names
the RG prefix, cd d:\Git\alegauss\roadkeep-gui, vitest, oxlint and tsc -b. This
repository uses AG, node --test and no lint. Its general rules (stage by path, no
attribution, no push) are worth keeping in a skill written for this site.
