import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { IconArrowRight, IconBook, IconCheck, IconServer } from "@tabler/icons-react";
import { ButtonLink } from "@/components/button-link";
import { StepsCard } from "@/components/cards";
import { CtaBand } from "@/components/cta-band";
import {
  GroupsWindow,
  Illustration,
  InspectorWindow,
  RouteWindow,
  CraneWindow,
  SourcesWindow,
  TeamWindow,
} from "@/components/mockups";
import {
  docsUrl,
  failoverDocsUrl,
  getStartedUrl,
  installUrl,
  permissionsDocsUrl,
  craneDocsUrl,
  selfHostUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Features",
  description:
    "What Payload Bay does: receive and route webhooks, inspect delivery attempts and replay, target groups and Crane targets, teams and projects, and self-hosting.",
  alternates: { canonical: "./" },
};

type Group = {
  id: string;
  title: string;
  lead: string;
  points: string[];
  caption: string;
  visuals: ReactNode[];
  link?: { href: string; label: string };
};

const groups: Group[] = [
  {
    id: "receive",
    title: "Receive and route events",
    lead: "Give every provider its own stable URL and decide where its events go.",
    points: [
      "One stable URL per source, answered as soon as the request is stored",
      "The original request is kept before anything is forwarded",
      "Targets in priority order, with failover to the next healthy one",
      "Broadcast mode to reach several targets and track each one",
    ],
    caption: "Illustration of sources, each with its own URL and routing rule, and a route with three ordered targets",
    visuals: [<SourcesWindow key="s" />, <RouteWindow key="r" />],
    link: { href: failoverDocsUrl, label: "How failover works" },
  },
  {
    id: "attempts",
    title: "Delivery attempts and replay",
    lead: "See exactly what arrived and what happened to it, then send it again.",
    points: [
      "The stored request, headers and body for every event",
      "Every attempt listed with the target, status and duration",
      "Automatic retries for failed deliveries",
      "Replay an event once the receiver is fixed, as a new attempt",
    ],
    caption: "Illustration of an event inspector with a failed attempt, a successful attempt and a replay button",
    visuals: [<InspectorWindow key="i" />],
    link: { href: "/faq/", label: "How replays work" },
  },
  {
    id: "targets",
    title: "Target groups and Crane targets",
    lead: "Group targets, and reach receivers that have no public address.",
    points: [
      "Target groups that can mix public URLs and Crane targets",
      "Crane connects out from your network, so no inbound port is opened",
      "Deliver to localhost or a private network without a tunnel",
      "A Crane target counts as healthy while its Crane is connected",
    ],
    caption: "Illustration of target groups and the Crane delivery path to a receiver on localhost",
    visuals: [<GroupsWindow key="g" />, <CraneWindow key="u" />],
    link: { href: craneDocsUrl, label: "How Crane works" },
  },
  {
    id: "team",
    title: "Teams, projects and members",
    lead: "Keep sources and targets organised and decide who can see them.",
    points: [
      "Separate projects for separate applications or environments",
      "Invite members and give each a role. Roles other than Owner need a Business license",
      "One place to see every source, target and event in a project",
    ],
    caption: "Illustration of a team page listing members and their roles",
    visuals: [<TeamWindow key="t" />],
    link: { href: permissionsDocsUrl, label: "Roles and permissions" },
  },
];

export default function Features() {
  return (
    <>
      <div className="container page-head">
        <p className="eyebrow">Features</p>
        <h1 className="h1">Everything between the provider and your application</h1>
        <p className="lead">
          Payload Bay receives webhooks, keeps the original request and
          delivers it to a healthy target. These are the parts, grouped by
          what you do with them.
        </p>
        <nav aria-label="Feature groups" className="chips">
          {groups.map((group) => (
            <a key={group.id} href={`#${group.id}`}>
              {group.title}
            </a>
          ))}
          <a href="#self-hosting">Self-hosting</a>
        </nav>
      </div>

      <div className="container">
        {groups.map((group, index) => (
          <section
            key={group.id}
            id={group.id}
            className={`feature feature--page${index % 2 ? " feature--flip" : ""}`}
            aria-labelledby={`${group.id}-title`}
          >
            <div className="feature__copy">
              <p className="feature__n" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="h2" id={`${group.id}-title`}>
                {group.title}
              </h2>
              <p className="lead">{group.lead}</p>
              <ul className="feature__list">
                {group.points.map((point) => (
                  <li key={point}>
                    <IconCheck size={18} aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              {group.link && (
                <Link className="more" href={group.link.href}>
                  {group.link.label} <IconArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
            </div>
            <div className="feature__stack">
              <Illustration caption={group.caption}>
                {group.visuals.map((visual, i) => (
                  <div key={i}>{visual}</div>
                ))}
              </Illustration>
            </div>
          </section>
        ))}
      </div>

      <section className="section" id="self-hosting" aria-labelledby="self-title">
        <div className="container split-panel">
          <div>
            <p className="eyebrow">Self-hosting</p>
            <h2 className="h2" id="self-title">
              Run it yourself
            </h2>
            <p className="lead">
              Payload Bay is open source, and the same software runs hosted and
              self-hosted. Install it on your own server with Docker and keep
              every event with you.
            </p>
            <div className="actions">
              <ButtonLink href={selfHostUrl}>
                <IconServer size={18} aria-hidden="true" />
                Self-hosting guide
              </ButtonLink>
              <ButtonLink href={docsUrl} variant="secondary">
                <IconBook size={18} aria-hidden="true" />
                Documentation
              </ButtonLink>
            </div>
          </div>
          <StepsCard
            title="From install to first event"
            steps={[
              {
                title: "Install with Docker",
                text: "Start Payload Bay and its database on your server.",
                href: installUrl,
              },
              {
                title: "Create the first owner",
                text: "Set up the account that manages your instance.",
                href: `${getStartedUrl}#create-the-first-owner`,
              },
              {
                title: "Send your first webhook",
                text: "Add a source, point a provider at it and watch the event arrive.",
                href: `${getStartedUrl}#send-your-first-webhook`,
              },
            ]}
          />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
