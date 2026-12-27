import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ serviceWorkers: "block", viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const requests = [];
  page.on("request", request => requests.push(request.url()));
  const response = await page.goto("https://vocabino.com/", { waitUntil: "domcontentloaded", timeout: 60000 });
  assert.equal(response?.status(), 200);
  await page.locator(".vb-study-resource-grid").waitFor({ state: "visible", timeout: 30000 });
  const bankRequests = () => requests.filter(url => /\/assets\/data-(reading|listening-writing-speaking)-[^/]+\.js(?:\?|$)/.test(url));
  assert.equal(bankRequests().length, 0, "The homepage must load only compact practice catalogue metadata");
  assert.equal(await page.locator(".vb-study-resource-grid a").count(), 6);
  await page.getByRole("button", { name: "Reading", exact: true }).click();
  const first = page.locator(".vb-catalogue-card").filter({ hasText: "Academic Reading Practice Test 1 • Hydraulic Engineering" });
  await first.getByRole("button", { name: "Start Test", exact: true }).click();
  await page.locator(".vb-header-exam").waitFor({ state: "visible", timeout: 30000 });
  await page.getByRole("heading", { name: /Academic Reading Practice Test 1 • Hydraulic Engineering/ }).waitFor({ state: "visible", timeout: 30000 });
  assert.ok(bankRequests().some(url => url.includes("/data-reading-")), "Opening the legacy test must request its Reading question bank");
  assert.ok(bankRequests().some(url => url.includes("/data-listening-writing-speaking-")), "Opening the legacy mock must request the remaining question bank");
  assert.equal(await page.getByText("This test could not be loaded", {exact:false}).count(), 0);
  console.log("Lean homepage loads only catalogue metadata; original Reading test loads on demand.");
} finally {
  await browser.close();
}
