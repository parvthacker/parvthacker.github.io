// Safety check before anything is published. Run with:  npm run check
//
// It looks in two places:
//   1. dist/, the built site that visitors get.
//   2. The source files git would publish (everything not ignored), because a public
//      repository shows its source too.
// In both it searches for words that must never be public, and in dist/ it also checks
// that every internal link leads somewhere.
//
// The list of words is itself private, so it is kept in scripts/private-words.json,
// which git ignores. Without that file (for example on GitHub's build machine) only the
// link check runs.

import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const dist = join(root, "dist");
const TEXT = /\.(html|css|js|mjs|ts|astro|md|svg|json|xml|txt|yml|yaml)$/;

// ---- the private word list ----
const wordsFile = join(here, "private-words.json");
let words = [];
if (existsSync(wordsFile)) {
  const lists = JSON.parse(readFileSync(wordsFile, "utf8"));
  words = [...lists.never, ...lists.held].map(([source, flags, why]) => [new RegExp(source, flags), why]);
} else {
  console.log("No scripts/private-words.json here, so only links are checked.");
}

let problems = 0;
const report = (where, msg) => {
  problems++;
  console.log(`  ${where}: ${msg}`);
};

function scan(file, label) {
  for (const [re, why] of words) if (re.test(label)) report(label, `file name contains ${why}`);
  if (!TEXT.test(file)) return;
  const text = readFileSync(file, "utf8");
  for (const [re, why] of words) {
    const m = text.match(re);
    if (m) {
      const i = m.index ?? 0;
      report(label, `contains ${why}  ...${text.slice(Math.max(0, i - 40), i + 60).replace(/\s+/g, " ")}...`);
    }
  }
}

// ---- 1. the built site ----
if (!existsSync(dist)) {
  console.log("There is no dist/ folder. Build first.");
  process.exit(1);
}
const built = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else built.push(p);
  }
})(dist);
console.log(`Built site: ${built.length} files in dist/`);
for (const f of built) scan(f, `dist/${relative(dist, f)}`);

for (const f of built.filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(f, "utf8");
  const urls = new Set();
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) urls.add(m[1]);
  for (const m of html.matchAll(/srcset="([^"]+)"/g))
    for (const part of m[1].split(",")) urls.add(part.trim().split(/\s+/)[0]);
  for (const url of urls) {
    if (!url.startsWith("/") || url.startsWith("//")) continue; // external, mailto, #anchor
    const path = decodeURI(url.split("#")[0].split("?")[0]);
    const target = join(dist, path);
    const ok = existsSync(target) && (statSync(target).isFile() || existsSync(join(target, "index.html")));
    if (!ok) report(`dist/${relative(dist, f)}`, `broken internal link ${url}`);
  }
}

// ---- 2. the source git would publish ----
let source = [];
try {
  source = execSync("git ls-files --cached --others --exclude-standard -z", { cwd: root, encoding: "utf8" })
    .split("\0")
    .filter(Boolean);
} catch {
  console.log("Not a git repository, so the source was not checked.");
}
if (source.length) {
  console.log(`Source git would publish: ${source.length} files`);
  for (const rel of source) {
    const f = join(root, rel);
    if (existsSync(f) && statSync(f).isFile()) scan(f, rel);
  }
}

if (problems) {
  console.log(`\n${problems} problem(s). Do not publish.`);
  process.exit(1);
}
console.log(words.length ? "Clean: nothing private in the built site or the source, and no broken internal links." : "Links are fine.");
