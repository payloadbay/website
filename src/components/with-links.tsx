import Link from "next/link";
import type { ReactNode } from "react";

/* Turns [label](href) in plain answers into links. */
export function withLinks(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    const [, label, href] = match;
    return /^(https?|mailto):/.test(href) ? (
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
