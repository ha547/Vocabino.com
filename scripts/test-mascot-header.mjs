import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "no-preference" });
  const response = await page.goto("https://vocabino.com/", { waitUntil: "domcontentloaded", timeout: 60000 });
  assert(response?.ok(), "Production homepage must load successfully");
  await page.locator(".vb-mascots-frame--bini").waitFor({ state: "visible", timeout: 30000 });

  // Verify actual deployed image alpha channels, not a white rectangle hidden by CSS.
  const assets = await page.evaluate(async () => {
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
  assert.equal(assets.length, 2);
  for (const asset of assets) {
    assert(asset.width % 16 === 0 && asset.height === 175, "Expected sixteen equally sized atlas frames");
    assert(asset.alpha === 0 && asset.transparent > 0 && asset.colored > 0, "Mascot must have genuine transparent and visible pixels");
  }

  for (const width of [320, 360, 390, 480, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const layout = await page.evaluate(() => {
      const header = document.querySelector(".vb-header");
      const top = document.querySelector(".vb-header-top");
      const stage = document.querySelector(".vb-mascots");
      const track = stage.querySelector(".vb-mascots-track");
      const duo = stage.querySelector(".vb-mascots-duo");
      const route = stage.querySelector(".vb-mascots-route");
      const animation = route.getAnimations()[0];
      const direction = duo.getAnimations()[0];
      const duration = animation.effect.getTiming().duration;
      // Read the two route endpoints deterministically; keep all assertions in the test browser.
      const time = animation.currentTime;
      const turnTime = direction.currentTime;
      animation.pause(); direction.pause();
      animation.currentTime = 0; direction.currentTime = 0;
      const left = duo.getBoundingClientRect();
      animation.currentTime = duration / 2; direction.currentTime = duration / 2;
      const right = duo.getBoundingClientRect();
      const lane = track.getBoundingClientRect();
      const stageRect = stage.getBoundingClientRect();
      const headerRect = header.getBoundingClientRect();
      const topRect = top.getBoundingClientRect();
      const navRect = document.querySelector(".vb-nav-wrap").getBoundingClientRect();
      const brand = document.querySelector(".vb-brand");
      const brandRect = brand.getBoundingClientRect();
      const brandHit = document.elementFromPoint(brandRect.left + brandRect.width / 2, brandRect.top + brandRect.height / 2);
      animation.currentTime = time; direction.currentTime = turnTime;
      animation.play(); direction.play();
      return { viewport: document.documentElement.clientWidth, stageWidth: stageRect.width, headerWidth: headerRect.width, topScroll: top.scrollWidth,
        overlayPosition: getComputedStyle(stage).position, overlayPointerEvents: getComputedStyle(stage).pointerEvents,
        topGap: navRect.top - topRect.bottom, overlayTopOffset: stageRect.top - topRect.top, overlayBottomOverflow: stageRect.bottom - topRect.bottom,
        brandClickable: brand.contains(brandHit),
        laneLeft: lane.left, laneRight: lane.right, laneWidth: lane.width, duoWidth: left.width, left: left.left, right: right.right,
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
    assert(Math.abs(layout.left - layout.laneLeft) <= 2, "Chase starts at left edge");
    assert(Math.abs(layout.right - layout.laneRight) <= 2, "Chase reaches right edge");
    assert.equal(layout.pointerEvents, "none");
  }

  await page.getByRole("button", { name: "Pause mascot animation" }).click();
  const paused = await page.locator(".vb-mascots-frame").evaluateAll(frames => frames.map(frame => getComputedStyle(frame).animationPlayState));
  assert(paused.every(state => state === "paused"), "Both character gaits pause");
  assert.equal(await page.locator(".vb-mascots-route").evaluate(route => getComputedStyle(route).animationPlayState), "paused");
  await page.getByRole("button", { name: "Play mascot animation" }).click();
  assert.equal(await page.locator(".vb-mascots-route").evaluate(route => getComputedStyle(route).animationPlayState), "running");
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(await page.locator(".vb-mascots-route").evaluate(route => getComputedStyle(route).animationName), "none");
  assert.equal(await page.locator(".vb-mascots-control").isVisible(), false);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  console.log("PASS: Compact overlaid chase, zero extra header space, transparent assets, clickable navigation, pause/resume and nine responsive viewport sizes.");
} finally {
  await browser.close();
}
