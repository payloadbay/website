import type { Metadata } from "next";
import Link from "next/link";
import {
  IconBriefcase,
  IconBuilding,
  IconHome,
  IconLogin2,
  IconMail,
  IconMessageCircle,
  IconServer,
} from "@tabler/icons-react";
import { ButtonLink } from "@/components/button-link";
import { OptionCard } from "@/components/cards";
import { supportEmail } from "@/lib/operator";
import { appUrl, discussionsUrl, editionsDocsUrl, selfHostUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Self-hosting Payload Bay is free, without usage limits. Business costs 49 euros a month or 490 euros a year for each installation. Enterprise is priced on request.",
  alternates: { canonical: "./" },
};

export default function Pricing() {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">Pricing</p>
        <h1 className="h1">Free to run yourself</h1>
        <p className="lead">
          Everything about receiving, delivering and replaying events is free,
          without usage limits. Two paid editions add what companies need and
          help finance the development of Payload Bay.
        </p>
      </div>

      <section className="section section--tight" aria-labelledby="editions-title">
        <div className="container">
          <div className="section-head">
            <h2 className="h2" id="editions-title">
              Editions for self-hosting
            </h2>
            <p className="lead">
              The editions start with v0.2.0. Earlier versions have no license
              check.
            </p>
          </div>
          <div className="edition-grid">
            <OptionCard
              icon={<IconHome size={20} aria-hidden="true" />}
              label="Free"
              title="No cost"
              text="For homelabs, single developers and small teams where everyone may do everything."
              points={[
                "Every feature for events, routes, replay and Crane",
                "No limit on events, projects or users",
                "Sign in with email code, passkeys or OAuth",
                "Everyone is an Owner",
                "Help from the community",
              ]}
              actions={
                <ButtonLink href={selfHostUrl}>
                  <IconServer size={18} aria-hidden="true" />
                  Self-hosting guide
                </ButtonLink>
              }
            />
            <OptionCard
              icon={<IconBriefcase size={20} aria-hidden="true" />}
              label="Business"
              title="€49 a month or €490 a year"
              text="For companies where several people run Payload Bay with different responsibilities. For one installation, plus tax."
              points={[
                "Everything in Free",
                "The roles Admin, Operator and Viewer",
                "An audit log that shows who did what",
                "Require passkeys in an organization",
                "Help by email within three business days",
              ]}
              actions={
                <ButtonLink href={`mailto:${supportEmail}?subject=Business%20license`} variant="secondary">
                  <IconMail size={18} aria-hidden="true" />
                  Order by email
                </ButtonLink>
              }
            />
            <OptionCard
              icon={<IconBuilding size={20} aria-hidden="true" />}
              label="Enterprise"
              title="Price on request"
              text="For organizations with their own sign-in, permission and audit requirements."
              points={[
                "Everything in Business",
                "Custom permissions for each person",
                "Support by contract",
              ]}
              planned={[
                "your own OIDC, SAML and SCIM",
                "audit export and external secret managers",
                "your own branding",
              ]}
              actions={
                <ButtonLink href={`mailto:${supportEmail}?subject=Enterprise%20license`} variant="secondary">
                  <IconMail size={18} aria-hidden="true" />
                  Ask for an offer
                </ButtonLink>
              }
            />
          </div>
          <p className="lead" style={{ marginTop: 32 }}>
            What moves to a paid edition, how a license works and what happens
            when it expires is in the{" "}
            <Link className="text-link" href={editionsDocsUrl}>
              editions guide
            </Link>
            . Payments are handled by Creem, and the{" "}
            <Link className="text-link" href="/terms/">
              terms of service
            </Link>{" "}
            apply. Questions before you buy? Write to{" "}
            <a className="text-link" href={`mailto:${supportEmail}`}>
              {supportEmail}
            </a>
            .
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="hosted-title">
        <div className="container">
          <div className="cta">
            <h2 className="h2" id="hosted-title">
              Hosted by us
            </h2>
            <p className="lead">
              The hosted app is in beta and open by invitation. Paid
              plans for it are not on sale yet.
            </p>
            <div className="actions">
              <ButtonLink href={appUrl} size="lg">
                <IconLogin2 size={20} aria-hidden="true" />
                Sign in
              </ButtonLink>
              <ButtonLink href={discussionsUrl} size="lg" variant="secondary">
                <IconMessageCircle size={20} aria-hidden="true" />
                Ask for access
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
