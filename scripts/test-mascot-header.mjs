import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "no-preference" });
  const response = await page.goto("https://vocabino.com/", { waitUntil: "domcontentloaded", timeout: 60000 });
  assert(response?.ok(), "Production homepage must load successfully");
  await page.locator(".vb-mascots-frame--bini").waitFor({ state: "visible", timeout: 30000 });

  const brandMark = page.locator(".vb-brand .vb-logo-mark");
  assert.equal(await brandMark.evaluate(mark => getComputedStyle(mark).animationName), "vb-logo-blink");
  // Verify actual deployed image alpha channels, not a white rectangle hidden by CSS.
  const inspectAssets = () => page.evaluate(async () => {
    const results = [];
    for (const frame of document.querySelectorAll(".vb-mascots-frame")) {
      const src = getComputedStyle(frame).backgroundImage.match(/url\(["']?(.*?)["']?\)/)?.[1];
      const image = new Image();
      image.src = src;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0);
      const rgba = context.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparent = 0;
      let colored = 0;
      for (let i = 3; i < rgba.length; i += 4) {
        if (rgba[i] === 0) transparent++;
        if (rgba[i] === 255) colored++;
      }
      results.push({ width: canvas.width, height: canvas.height, alpha: rgba[3], transparent, colored });
    }
    return results;
  });
  const verifyAtlases = (assets, count) => {
    assert.equal(assets.length, 2);
    for (const asset of assets) {
      assert(asset.width % count === 0 && asset.height === 175, "Expected equally sized atlas frames");
      assert(asset.alpha === 0 && asset.transparent > 0 && asset.colored > 0, "Mascot must have genuine transparent and visible pixels");
    }
  };
  await page.waitForFunction(() => document.querySelector(".vb-mascots")?.dataset.pose === "run");
  verifyAtlases(await inspectAssets(), 16);

  for (const width of [320, 360, 390, 480, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const layout = await page.evaluate(() => {
      const header = document.querySelector(".vb-header");
      const top = document.querySelector(".vb-header-top");
      const stage = document.querySelector(".vb-mascots");
      const track = stage.querySelector(".vb-mascots-track");
      const duo = stage.querySelector(".vb-mascots-duo");
      const route = stage.querySelector(".vb-mascots-route");
      const actorBounds = duo.getBoundingClientRect();
      const lane = track.getBoundingClientRect();
      const stageRect = stage.getBoundingClientRect();
      const headerRect = header.getBoundingClientRect();
      const topRect = top.getBoundingClientRect();
      const navRect = document.querySelector(".vb-nav-wrap").getBoundingClientRect();
      const brand = document.querySelector(".vb-brand");
      const brandRect = brand.getBoundingClientRect();
      const brandHit = document.elementFromPoint(brandRect.left + brandRect.width / 2, brandRect.top + brandRect.height / 2);
      return { viewport: document.documentElement.clientWidth, stageWidth: stageRect.width, headerWidth: headerRect.width, topScroll: top.scrollWidth,
        overlayPosition: getComputedStyle(stage).position, overlayPointerEvents: getComputedStyle(stage).pointerEvents,
        topGap: navRect.top - topRect.bottom, overlayTopOffset: stageRect.top - topRect.top, overlayBottomOverflow: stageRect.bottom - topRect.bottom,
        brandClickable: brand.contains(brandHit),
        laneLeft: lane.left, laneRight: lane.right, laneWidth: lane.width, duoWidth: actorBounds.width, left: actorBounds.left, right: actorBounds.right,
        pointerEvents: getComputedStyle(track).pointerEvents };
    });
    console.log("Mascot viewport", width, JSON.stringify(layout));
    assert(Math.abs(layout.stageWidth - layout.viewport) <= 1, "Stage must span viewport");
    assert(layout.topScroll <= width + 1, "Header controls must not overflow");
    assert.equal(layout.overlayPosition, "absolute", "Mascots must be removed from normal layout flow");
    assert(Math.abs(layout.topGap) <= 1, "Navigation must immediately follow the logo row, without extra animation space");
    assert(Math.abs(layout.overlayTopOffset) <= 1 && layout.overlayBottomOverflow <= 1, "Mascots must overlay the existing top row");
    assert.equal(layout.overlayPointerEvents, "none");
    assert(layout.brandClickable, "Mascots must never intercept clicks on the brand");
    assert(layout.laneWidth > layout.duoWidth + 50, "Enough room to run on each device");
    assert(layout.left >= layout.laneLeft - 2 && layout.right <= layout.laneRight + 2, "Both actors stay inside the lane at every viewport");
    assert.equal(layout.pointerEvents, "none");
  }

  // The actual running page must visibly jump, stop with a separate standing
  // atlas, remain at rest during the greeting, and restart its chase.
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.waitForFunction(() => document.querySelector(".vb-mascots")?.dataset.action === "jump", null, { timeout: 16000 });
  await page.waitForFunction(() => document.querySelector(".vb-mascots")?.dataset.pose === "greet", null, { timeout: 16000 });
  const routePosition = () => page.locator(".vb-mascots-route").evaluate(route => route.style.transform);
  const still = await routePosition();
  await page.waitForTimeout(150);
  assert.equal(await routePosition(), still, "Route must genuinely stop during the face-to-face greeting");
  verifyAtlases(await inspectAssets(), 12);
  await page.waitForFunction(() => document.querySelector(".vb-mascots")?.dataset.pose === "run", null, { timeout: 7000 });

  await page.getByRole("button", { name: "Pause header animations" }).click();
  assert.equal(await brandMark.evaluate(mark => getComputedStyle(mark).animationName), "none", "Logo blink pauses with the other header animations");
  const paused = await page.locator(".vb-mascots-frame").evaluateAll(frames => frames.map(frame => getComputedStyle(frame).animationPlayState));
  assert(paused.every(state => state === "paused"), "Both character gaits pause");
  const frozen = await routePosition();
  await page.waitForTimeout(250);
  assert.equal(await routePosition(), frozen, "Manual pause also stops physical motion");
  await page.getByRole("button", { name: "Play header animations" }).click();
  assert.equal(await brandMark.evaluate(mark => getComputedStyle(mark).animationName), "vb-logo-blink");
  await page.waitForFunction(before => document.querySelector(".vb-mascots-route")?.style.transform !== before, frozen, { timeout: 6000 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(await brandMark.evaluate(mark => getComputedStyle(mark).animationName), "none");
  assert.equal(await page.locator(".vb-mascots").isVisible(), false);
  assert.equal(await page.locator(".vb-mascots-control").isVisible(), false);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  console.log("PASS: Randomized jumps, real face-to-face stops and restarts, transparent atlases, compact overlay, pause/resume and nine responsive viewport sizes.");
} finally {
  await browser.close();
}
