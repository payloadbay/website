"use client";

import type { ReactNode } from "react";
import { Button, Chip } from "@heroui/react";
import {
  IconArrowDown,
  IconCircleCheck,
  IconCircleX,
  IconPlayerPlay,
  IconRoute,
} from "@tabler/icons-react";

type Tone = "success" | "warning" | "danger" | "default";

function Status({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <Chip size="sm" variant="soft" color={tone}>
      <Chip.Label>{children}</Chip.Label>
    </Chip>
  );
}

/* Illustrations only. They show example data and are hidden from assistive
   technology and from keyboard focus. */
export function Illustration({
  caption,
  children,
  className = "",
}: {
  caption: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure className={`mock ${className}`}>
      <div aria-hidden="true" inert>
        {children}
      </div>
      <figcaption className="sr-only">{caption}</figcaption>
    </figure>
  );
}

function Window({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mock__window">
      <div className="mock__bar">
        <span className="mock__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mock__title">{title}</span>
      </div>
      {children}
    </div>
  );
}

const events = [
  { id: "evt_1004", name: "payment.succeeded", source: "Payments", tone: "success" as const, label: "Delivered", time: "12:04:18" },
  { id: "evt_1003", name: "invoice.paid", source: "Billing", tone: "warning" as const, label: "Retrying", time: "12:03:51" },
  { id: "evt_1002", name: "payment.succeeded", source: "Payments", tone: "success" as const, label: "Delivered", time: "12:02:40" },
  { id: "evt_1001", name: "order.created", source: "Shop", tone: "danger" as const, label: "Failed", time: "12:01:07" },
  { id: "evt_1000", name: "payment.succeeded", source: "Payments", tone: "success" as const, label: "Delivered", time: "11:58:22" },
];

export function EventList({ active = "evt_1003" }: { active?: string }) {
  return (
    <div className="mock__list">
      <div className="mock__heading">Events</div>
      <ul>
        {events.map((event) => (
          <li key={event.id} data-active={event.id === active}>
            <div>
              <strong>{event.name}</strong>
              <span>
                {event.source}, {event.time}
              </span>
            </div>
            <Status tone={event.tone}>{event.label}</Status>
          </li>
        ))}
      </ul>
    </div>
  );
}

const attempts = [
  { n: 1, target: "api.example.test", code: "503", ok: false, ms: "214 ms" },
  { n: 2, target: "backup.example.test", code: "200", ok: true, ms: "96 ms" },
];

export function Inspector() {
  return (
    <div className="mock__detail">
      <div className="mock__row">
        <div>
          <div className="mock__heading">invoice.paid</div>
          <span className="mock__muted">evt_1003, Billing</span>
        </div>
        <Button size="sm" variant="primary">
          <IconPlayerPlay size={14} aria-hidden="true" />
          Replay
        </Button>
      </div>
      <div className="mock__tabs">
        <span data-active="true">Request</span>
        <span>Response</span>
        <span>Attempts</span>
      </div>
      <pre className="mock__code">{`POST /r/billing
content-type: application/json

{
  "id": "evt_1003",
  "type": "invoice.paid",
  "data": { "amount": 4200, "currency": "eur" }
}`}</pre>
      <div className="mock__heading mock__heading--small">Delivery attempts</div>
      <ul className="mock__attempts">
        {attempts.map((attempt) => (
          <li key={attempt.n}>
            {attempt.ok ? (
              <IconCircleCheck size={18} className="mock__ok" />
            ) : (
              <IconCircleX size={18} className="mock__bad" />
            )}
            <span>
              Attempt {attempt.n} to {attempt.target}
            </span>
            <Status tone={attempt.ok ? "success" : "danger"}>{attempt.code}</Status>
            <span className="mock__muted">{attempt.ms}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function EventsWindow() {
  return (
    <Window title="Events">
      <div className="mock__split">
        <EventList />
        <Inspector />
      </div>
    </Window>
  );
}

export function EventsListWindow() {
  return (
    <Window title="Events">
      <EventList />
    </Window>
  );
}

export function InspectorWindow() {
  return (
    <Window title="Event inspector">
      <Inspector />
    </Window>
  );
}

const targets = [
  { n: 1, host: "api.example.test", state: "Failing", tone: "danger" as const },
  { n: 2, host: "backup.example.test", state: "Healthy", tone: "success" as const },
  { n: 3, host: "eu.example.test", state: "Healthy", tone: "success" as const },
];

export function RouteWindow() {
  return (
    <Window title="Route">
      <div className="mock__detail">
        <div className="mock__row">
          <div>
            <div className="mock__heading">Payments provider</div>
            <span className="mock__muted">https://in.example.test/r/payments</span>
          </div>
          <Status tone="default">Single</Status>
        </div>
        <div className="mock__heading mock__heading--small">Targets in priority order</div>
        <ol className="mock__targets">
          {targets.map((target, index) => (
            <li key={target.n} data-state={target.tone}>
              <span className="mock__num">{target.n}</span>
              <span className="mock__host">{target.host}</span>
              <Status tone={target.tone}>{target.state}</Status>
              {index === 0 && (
                <span className="mock__failover">
                  <IconArrowDown size={14} />
                  next healthy target
                </span>
              )}
            </li>
          ))}
        </ol>
        <p className="mock__note">
          <IconRoute size={16} />
          The event goes to the first healthy target. With none healthy, it waits and is retried.
        </p>
      </div>
    </Window>
  );
}

export function PhoneCard() {
  return (
    <div className="mock__phone">
      <div className="mock__phone-screen">
        <div className="mock__heading">order.created</div>
        <span className="mock__muted">evt_1001, Shop</span>
        <div className="mock__phone-chips">
          <Status tone="danger">Failed</Status>
          <Status tone="default">3 attempts</Status>
        </div>
        <ul className="mock__attempts">
          <li>
            <IconCircleX size={18} className="mock__bad" />
            <span>api.example.test</span>
            <Status tone="danger">503</Status>
          </li>
          <li>
            <IconCircleX size={18} className="mock__bad" />
            <span>backup.example.test</span>
            <Status tone="danger">timeout</Status>
          </li>
        </ul>
        <Button size="sm" variant="primary" className="w-full">
          <IconPlayerPlay size={14} aria-hidden="true" />
          Replay event
        </Button>
      </div>
    </div>
  );
}

export function RunnerWindow() {
  return (
    <Window title="Runner">
      <div className="mock__detail">
        <div className="mock__heading mock__heading--small">Delivery path</div>
        <ol className="mock__targets">
          <li>
            <span className="mock__num">1</span>
            <span className="mock__host">Payload Bay</span>
            <Status tone="default">Stores the event</Status>
          </li>
          <li>
            <span className="mock__num">2</span>
            <span className="mock__host">Runner on your network</span>
            <Status tone="success">Connected</Status>
            <span className="mock__failover">
              <IconArrowDown size={14} />
              claims the delivery over outbound HTTPS
            </span>
          </li>
          <li>
            <span className="mock__num">3</span>
            <span className="mock__host">localhost:3000/webhooks</span>
            <Status tone="success">200</Status>
          </li>
        </ol>
        <p className="mock__note">
          <IconRoute size={16} />
          No inbound port is opened on your network.
        </p>
      </div>
    </Window>
  );
}
