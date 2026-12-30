# Payload Bay website

The public website for [Payload Bay](https://payloadbay.dev). It is the entry
point to the hosted app at https://app.payloadbay.dev and links to the
documentation, the source, licensing and brand pages. It is not
included in the self-hosted application or its Docker images.

Next.js (App Router) static export with public `@heroui/react` v3, Tailwind CSS
v4, the canonical Payload Bay theme and Tabler icons. No analytics, cookies,
forms or third-party fonts are loaded. Product illustrations are coded mockups
(HeroUI components and brand tokens, example data) and not images, so they stay
sharp at any size and cannot go stale as pixels.

Pages: home, pricing, license, brand and a 404 page. Documentation lives
on its own site, https://docs.payloadbay.dev (see `docsUrl` in `src/lib/site.ts`).

## Develop

Bun 1.3.14:

```sh
bun install --frozen-lockfile
bun run dev        # http://localhost:4174/
bun run build      # static export to dist/
bun run check      # typecheck and checks on the exported files
bun run preview    # serve dist/ on port 4174
bun run og         # regenerate public/assets/social.png (needs Playwright, see scripts/og.mjs)
```

## Content and brand

Product behavior comes from `payloadbay/payloadbay`. The pricing page follows its
`docs/editions.md`: what belongs to Free, Business and Enterprise, and what is
only planned. Do not advertise planned features as shipped, and show prices as
undecided until the maintainer publishes them.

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
