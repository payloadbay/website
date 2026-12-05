import Link from "next/link";
import { IconBrandGithub } from "@tabler/icons-react";
import {
  appUrl,
  asset,
  brandUrl,
  discussionsUrl,
  orgUrl,
  sourceUrl,
  tagline,
} from "@/lib/site";

const groups = [
  {
    title: "Product",
    links: [
      { label: "Sign in", href: appUrl },
      { label: "Pricing", href: "/pricing/" },
      { label: "Self-hosting", href: "/self-hosting/" },
      { label: "Release policy", href: "/docs/releases/policy/" },
    ],
  },
  {
    title: "Documentation",
    links: [
      { label: "Documentation", href: "/docs/" },
      { label: "API", href: "/docs/api/" },
      { label: "Single-container deployment", href: "/docs/deployment/single-container/" },
      { label: "Runner", href: "/docs/runner/" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "GitHub repository", href: sourceUrl },
      { label: "GitHub organization", href: orgUrl },
      { label: "Discussions", href: discussionsUrl },
      { label: "Contributing", href: `${sourceUrl}/blob/master/CONTRIBUTING.md` },
    ],
  },
  {
    title: "Legal and brand",
    links: [
      { label: "License", href: "/license/" },
      { label: "Brand", href: "/brand/" },
      { label: "Brand guide", href: `${brandUrl}/blob/master/BRAND.md` },
      { label: "Security policy", href: "https://github.com/payloadbay/.github/security/policy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("assets/logo.svg")} alt="Payload Bay" width={150} height={34} />
            <p>{tagline}</p>
            <a className="nav-link" href={sourceUrl} rel="noopener">
              <IconBrandGithub size={18} aria-hidden="true" />
              payloadbay/payloadbay
            </a>
          </div>
          {groups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="site-footer__title">{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    {/^https?:/.test(link.href) ? (
                      <a href={link.href} rel="noopener">
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href}>{link.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="site-footer__legal">
          The website is licensed AGPL-3.0-only. Brand assets come from the{" "}
          <a href={brandUrl} rel="noopener">
            brand repository
          </a>
          . Illustrations show example data.
        </p>
      </div>
    </footer>
  );
}
