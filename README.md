# Payload Bay website

The public website for [Payload Bay](https://payloadbay.dev). It is the entry
point to the hosted app at https://app.payloadbay.dev and links to the
documentation, the source, self-hosting, licensing and brand pages. It is not
included in the self-hosted application or its Docker images.

Next.js (App Router) static export with public `@heroui/react` v3, Tailwind CSS
v4, the canonical Payload Bay theme and Tabler icons. No analytics, cookies,
forms or third-party fonts are loaded. Product illustrations are coded mockups
(HeroUI components and brand tokens, example data) and not images, so they stay
sharp at any size and cannot go stale as pixels.

Pages: home, pricing, documentation, self-hosting, license, brand and a 404 page.

## Develop

Bun 1.3.14:

```sh
bun install --frozen-lockfile
bun run dev        # http://localhost:4174/website/
bun run docs:sync  # fetch and render the docs (runs before dev, build and typecheck)
bun run build      # static export to dist/
bun run check      # typecheck and checks on the exported files
bun run preview    # serve dist/ on port 4174
bun run og         # regenerate public/assets/social.png (needs Playwright, see scripts/og.mjs)
```

## Documentation

The source of truth is `docs/` in `payloadbay/payloadbay`. `scripts/sync-docs.mjs`
downloads that repository at the commit pinned in `docs.config.json`, renders the
listed Markdown files with unified (remark and rehype) and writes ignored build
data (`src/generated/docs.json` and `public/docs-index.json`). Nothing from the
product repository is committed here. To use a local checkout, run with
`DOCS_SOURCE=/path/to/payloadbay`.

`docs.config.json` is the navigation: groups, pages, slugs and titles. Relative
links between pages are rewritten to site routes. Links to anything else in the
product repository point at GitHub at the pinned commit. Dash punctuation and
arrow symbols in the source are normalised to match the site's typography rules.
To publish newer docs, change `ref` in `docs.config.json` in a pull request.

Why plain Markdown rendering instead of Fumadocs or Nextra: the source files are
plain GitHub Markdown without front matter or MDX, written for another
repository. Fumadocs and Nextra both support static export, search and MDX, but
each brings its own content layer and theme, expects the content inside the
site repository, and would be styled against its own tokens instead of HeroUI's.
A small unified pipeline keeps the docs in one place, renders them with the site's
own HeroUI-token CSS, and works with `output: "export"` on GitHub Pages and static
previews. Search is a client-side index built at sync time. Versioning is the
pinned ref. Revisit Fumadocs if the docs grow versions, translations or MDX
components.

GitHub Pages publishes `dist/` using the workflow. `SITE_URL` controls the base
path, canonical and social URLs. It defaults to
`https://payloadbay.github.io/website/`. After the maintainer updates DNS,
configure the Pages custom domain and build with
`SITE_URL=https://payloadbay.dev/`. See DOMAIN.md.

`bun run check` fails on missing pages or landmarks, a wrong deployment path,
missing images, images without alt text or dimensions, and on dash punctuation,
emoji or symbol characters in the exported site.

## Content and brand

Product behavior comes from `payloadbay/payloadbay`. Do not advertise planned
runners, paid plans, prices, or enterprise licenses as shipped. Pricing is shown
as not announced until the maintainer publishes it.

Mockups in `src/components/mockups.tsx` use example data (`example.test` hosts).
They illustrate the product and are hidden from assistive technology. Do not add
screenshots, generated art or stock images.

Brand files in `public/assets` and `public/brand` are unchanged copies from
[payloadbay/brand](https://github.com/payloadbay/brand). Edit the upstream
sources instead of creating competing brand assets here. The social image
`public/assets/social.png` is rendered from the `/og/` page (coded mockup and brand
logo) with `bun run og`. The local Inter font file comes from `@fontsource-variable/inter` 5.3.0; its
OFL notice is retained in `public/assets/INTER-LICENSE.txt`.

See the organization contribution and security policies. This website source
uses AGPL-3.0-only; see LICENSE. Dependency and font notices retain their
original terms.
