import type { Metadata } from "next";
import { IconBook2, IconBrandGithub } from "@tabler/icons-react";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { discussionsUrl, docsUrl, sourceUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Self-hosting",
  description:
    "Run Payload Bay on your own server. It is free and open source, and the same software as the hosted version.",
  alternates: { canonical: "./" },
};

const steps = [
  { title: "Get the source", text: "Clone the repository from GitHub." },
  { title: "Configure it", text: "Set your domain, secrets and how it sends email." },
  { title: "Start it", text: "Bring it up with Docker and create your first owner." },
];

export default function SelfHosting() {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">Self-hosting</p>
        <h1 className="h1">Run Payload Bay on your own server</h1>
        <p className="lead">
          The same software as the hosted version, free and open source. You
          keep your data and decide when to update.
        </p>
        <div className="actions">
          <ButtonLink href={docsUrl} size="lg">
            <IconBook2 size={20} aria-hidden="true" />
            Read the self-host guide
          </ButtonLink>
          <ButtonLink href={sourceUrl} size="lg" variant="secondary">
            <IconBrandGithub size={20} aria-hidden="true" />
            View source on GitHub
          </ButtonLink>
        </div>
      </div>

      <section className="section section--tight" aria-labelledby="steps-title">
        <div className="container">
          <div className="section-head">
            <h2 className="h2" id="steps-title">
              How it goes
            </h2>
          </div>
          <ol className="steps">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="steps__n" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="need-title">
        <div className="container">
          <div className="split">
            <div>
              <h2 className="h3" id="need-title">
                What you need
              </h2>
              <p>A server with Docker, a domain with HTTPS, and a way to send email.</p>
            </div>
            <div>
              <h2 className="h3">Good to know</h2>
              <p>
                Self-hosting is in alpha. Setup builds from source, and some
                features are not available yet. The guide lists what works
                today.
              </p>
              <a className="more" href={discussionsUrl} rel="noopener">
                Ask in Discussions
              </a>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Prefer not to run it yourself" text="Use the hosted app instead." />
    </>
  );
}
