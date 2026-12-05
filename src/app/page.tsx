import Link from "next/link";
import {
  IconArrowRight,
  IconBrandGithub,
  IconBroadcast,
  IconCode,
  IconDatabase,
  IconLogin2,
  IconRepeat,
  IconRoute,
  IconWebhook,
} from "@tabler/icons-react";
import { AlphaChip } from "@/components/alpha-chip";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import {
  EventsListWindow,
  Illustration,
  InspectorWindow,
  PhoneCard,
  RouteWindow,
  RunnerWindow,
} from "@/components/mockups";
import { appUrl, docsUrl, sourceUrl } from "@/lib/site";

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
            <p className="eyebrow">
              <AlphaChip />
              Open source webhook gateway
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
              <ButtonLink href={docsUrl} size="lg" variant="secondary">
                Read the docs
              </ButtonLink>
              <ButtonLink href={sourceUrl} size="lg" variant="tertiary">
                <IconBrandGithub size={20} aria-hidden="true" />
                GitHub
              </ButtonLink>
            </div>
          </div>
          <div className="hero__shot">
            <Illustration caption="Illustration of an event list with delivery statuses and example data">
              <EventsListWindow />
            </Illustration>
          </div>
        </div>
      </section>

      <section className="section" id="what-it-does" aria-labelledby="what-title">
        <div className="container">
          <div className="section-head">
            <h2 className="h2" id="what-title">
              Everything between the provider and your application
            </h2>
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

      <section className="section section--band" id="how-it-works" aria-labelledby="how-title">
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
          <h2 className="sr-only" id="features-title">
            Features in detail
          </h2>

          <div className="feature">
            <div className="feature__copy">
              <h3 className="h2">See every request and attempt</h3>
              <p className="lead">
                Read the stored request, check which target answered, and
                replay the event once the receiver is fixed.
              </p>
              <Link className="more" href={docsUrl}>
                Learn more <IconArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <Illustration caption="Illustration of an event inspector with a failed attempt, a successful attempt and a replay button">
              <InspectorWindow />
            </Illustration>
          </div>

          <div className="feature feature--flip">
            <div className="feature__copy">
              <h3 className="h2">Fail over between targets</h3>
              <p className="lead">
                Order your targets by priority. A failing target is skipped
                until it recovers. Switch to broadcast to reach all of them.
              </p>
              <Link className="more" href={docsUrl}>
                Learn more <IconArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <Illustration caption="Illustration of a route with three ordered targets, one failing and two healthy">
              <RouteWindow />
            </Illustration>
          </div>

          <div className="feature">
            <div className="feature__copy">
              <h3 className="h2">Reach private receivers</h3>
              <p className="lead">
                The Runner connects out from your network and picks up events,
                so a receiver on localhost or a LAN needs no public address.
                The Runner is not released yet.
              </p>
              <Link className="more" href={docsUrl}>
                Learn more <IconArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <Illustration caption="Illustration of the Runner delivery path from Payload Bay to a receiver on localhost">
              <RunnerWindow />
            </Illustration>
          </div>

          <div className="feature feature--flip">
            <div className="feature__copy">
              <h3 className="h2">Check events from your phone</h3>
              <p className="lead">
                Open an event, see which attempts failed and replay it
                wherever you are.
              </p>
            </div>
            <div className="feature__phone">
              <Illustration caption="Illustration of an event card on a phone with failed attempts and a replay button">
                <PhoneCard />
              </Illustration>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--band" aria-labelledby="modes-title">
        <div className="container">
          <div className="section-head">
            <h2 className="h2" id="modes-title">
              Hosted or self-hosted
            </h2>
            <p className="lead">The same open source software, your choice of where it runs.</p>
          </div>
          <div className="split">
            <div>
              <h3 className="h3">Hosted</h3>
              <p>
                Sign in and start receiving events. Nothing to install.
                Pricing is coming soon.
              </p>
              <Link className="more" href={appUrl}>
                Get started <IconArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div>
              <h3 className="h3">Self-hosted</h3>
              <p>
                Free and open source under the AGPL. Run it on your own server
                and keep your data with you.
              </p>
              <Link className="more" href="/self-hosting/">
                Self-hosting guide <IconArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link className="more" href="/license/">
                License <IconArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
