import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const root = "dist";
const site = new URL(process.env.SITE_URL ?? "https://payloadbay.github.io/website/");
const prefix = site.pathname.replace(/\/$/, "");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
  ".xml": "application/xml",
  ".json": "application/json",
};

Bun.serve({
  port: Number(process.env.PORT ?? 4174),
  fetch(request) {
    const path = decodeURIComponent(new URL(request.url).pathname);
    if (prefix && !path.startsWith(prefix + "/")) {
      return Response.redirect(new URL(prefix + "/", request.url), 302);
    }
    let file = normalize(join(root, path.slice(prefix.length)));
    if (!file.startsWith(root)) return new Response("Forbidden", { status: 403 });
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    if (!existsSync(file)) {
      return new Response(readFileSync(join(root, "404.html")), {
        status: 404,
        headers: { "content-type": types[".html"] },
      });
    }
    return new Response(readFileSync(file), {
      headers: { "content-type": types[extname(file)] ?? "application/octet-stream" },
    });
  },
});
console.log(`Preview at http://localhost:${process.env.PORT ?? 4174}${prefix}/`);
