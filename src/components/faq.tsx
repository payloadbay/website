"use client";

import { IconChevronDown } from "@tabler/icons-react";
import { Accordion } from "@heroui/react";
import Link from "next/link";
import type { ReactNode } from "react";

export type FaqItem = { question: string; answer: string };

/* Turns [label](href) in plain answers into links. */
function withLinks(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    const [, label, href] = match;
    return /^https?:/.test(href) ? (
      <a key={index} className="text-link" href={href} rel="noopener">
        {label}
      </a>
    ) : (
      <Link key={index} className="text-link" href={href}>
        {label}
      </Link>
    );
  });
}

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <Accordion className="w-full" variant="surface">
      {items.map((item) => (
        <Accordion.Item key={item.question}>
          <Accordion.Heading>
            <Accordion.Trigger>
              {item.question}
              <Accordion.Indicator>
                <IconChevronDown size={18} aria-hidden="true" />
              </Accordion.Indicator>
            </Accordion.Trigger>
          </Accordion.Heading>
          <Accordion.Panel>
            <Accordion.Body>{withLinks(item.answer)}</Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
