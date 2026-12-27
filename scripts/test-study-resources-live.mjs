import assert from "node:assert/strict";
import { chromium } from "playwright";
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
  const response = await page.goto("https://vocabino.com/ielts-band-score-calculator");
  assert.equal(response?.status(), 200);
  for (const [skill, band] of [["Listening","7"],["Reading","6.5"],["Writing","6"],["Speaking","7.5"]]) {
    await page.getByRole("spinbutton", { name: skill }).fill(band);
  }
  await page.getByRole("button", { name: "Calculate overall band" }).click();
  await page.waitForFunction(() => document.getElementById("band-result")?.textContent === "7.0");
  assert.match(await page.locator("#band-explanation").innerText(), /6\.75/);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, "Mobile calculator must not overflow");
  const missing = await page.goto("https://vocabino.com/vocabino-page-that-does-not-exist-seo-check");
  assert.equal(missing?.status(), 404);
  assert.equal(await page.getByRole("heading", { name: "Page not found" }).isVisible(), true);
  await page.getByRole("link", { name: "Return to Vocabino" }).click();
  await page.locator(".vb-app").waitFor({ state: "visible" });
  console.log("Live calculator, mobile layout and branded 404 passed.");
} finally { await browser.close(); }
