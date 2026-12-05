import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IconArrowLeft, IconArrowRight, IconPencil } from "@tabler/icons-react";
import { DocsSidebar } from "@/components/docs-sidebar";
import { docs, docUrl, findDoc, neighbours } from "@/lib/docs";

export const dynamicParams = false;

export function generateStaticParams() {
  return docs.map((doc) => ({ slug: doc.slug.split("/") }));
}

type Props = { params: Promise<{ slug: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = findDoc((await params).slug.join("/"));

  return doc
    ? { title: doc.title, description: doc.description, alternates: { canonical: "./" } }
    : {};
}

export default async function DocPage({ params }: Props) {
  const doc = findDoc((await params).slug.join("/"));
  if (!doc) notFound();
  const { previous, next } = neighbours(doc.slug);
  const headings = doc.headings.filter((heading) => heading.level === 2);

  return (
    <div className="container docs-layout">
      <DocsSidebar />
      <article className="docs-article">
        <p className="eyebrow">{doc.group}</p>
        <h1 className="h1 docs-title">{doc.title}</h1>
        <div className="doc-content" dangerouslySetInnerHTML={{ __html: doc.html }} />
        <p className="docs-edit">
          <a className="text-link" href={doc.editUrl} rel="noopener">
            <IconPencil size={16} aria-hidden="true" /> Edit this page on GitHub
          </a>
        </p>
        <nav className="docs-pager" aria-label="Previous and next page">
          {previous ? (
            <Link href={docUrl(previous.slug)} rel="prev">
              <span className="docs-pager__label">
                <IconArrowLeft size={16} aria-hidden="true" /> Previous
              </span>
              {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={docUrl(next.slug)} rel="next" className="docs-pager__next">
              <span className="docs-pager__label">
                Next <IconArrowRight size={16} aria-hidden="true" />
              </span>
              {next.title}
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
      {headings.length > 0 && (
        <nav className="docs-toc" aria-label="On this page">
          <h2 className="docs-nav__title">On this page</h2>
          <ul>
            {headings.map((heading) => (
              <li key={heading.id}>
                <a href={`#${heading.id}`}>{heading.text}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
