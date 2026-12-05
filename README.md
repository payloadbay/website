# Payload Bay website

The public website for [Payload Bay](https://payloadbay.dev). It is the entry
point to the hosted app at https://app.payloadbay.dev and links to the
documentation, the source, self-hosting, licensing and brand pages. It is not
included in the self-hosted application or its Docker images.

Next.js (App Router) static export with public `@heroui/react` v3, Tailwind CSS
v4, the canonical Payload Bay theme and Tabler icons. No analytics, cookies,
forms or third-party fonts are loaded. The product screenshots are real
captures of the running application with example data.

Pages: home, pricing, docs index, self-hosting, license, brand and a 404 page.
Documentation content lives in the product repository, and `/docs` links to it.

## Develop

Bun 1.3.14:

```sh
bun install --frozen-lockfile
bun run dev        # http://localhost:4174/website/
bun run build      # static export to dist/
bun run check      # typecheck and checks on the exported files
bun run preview    # serve dist/ on port 4174
```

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

Screenshots in `public/shots` come from a local run of the product with example
data (`example.test` hosts, no real payloads). Retake them from the real app when
the dashboard changes. Do not use generated or stock art.

Brand files in `public/assets` and `public/brand` are unchanged copies from
[payloadbay/brand](https://github.com/payloadbay/brand). Edit the upstream
sources instead of creating competing brand assets here. The social image
`public/assets/social.png` is composed from a real dashboard screenshot and the
brand logo. The local Inter font file comes from `@fontsource-variable/inter` 5.3.0; its
OFL notice is retained in `public/assets/INTER-LICENSE.txt`.

See the organization contribution and security policies. This website source
uses AGPL-3.0-only; see LICENSE. Dependency and font notices retain their
original terms.
