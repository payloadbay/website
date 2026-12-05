import type { Metadata } from "next";
import Link from "next/link";
import { IconBrandGithub, IconCheck, IconLogin2 } from "@tabler/icons-react";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { Faq, type FaqItem } from "@/components/faq";
import { appUrl, discussionsUrl, sourceUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Self-hosting Payload Bay is free and open source. Hosted pricing has not been announced.",
  alternates: { canonical: "./" },
};

const faq: FaqItem[] = [
  {
    question: "How much does the hosted version cost?",
    answer:
      "Pricing has not been announced. This page will list prices and limits once they exist.",
  },
  {
    question: "Is self-hosting really free?",
    answer: (
      <>
        Yes. The software is open source under <code>AGPL-3.0-only</code>, and
        self-hosted usage has no default commercial quotas. You pay for your own
        server, database and email. See the{" "}
        <Link className="text-link" href="/license/">
          license page
        </Link>
        .
      </>
    ),
  },
  {
    question: "What delivery guarantee does it give?",
    answer:
      "At-least-once. A receiver can see the same event twice, so deduplicate on the delivery ID header.",
  },
  {
    question: "Who can see my data in the hosted version?",
    answer: (
      <>
        Instance administrators do not automatically see customer resources,
        events or secrets. Access starts with an explicit grant. Details and
        limits are in the{" "}
        <Link className="text-link" href="/docs/permissions/">
          permissions documentation
        </Link>
        .
      </>
    ),
  },
  {
    question: "Where can I ask questions?",
    answer: (
      <>
        In the{" "}
        <a className="text-link" href={discussionsUrl} rel="noopener">
          project discussions
        </a>
        .
      </>
    ),
  },
];

export default function Pricing() {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">Pricing</p>
        <h1 className="h1">Hosted or self-hosted</h1>
        <p className="lead">
          Self-hosting is free and open source. Hosted pricing has not been
          announced yet.
        </p>
      </div>

      <section className="section section--tight" aria-labelledby="plans-title">
        <h2 className="sr-only" id="plans-title">
          Plans
        </h2>
        <div className="container grid grid--2">
          <article className="panel panel--accent" aria-labelledby="hosted-title">
            <h3 className="h3" id="hosted-title">
              Hosted
            </h3>
            <p>Use the managed instance at app.payloadbay.dev.</p>
            <p className="price">
              Pricing not announced yet
              <br />
              <small>No prices or plan limits published</small>
            </p>
            <ul className="check-list">
              <li>
                <IconCheck size={18} aria-hidden="true" />
                Nothing to install or maintain
              </li>
              <li>
                <IconCheck size={18} aria-hidden="true" />
                Forwarding, failover, retries and replay
              </li>
              <li>
                <IconCheck size={18} aria-hidden="true" />
                Alpha status, no service level agreement
              </li>
            </ul>
            <span className="panel__spacer" />
            <div className="actions" style={{ marginTop: 8 }}>
              <ButtonLink href={appUrl} size="lg">
                <IconLogin2 size={20} aria-hidden="true" />
                Get started
              </ButtonLink>
            </div>
          </article>

          <article className="panel" aria-labelledby="self-title">
            <h3 className="h3" id="self-title">
              Self-hosted
            </h3>
            <p>Run Payload Bay on your own Docker host with PostgreSQL.</p>
            <p className="price">
              Free
              <br />
              <small>Open source under AGPL-3.0-only</small>
            </p>
            <ul className="check-list">
              <li>
                <IconCheck size={18} aria-hidden="true" />
                Single-container Docker setup
              </li>
              <li>
                <IconCheck size={18} aria-hidden="true" />
                No default commercial quotas
              </li>
              <li>
                <IconCheck size={18} aria-hidden="true" />
                You own the data, backups and updates
              </li>
              <li>
                <IconCheck size={18} aria-hidden="true" />
                Community help in GitHub Discussions
              </li>
            </ul>
            <span className="panel__spacer" />
            <div className="actions" style={{ marginTop: 8 }}>
              <ButtonLink href="/self-hosting/" size="lg" variant="secondary">
                Self-host guide
              </ButtonLink>
              <ButtonLink href={sourceUrl} size="lg" variant="tertiary">
                <IconBrandGithub size={20} aria-hidden="true" />
                View source on GitHub
              </ButtonLink>
            </div>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="compare-title">
        <div className="container">
          <h2 className="h2" id="compare-title">
            Hosted compared with self-hosted
          </h2>
          <div className="table-wrap" style={{ marginTop: 32 }} tabIndex={0} role="region" aria-labelledby="compare-title">
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">Topic</span>
                  </th>
                  <th scope="col">Hosted</th>
                  <th scope="col">Self-hosted</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Price</th>
                  <td>Not announced yet</td>
                  <td>Free. You pay for your own infrastructure.</td>
                </tr>
                <tr>
                  <th scope="row">Who runs it</th>
                  <td>The Payload Bay project</td>
                  <td>You</td>
                </tr>
                <tr>
                  <th scope="row">Updates</th>
                  <td>Applied by the project</td>
                  <td>
                    You pull new versions. A schema change needs a backup and a
                    reviewed migration.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Instance owner access</th>
                  <td>
                    Stops at the platform boundary. Instance administration
                    alone gives no view of customer resources, events or
                    secrets.
                  </td>
                  <td>
                    The instance owner operates the whole installation and can
                    manage every organization, workspace and project.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Scripts</th>
                  <td>Not documented</td>
                  <td>Need the full installation with the executor, not the single container</td>
                </tr>
                <tr>
                  <th scope="row">Support</th>
                  <td>Alpha. No service level agreement.</td>
                  <td>Community support in GitHub Discussions</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="lead" style={{ fontSize: "0.95rem" }}>
            Instance owner access follows the deployment modes in the{" "}
            <Link className="text-link" href="/docs/permissions/">
              permissions documentation
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="section section--band" aria-labelledby="faq-title">
        <div className="container" style={{ maxWidth: 860 }}>
          <h2 className="h2" id="faq-title" style={{ marginBottom: 32 }}>
            Questions
          </h2>
          <Faq items={faq} />
        </div>
      </section>

      <CtaBand title="Start with either" />
    </>
  );
}
