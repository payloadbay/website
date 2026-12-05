import { describe, expect, test } from "bun:test";
import { pagePaths } from "./pages";
import { faqGroups } from "./faq";
import { navigation } from "./site";

describe("pages", () => {
  test("paths are unique and slash terminated", () => {
    expect(new Set(pagePaths).size).toBe(pagePaths.length);
    for (const path of pagePaths) expect(path === "" || path.endsWith("/")).toBe(true);
  });

  test("internal navigation links point at exported pages", () => {
    for (const item of navigation) {
      if (/^https?:/.test(item.href)) continue;
      expect(pagePaths as readonly string[]).toContain(item.href.slice(1));
    }
  });

  test("new pages are in the navigation", () => {
    const hrefs = navigation.map((item) => item.href as string);
    for (const href of ["/features/", "/pricing/", "/faq/"]) expect(hrefs).toContain(href);
  });
});

describe("faq", () => {
  const items = faqGroups.flatMap((group) => group.items);

  test("questions are unique and answered", () => {
    expect(new Set(items.map((i) => i.question)).size).toBe(items.length);
    for (const item of items) {
      expect(item.question.endsWith("?")).toBe(true);
      expect(item.answer.length).toBeGreaterThan(20);
    }
  });

  test("covers the core topics", () => {
    const text = items.map((i) => i.question).join(" ").toLowerCase();
    for (const word of ["what is", "hosted", "open source", "free", "replay", "secur"])
      expect(text).toContain(word);
  });
});
