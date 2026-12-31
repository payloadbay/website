import Link from "next/link";
import { supportEmail } from "@/lib/operator";
import {
  appUrl,
  asset,
  discussionsUrl,
  docsUrl,
  donateUrl,
  selfHostUrl,
  sourceUrl,
  statusUrl,
  tagline,
} from "@/lib/site";

const groups = [
  {
    title: "Product",
    links: [
      { label: "Get started", href: appUrl },
      { label: "Features", href: "/features/" },
      { label: "Pricing", href: "/pricing/" },
      { label: "FAQ", href: "/faq/" },
      { label: "Self-hosting", href: selfHostUrl },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: docsUrl },
      { label: "GitHub", href: sourceUrl },
      { label: "Discussions", href: discussionsUrl },
      { label: "Status", href: statusUrl },
      { label: "Donate", href: donateUrl },
      { label: "Email support", href: `mailto:${supportEmail}` },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of service", href: "/terms/" },
      { label: "Privacy policy", href: "/privacy/" },
      { label: "Imprint", href: "/imprint/" },
      { label: "License", href: "/license/" },
      { label: "Brand", href: "/brand/" },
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
          </div>
          {groups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="site-footer__title">{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    {/^(https?|mailto):/.test(link.href) ? (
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
          Payload Bay is open source. Illustrations on this site show example data.
        </p>
      </div>
    </footer>
  );
}
