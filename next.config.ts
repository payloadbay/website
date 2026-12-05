import type { NextConfig } from "next";
import { basePath } from "./src/lib/site";

const config: NextConfig = {
  output: "export",
  distDir: "dist",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default config;
