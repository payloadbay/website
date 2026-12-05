import type { MetadataRoute } from "next";
import { docs, docUrl } from "@/lib/docs";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

const paths = ["", "pricing/", "docs/", "self-hosting/", "license/", "brand/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...paths, ...docs.map((doc) => docUrl(doc.slug).slice(1))].map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
