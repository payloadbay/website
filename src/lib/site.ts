/* The public site lives at the domain root. Set SITE_URL only to build for
   another origin; its path becomes the Next.js basePath. */
export const defaultSiteUrl = "https://payloadbay.dev/";
export const siteUrl = new URL(process.env.SITE_URL ?? defaultSiteUrl);
export const basePath = siteUrl.pathname.replace(/\/$/, "");
export const asset = (path: string) => `${basePath}/${path.replace(/^\//, "")}`;

export const appUrl = "https://app.payloadbay.dev";
export const orgUrl = "https://github.com/payloadbay";
export const sourceUrl = "https://github.com/payloadbay/payloadbay";
export const docsUrl = "https://docs.payloadbay.dev";
export const selfHostUrl = `${docsUrl}/self-hosting`;
export const editionsDocsUrl = `${docsUrl}/self-hosting/editions`;
export const installUrl = `${docsUrl}/self-hosting/installation`;
export const getStartedUrl = `${docsUrl}/get-started`;
export const replayDocsUrl = `${docsUrl}/using/api#versions-replay-and-filters`;
export const failoverDocsUrl = `${docsUrl}/using/api#forwarding-to-healthy-targets`;
export const craneDocsUrl = `${docsUrl}/crane/overview`;
export const permissionsDocsUrl = `${docsUrl}/using/permissions`;
export const brandUrl = "https://github.com/payloadbay/brand";
export const donateUrl = "https://donate.payloadbay.dev";
export const statusUrl = "https://status.payloadbay.dev";
export const discussionsUrl = "https://github.com/orgs/payloadbay/discussions";
/* Checkout pages at Creem. The key is shown right after the purchase. */
const checkout = (product: string) => `https://www.creem.io/payment/${product}`;
export const checkoutUrls = {
  registered: checkout("prod_7ABVaMMRGAm1Vmn0HPgWCh"),
  businessMonthly: checkout("prod_1okxSKdOAslml4uVNSBMb9"),
  businessYearly: checkout("prod_6ptSvzkyYTl1Ep8H043Cux"),
};
export const craneUrl = "https://github.com/payloadbay/crane";

export const navigation = [
  { label: "Docs", href: docsUrl },
  { label: "Features", href: "/features/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Self-hosting", href: selfHostUrl },
] as const;

export const siteName = "Payload Bay";
export const tagline = "A safe landing place for every event.";
