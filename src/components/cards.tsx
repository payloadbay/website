"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Card } from "@heroui/react";
import { IconArrowRight, IconCheck, IconClockHour4 } from "@tabler/icons-react";

/* A feature with its illustration on top, then the copy and one link. */
export function FeatureCard({
  title,
  text,
  link,
  children,
}: {
  title: string;
  text: string;
  link?: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <Card className="feature-card">
      <div className="feature-card__visual">{children}</div>
      <Card.Header>
        <Card.Title className="h3">{title}</Card.Title>
        <Card.Description>{text}</Card.Description>
      </Card.Header>
      {link && (
        <Card.Footer>
          <Link className="more" href={link.href}>
            {link.label} <IconArrowRight size={16} aria-hidden="true" />
          </Link>
        </Card.Footer>
      )}
    </Card>
  );
}

/* One way to run Payload Bay, or one edition. Planned points get a clock instead of a check. */
export function OptionCard({
  icon,
  label,
  title,
  text,
  points,
  planned = [],
  actions,
}: {
  icon: ReactNode;
  label: ReactNode;
  title: string;
  text: string;
  points: string[];
  planned?: string[];
  actions: ReactNode;
}) {
  return (
    <Card className="option-card">
      <Card.Header>
        <div className="option-card__label">
          {icon}
          {label}
        </div>
        <Card.Title className="h3">{title}</Card.Title>
        <Card.Description>{text}</Card.Description>
      </Card.Header>
      <Card.Content>
        <ul className="check-list">
          {points.map((point) => (
            <li key={point}>
              <IconCheck size={18} aria-hidden="true" />
              {point}
            </li>
          ))}
          {planned.map((point) => (
            <li key={point}>
              <IconClockHour4 size={18} aria-hidden="true" className="check-list__planned" />
              Planned: {point}
            </li>
          ))}
        </ul>
      </Card.Content>
      <Card.Footer className="option-card__actions">{actions}</Card.Footer>
    </Card>
  );
}

/* Numbered steps in a card, each optionally linking to the docs. */
export function StepsCard({
  title,
  steps,
}: {
  title: string;
  steps: { title: string; text: string; href?: string }[];
}) {
  return (
    <Card className="steps-card">
      <Card.Header>
        <Card.Title className="steps-card__title">{title}</Card.Title>
      </Card.Header>
      <Card.Content>
        <ol className="steps-card__list">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="steps-card__n" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <strong>
                  {step.href ? <Link href={step.href}>{step.title}</Link> : step.title}
                </strong>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Card.Content>
    </Card>
  );
}
