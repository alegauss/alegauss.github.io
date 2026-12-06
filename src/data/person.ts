import { SITE } from "./site.ts"

/** schema.org for the author (AG15): the Person every product page's `author` points at by
 *  @id, and (AG46) one WebSite per site the author builds outside the catalogue, each
 *  naming that Person as its creator. */
export function personJsonLd() {
  const { viglet, japode } = SITE.orgs
  const id = `${SITE.origin}/#person`
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": id,
        name: SITE.author,
        alternateName: ["alegauss", "Alê Oliveira"],
        url: `${SITE.origin}/`,
        nationality: { "@type": "Country", name: "Brazil" },
        jobTitle: "Software developer",
        worksFor: { "@type": "Organization", name: viglet.name, url: viglet.url, sameAs: [viglet.github] },
        affiliation: [{ "@type": "Organization", name: japode.name, url: japode.url, sameAs: [japode.github] }],
        sameAs: SITE.profiles,
        knowsAbout: ["Enterprise search", "Content management systems", "Claude Code", "Coding agents", "Windows desktop apps"],
      },
      ...SITE.works.map((w) => ({ "@type": "WebSite", name: w.name, url: w.url, description: w.about, creator: { "@id": id } })),
    ],
  }
}
