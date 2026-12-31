"use client";

import { IconChevronDown } from "@tabler/icons-react";
import { Accordion } from "@heroui/react";
import { withLinks } from "@/components/with-links";

export type FaqItem = { question: string; answer: string };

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
