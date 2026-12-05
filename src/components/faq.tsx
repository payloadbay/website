"use client";

import { IconChevronDown } from "@tabler/icons-react";
import { Accordion } from "@heroui/react";
import type { ReactNode } from "react";

export type FaqItem = { question: string; answer: ReactNode };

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
            <Accordion.Body>{item.answer}</Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
