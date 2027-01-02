<p align="center">
  <a href="https://payloadbay.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/payloadbay/brand/master/dist/logo/payloadbay-logo-dark-transparent.svg">
      <img src="https://raw.githubusercontent.com/payloadbay/brand/master/dist/logo/payloadbay-logo-transparent.svg" alt="Payload Bay" width="420">
    </picture>
  </a>
</p>

<p align="center">
  <strong>The source of payloadbay.dev</strong>
</p>

<p align="center">
  <a href="https://github.com/payloadbay/website/actions/workflows/pages.yml"><img src="https://img.shields.io/github/actions/workflow/status/payloadbay/website/pages.yml?branch=master&style=flat-square&label=site&labelColor=09182B" alt="Website on master"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0-156FDE?style=flat-square&labelColor=09182B" alt="License: AGPL-3.0"></a>
</p>

<p align="center">
  <a href="https://payloadbay.dev"><strong>Open the website</strong></a>
  &nbsp;·&nbsp;
  <a href="https://docs.payloadbay.dev"><strong>Documentation</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/payloadbay/payloadbay"><strong>Payload Bay</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/orgs/payloadbay/discussions"><strong>Discussions</strong></a>
  &nbsp;·&nbsp;
  <a href="https://donate.payloadbay.dev"><strong>Donate</strong></a>
</p>

# Payload Bay website

[Payload Bay](https://github.com/payloadbay/payloadbay) is an open-source webhook gateway: it receives webhooks, stores them and delivers them to your app, even if the app is offline or has no public address.

This repository holds the public website. It explains the product, shows the prices and leads to the [hosted app](https://app.payloadbay.dev), the [documentation](https://docs.payloadbay.dev) and the source. It is not part of the self-hosted application or its Docker images.

The site is a static export of Next.js (App Router) with the public `@heroui/react` v3, Tailwind CSS v4, the Payload Bay theme and Tabler icons. It has no forms, sets no cookies and loads no analytics or third-party fonts.

## Pages

| Path                                | Contents                                               |
| ----------------------------------- | ------------------------------------------------------ |
| `/`                                 | What Payload Bay does                                  |
| `/features/`                        | The features in detail                                 |
| `/pricing/`                         | Editions for self-hosting and plans for the hosted app |
| `/faq/`                             | Common questions                                       |
| `/license/`                         | The software license in plain words                    |
| `/brand/`                           | Logos and colors                                       |
| `/terms/`, `/privacy/`, `/imprint/` | Legal pages                                            |

## Develop

You need Bun 1.3.14.

```sh
bun install --frozen-lockfile
bun run dev        # http://localhost:4174/
bun run build      # static export to dist/
bun run check      # typecheck, tests and checks on the exported files
bun run preview    # serve dist/ on port 4174
bun run og         # regenerate public/assets/social.png (needs Playwright, see scripts/og.mjs)
```

A push to `master` publishes the site to GitHub Pages. [`DOMAIN.md`](DOMAIN.md) covers DNS and the custom domain.

## Change the content

- **Product claims** come from [payloadbay/payloadbay](https://github.com/payloadbay/payloadbay). The pricing page follows its [editions guide](https://github.com/payloadbay/payloadbay/blob/master/docs/editions.md). Never present a planned feature as available, and only show prices the maintainer has published.
- **Pictures of the product** are coded mockups in `src/components/mockups.tsx`, built from HeroUI components with example data (`example.test` hosts). They stay sharp at any size and are hidden from assistive technology. Do not add screenshots, generated art or stock images.
- **Brand files** in `public/assets` and `public/brand` are unchanged copies from [payloadbay/brand](https://github.com/payloadbay/brand). Change them there.
- **The social image** `public/assets/social.png` is rendered from the `/og/` page with `bun run og`.

## Contributing

Read the [contribution guidelines](https://github.com/payloadbay/.github/blob/master/CONTRIBUTING.md) before you start something larger, and [report security problems privately](https://github.com/payloadbay/.github/security/policy).

## License

The source of this website is licensed under the [GNU Affero General Public License v3.0](LICENSE) (`AGPL-3.0-only`). Dependencies and fonts keep their own licenses. The local Inter font comes from `@fontsource-variable/inter` 5.3.0, with its license in [`public/assets/INTER-LICENSE.txt`](public/assets/INTER-LICENSE.txt).
