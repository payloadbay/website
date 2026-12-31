import type { Metadata } from "next";
import Link from "next/link";
import {
  IconBriefcase,
  IconBuilding,
  IconHome,
  IconKey,
  IconLogin2,
  IconMail,
  IconMessageCircle,
  IconRocket,
  IconServer,
  IconUserCheck,
} from "@tabler/icons-react";
import { ButtonLink } from "@/components/button-link";
import { OptionCard } from "@/components/cards";
import { supportEmail } from "@/lib/operator";
import { appUrl, checkoutUrls, discussionsUrl, editionsDocsUrl, selfHostUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Self-hosting Payload Bay is free, without usage limits. Business costs 49 euros a month or 490 euros a year for each installation. Enterprise is priced on request. Hosted plans start at 0 euros.",
  alternates: { canonical: "./" },
};

const signIn = (
  <ButtonLink href={appUrl} variant="secondary">
    <IconLogin2 size={18} aria-hidden="true" />
    Sign in to choose
  </ButtonLink>
);

export default function Pricing() {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">Pricing</p>
        <h1 className="h1">Free to run yourself</h1>
        <p className="lead">
          Everything about receiving, delivering and replaying events is free,
          without usage limits, when you run it yourself. Paid editions add what
          companies need, and we can host it for you. Both help finance the
          development of Payload Bay.
        </p>
      </div>

      <section className="section section--tight" aria-labelledby="editions-title">
        <div className="container">
          <div className="section-head">
            <h2 className="h2" id="editions-title">
              Editions for self-hosting
            </h2>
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
              icon={<IconUserCheck size={20} aria-hidden="true" />}
              label="Registered"
              title="No cost, with your email address"
              text="Leave your email address so we can warn you about important security updates. As a thank you, you get two extras. From v0.3.0."
              points={[
                "Everything in Free",
                "The audit log of the last 7 days",
                "Require passkeys in an organization",
                "The license never expires",
              ]}
              actions={
                <ButtonLink href={checkoutUrls.registered}>
                  <IconKey size={18} aria-hidden="true" />
                  Get a free license
                </ButtonLink>
              }
            />
            <OptionCard
              icon={<IconBriefcase size={20} aria-hidden="true" />}
              label="Business"
              title="€49 a month or €490 a year"
              text="For companies where several people run Payload Bay with different responsibilities. For one installation, plus tax. Keys from here work from v0.3.0."
              points={[
                "Everything in Registered",
                "The roles Admin, Operator and Viewer",
                "The whole audit log, not only 7 days",
                "Help by email within three business days",
              ]}
              actions={
                <>
                  <ButtonLink href={checkoutUrls.businessYearly}>Buy yearly</ButtonLink>
                  <ButtonLink href={checkoutUrls.businessMonthly} variant="secondary">
                    Buy monthly
                  </ButtonLink>
                </>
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
            What belongs to each edition, how a license works and what happens
            when it ends is in the{" "}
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
          <div className="section-head">
            <h2 className="h2" id="hosted-title">
              Plans for the hosted app
            </h2>
            <p className="lead">
              We run Payload Bay for you. Every plan has all features and no
              limit on users. The hosted app is in beta and open by invitation.
              Once you are in, you choose the plan in the app. Paid plans start
              with v0.3.0.
            </p>
          </div>
          <div className="edition-grid">
            <OptionCard
              icon={<IconHome size={20} aria-hidden="true" />}
              label="Free"
              title="No cost"
              text="For trying it out and for small projects."
              points={["10,000 events a month", "Completed events are kept for 3 days"]}
              actions={
                <ButtonLink href={discussionsUrl}>
                  <IconMessageCircle size={18} aria-hidden="true" />
                  Ask for access
                </ButtonLink>
              }
            />
            <OptionCard
              icon={<IconRocket size={20} aria-hidden="true" />}
              label="Starter"
              title="€19 a month"
              text="For projects that run every day. Plus tax."
              points={["250,000 events a month", "Completed events are kept for 7 days"]}
              actions={signIn}
            />
            <OptionCard
              icon={<IconBriefcase size={20} aria-hidden="true" />}
              label="Business"
              title="€79 a month"
              text="For companies with many events. Plus tax."
              points={["2 million events a month", "Completed events are kept for 30 days"]}
              actions={signIn}
            />
            <OptionCard
              icon={<IconBuilding size={20} aria-hidden="true" />}
              label="Enterprise"
              title="Price on request"
              text="For organizations that need more than the other plans."
              points={["Events a month by agreement", "How long events are kept by agreement"]}
              actions={
                <ButtonLink href={`mailto:${supportEmail}?subject=Enterprise%20hosting`} variant="secondary">
                  <IconMail size={18} aria-hidden="true" />
                  Ask for an offer
                </ButtonLink>
              }
            />
          </div>
          <p className="lead" style={{ marginTop: 32 }}>
            When the events of a month are used up, new ones are rejected until
            the next month or until you choose a bigger plan. You never pay more
            than the price of your plan.
          </p>
        </div>
      </section>
    </>
  );
}
