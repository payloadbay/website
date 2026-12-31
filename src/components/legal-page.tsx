import type { ReactNode } from "react";
import { withLinks } from "@/components/with-links";
import { legalUpdated, operator, supportEmail } from "@/lib/operator";

/* A paragraph, or a list of points. Text may link with [label](href). */
export type LegalSection = { title: string; content: (string | string[])[] };

export function LegalPage({
  title,
  lead,
  sections,
  children,
}: {
  title: string;
  lead: string;
  sections: LegalSection[];
  children?: ReactNode;
}) {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">Legal</p>
        <h1 className="h1">{title}</h1>
        <p className="lead">{lead}</p>
        <p className="legal-date">Last updated: {legalUpdated}</p>
      </div>
      <section className="section section--tight" aria-label={title}>
        <div className="container prose legal">
          {children}
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="h3">{section.title}</h2>
              {section.content.map((block, index) =>
                typeof block === "string" ? (
                  <p key={index}>{withLinks(block)}</p>
                ) : (
                  <ul key={index}>
                    {block.map((point) => (
                      <li key={point}>{withLinks(point)}</li>
                    ))}
                  </ul>
                ),
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export function OperatorAddress() {
  return (
    <address className="legal-address">
      {operator.name}
      {operator.address.map((line) => (
        <span key={line}>{line}</span>
      ))}
      <a className="text-link" href={`mailto:${supportEmail}`}>
        {supportEmail}
      </a>
    </address>
  );
}
