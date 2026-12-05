import {
  IconArrowRight,
  IconBook2,
  IconBrandGithub,
  IconCheck,
  IconCode,
  IconHeartbeat,
  IconLogin2,
  IconPlugConnected,
  IconRepeat,
  IconRoute,
  IconSearch,
  IconWebhook,
} from "@tabler/icons-react";
import Link from "next/link";
import { AlphaChip } from "@/components/alpha-chip";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { BrowserFrame, PhoneFrame } from "@/components/frames";
import { shots } from "@/lib/shots";
import { appUrl, doc, runnerUrl, sourceUrl } from "@/lib/site";

const steps = [
  {
    icon: IconWebhook,
    title: "Point your provider at Payload Bay",
    text: "Each source gets a stable ingress URL. Payload Bay stores the raw body and headers before it answers the provider with a 2xx.",
  },
  {
    icon: IconRoute,
    title: "Add a route with targets",
    text: "Send events to HTTP targets with health checks, ordered by priority. Optional TypeScript scripts handle verification and the response.",
  },
  {
    icon: IconSearch,
    title: "Inspect, retry and replay",
    text: "Open any event to see the payload, each delivery attempt and the response. Replay an event when your application is ready again.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container">
          <div className="hero__copy">
            <p className="eyebrow">
              <AlphaChip />
              Hosted access is invitation only
            </p>
            <h1 className="h1" id="hero-title">
              A safe landing place for every event
            </h1>
            <p className="lead">
              Payload Bay receives your webhooks, keeps the original request,
              and forwards it to a healthy target. When your application is
              down, events wait and are retried. You can inspect every attempt
              and replay any event.
            </p>
            <div className="actions">
              <ButtonLink href={appUrl} size="lg">
                <IconLogin2 size={20} aria-hidden="true" />
                Sign in or get started
              </ButtonLink>
              <ButtonLink href={doc("README.md")} size="lg" variant="secondary">
                <IconBook2 size={20} aria-hidden="true" />
                Read the docs
              </ButtonLink>
              <ButtonLink href={sourceUrl} size="lg" variant="tertiary">
                <IconBrandGithub size={20} aria-hidden="true" />
                View source
              </ButtonLink>
            </div>
            <p className="hero__note">
              The hosted instance is in alpha. Sign in works for invited
              accounts. You can also{" "}
              <Link className="text-link" href="/self-hosting/">
                self-host it
              </Link>
              .
            </p>
          </div>
          <div className="hero__shot">
            <BrowserFrame shot={shots.dashboardDesktop} priority sizes="(min-width: 1200px) 1160px, 100vw" />
          </div>
        </div>
      </section>

      <section className="section" id="how-it-works" aria-labelledby="how-title">
        <div className="container">
          <p className="eyebrow">How it works</p>
          <h2 className="h2" id="how-title">
            Three steps from provider to application
          </h2>
          <div className="grid grid--3" style={{ marginTop: 40 }}>
            {steps.map((step, index) => (
              <article className="panel" key={step.title}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span className="icon-tile">
                    <step.icon size={24} aria-hidden="true" />
                  </span>
                  <span className="step-number" aria-hidden="true">
                    {index + 1}
                  </span>
                </div>
                <h3 className="h3">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--band" id="features" aria-labelledby="features-title">
        <div className="container">
          <p className="eyebrow">Features</p>
          <h2 className="h2" id="features-title" style={{ marginBottom: 64 }}>
            What you can do today
          </h2>

          <div className="feature">
            <div className="feature__copy">
              <span className="icon-tile">
                <IconSearch size={24} aria-hidden="true" />
              </span>
              <h3 className="h2" style={{ marginTop: 16, fontSize: "1.7rem" }}>
                Inspect every event
              </h3>
              <p className="lead">
                The original request is stored exactly as it arrived. Open an
                event to read its headers and body, then follow each delivery
                attempt with its status and response.
              </p>
              <ul className="feature__list">
                <li>
                  <IconCheck size={18} aria-hidden="true" />
                  Raw body and headers kept before the provider gets its 2xx
                </li>
                <li>
                  <IconCheck size={18} aria-hidden="true" />
                  Every attempt listed with outcome and response
                </li>
                <li>
                  <IconRepeat size={18} aria-hidden="true" />
                  Replay an event by hand after you fix the receiver
                </li>
              </ul>
            </div>
            <BrowserFrame shot={shots.eventDesktop} sizes="(min-width: 900px) 640px, 100vw" />
          </div>

          <div className="feature feature--flip">
            <div className="feature__copy">
              <span className="icon-tile">
                <IconHeartbeat size={24} aria-hidden="true" />
              </span>
              <h3 className="h2" style={{ marginTop: 16, fontSize: "1.7rem" }}>
                Forward to a healthy target
              </h3>
              <p className="lead">
                A route sends each event to the first healthy target by
                priority. If that target fails, the next healthy one is tried.
                With no healthy target, the event stays queued and is delivered
                once a health check passes.
              </p>
              <ul className="feature__list">
                <li>
                  <IconCheck size={18} aria-hidden="true" />
                  Health checks per target, with failover by position
                </li>
                <li>
                  <IconCheck size={18} aria-hidden="true" />
                  Broadcast mode delivers to every target in a group
                </li>
                <li>
                  <IconCheck size={18} aria-hidden="true" />
                  At-least-once delivery. Use the delivery ID to deduplicate
                </li>
              </ul>
              <div className="actions">
                <ButtonLink href={doc("api.md#forwarding-to-healthy-targets")} variant="secondary">
                  Forwarding docs
                  <IconArrowRight size={18} aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
            <BrowserFrame shot={shots.attemptsDesktop} sizes="(min-width: 900px) 640px, 100vw" />
          </div>

          <div className="feature">
            <div className="feature__copy">
              <span className="icon-tile">
                <IconRoute size={24} aria-hidden="true" />
              </span>
              <h3 className="h2" style={{ marginTop: 16, fontSize: "1.7rem" }}>
                Set up destinations and routes
              </h3>
              <p className="lead">
                A project holds destinations and ingress routes. Publish a
                route to get its ingress URL, and keep drafts while you work.
                Target groups with health checks and failover are configured
                through the API today, and the dashboard does not show them
                yet.
              </p>
            </div>
            <BrowserFrame shot={shots.routesDesktop} sizes="(min-width: 900px) 640px, 100vw" />
          </div>

          <div className="feature feature--flip">
            <div className="feature__copy">
              <span className="icon-tile">
                <IconHeartbeat size={24} aria-hidden="true" />
              </span>
              <h3 className="h2" style={{ marginTop: 16, fontSize: "1.7rem" }}>
                Watch the delivery queue
              </h3>
              <p className="lead">
                Operators get a page for jobs and queues: deliveries that are
                due, the oldest overdue one, and successful and failed attempts
                over the last 24 hours.
              </p>
            </div>
            <BrowserFrame shot={shots.healthDesktop} sizes="(min-width: 900px) 640px, 100vw" />
          </div>

          <div className="grid grid--2" style={{ marginTop: 88 }}>
            <article className="panel">
              <span className="icon-tile">
                <IconCode size={24} aria-hidden="true" />
              </span>
              <h3 className="h3">TypeScript scripts</h3>
              <p>
                Write ingress and processing scripts in TypeScript to verify a
                provider signature or shape the response. They run in a
                sandboxed executor. The single-container setup does not
                include the executor, so scripts need the full installation.
              </p>
              <a className="text-link" href={doc("deployment/executor.md")} rel="noopener">
                Executor documentation
              </a>
            </article>
            <article className="panel">
              <span className="icon-tile">
                <IconPlugConnected size={24} aria-hidden="true" />
              </span>
              <h3 className="h3">Runner for private receivers (unreleased)</h3>
              <p>
                The Runner is an outbound-only agent for receivers on a private
                network. It is a development agent and is not part of a
                published release yet. Do not use it for production traffic.
              </p>
              <a className="text-link" href={runnerUrl} rel="noopener">
                Runner repository
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="mobile-title">
        <div className="container">
          <p className="eyebrow">On a phone</p>
          <h2 className="h2" id="mobile-title">
            The dashboard works on small screens
          </h2>
          <p className="lead">
            Check an event or a failed delivery attempt from your phone. These are
            screenshots of the real app on a 390 pixel wide screen.
          </p>
          <div className="phones" style={{ marginTop: 40 }}>
            <PhoneFrame shot={shots.dashboardMobile} />
            <PhoneFrame shot={shots.eventMobile} />
            <PhoneFrame shot={shots.attemptsMobile} />
          </div>
        </div>
      </section>

      <section className="section section--band" aria-labelledby="modes-title">
        <div className="container">
          <p className="eyebrow">Hosted or self-hosted</p>
          <h2 className="h2" id="modes-title">
            Use the hosted alpha or run it yourself
          </h2>
          <div className="grid grid--2" style={{ marginTop: 40 }}>
            <article className="panel panel--accent">
              <h3 className="h3">Hosted</h3>
              <p>
                The project runs the instance at app.payloadbay.dev. It is in alpha and
                invitation only. Pricing has not been announced.
              </p>
              <div className="actions" style={{ marginTop: 8 }}>
                <ButtonLink href={appUrl}>Sign in or get started</ButtonLink>
                <ButtonLink href="/pricing/" variant="tertiary">
                  See pricing
                </ButtonLink>
              </div>
            </article>
            <article className="panel">
              <h3 className="h3">Self-hosted</h3>
              <p>
                Run the same software on your own Docker host with a single
                container and PostgreSQL. Self-hosted use has no default
                commercial quotas.
              </p>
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
                Payload Bay is open source under the GNU Affero General Public
                License v3.0 (<code>AGPL-3.0-only</code>). Commercial use,
                modification and resale are permitted under that license.
                Independent applications that only exchange webhooks with
                Payload Bay are not automatically covered by it.
              </p>
              <p>
                The license question is still listed as open in the project
                documentation. The license page states what the repository
                records today.
              </p>
              <div className="actions">
                <ButtonLink href="/license/" variant="secondary">
                  License details
                </ButtonLink>
                <ButtonLink href={sourceUrl} variant="tertiary">
                  <IconBrandGithub size={18} aria-hidden="true" />
                  GitHub repository
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
