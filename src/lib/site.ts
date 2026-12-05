export const siteUrl = new URL(
  process.env.SITE_URL ?? "https://payloadbay.github.io/website/",
);
export const basePath = siteUrl.pathname.replace(/\/$/, "");
export const asset = (path: string) => `${basePath}/${path.replace(/^\//, "")}`;

export const appUrl = "https://app.payloadbay.dev";
export const orgUrl = "https://github.com/payloadbay";
export const sourceUrl = "https://github.com/payloadbay/payloadbay";
export const docsUrl = "https://docs.payloadbay.dev";
export const selfHostUrl = `${docsUrl}/get-started/installation`;
export const brandUrl = "https://github.com/payloadbay/brand";
export const discussionsUrl = "https://github.com/orgs/payloadbay/discussions";
export const runnerUrl = "https://github.com/payloadbay/runner";


export const navigation = [
  { label: "Docs", href: docsUrl },
  { label: "Pricing", href: "/pricing/" },
  { label: "Self-hosting", href: selfHostUrl },
] as const;

export const siteName = "Payload Bay";
export const tagline = "A safe landing place for every event.";
