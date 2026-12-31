// A plain sitemap: the fixed pages, then one line per paper and project.
import type { APIRoute } from "astro";
import { getEntries, hasPage, urlOf } from "../lib/content";

export const GET: APIRoute = async ({ site }) => {
  const paths = ["/", "/research/", "/projects/", "/experience/", ...(await getEntries()).filter(hasPage).map(urlOf)];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
