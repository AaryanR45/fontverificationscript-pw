import { test, expect } from "@playwright/test";

const PAGES = [
  "/",
  "/approach/",
  "/philosophy/",
  "/services/",
  "/company/",
  "/projects/",
  "/privacy-policy/",

  // Blog posts
  "/ai-policy/",
  "/choosing-clients/",

  // Project case studies
  "/project/ccpf/",
  "/project/firefly-partners/",
  "/project/for-days/",
  "/project/fork-good/",
  "/project/gene/",
  "/project/inside-himalayas/",
  "/project/mauj/",
  "/project/nui/",
  "/project/reality-defender/",
  "/project/tern/",
  "/project/youth-first-justice-collaborative/",
];
const BASE_URL = "https://outsidedev1.wpengine.com";

test.describe("Audit global stylesheets for font migration", () => {
  for (const path of PAGES) {
    test(`Audit stylesheets on ${path}`, async ({ page }) => {
      await page.goto(`${BASE_URL}${path}`);

      // Wait until the browser completes loading all custom web fonts
      await page.evaluate(async () => {
        await document.fonts.ready;
      });

      const audit = await page.evaluate(() => {
        let eikoFound = false;
        let sentientFound = false;
        let lightWeightFound = false;
        const eikoElements: string[] = [];

        // Check computed font-family on every rendered element instead of
        // parsing raw stylesheet rules. This only flags fonts that are
        // actually applied/visible, not unused @font-face declarations.
        const all = document.querySelectorAll("*");
        all.forEach((el) => {
          const cs = getComputedStyle(el);
          const fontFamily = cs.fontFamily.toLowerCase();

          // Check if the old font is actually rendered anywhere
          if (fontFamily.includes("eiko")) {
            eikoFound = true;
            eikoElements.push(
              `<${el.tagName.toLowerCase()} class="${el.className}"> fontFamily="${cs.fontFamily}"`
            );
          }

          // Check for Sentient font being rendered
          if (fontFamily.includes("sentient")) {
            sentientFound = true;

            // Check if this element renders the 'Light' (300) weight.
            // Site bakes the weight into the family name (e.g. "Sentient light")
            // rather than always using a separate font-weight: 300 declaration,
            // so check both.
            if (
              fontFamily.includes("light") ||
              cs.fontWeight === "300"
            ) {
              lightWeightFound = true;
            }
          }
        });

        return { eikoFound, sentientFound, lightWeightFound, eikoElements };
      });

      // Assertions
      expect(audit.eikoFound, `Eiko still rendered on:\n${audit.eikoElements.join("\n")}`).toBe(false); // Ensure Eiko is completely removed
      // expect(audit.sentientFound).toBe(true); // Ensure Sentient is implemented
      // expect(audit.lightWeightFound).toBe(true); // Ensure the 300 (Light) variant is defined
    });
  }
});