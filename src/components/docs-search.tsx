"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Label, SearchField } from "@heroui/react";
import { asset } from "@/lib/site";

type Entry = { slug: string; title: string; group: string; headings: string[]; text: string };

function score(entry: Entry, terms: string[]) {
  const title = entry.title.toLowerCase();
  const headings = entry.headings.join(" ").toLowerCase();
  const text = entry.text.toLowerCase();
  let total = 0;
  for (const term of terms) {
    if (title.includes(term)) total += 10;
    else if (headings.includes(term)) total += 4;
    else if (text.includes(term)) total += 1;
    else return 0;
  }

  return total;
}

function snippet(entry: Entry, term: string) {
  const index = entry.text.toLowerCase().indexOf(term);
  if (index < 0) return entry.group;
  const start = Math.max(0, index - 40);

  return `${start > 0 ? "..." : ""}${entry.text.slice(start, index + 90)}...`;
}

export function DocsSearch({ id = "docs-search" }: { id?: string }) {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [query, setQuery] = useState("");
  const loading = useRef(false);

  async function load() {
    if (entries || loading.current) return;
    loading.current = true;
    const response = await fetch(asset("docs-index.json"));
    setEntries((await response.json()) as Entry[]);
  }

  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results =
    entries && terms.length > 0
      ? entries
          .map((entry) => ({ entry, rank: score(entry, terms) }))
          .filter((item) => item.rank > 0)
          .sort((a, b) => b.rank - a.rank)
          .slice(0, 8)
      : [];

  return (
    <div className="docs-search">
      <SearchField
        value={query}
        onChange={setQuery}
        onFocus={load}
        aria-label="Search the documentation"
        name={id}
      >
        <Label className="sr-only">Search the documentation</Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input placeholder="Search the docs" />
          <SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>
      <div aria-live="polite" className="docs-search__status">
        {terms.length > 0 && entries && results.length === 0 ? "No results" : ""}
        {terms.length > 0 && !entries ? "Loading search index" : ""}
      </div>
      {results.length > 0 && (
        <ul className="docs-search__results">
          {results.map(({ entry }) => (
            <li key={entry.slug}>
              <Link href={`/docs/${entry.slug}/`} onClick={() => setQuery("")}>
                <strong>{entry.title}</strong>
                <span>{snippet(entry, terms[0])}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
