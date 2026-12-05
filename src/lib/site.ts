export const siteUrl = new URL(
  process.env.SITE_URL ?? "https://payloadbay.github.io/website/",
);
export const basePath = siteUrl.pathname.replace(/\/$/, "");
export const asset = (path: string) => `${basePath}/${path.replace(/^\//, "")}`;

export const appUrl = "https://app.payloadbay.dev";
export const orgUrl = "https://github.com/payloadbay";
export const sourceUrl = "https://github.com/payloadbay/payloadbay";
export const docsBase = `${sourceUrl}/blob/master/docs`;
export const docsTree = `${sourceUrl}/tree/master/docs`;
export const brandUrl = "https://github.com/payloadbay/brand";
export const discussionsUrl = "https://github.com/orgs/payloadbay/discussions";
export const runnerUrl = "https://github.com/payloadbay/runner";

export const doc = (path: string) => `${docsBase}/${path}`;

export const navigation = [
  { label: "Docs", href: "/docs/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Self-hosting", href: "/self-hosting/" },
] as const;

export const siteName = "Payload Bay";
export const tagline = "A safe landing place for every event.";
