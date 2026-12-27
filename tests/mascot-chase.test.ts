import assert from "node:assert/strict";
import { test } from "node:test";
import { advanceChase, createChaseState } from "../src/components/mascotChase";

function seeded(seed: number) {
  let value = seed >>> 0;
  return () => { value = (Math.imul(1664525, value) + 1013904223) >>> 0; return value / 4294967296; };
}
test("chase visits both edges and alternates rest, launch, chase and jumps at phone-to-desktop sizes", () => {
  for (const distance of [200, 400, 1100, 1800]) {
    const random = seeded(42);
    const state = createChaseState(random);
    const phases = new Set<string>();
    const actors = new Set<string>();
    const pauses = new Set<number>();
    let left = false, right = false, greetedMidway = false, lastPhase = state.phase;
    for (let step = 0; step < 60 * 150; step++) {
      advanceChase(state, 1 / 60, distance, random);
      assert(state.position >= 0 && state.position <= 1);
      assert(Number.isFinite(state.position));
      phases.add(state.phase);
      if (state.hop) actors.add(state.hop.actor);
      if (state.phase === "greet") {
        if (lastPhase !== "greet") pauses.add(state.duration);
        left ||= state.position === 0;
        right ||= state.position === 1;
        greetedMidway ||= state.position > .001 && state.position < .999;
      }
      lastPhase = state.phase;
    }
    assert.deepEqual([...phases].sort(), ["brake", "chase", "greet", "launch"]);
    assert.deepEqual([...actors].sort(), ["bini", "voko"]);
    assert(left && right && greetedMidway, "must pause naturally mid-lane and at both endpoints");
    assert(pauses.size > 3, "pause duration should vary");
  }
});
test("the state does not move for zero elapsed time or a zero-width lane", () => {
  const random = seeded(7);
  const state = createChaseState(random);
  const initial = JSON.stringify(state);
  advanceChase(state, 0, 1000, random);
  advanceChase(state, 1, 0, random);
  assert.equal(JSON.stringify(state), initial);
});
