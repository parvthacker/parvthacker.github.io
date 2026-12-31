// Plain-text versions of the site for AI assistants and other tools that read text, not pages.
// /llms.txt is a short guide with links, following the llms.txt convention (llmstxt.org).
// /llms-full.txt is everything on the site in one Markdown file.
// Both are built from the same data as the pages, so they cannot drift apart from them.

import { profile, type Seg } from "../data/profile";
import { getResearch, getProjects, getNews, hasPage, urlOf, paperTitle, showHeld, type Entry } from "./content";

const SITE = import.meta.env.SITE;
const abs = (path: string) => new URL(path, SITE).href;
const plain = (text: Seg[]) => text.map((s) => (typeof s === "string" ? s : s.text)).join("");
const authors = (e: Entry) =>
  e.data.publication!.authors.map((a) => a.name + (a.star ? "*" : "")).join(", ");
const venue = (e: Entry) => e.data.publication!.venueLong ?? e.data.publication!.venue;

function header(): string[] {
  const edu = profile.education[0];
  return [
    `# ${profile.name}`,
    "",
    `> ${profile.description}`,
    "",
    `- Role: ${profile.role}, ${profile.place} (${edu.years}). ${edu.text}`,
    `- Lab: ${profile.lab.label}, ${profile.place} (${profile.lab.href})`,
    `- Topics: ${profile.topics.join(", ")}`,
    `- Email: ${profile.email}`,
    ...profile.links.map((l) => `- ${l.label}: ${l.href}`),
    `- Website: ${abs("/")}`,
  ];
}

/** The short guide. */
export async function llmsTxt(): Promise<string> {
  const research = await getResearch();
  const projects = await getProjects();
  const out = header();

  out.push("", "## Research", "");
  for (const e of research) {
    const name = hasPage(e) ? `[${paperTitle(e)}](${abs(urlOf(e))})` : paperTitle(e);
    out.push(`- ${name}: ${authors(e)}. ${venue(e)}. ${e.data.summary}`);
  }
  if (!showHeld) out.push(`- ${profile.underReview.title}: ${profile.underReview.status}. ${profile.underReview.text}`);
  out.push(`- ${profile.thesis.title}: ${profile.thesis.status}. ${profile.thesis.text}`);
  out.push(`- [All research](${abs("/research/")})`);

  out.push("", "## Projects", "");
  for (const e of projects)
    out.push(`- [${e.data.short}](${abs(urlOf(e))}): ${e.data.context}, ${e.data.team.toLowerCase()}, ${e.data.year}. ${e.data.summary}`);
  out.push(`- [All projects](${abs("/projects/")})`);

  out.push("", "## Experience and education", "");
  out.push(`- [Experience, education, awards and skills](${abs("/experience/")})`);

  out.push("", "## Optional", "");
  out.push(`- [Everything on this site as one text file](${abs("/llms-full.txt")})`);
  return out.join("\n") + "\n";
}

/** A write-up as plain Markdown: pictures become a line naming what they show. */
function body(e: Entry): string {
  return (e.body ?? "")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, (_m, alt: string) => `Figure: ${alt}.`)
    .replace(/^## /gm, "#### ")
    .trim();
}

function entry(e: Entry): string[] {
  const paper = Boolean(e.data.publication);
  const out = [`### ${paper ? paperTitle(e) : e.data.title}`, ""];
  if (hasPage(e)) out.push(`Page: ${abs(urlOf(e))}`);
  if (paper) out.push(`Authors: ${authors(e)}`, `Venue: ${venue(e)}`);
  else out.push(`Context: ${e.data.context}, ${e.data.year}`);
  out.push(`Team: ${e.data.team}`);
  if (e.data.role) out.push(`Role: ${e.data.role}`);
  if (e.data.tools.length) out.push(`Tools: ${e.data.tools.join(", ")}`);
  for (const l of e.data.links) out.push(`${l.label}: ${l.href}`);
  if (paper && e.data.publication!.note) out.push(`Note: ${e.data.publication!.note}`);
  out.push("", e.data.summary);
  if (e.data.facts.length) out.push("", ...e.data.facts.map((f) => `- ${f.value}: ${f.label}`));
  const text = body(e);
  if (text) out.push("", text);
  out.push("");
  return out;
}

/** The whole site as one file. */
export async function llmsFullTxt(): Promise<string> {
  const research = await getResearch();
  const projects = await getProjects();
  const news = await getNews();
  const out = header();

  out.push("", "## About", "", ...profile.bio.map(plain));
  out.push("", "## News", "", ...news.map((n) => `- ${n.date}: ${plain(n.text)}`));

  out.push("", "## Research", "");
  for (const e of research) out.push(...entry(e));
  if (!showHeld) out.push(`### ${profile.underReview.title}`, "", `${profile.underReview.status}. ${profile.underReview.text}`, "");
  out.push(`### ${profile.thesis.title}`, "", `${profile.thesis.status}. ${profile.thesis.text}`, "");

  out.push("## Projects", "");
  for (const e of projects) out.push(...entry(e));
  out.push("### Smaller course projects", "", ...profile.more.map((m) => `- ${m.title} (${m.context}): ${m.text}`), "");

  out.push("## Experience", "", ...profile.experience.map((x) => `- ${x.role}, ${x.org}, ${x.years}. ${x.text}`));
  out.push("", "## Education", "", ...profile.education.map((x) => `- ${x.degree}, ${x.school}, ${x.years}. ${x.text}`));
  out.push("", "## Awards", "", ...profile.awards.map((x) => `- ${x.title}. ${x.text}`));
  out.push("", "## Skills", "", ...profile.skills.map((x) => `- ${x.group}: ${x.items.join(", ")}`));
  out.push("", `Last updated ${profile.updated}.`);
  return out.join("\n") + "\n";
}
