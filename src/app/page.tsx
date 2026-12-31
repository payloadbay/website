import type { Metadata } from "next";
import {
  IconBroadcast,
  IconCloud,
  IconCode,
  IconDatabase,
  IconLogin2,
  IconMessageCircle,
  IconRepeat,
  IconRoute,
  IconServer,
  IconWebhook,
} from "@tabler/icons-react";
import { BetaChip } from "@/components/beta-chip";
import { ButtonLink } from "@/components/button-link";
import { FeatureCard, OptionCard } from "@/components/cards";
import { CtaBand } from "@/components/cta-band";
import { Demo } from "@/components/demo";
import {
  Illustration,
  InspectorWindow,
  PhoneCard,
  RouteWindow,
  CraneWindow,
} from "@/components/mockups";
import {
  appUrl,
  discussionsUrl,
  failoverDocsUrl,
  replayDocsUrl,
  craneDocsUrl,
  selfHostUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "./" },
};

const capabilities = [
  {
    icon: IconWebhook,
    title: "Receive",
    text: "One stable URL per source. Providers get an answer right away.",
  },
  {
    icon: IconDatabase,
    title: "Store",
    text: "The original request is saved first, so nothing depends on your app being up.",
  },
  {
    icon: IconRoute,
    title: "Forward with failover",
    text: "Each event goes to the first healthy target, and the next one if it fails.",
  },
  {
    icon: IconRepeat,
    title: "Retry and replay",
    text: "Failed deliveries retry with backoff. Replay any event in one click.",
  },
  {
    icon: IconCode,
    title: "Scripts",
    text: "Check signatures and shape responses with TypeScript.",
  },
  {
    icon: IconBroadcast,
    title: "Broadcast",
    text: "Send one event to several targets and track each one.",
  },
];

const steps = [
  { title: "Connect a source", text: "Point your provider at a Payload Bay URL." },
  { title: "Add your targets", text: "List where events should go, in priority order." },
  { title: "Watch it run", text: "Inspect every request and attempt, and replay when needed." },
];

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container">
          <div className="hero__copy">
            <p className="eyebrow eyebrow--hero">
              <BetaChip />
              <span>Open source webhook gateway</span>
            </p>
            <h1 className="h1" id="hero-title">
              A safe landing place for every event
            </h1>
            <p className="lead">
              Payload Bay receives your webhooks, keeps the original request
              and delivers it to a healthy target. Failed deliveries retry, and
              any event can be replayed.
            </p>
            <div className="actions">
              <ButtonLink href={appUrl} size="lg">
                <IconLogin2 size={20} aria-hidden="true" />
                Get started
              </ButtonLink>
              <ButtonLink href={selfHostUrl} size="lg" variant="secondary">
                <IconServer size={20} aria-hidden="true" />
                Self-host
              </ButtonLink>
            </div>
          </div>
          <div className="hero__shot">
            <Demo />
            <p className="demo__note">Example data. Try the buttons.</p>
          </div>
        </div>
      </section>

      <section className="section" id="what-it-does" aria-labelledby="what-title">
        <div className="container">
          <div className="section-head">
            <h2 className="h2" id="what-title">
              From the first request to the last retry
            </h2>
            <p className="lead">
              Payload Bay sits between your providers and your application and
              takes care of everything in between.
            </p>
          </div>
          <ul className="traits">
            {capabilities.map((item) => (
              <li key={item.title}>
                <item.icon size={22} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="how-it-works" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head">
            <h2 className="h2" id="how-title">
              Up and running in three steps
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

      <section className="section" id="features" aria-labelledby="features-title">
        <div className="container">
          <div className="section-head">
            <h2 className="h2" id="features-title">
              Every delivery in view
            </h2>
            <p className="lead">
              See what arrived, where it went and what happened, from your
              desk or your phone.
            </p>
          </div>
          <div className="feature-grid">
            <FeatureCard
              title="See every request and attempt"
              text="Read the stored request, check which target answered, and replay the event once the receiver is fixed."
              link={{ href: replayDocsUrl, label: "How replay works" }}
            >
              <Illustration caption="Illustration of an event inspector with a failed attempt, a successful attempt and a replay button">
                <InspectorWindow />
              </Illustration>
            </FeatureCard>
            <FeatureCard
              title="Fail over between targets"
              text="Order your targets by priority. A failing target is skipped until it recovers. Switch to broadcast to reach all of them."
              link={{ href: failoverDocsUrl, label: "How failover works" }}
            >
              <Illustration caption="Illustration of a route with three ordered targets, one failing and two healthy">
                <RouteWindow />
              </Illustration>
            </FeatureCard>
            <FeatureCard
              title="Reach private receivers"
              text="Crane connects out from your network and picks up events, so a receiver on localhost or a LAN needs no public address."
              link={{ href: craneDocsUrl, label: "How Crane works" }}
            >
              <Illustration caption="Illustration of the Crane delivery path from Payload Bay to a receiver on localhost">
                <CraneWindow />
              </Illustration>
            </FeatureCard>
            <FeatureCard
              title="Check events from your phone"
              text="The app works on small screens. Open an event, see which attempts failed and replay it wherever you are."
              link={{ href: appUrl, label: "Open the app" }}
            >
              <Illustration
                className="feature-card__phone"
                caption="Illustration of an event card on a phone with failed attempts and a replay button"
              >
                <PhoneCard />
              </Illustration>
            </FeatureCard>
          </div>
        </div>
      </section>

      <section className="section" id="hosting" aria-labelledby="modes-title">
        <div className="container">
          <div className="section-head">
            <h2 className="h2" id="modes-title">
              Hosted or self-hosted
            </h2>
            <p className="lead">
              The same open source software, your choice of where it runs.
            </p>
          </div>
          <div className="option-grid">
            <OptionCard
              icon={<IconCloud size={20} aria-hidden="true" />}
              label={
                <>
                  Hosted <BetaChip />
                </>
              }
              title="Let us run it"
              text="Nothing to install or operate. Create an account with your email address. The hosted service is in beta."
              points={[
                "The same Payload Bay you can run yourself",
                "Feedback goes straight to the maintainers",
                "Free plan with 10,000 events a month",
              ]}
              actions={
                <>
                  <ButtonLink href={appUrl}>
                    <IconLogin2 size={18} aria-hidden="true" />
                    Sign in
                  </ButtonLink>
                  <ButtonLink href={discussionsUrl} variant="secondary">
                    <IconMessageCircle size={18} aria-hidden="true" />
                    Ask for access
                  </ButtonLink>
                </>
              }
            />
            <OptionCard
              icon={<IconServer size={20} aria-hidden="true" />}
              label="Self-hosted"
              title="Run it yourself"
              text="Free to run on your own server, so your data stays with you. Paid editions add features for companies."
              points={[
                "Free without usage limits from us",
                "Your server, your data, your backups",
                "A step by step installation guide",
              ]}
              actions={
                <>
                  <ButtonLink href={selfHostUrl}>
                    <IconServer size={18} aria-hidden="true" />
                    Self-hosting guide
                  </ButtonLink>
                  <ButtonLink href="/pricing/" variant="secondary">
                    Compare editions
                  </ButtonLink>
                </>
              }
            />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
