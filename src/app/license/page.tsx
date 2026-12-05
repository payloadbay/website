import type { Metadata } from "next";
import Link from "next/link";
import { IconBrandGithub } from "@tabler/icons-react";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { doc, sourceUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "License",
  description:
    "Payload Bay is licensed under AGPL-3.0-only. This page states what the repository records about licensing today.",
  alternates: { canonical: "./" },
};

export default function License() {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">License</p>
        <h1 className="h1">Licensing, as the repository states it</h1>
        <p className="lead">
          This page repeats facts from the project repository. It is not legal
          advice. The license text in the repository is the authority.
        </p>
        <div className="actions">
          <ButtonLink href={`${sourceUrl}/blob/master/LICENSE`} size="lg">
            Read the license text
          </ButtonLink>
          <ButtonLink href={doc("licensing-decision.md")} size="lg" variant="secondary">
            Licensing decision record
          </ButtonLink>
          <ButtonLink href={sourceUrl} size="lg" variant="tertiary">
            <IconBrandGithub size={20} aria-hidden="true" />
            View source
          </ButtonLink>
        </div>
      </div>

      <section className="section section--tight">
        <div className="container prose">
          <h2 className="h2">Current state</h2>
          <ul>
            <li>
              Payload Bay, this website and the Runner are licensed{" "}
              <code>AGPL-3.0-only</code> with the unmodified license text.
            </li>
            <li>
              Commercial use, modification and resale are permitted under that
              license.
            </li>
            <li>
              Covered distributions must provide corresponding source. A
              modified, network-served version must offer its corresponding
              source to remote users, as section 13 requires.
            </li>
            <li>
              Independently developed applications that only exchange webhooks
              with Payload Bay are not automatically covered by its license.
            </li>
            <li>
              Contributions are accepted under the same license. There is no
              contributor license agreement.
            </li>
            <li>
              Dependency, font and vendored-skill notices keep their original
              licenses.
            </li>
            <li>
              The brand assets and name have no separate trademark policy. See
              the <Link className="text-link" href="/brand/">brand page</Link>.
            </li>
            <li>Donations are optional. No payment is required to use the software.</li>
          </ul>

          <h2 className="h2">Open question</h2>
          <p>
            The licensing decision record is marked open. It lists options and a recommendation, and records no final decision. The facts above describe the current state.
          </p>
        </div>
      </section>

      <CtaBand title="Use it under the AGPL" />
    </>
  );
}
