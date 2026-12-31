import { getCollection, type CollectionEntry } from "astro:content";
import { profile, type Seg } from "../data/profile";

/**
 * Held content (src/content/held/) is shown in the dev server, and in a build
 * only when SHOW_HELD=1 is set. A normal `npm run build` never includes it.
 * The same rule is applied in src/content.config.ts, where the folder is not even read.
 */
export const showHeld: boolean = import.meta.env.DEV || process.env.SHOW_HELD === "1";

export type Entry = (CollectionEntry<"projects"> | CollectionEntry<"held">) & { held: boolean };
export type Author = { name: string; me: boolean; star: boolean };

/** Every paper and project, in list order. Held entries are included only when the preview shows them. */
export async function getEntries(): Promise<Entry[]> {
  const pub = (await getCollection("projects")).map((e) => ({ ...e, held: false }));
  const held = showHeld ? (await getCollection("held")).map((e) => ({ ...e, held: true })) : [];
  return [...pub, ...held].sort((a, b) => a.data.order - b.data.order);
}

/** An entry with a `publication` block is research. Everything else is a project. */
export const isResearch = (e: Entry) => Boolean(e.data.publication);
export const getResearch = async () => (await getEntries()).filter(isResearch);
export const getProjects = async () => (await getEntries()).filter((e) => !isResearch(e));

/** Some entries are only a line in a list and have no page of their own. */
export const hasPage = (e: Entry) => e.data.page;

/** The address of an entry's own page. */
export const urlOf = (e: Entry) => `/${isResearch(e) ? "research" : "projects"}/${e.id}/`;

/** The paper's full title, falling back to the entry's title. */
export const paperTitle = (e: Entry) => e.data.publication?.title ?? e.data.title;

/**
 * Authors for a one-line listing. Short lists are given in full.
 * Long ones stop after Parv's name: "A. Author, Parv Thacker and 5 others".
 */
export function authorsShort(authors: Author[]): { shown: Author[]; others: number } {
  if (authors.length <= 4) return { shown: authors, others: 0 };
  const mine = authors.findIndex((a) => a.me);
  const cut = Math.max(mine + 1, 2);
  return { shown: authors.slice(0, cut), others: authors.length - cut };
}

export type NewsItem = { date: string; iso?: string; text: Seg[]; held: boolean };

/** News lines, newest first. A held entry can add a line of its own. */
export async function getNews(): Promise<NewsItem[]> {
  const pub: NewsItem[] = profile.news.map((n) => ({ ...n, held: false }));
  if (!showHeld) return pub;
  const held: NewsItem[] = (await getCollection("held"))
    .filter((e) => e.data.news)
    .map((e) => ({ date: e.data.news!.date, iso: e.data.news!.iso, text: [e.data.news!.text], held: true }));
  return [...held, ...pub];
}

export const kindLabel: Record<Entry["data"]["kind"], string> = {
  research: "Research",
  course: "Coursework",
  independent: "Independent",
  undergrad: "B.Tech",
};

/** "Where, year", without repeating the year when the place already names it ("IEEE DSAA 2026"). */
export const whereWhen = (d: { context: string; year: string }) =>
  d.context.includes(d.year) ? d.context : `${d.context}, ${d.year}`;

/**
 * An entry's cover picture, or nothing.
 * If the preview's cache is stale (for example after a build ran while the preview was open),
 * a cover can arrive as a bare file path. Treat that as "no picture" so the page still renders.
 * A resolved picture is an object, or for an SVG a component function.
 */
export function pictureOf(data: Entry["data"]) {
  const c = data.cover as unknown;
  return c && typeof c !== "string" ? data.cover : undefined;
}

/** The picture to show at the top of an entry's page: only when it is not already in the write-up. */
export function leadPicture(data: Entry["data"]) {
  const c = pictureOf(data);
  return c && !data.coverInBody && c.format !== "svg" ? c : undefined;
}

/** The entry after this one in the same list, for the "Next" link. */
export function nextOf(list: Entry[], id: string): Entry | undefined {
  const i = list.findIndex((e) => e.id === id);
  return i >= 0 && i < list.length - 1 ? list[i + 1] : undefined;
}
