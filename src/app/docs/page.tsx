import type { Metadata } from "next";
import Link from "next/link";
import { IconBrandGithub, IconServer, IconApi, IconPlugConnected, IconLock } from "@tabler/icons-react";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { DocsSearch } from "@/components/docs-search";
import { docGroups, docUrl, docsRef, docsRepo } from "@/lib/docs";
import { sourceUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Documentation for Payload Bay: installation, the API, permissions, the Runner and release policy.",
  alternates: { canonical: "./" },
};

const start = [
  { icon: IconServer, title: "Self-host in one container", text: "Docker Compose with PostgreSQL.", slug: "deployment/single-container" },
  { icon: IconApi, title: "API", text: "Endpoints, forwarding, failover and broadcast.", slug: "api" },
  { icon: IconPlugConnected, title: "Runner", text: "Deliver to receivers on a private network.", slug: "runner" },
  { icon: IconLock, title: "Permissions", text: "Roles, grants and deployment modes.", slug: "permissions" },
];

export default function Docs() {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">Docs</p>
        <h1 className="h1">Documentation</h1>
        <p className="lead">
          Install Payload Bay, send your first webhook and operate it. The
          pages are synced from the product repository.
        </p>
        <div className="docs-landing-search">
          <DocsSearch id="docs-landing-search" />
        </div>
      </div>

      <section className="section section--tight" aria-labelledby="start-title">
        <div className="container">
          <h2 className="h2" id="start-title" style={{ fontSize: "1.5rem", marginBottom: 24 }}>
            Start here
          </h2>
          <ul className="grid grid--2 docs-start" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {start.map((item) => (
              <li key={item.slug}>
                <Link className="panel" href={docUrl(item.slug)} style={{ height: "100%" }}>
                  <span className="icon-tile">
                    <item.icon size={22} aria-hidden="true" />
                  </span>
                  <span className="h3">{item.title}</span>
                  <span style={{ color: "var(--muted)" }}>{item.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="all-title">
        <div className="container">
          <h2 className="h2" id="all-title" style={{ fontSize: "1.5rem", marginBottom: 24 }}>
            All pages
          </h2>
          <div className="grid grid--3">
            {docGroups.map((group) => (
              <div key={group.title}>
                <h3 className="h3" style={{ marginBottom: 12 }}>
                  {group.title}
                </h3>
                <ul className="docs-list">
                  {group.docs.map((doc) => (
                    <li key={doc.slug}>
                      <Link className="text-link" href={docUrl(doc.slug)}>
                        {doc.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="actions">
            <ButtonLink href={sourceUrl} variant="tertiary">
              <IconBrandGithub size={18} aria-hidden="true" />
              Source on GitHub
            </ButtonLink>
          </div>
          <p className="lead" style={{ fontSize: "0.9rem" }}>
            Source of truth: <code className="code-inline">docs/</code> in{" "}
            <a className="text-link" href={`https://github.com/${docsRepo}/tree/${docsRef}/docs`} rel="noopener">
              {docsRepo} at {docsRef.slice(0, 7)}
            </a>
            . Internal engineering notes and dated reviews stay on GitHub only.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
