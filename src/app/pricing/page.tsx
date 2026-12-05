import type { Metadata } from "next";
import Link from "next/link";
import { IconBrandGithub, IconLogin2 } from "@tabler/icons-react";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { Faq, type FaqItem } from "@/components/faq";
import { PlanCard } from "@/components/plan-card";
import { appUrl, discussionsUrl, docsUrl, sourceUrl } from "@/lib/site";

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
        Yes. The software is open source, and self-hosted usage has no default
        commercial quotas. You pay for your own server. See the{" "}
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
      "At-least-once. In rare cases a receiver can see the same event twice, so make it handle repeats.",
  },
  {
    question: "Who can see my data in the hosted version?",
    answer: (
      <>
        Administrators of the hosted service do not automatically see your
        events or secrets. Access needs an explicit grant. Details are in the{" "}
        <a className="text-link" href={docsUrl} rel="noopener">
          documentation
        </a>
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
          <PlanCard
            highlighted
            title="Hosted"
            description="Use the managed instance at app.payloadbay.dev."
            price="Pricing not announced yet"
            note="No prices or plan limits are published."
            features={[
              "Nothing to install or maintain",
              "Forwarding, failover, retries and replay",
              "Alpha status, no service level agreement",
            ]}
          >
            <ButtonLink href={appUrl} size="lg">
              <IconLogin2 size={20} aria-hidden="true" />
              Get started
            </ButtonLink>
          </PlanCard>
          <PlanCard
            title="Self-hosted"
            description="Run Payload Bay on your own server."
            price="Free"
            note="Open source. You pay for your own server."
            features={[
              "The same software as the hosted version",
              "No default commercial quotas",
              "You own your data, backups and updates",
              "Community help in GitHub Discussions",
            ]}
          >
            <ButtonLink href="/self-hosting/" size="lg" variant="secondary">
              Self-host guide
            </ButtonLink>
            <ButtonLink href={sourceUrl} size="lg" variant="tertiary">
              <IconBrandGithub size={20} aria-hidden="true" />
              View source
            </ButtonLink>
          </PlanCard>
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
                  <td>Free. You pay for your own server.</td>
                </tr>
                <tr>
                  <th scope="row">Who runs it</th>
                  <td>The Payload Bay project</td>
                  <td>You</td>
                </tr>
                <tr>
                  <th scope="row">Updates</th>
                  <td>Applied for you</td>
                  <td>You apply new versions yourself</td>
                </tr>
                <tr>
                  <th scope="row">Your data</th>
                  <td>
                    Administrators of the hosted service do not automatically
                    see your events or secrets.
                  </td>
                  <td>You run the server, so you control access to everything.</td>
                </tr>
                <tr>
                  <th scope="row">Support</th>
                  <td>Alpha. No service level agreement.</td>
                  <td>Community help in GitHub Discussions</td>
                </tr>
              </tbody>
            </table>
          </div>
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
