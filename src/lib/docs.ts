import data from "@/generated/docs.json";

export type DocHeading = { id: string; text: string; level: number };
export type Doc = {
  slug: string;
  title: string;
  group: string;
  description: string;
  sourcePath: string;
  editUrl: string;
  headings: DocHeading[];
  html: string;
};

export const docsRepo = data.repo;
export const docsRef = data.ref;
export const docs: Doc[] = data.docs.map(({ text: _text, ...doc }) => doc as Doc);

export const docGroups = data.groups.map((title) => ({
  title,
  docs: docs.filter((doc) => doc.group === title),
}));

export const docUrl = (slug: string) => `/docs/${slug}/`;

export function findDoc(slug: string) {
  return docs.find((doc) => doc.slug === slug);
}

export function neighbours(slug: string) {
  const index = docs.findIndex((doc) => doc.slug === slug);

  return {
    previous: index > 0 ? docs[index - 1] : undefined,
    next: index >= 0 && index < docs.length - 1 ? docs[index + 1] : undefined,
  };
}
