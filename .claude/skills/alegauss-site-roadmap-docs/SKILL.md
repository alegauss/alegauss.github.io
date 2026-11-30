---
name: alegauss-site-roadmap-docs
description: How to work a task in this site's roadmap (prefix AG) — the governed docs/ files (ROADMAP.md, CHANGELOG.md, IMPROVEMENTS.md, DEFERRED.md) owned by the roadkeep CLI and never hand-edited, the gates this site runs (typecheck, node --test, the build with its verify step), and the one-task-one-commit rule through run-commit.cmd, staged by path, no attribution, never pushed. Use whenever adding, picking, shipping, retiring or deferring an AG line, or finishing any task that touches this repo.
---

# Roadmap tasks and committing (alegauss.github.io)

No figure in this file comes from the backlog. Counts, open ids and the queue are what
`roadkeep` answers; a number written here would be true only on the day it was written.

## The governed files belong to roadkeep

`roadkeep.toml` declares the format: prefix `AG`, `ref_scheme = "id"`, the markers and the
limits. The entry point is `python .claude/hooks/roadkeep-launch.py <verb>`; the package is
not on PATH here. A hook denies hand-edits to `docs/ROADMAP.md`, `docs/CHANGELOG.md`,
`docs/IMPROVEMENTS.md` and `docs/DEFERRED.md`, and names the verb that does the edit.

- Start with `brief --claim`, not by reading the files.
- Read lines with `show`, `list` and `section find`, never with grep or an editor.
- `ship <id> --why "<what now works>"` deletes the design section. Read it first and keep
  what outlives the code with `--recorded-in`, `--decides` or `--superseded-design`.
- `lint` is the gate for the docs; `repair` spends its findings.
- The `roadkeep` skill beside this one has every verb.

## The gates

Run from the repo root before every commit:

| Command | What it holds | When |
| --- | --- | --- |
| `npm run typecheck` | `tsc --noEmit` over `src/` | Any `.ts` or `.tsx` change |
| `npm test` | `node --test scripts/*.test.mjs`; tests import `src/data/*.ts` directly | Any behaviour a test asserts; CI runs it before the build (AG35) |
| `npm run build:site` | typecheck, client and SSR builds, `scripts/prerender.mjs`, then `scripts/verify.mjs`, whose checks are named by AG id | Any change to a page, route, data file or asset |
| `python .claude/hooks/roadkeep-launch.py lint` | the governed files | Every task, including docs-only ones |

`npm run build` also refetches the product ledgers and public numbers (`npm run data`),
which needs the network; `build:site` uses what is already in `src/generated/`. There is no
linter or formatter in this repo, so do not invent one. `npm run test:browser` drives the
consent notice in Playwright and is run by hand when the consent code changes.

Name every AG id an assertion holds, in the test name or the verify check.

## One task, one commit

A task is finished when its commit lands, with the code and the roadkeep doc sync together.

```
run-commit.cmd -m "<type>(<scope>): <outcome> (AG<n>)" -- <this task's paths>
```

- Stage by path. Without `-- <paths>` the tool runs `git add *` and takes whatever another
  session left in the tree. `ship` prints the governed paths to add.
- Always pass `-m`: the title is used verbatim and the tool writes only the body.
- No `Co-Authored-By`, no "Generated with" line, no `--author`, and never push.
- One task per commit, even when asked to run a whole block.

## Publishing

A push to `main` builds and deploys through `.github/workflows/deploy.yml`, which also
runs daily so the product numbers stay current. Pushing is the user's call, never part
of a task.
