import Link from "next/link";
import {
  IconArrowRight,
  IconBrandGithub,
  IconBroadcast,
  IconCode,
  IconDatabase,
  IconLogin2,
  IconPlugConnected,
  IconRepeat,
  IconRoute,
  IconWebhook,
} from "@tabler/icons-react";
import { AlphaChip } from "@/components/alpha-chip";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import {
  EventsWindow,
  Illustration,
  InspectorWindow,
  PhoneCard,
  RouteWindow,
  RunnerWindow,
} from "@/components/mockups";
import { docUrl } from "@/lib/docs";
import { appUrl, sourceUrl } from "@/lib/site";

const capabilities = [
  {
    icon: IconWebhook,
    title: "Receive",
    text: "A stable URL per source. Payload Bay verifies the request and answers the provider right away.",
  },
  {
    icon: IconDatabase,
    title: "Store",
    text: "The original body and headers are saved before anything else happens, so nothing depends on your app being up.",
  },
  {
    icon: IconRoute,
    title: "Forward with failover",
    text: "Each event goes to the first healthy target. If it fails, the next one is tried.",
  },
  {
    icon: IconRepeat,
    title: "Retry and replay",
    text: "Failed deliveries retry with backoff. Replay any stored event with one action.",
  },
  {
    icon: IconCode,
    title: "Scripts",
    text: "Verify signatures and shape responses with TypeScript that runs in a sandbox.",
  },
  {
    icon: IconBroadcast,
    title: "Broadcast",
    text: "Send one event to several targets at once, each tracked on its own.",
  },
];

const steps = [
  { title: "Point the provider at your Payload Bay URL", text: "Create a source and copy its ingress URL." },
  { title: "Add targets to a route", text: "List your HTTP targets in priority order, each with a health check." },
  { title: "Watch events arrive", text: "Inspect each request and every delivery attempt. Replay when needed." },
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
              Payload Bay receives webhooks, stores the original request and
              forwards it to a healthy target. Failed deliveries retry, and any
              event can be replayed.
            </p>
            <div className="actions">
              <ButtonLink href={appUrl} size="lg">
                <IconLogin2 size={20} aria-hidden="true" />
                Get started
              </ButtonLink>
              <ButtonLink href="/docs/" size="lg" variant="secondary">
                Read the docs
              </ButtonLink>
              <ButtonLink href={sourceUrl} size="lg" variant="tertiary">
                <IconBrandGithub size={20} aria-hidden="true" />
                GitHub
              </ButtonLink>
            </div>
          </div>
          <div className="hero__shot">
            <Illustration caption="Illustration of the event list and event inspector with example data">
              <EventsWindow />
            </Illustration>
          </div>
        </div>
      </section>

      <section className="section" id="what-it-does" aria-labelledby="what-title">
        <div className="container">
          <p className="eyebrow">What it does</p>
          <h2 className="h2" id="what-title">
            Everything between the provider and your application
          </h2>
          <ul className="grid grid--3" style={{ listStyle: "none", margin: "40px 0 0", padding: 0 }}>
            {capabilities.map((item) => (
              <li className="panel" key={item.title}>
                <span className="icon-tile">
                  <item.icon size={24} aria-hidden="true" />
                </span>
                <h3 className="h3">{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--band" id="how-it-works" aria-labelledby="how-title">
        <div className="container">
          <p className="eyebrow">How it works</p>
          <h2 className="h2" id="how-title">
            Three steps
          </h2>
          <ol className="grid grid--3" style={{ listStyle: "none", margin: "40px 0 0", padding: 0 }}>
            {steps.map((step, index) => (
              <li className="panel" key={step.title}>
                <span className="step-number" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="h3">{step.title}</h3>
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
              <h3 className="h2" style={{ fontSize: "1.7rem" }}>
                Inspect every request and attempt
              </h3>
              <p className="lead">
                Read the stored request, see which target answered, and replay
                the event after you fix the receiver.
              </p>
              <div className="actions">
                <ButtonLink href={docUrl("api")} variant="secondary">
                  API docs
                  <IconArrowRight size={18} aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
            <div className="mock-stack">
              <Illustration caption="Illustration of an event inspector with a failed attempt, a successful attempt and a replay button">
                <InspectorWindow />
              </Illustration>
              <Illustration caption="Illustration of an event card on a phone with failed attempts and a replay button" className="mock-stack__phone">
                <PhoneCard />
              </Illustration>
            </div>
          </div>

          <div className="feature feature--flip">
            <div className="feature__copy">
              <h3 className="h2" style={{ fontSize: "1.7rem" }}>
                Failover across ordered targets
              </h3>
              <p className="lead">
                Order your targets by priority. A failing target is skipped
                until its health check passes again. Switch a group to
                broadcast to deliver to all of them.
              </p>
              <div className="actions">
                <ButtonLink href={docUrl("api")} variant="secondary">
                  Forwarding docs
                  <IconArrowRight size={18} aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
            <Illustration caption="Illustration of a route with three ordered targets, one failing and two healthy">
              <RouteWindow />
            </Illustration>
          </div>

          <div className="feature">
            <div className="feature__copy">
              <h3 className="h2" style={{ fontSize: "1.7rem" }}>
                Reach private receivers
              </h3>
              <p className="lead">
                The Runner connects outbound from your network and picks up
                events, so a receiver on localhost or a LAN needs no public
                port. The Runner is not released yet.
              </p>
              <div className="actions">
                <ButtonLink href={docUrl("runner")} variant="secondary">
                  <IconPlugConnected size={18} aria-hidden="true" />
                  Runner docs
                </ButtonLink>
              </div>
            </div>
            <Illustration caption="Illustration of the Runner delivery path from Payload Bay to a receiver on localhost">
              <RunnerWindow />
            </Illustration>
          </div>
        </div>
      </section>

      <section className="section section--band" aria-labelledby="modes-title">
        <div className="container">
          <p className="eyebrow">Hosted or self-hosted</p>
          <h2 className="h2" id="modes-title">
            Run it your way
          </h2>
          <div className="grid grid--2" style={{ marginTop: 40 }}>
            <article className="panel">
              <h3 className="h3">Hosted</h3>
              <p>Use the managed instance at app.payloadbay.dev.</p>
              <div className="actions" style={{ marginTop: 8 }}>
                <ButtonLink href={appUrl}>Get started</ButtonLink>
                <ButtonLink href="/pricing/" variant="tertiary">
                  Pricing
                </ButtonLink>
              </div>
            </article>
            <article className="panel">
              <h3 className="h3">Self-hosted</h3>
              <p>Run the same software with Docker and PostgreSQL on your own server.</p>
              <div className="actions" style={{ marginTop: 8 }}>
                <ButtonLink href="/self-hosting/" variant="secondary">
                  Self-host guide
                </ButtonLink>
                <ButtonLink href={sourceUrl} variant="tertiary">
                  <IconBrandGithub size={18} aria-hidden="true" />
                  View source
                </ButtonLink>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="oss-title">
        <div className="container">
          <div className="feature" style={{ alignItems: "start" }}>
            <div>
              <p className="eyebrow">Open source</p>
              <h2 className="h2" id="oss-title">
                Read the code, run it, change it
              </h2>
            </div>
            <div className="prose">
              <p style={{ marginTop: 0 }}>
                Payload Bay is licensed under the GNU Affero General Public
                License v3.0 (<code>AGPL-3.0-only</code>). Commercial use,
                modification and resale are permitted under that license.{" "}
                <Link className="text-link" href="/license/">
                  License details
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
