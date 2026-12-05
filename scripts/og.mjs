// Renders /og/ from the built site and writes public/assets/social.png.
// Needs Playwright with Chromium (not a project dependency): bun add -d @playwright/test
import { spawn } from "node:child_process";
import { chromium } from "@playwright/test";

const server = spawn("bun", ["scripts/serve.mjs"], { env: { ...process.env, PORT: "4179" }, stdio: "ignore" });
await new Promise((resolve) => setTimeout(resolve, 1500));
try {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const base = new URL(process.env.SITE_URL ?? "https://payloadbay.github.io/website/").pathname;
  await page.goto(`http://localhost:4179${base}og/`, { waitUntil: "networkidle" });
  await page.locator("#og-card").screenshot({ path: "public/assets/social.png" });
  await browser.close();
} finally {
  server.kill();
}
