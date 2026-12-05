"use client";

import type { ReactNode } from "react";
import { IconCheck } from "@tabler/icons-react";
import { Card, Separator } from "@heroui/react";

export function PlanCard({
  title,
  description,
  price,
  note,
  features,
  highlighted = false,
  children,
}: {
  title: string;
  description: string;
  price: string;
  note: string;
  features: string[];
  highlighted?: boolean;
  children: ReactNode;
}) {
  return (
    <Card className={`plan${highlighted ? " plan--highlight" : ""}`} variant="default">
      <Card.Header>
        <Card.Title className="text-xl font-semibold">{title}</Card.Title>
        <Card.Description className="text-base">{description}</Card.Description>
      </Card.Header>
      <Card.Content className="plan__content">
        <p className="plan__price">{price}</p>
        <p className="plan__note">{note}</p>
        <Separator />
        <ul className="plan__features">
          {features.map((feature) => (
            <li key={feature}>
              <IconCheck size={18} aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      </Card.Content>
      <Card.Footer className="plan__actions">{children}</Card.Footer>
    </Card>
  );
}
