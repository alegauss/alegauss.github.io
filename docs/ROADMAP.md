# Roadmap (active backlog)

## Priority

## Block A — A catalogue crawlers can read

## Block B — Proof from the projects' own records

## Block C — A vendor's reach

## Block D — Independent AI products, built with our own tools

## Block E — Visual hierarchy and first-visit confidence

## Block F — A starting guide that connects every project

- 📋 **AG35** (deps: —) **The deploy workflow never runs npm test, so a failing catalogue test still publishes the site** — A guide adds content tests, and a gate that only runs on a laptop protects nothing once a scheduled build deploys. → §AG35
- 📋 **AG36** (deps: —) **The roadkeep-gui project skill in .claude names another repository, its RG prefix and commands this site does not have** — An agent working here loads it and follows the wrong prefix, test runner and lint, which costs a correction every session. → §AG36
- 📋 **AG37** (deps: —) **Long-form pages are TSX with a separate hand-written Markdown twin, so each article is two copies that drift** — A guide type that renders the page and its twin from one typed source makes a new article one data file, checked by verify like any route. → §AG37
- 📋 **AG38** (deps: AG37) **No page takes a newcomer from an empty Windows machine to a first agent task with the workbench tools** — Each tool is documented on its own page; one walkthrough installs Claude Code, roadkeep, FreeHarbor and commitclerk and ships a task end to end. → §AG38
- 📋 **AG39** (deps: AG37) **Nothing shows how the projects connect, so a visitor sees sixteen products instead of one workflow** — A map of plan, build, test, commit and observe, naming each stage's projects, turns the guide into the entrance to every project page. → §AG39
- 📋 **AG40** (deps: AG38) **Neither the header, the home page nor the footer leads a first-time visitor to a starting guide** — The guide only works as an entrance if a visitor finds it from the navigation and from the home page's method section. → §AG40
- 📋 **AG41** (deps: AG38, AG39) **Product pages do not link back to the guide steps that use them** — Reciprocal links, derived from the guide data as AG23 derives development relationships, let a reader land on a tool and find where it fits. → §AG41
- 📋 **AG42** (deps: AG37) **Guide pages carry no Article or HowTo structured data** — Search engines and answer engines read a walkthrough's steps from HowTo data; the product pages already publish SoftwareApplication. → §AG42

## Done when — AG14

- **A Turing site indexes the hub and answers from alegauss.github.io** SITE.search.site
  names it, and the header search returns product and changelog pages from a browser on
  the hub's origin, past CORS.

## Non-goals
