import type { Metadata } from "next";
import Link from "next/link";
import { IconBrandGithub } from "@tabler/icons-react";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { sourceUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "License",
  description:
    "Payload Bay is open source under the GNU Affero General Public License v3.0 (AGPL-3.0-only). Code for the paid editions has its own license.",
  alternates: { canonical: "./" },
};

const facts = [
  "Payload Bay is licensed AGPL-3.0-only with the unmodified license text, except for the code of the paid editions.",
  "Commercial use, modification and resale are permitted under the AGPL.",
  "The code for the Business and Enterprise editions is public, but using it needs a license key.",
  "Applications that only exchange webhooks with Payload Bay are not automatically covered by it.",
  "Contributions are accepted under the same license and a contributor license agreement.",
  "Dependencies and fonts keep their own licenses.",
];

export default function License() {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">License</p>
        <h1 className="h1">Open source under the AGPL</h1>
        <p className="lead">
          Payload Bay uses the GNU Affero General Public License v3.0. The
          license text in the repository is the authority, and this page is not
          legal advice.
        </p>
        <div className="actions">
          <ButtonLink href={`${sourceUrl}/blob/master/LICENSE`} size="lg">
            Read the license
          </ButtonLink>
          <ButtonLink href={`${sourceUrl}/blob/master/packages/domain/src/ee/LICENSE`} size="lg" variant="secondary">
            Paid editions license
          </ButtonLink>
          <ButtonLink href={sourceUrl} size="lg" variant="tertiary">
            <IconBrandGithub size={20} aria-hidden="true" />
            View source
          </ButtonLink>
        </div>
      </div>

      <section className="section section--tight" aria-labelledby="facts-title">
        <div className="container prose">
          <h2 className="h2" id="facts-title" style={{ marginTop: 0 }}>
            What the repository states
          </h2>
          <ul>
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <p>
            Buying a license is covered by the{" "}
            <Link className="text-link" href="/terms/">
              terms of service
            </Link>
            .
          </p>
          <p>
            Logos and the name have no separate trademark policy yet. See the{" "}
            <Link className="text-link" href="/brand/">
              brand page
            </Link>
            .
          </p>
        </div>
      </section>

      <CtaBand title="Use it, run it, change it" />
    </>
  );
}
