import { test } from "node:test"
import assert from "node:assert/strict"
import { personJsonLd } from "../src/data/person.ts"
import { SITE } from "../src/data/site.ts"

test("AG15: the home page's Person carries the @id every product's author points at", () => {
  const person = personJsonLd()["@graph"].find((n) => n["@type"] === "Person")
  assert.equal(person["@id"], `${SITE.origin}/#person`)
  assert.deepEqual(person.sameAs, SITE.profiles)
})

test("AG46: every site the author builds outside the catalogue is a WebSite created by that Person", () => {
  const graph = personJsonLd()["@graph"]
  const sites = graph.filter((n) => n["@type"] === "WebSite")
  assert.deepEqual(sites.map((s) => s.url), SITE.works.map((w) => w.url))
  for (const s of sites) assert.deepEqual(s.creator, { "@id": `${SITE.origin}/#person` })
  assert.ok(sites.some((s) => s.url === "https://jogarei.com.br/"))
})
