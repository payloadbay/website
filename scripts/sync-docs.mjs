// Builds the documentation data from payloadbay/payloadbay at a pinned ref.
// Source of truth stays docs/ in the product repository. Nothing from the
// product repository is committed here.
//
//   DOCS_SOURCE=/path/to/payloadbay bun scripts/sync-docs.mjs   (local checkout)
//   bun scripts/sync-docs.mjs                                   (downloads the pinned ref)
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, posix, resolve } from "node:path";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { toString } from "hast-util-to-string";
import { unified } from "unified";
import { visit } from "unist-util-visit";

const config = JSON.parse(readFileSync("docs.config.json", "utf8"));
const site = new URL(process.env.SITE_URL ?? "https://payloadbay.github.io/website/");
const basePath = site.pathname.replace(/\/$/, "");
const repoUrl = `https://github.com/${config.repo}`;

async function source() {
  if (process.env.DOCS_SOURCE) return resolve(process.env.DOCS_SOURCE);
  const cache = resolve(".docs-cache", config.ref);
  const root = join(cache, "repo");
  if (existsSync(join(root, "docs"))) return root;
  mkdirSync(root, { recursive: true });
  const url = `https://codeload.github.com/${config.repo}/tar.gz/${config.ref}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Cannot download ${url}: ${response.status}`);
  const archive = join(cache, "repo.tar.gz");
  writeFileSync(archive, Buffer.from(await response.arrayBuffer()));
  execFileSync("tar", ["-xzf", archive, "-C", root, "--strip-components=1", "--wildcards", "*/docs", "*/CONTRIBUTING.md", "*/LICENSE"]);
  return root;
}

// Typography rules of this site: no dash punctuation and no arrow or math symbols.
function normalize(text) {
  return text
    .replace(/(\d)\u2013(\d)/g, "$1-$2")
    .replace(/\s*[\u2013\u2014]\s*/g, ", ")
    .replace(/\s*\u2192\s*/g, " > ")
    .replace(/\u00d7/g, "x")
    .replace(/\u2264/g, "<=")
    .replace(/\u2265/g, ">=")
    .replace(/\u2026/g, "...");
}

const pages = config.groups.flatMap((group) =>
  group.pages.map((page) => ({ ...page, group: group.title })),
);
const bySourcePath = new Map(pages.map((page) => [`docs/${page.path}`, page]));
const docHref = (slug) => `${basePath}/docs/${slug}/`;

function rewriteLinks(current) {
  return (tree) => {
    visit(tree, "element", (node, index, parent) => {
      if (node.tagName === "table" && parent && !parent.properties?.wrapped) {
        parent.children[index] = {
          type: "element",
          tagName: "div",
          properties: { className: ["table-wrap"], wrapped: true, tabIndex: 0, role: "region", ariaLabel: "Table" },
          children: [node],
        };
        return;
      }
      if (node.tagName === "pre") node.properties = { ...node.properties, tabIndex: 0 };
      if (node.tagName !== "a" || typeof node.properties?.href !== "string") return;
      const href = node.properties.href;
      if (/^[a-z][a-z0-9+.-]*:/i.test(href)) {
        node.properties.rel = "noopener";
        return;
      }
      if (href.startsWith("#")) return;
      const [pathPart, hash] = href.split("#");
      const target = posix.normalize(posix.join(posix.dirname(`docs/${current.path}`), pathPart));
      const suffix = hash ? `#${hash}` : "";
      const page = bySourcePath.get(target);
      if (page) {
        node.properties.href = docHref(page.slug) + suffix;
      } else {
        const kind = pathPart.endsWith("/") || !/\.[a-z0-9]+$/i.test(pathPart) ? "tree" : "blob";
        node.properties.href = `${repoUrl}/${kind}/${config.ref}/${target.replace(/\/$/, "")}${suffix}`;
        node.properties.rel = "noopener";
      }
    });
  };
}

const root = await source();
const headingsOf = (tree) => {
  const list = [];
  visit(tree, "element", (node) => {
    if (/^h[23]$/.test(node.tagName) && node.properties?.id) {
      list.push({ id: String(node.properties.id), text: toString(node), level: Number(node.tagName[1]) });
    }
  });
  return list;
};

const docs = [];
for (const page of pages) {
  const file = join(root, "docs", page.path);
  const markdown = normalize(readFileSync(file, "utf8"));
  let title = page.title;
  let headings = [];
  let text = "";
  const html = String(
    await unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(() => (tree) => {
        const first = tree.children.find((node) => node.type === "heading" && node.depth === 1);
        if (first) {
          title ??= first.children.map((child) => child.value ?? "").join("");
          tree.children.splice(tree.children.indexOf(first), 1);
        }
      })
      .use(remarkRehype)
      .use(rehypeSlug)
      .use(() => rewriteLinks(page))
      .use(() => (tree) => {
        headings = headingsOf(tree);
        text = toString(tree).replace(/\s+/g, " ").trim();
      })
      .use(rehypeStringify)
      .process(markdown),
  );
  const firstParagraph = /<p>([\s\S]*?)<\/p>/.exec(html)?.[1].replace(/<[^>]+>/g, "") ?? "";
  docs.push({
    slug: page.slug,
    title: normalize(title ?? page.slug),
    group: page.group,
    description: firstParagraph.replace(/\s+/g, " ").slice(0, 200),
    sourcePath: `docs/${page.path}`,
    editUrl: `${repoUrl}/edit/${config.editBranch}/docs/${page.path}`,
    headings,
    html,
    text,
  });
}

mkdirSync("src/generated", { recursive: true });
writeFileSync(
  "src/generated/docs.json",
  JSON.stringify({ repo: config.repo, ref: config.ref, groups: config.groups.map((g) => g.title), docs }),
);
writeFileSync(
  "public/docs-index.json",
  JSON.stringify(
    docs.map(({ slug, title, group, headings, text }) => ({
      slug,
      title,
      group,
      headings: headings.map((h) => h.text),
      text: text.slice(0, 6000),
    })),
  ),
);
console.log(`Synced ${docs.length} documents from ${config.repo}@${config.ref.slice(0, 7)}`);
