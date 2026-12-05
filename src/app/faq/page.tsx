import type { Metadata } from "next";
import { IconBrandGithub } from "@tabler/icons-react";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { faqGroups } from "@/lib/faq";
import { discussionsUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about Payload Bay: hosted and self-hosted, the AGPL license, pricing, replays and security.",
  alternates: { canonical: "./" },
};

export default function FaqPage() {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">FAQ</p>
        <h1 className="h1">Frequently asked questions</h1>
        <p className="lead">
          Short answers about what Payload Bay is and how it behaves. The
          documentation has the details.
        </p>
      </div>

      <section className="section section--tight" aria-label="Questions and answers">
        <div className="container faq-layout">
          <nav aria-label="Question topics" className="faq-topics">
            <ul>
              {faqGroups.map((group, index) => (
                <li key={group.title}>
                  <a href={`#faq-${index}`}>{group.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="faq-groups">
            {faqGroups.map((group, index) => (
              <section key={group.title} id={`faq-${index}`} aria-labelledby={`faq-${index}-title`}>
                <h2 className="h3" id={`faq-${index}-title`}>
                  {group.title}
                </h2>
                <Faq items={group.items} />
              </section>
            ))}
            <p className="faq-more">
              Still stuck? Ask in the project discussions.
            </p>
            <ButtonLink href={discussionsUrl} variant="secondary">
              <IconBrandGithub size={18} aria-hidden="true" />
              GitHub Discussions
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand title="Try it yourself" />
    </>
  );
}
