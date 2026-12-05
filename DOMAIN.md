# Custom domain

The site is published at https://payloadbay.dev/ from the domain root. The
repository Pages settings use the verified custom domain `payloadbay.dev`, and
`www.payloadbay.dev` redirects to it.

The default `SITE_URL` in `src/lib/site.ts` is `https://payloadbay.dev/`. The
Next.js `basePath`, canonical URLs, sitemap and social image URLs follow it. Set
`SITE_URL` only to build the site for another origin.

DNS at Name.com:

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153 |
| CNAME | www | payloadbay.github.io |

Keep app.payloadbay.dev and docs.payloadbay.dev pointed at their own servers;
website DNS changes must not affect them.

Source: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
