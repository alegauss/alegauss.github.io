import type { Guide } from "../guide.ts"
import { GETTING_STARTED } from "./getting-started.ts"

/* AG37: every guide the hub serves. A guide is one file in this folder, exporting a
   Guide, and one line here; the route table gives it a page, a Markdown twin, a sitemap
   row, an llms.txt line and an OG card. */

export const GUIDES: Guide[] = [GETTING_STARTED]
