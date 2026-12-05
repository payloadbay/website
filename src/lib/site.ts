export const siteUrl = new URL(
  process.env.SITE_URL ?? "https://payloadbay.github.io/website/",
);
export const basePath = siteUrl.pathname.replace(/\/$/, "");
export const asset = (path: string) => `${basePath}/${path.replace(/^\//, "")}`;

export const appUrl = "https://app.payloadbay.dev";
export const orgUrl = "https://github.com/payloadbay";
export const sourceUrl = "https://github.com/payloadbay/payloadbay";
export const docsUrl = "https://docs.payloadbay.dev";
export const selfHostUrl = `${docsUrl}/self-hosting`;
export const installUrl = `${docsUrl}/self-hosting/installation`;
export const brandUrl = "https://github.com/payloadbay/brand";
export const discussionsUrl = "https://github.com/orgs/payloadbay/discussions";
export const runnerUrl = "https://github.com/payloadbay/runner";

export const navigation = [
  { label: "Docs", href: docsUrl },
  { label: "Features", href: "/features/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Self-hosting", href: selfHostUrl },
] as const;

export const siteName = "Payload Bay";
export const tagline = "A safe landing place for every event.";
