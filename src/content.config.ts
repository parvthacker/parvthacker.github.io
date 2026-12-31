import { defineCollection, type SchemaContext } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

// One piece of work = one Markdown file: the facts in the front matter, the write-up below.
// An entry with a `publication` block is research and is listed under /research/.
// Every other entry is a project and is listed under /projects/.
const entrySchema = ({ image }: SchemaContext) =>
  z.object({
    title: z.string(),
    // Short name for lists.
    short: z.string(),
    year: z.string(),
    kind: z.enum(["research", "course", "independent", "undergrad"]),
    // Where it happened, e.g. "IEEE DSAA 2026" or "NLP course".
    context: z.string(),
    team: z.string(),
    role: z.string().optional(),
    summary: z.string(),
    tools: z.array(z.string()).default([]),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    // Key numbers, shown large on the entry's page.
    facts: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    // A real figure or photo. Entries without one simply show none.
    cover: image().optional(),
    coverAlt: z.string().optional(),
    // "contain" keeps a plot whole on white. "cover" crops a photo to fill.
    coverFit: z.enum(["cover", "contain"]).default("cover"),
    // True when the cover also appears in the write-up, so the page does not show it twice.
    coverInBody: z.boolean().default(false),
    // Position in lists, lowest first.
    order: z.number(),
    // False for an entry that is only a line in the list, with no page of its own
    // (for example a workshop version of a paper that already has a page).
    page: z.boolean().default(true),
    // The id of the entry whose page covers this work. Used with `page: false`.
    seeAlso: z.string().optional(),
    publication: z
      .object({
        // The paper's full title, when it differs from the entry's title.
        title: z.string().optional(),
        venue: z.string(),
        venueLong: z.string().optional(),
        note: z.string().optional(),
        authors: z
          .array(z.object({ name: z.string(), me: z.boolean().default(false), star: z.boolean().default(false) }))
          .default([]),
      })
      .optional(),
    // Only used by held entries: a line for the News list.
    news: z.object({ date: z.string(), iso: z.string().optional(), text: z.string() }).optional(),
  });

// Held content is only loaded in the dev server, or in a build run with SHOW_HELD=1.
// A normal build never reads the folder, so none of its text or pictures can reach dist/.
const loadHeld = import.meta.env.DEV || process.env.SHOW_HELD === "1";

export const collections = {
  // Public work. Everything here is safe to publish.
  projects: defineCollection({
    loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
    schema: entrySchema,
  }),
  // Not cleared to be public. This folder is gitignored and only shows in the local preview.
  held: defineCollection({
    loader: glob({ pattern: loadHeld ? "*.md" : "nothing-is-loaded/*.md", base: "./src/content/held" }),
    schema: entrySchema,
  }),
};
