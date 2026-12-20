import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const routesIn = (file: string, pattern: RegExp) =>
  [...readFileSync(file, "utf8").matchAll(pattern)].map((match) => match[1]).sort();

describe("pages-fallback", () => {
  it("builds a GitHub Pages fallback for every route in App.tsx", () => {
    const appRoutes = routesIn("src/App.tsx", /path="\/([^"*]+)"/g);
    const fallbackRoutes = routesIn("scripts/pages-fallback.mjs", /^ {2}"([^"]+)",$/gm);

    expect(appRoutes.length).toBeGreaterThan(0);
    expect(fallbackRoutes).toEqual(appRoutes);
  });
});
