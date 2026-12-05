import type { Metadata } from "next";
import { IconBook2, IconExternalLink } from "@tabler/icons-react";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { brandUrl, doc, docsTree } from "@/lib/site";

export const metadata: Metadata = {
  title: "Documentation",
  description:
    "Index of the Payload Bay documentation. The documents live in the project repository on GitHub.",
  alternates: { canonical: "./" },
};

type Entry = { label: string; href: string; text: string };

const groups: { title: string; entries: Entry[] }[] = [
  {
    title: "Operate an instance",
    entries: [
      {
        label: "Operator installation",
        href: doc("deployment/README.md"),
        text: "The full installation with app, worker, executor and PostgreSQL.",
      },
      {
        label: "Single-container deployment",
        href: doc("deployment/single-container.md"),
        text: "The smaller alpha setup: one application container plus PostgreSQL.",
      },
      {
        label: "Public instance checklist",
        href: doc("deployment/public-instance.md"),
        text: "Expose an invitation-only instance on the internet.",
      },
      {
        label: "Bootstrap",
        href: doc("deployment/bootstrap.md"),
        text: "Create the first owner with the one-time setup secret.",
      },
      {
        label: "Authentication",
        href: doc("deployment/authentication.md"),
        text: "How sign-in with emailed codes works.",
      },
      {
        label: "Backup and retention",
        href: doc("deployment/backup.md"),
        text: "Back up the database and the encryption key, and test a restore.",
      },
    ],
  },
  {
    title: "Use Payload Bay",
    entries: [
      {
        label: "API",
        href: doc("api.md"),
        text: "Endpoints, forwarding to healthy targets, failover and broadcast mode.",
      },
      {
        label: "Integration examples",
        href: doc("integrations/examples.md"),
        text: "Examples for connecting providers and applications.",
      },
      {
        label: "Permissions",
        href: doc("permissions.md"),
        text: "Roles, grants and the hosted and self-hosted deployment modes.",
      },
      {
        label: "Request protection",
        href: doc("request-protection.md"),
        text: "How incoming requests are limited and checked.",
      },
      {
        label: "Runner (unreleased)",
        href: doc("runner.md"),
        text: "Outbound agent for receivers on private networks.",
      },
    ],
  },
  {
    title: "Project",
    entries: [
      {
        label: "Release policy",
        href: doc("releases/policy.md"),
        text: "Versioning, support and publication rules.",
      },
      {
        label: "Licensing decision record",
        href: doc("licensing-decision.md"),
        text: "Current license state, options and trade-offs.",
      },
      {
        label: "Brand usage",
        href: doc("brand-usage.md"),
        text: "Summary of the brand rules for contributors.",
      },
      {
        label: "Brand guide",
        href: `${brandUrl}/blob/master/BRAND.md`,
        text: "Canonical logo, color and voice reference.",
      },
    ],
  },
];

export default function Docs() {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">Documentation</p>
        <h1 className="h1">Read the docs on GitHub</h1>
        <p className="lead">
          The documentation lives in the project repository, next to the code
          it describes. This page links to the main documents. Payload Bay is
          an alpha, so some documents describe unreleased work and say so.
        </p>
        <div className="actions">
          <ButtonLink href={docsTree} size="lg">
            <IconBook2 size={20} aria-hidden="true" />
            Open the docs folder
          </ButtonLink>
          <ButtonLink href={doc("README.md")} size="lg" variant="secondary">
            Documentation index
          </ButtonLink>
        </div>
      </div>

      {groups.map((group) => (
        <section className="section section--tight" key={group.title} aria-labelledby={`g-${group.title}`.replace(/\s/g, "-")}>
          <div className="container">
            <h2 className="h2" id={`g-${group.title}`.replace(/\s/g, "-")} style={{ fontSize: "1.5rem", marginBottom: 24 }}>
              {group.title}
            </h2>
            <ul className="grid grid--3" style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {group.entries.map((entry) => (
                <li key={entry.href}>
                  <a className="panel" href={entry.href} rel="noopener" style={{ height: "100%" }}>
                    <span className="h3" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {entry.label}
                      <IconExternalLink size={16} aria-hidden="true" />
                      <span className="sr-only">(opens GitHub)</span>
                    </span>
                    <span style={{ color: "var(--muted)" }}>{entry.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <CtaBand title="Ready to try it" />
    </>
  );
}
