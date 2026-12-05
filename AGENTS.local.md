# Website guidance

This repository is Payload Bay's standalone static marketing site. Do not add
landing routes to the product app or bundle this site in its operator images.
Read README.md for source/asset provenance and build/preview commands.

The site is a Next.js static export (`output: "export"`, written to `dist/` for the
Pages workflow). Use the canonical brand repository and public `@heroui/react` v3.
Keep components on their semantic variants and theme tokens, use Tabler icon
components for icons, and do not recreate custom buttons or add Pro dependencies.
Components that import `@heroui/react` need `"use client"`; they still export as
static HTML.
Preserve responsive layout, visible keyboard focus, reduced-motion behavior,
working anchors and accessible mobile navigation. Test at 320px, 390px and desktop.

Only advertise implemented product behavior and verified release availability.
Do not invent prices, customer testimonials, certification, SLA, billing features
or exactly-once delivery. Label illustrative event data as examples.

Copy: plain, concrete sentences about what the product does and what the visitor can
do. No technical internals (environment variables, containers, executors, license
deployment details); those belong in the documentation. No em-dashes or en-dashes, no emoji or Unicode
symbols as icons, no marketing filler. Product visuals are coded mockups built from HeroUI components
and brand tokens with example data. No screenshots, generated art or stock images. Every page keeps the shared
header and footer, with a sign in link to https://app.payloadbay.dev and links to
the documentation, source, self-hosting, license and brand pages.

Documentation is a separate site (docs.payloadbay.dev); link to it, do not
duplicate it here. Run `bun run build` and `bun run check` before committing; verify interactive
changes in a browser. Use issue-number branches and the organization PR template.
Never commit credentials, real webhook data or generated node_modules/dist.
