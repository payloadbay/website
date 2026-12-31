import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { basePath as prefix } from "../src/lib/site.ts";

const out = "dist";
const pages = [
  "index.html",
  "features/index.html",
  "pricing/index.html",
  "faq/index.html",
  "license/index.html",
  "terms/index.html",
  "privacy/index.html",
  "imprint/index.html",
  "brand/index.html",
  "404.html",
];

for (const page of pages) {
  const file = join(out, page);
  assert(existsSync(file), `Missing page: ${page}`);
  const html = readFileSync(file, "utf8");
  assert(html.includes('<html lang="en"'), `${page}: lang`);
  assert(html.includes('name="viewport"'), `${page}: viewport`);
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, `${page}: one h1`);
  for (const path of ["terms", "privacy", "imprint"]) assert(html.includes(`href="${prefix}/${path}/"`), `${page}: link to ${path}`);
  assert(!/\[(operator name|street|postal code and city|VAT ID)\]/.test(html), `${page}: operator details are missing, fill in src/lib/operator.ts`);
  assert(html.includes("<main"), `${page}: main landmark`);
  assert(html.includes("<header"), `${page}: header landmark`);
  assert(html.includes("<footer"), `${page}: footer landmark`);
  assert(html.includes("https://app.payloadbay.dev"), `${page}: sign in link`);
  assert(html.includes('property="og:image"'), `${page}: og:image`);
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, link] of html.matchAll(/href="#([^"]+)"/g))
    assert(ids.has(link), `${page}: missing section ${link}`);
  for (const [, asset] of html.matchAll(/(?:src|href)="(\/[^"#?]+)"/g)) {
    if (asset.startsWith("//")) continue;
    assert(
      !prefix || asset.startsWith(prefix + "/"),
      `${page}: wrong deployment path ${asset}`,
    );
    const target = decodeURIComponent(asset.slice(prefix.length));
    const path = join(out, target);
    const ok =
      existsSync(path) &&
      (statSync(path).isFile() || existsSync(join(path, "index.html")));
    assert(ok, `${page}: missing target ${asset}`);
  }
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    assert(/\balt="/.test(tag), `${page}: image without alt ${tag}`);
    assert(/\bwidth="/.test(tag) && /\bheight="/.test(tag), `${page}: image without size ${tag}`);
  }
}

// No dash punctuation or emoji in the exported site text.
const bad = new RegExp("[\\u2013\\u2014\\u2015\\u2212\\u{1F000}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u2190-\\u21FF\\u2B00-\\u2BFF\\uFE0F]", "u");
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(html|txt|xml|css|js|json)$/.test(name)) {
      const text = readFileSync(path, "utf8");
      const match = text.match(bad);
      assert(!match, `${path}: forbidden character U+${match?.[0].codePointAt(0).toString(16)}`);
    }
  }
}
walk(out);

assert(existsSync(`${out}/robots.txt`), "robots.txt");
assert(existsSync(`${out}/sitemap.xml`), "sitemap.xml");
assert(existsSync(`${out}/assets/social.png`), "social image");
console.log("PASS pages, landmarks, one h1, links to local assets, alt text, image sizes, deployment paths, SEO files and character rules");
