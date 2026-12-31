// Structured data: the same facts that are on the page, in the form search engines
// and AI assistants read (schema.org JSON-LD, plus Google Scholar's citation tags).
// Nothing here adds a claim that is not already visible on the site.

import { profile } from "../data/profile";
import { isResearch, paperTitle, urlOf, type Entry } from "./content";

const SITE = import.meta.env.SITE;

/** A full address for a path on this site. */
export const abs = (path: string) => new URL(path, SITE).href;

const PERSON_ID = abs("/#person");
const WEBSITE_ID = abs("/#website");

/** Parv, by reference. Used wherever a page names its author. */
const me = { "@type": "Person", "@id": PERSON_ID, name: profile.name, url: abs("/") };

function person() {
  return {
    ...me,
    description: profile.description,
    jobTitle: profile.role,
    affiliation: { "@type": "CollegeOrUniversity", name: profile.affiliation.name, url: profile.affiliation.href },
    memberOf: { "@type": "ResearchOrganization", name: `${profile.lab.label}, ${profile.place}`, url: profile.lab.href },
    alumniOf: profile.alumniOf.map((a) => ({ "@type": "CollegeOrUniversity", name: a.name, url: a.href })),
    knowsAbout: profile.topics,
    sameAs: profile.links.map((l) => l.href),
  };
}

function breadcrumbs(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: abs(t.path) })),
  };
}

const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

/** Home page: who the site is about. */
export function homeData() {
  return graph(
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: abs("/"),
      name: profile.name,
      description: profile.description,
      inLanguage: "en",
      author: { "@id": PERSON_ID },
    },
    { "@type": "ProfilePage", url: abs("/"), name: profile.siteTitle, isPartOf: { "@id": WEBSITE_ID }, mainEntity: { "@id": PERSON_ID } },
    person(),
  );
}

/** A list page: Research, Projects. */
export function listData(name: string, path: string, entries: Entry[]) {
  return graph(
    {
      "@type": "CollectionPage",
      url: abs(path),
      name: `${name} · ${profile.name}`,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: entries.map((e, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: isResearch(e) ? paperTitle(e) : e.data.short,
          ...(e.data.page ? { url: abs(urlOf(e)) } : {}),
        })),
      },
    },
    breadcrumbs([{ name: "Home", path: "/" }, { name, path }]),
    me,
  );
}

/** A page with no list of entries: Experience. */
export function pageData(name: string, path: string) {
  return graph(
    { "@type": "WebPage", url: abs(path), name: `${name} · ${profile.name}`, isPartOf: { "@id": WEBSITE_ID }, about: { "@id": PERSON_ID } },
    breadcrumbs([{ name: "Home", path: "/" }, { name, path }]),
    me,
  );
}

/** The links of an entry that lead to the same work elsewhere (not its code or citation file). */
const sameWork = (e: Entry) =>
  e.data.links.filter((l) => /^(lab page|pdf|arxiv)$/i.test(l.label)).map((l) => l.href);

/** One paper or one project. */
export function entryData(e: Entry) {
  const url = abs(urlOf(e));
  const paper = isResearch(e);
  const section = paper ? { name: "Research", path: "/research/" } : { name: "Projects", path: "/projects/" };
  const title = paper ? paperTitle(e) : e.data.title;
  const common = {
    "@id": `${url}#work`,
    name: title,
    headline: title,
    description: e.data.summary,
    url,
    mainEntityOfPage: url,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    ...(e.data.tools.length ? { keywords: e.data.tools.join(", ") } : {}),
  };
  const work = paper
    ? {
        "@type": "ScholarlyArticle",
        ...common,
        author: e.data.publication!.authors.map((a) => (a.me ? me : { "@type": "Person", name: a.name })),
        datePublished: e.data.year,
        publication: { "@type": "PublicationEvent", name: e.data.publication!.venueLong ?? e.data.publication!.venue },
        ...(sameWork(e).length ? { sameAs: sameWork(e) } : {}),
      }
    : { "@type": "CreativeWork", ...common, author: me, dateCreated: e.data.year };
  return graph(work, breadcrumbs([{ name: "Home", path: "/" }, section, { name: title, path: urlOf(e) }]), me);
}

/**
 * Google Scholar's tags for a paper's page. Scholar reads these to list the paper
 * under the right title and authors.
 */
export function citationTags(e: Entry): { name: string; content: string }[] {
  const pub = e.data.publication;
  if (!pub) return [];
  const venue = pub.venueLong ?? pub.venue;
  const arxiv = venue.match(/arXiv:\s*([\d.]+)/i)?.[1];
  const pdf = e.data.links.find((l) => /^pdf$/i.test(l.label))?.href;
  return [
    { name: "citation_title", content: paperTitle(e) },
    ...pub.authors.map((a) => ({ name: "citation_author", content: a.name })),
    { name: "citation_publication_date", content: e.data.year },
    // A preprint has no conference. Strip the trailing year from a conference name.
    ...(arxiv ? [{ name: "citation_arxiv_id", content: arxiv }] : [{ name: "citation_conference_title", content: venue.replace(/,\s*\d{4}$/, "") }]),
    ...(pdf ? [{ name: "citation_pdf_url", content: pdf }] : []),
    { name: "citation_abstract_html_url", content: abs(urlOf(e)) },
  ];
}
