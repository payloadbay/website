"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconMenu2 } from "@tabler/icons-react";
import { DocsSearch } from "./docs-search";
import { docGroups, docUrl } from "@/lib/docs";

export function DocsSidebar() {
  const pathname = usePathname() ?? "";
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const nav = (
    <nav aria-label="Documentation">
      {docGroups.map((group) => (
        <div key={group.title} className="docs-nav__group">
          <h2 className="docs-nav__title">{group.title}</h2>
          <ul>
            {group.docs.map((doc) => {
              const current = normalized.endsWith(docUrl(doc.slug));

              return (
                <li key={doc.slug}>
                  <Link href={docUrl(doc.slug)} aria-current={current ? "page" : undefined} className="docs-nav__link">
                    {doc.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <aside className="docs-sidebar">
      <DocsSearch />
      <details className="docs-sidebar__mobile">
        <summary>
          <IconMenu2 size={18} aria-hidden="true" />
          All documentation
        </summary>
        {nav}
      </details>
      <div className="docs-sidebar__desktop">{nav}</div>
    </aside>
  );
}
