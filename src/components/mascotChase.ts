/** Small, dependency-free chase state machine. The renderer uses one RAF and
 * a normalized position, so changing device size never creates an offscreen jump.
 * Randomness is injectable for regression tests.
 */
export type ChasePhase = "launch" | "chase" | "brake" | "greet";
export type MascotActor = "voko" | "bini";
type Random = () => number;
export interface ChaseState {
  position: number;
  direction: 1 | -1;
  phase: ChasePhase;
  elapsed: number;
  duration: number;
  stopIn: number;
  hopIn: number;
  speedFactor: number;
  runClock: number;
  brakeFrom: number;
  brakeTo: number;
  turnAfterGreeting: boolean;
  hop: { actor: MascotActor; elapsed: number; duration: number; strength: number } | null;
}
const between = (random: Random, min: number, max: number) => min + random() * (max - min);
const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
export const mascotEase = (value: number) => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};

export function createChaseState(random: Random = Math.random): ChaseState {
  return {
    position: 0, direction: 1, phase: "launch", elapsed: 0, duration: .36,
    stopIn: between(random, 1.5, 3.6), hopIn: between(random, .5, 1.15),
    speedFactor: between(random, .86, 1.14), runClock: 0,
    brakeFrom: 0, brakeTo: 0, turnAfterGreeting: false, hop: null
  };
}

function startGreeting(state: ChaseState, random: Random) {
  state.position = state.brakeTo;
  state.phase = "greet";
  state.elapsed = 0;
  state.duration = between(random, 1.15, 2.4);
  state.hop = null;
}
function startBrake(state: ChaseState, travel: number, speed: number, edge: boolean, random: Random) {
  const remainingHop = state.hop ? state.hop.duration - state.hop.elapsed : 0;
  state.phase = "brake";
  state.elapsed = 0;
  state.duration = Math.max(between(random, .28, .48), remainingHop + .04);
  state.brakeFrom = state.position;
  state.brakeTo = edge ? (state.direction === 1 ? 1 : 0) :
    clamp01(state.position + state.direction * speed * state.duration * .5 / travel);
  state.turnAfterGreeting = edge || state.brakeTo === 0 || state.brakeTo === 1;
}

/** Advance at most 50 ms. Hidden tabs, reduced motion and manual pause do not
 * call this function, so elapsed interaction and jump time also stop. */
export function advanceChase(state: ChaseState, seconds: number, travel: number, random: Random = Math.random) {
  const dt = Math.max(0, Math.min(.05, seconds));
  if (!dt || travel < 1) return;
  state.elapsed += dt;
  if (state.hop) {
    state.hop.elapsed += dt;
    if (state.hop.elapsed >= state.hop.duration) state.hop = null;
  }
  if (state.phase === "greet") {
    if (state.elapsed >= state.duration) {
      if (state.turnAfterGreeting) state.direction = state.direction === 1 ? -1 : 1;
      state.phase = "launch";
      state.elapsed = 0;
      state.duration = between(random, .28, .48);
      state.stopIn = between(random, 1.5, 3.9);
      state.hopIn = between(random, .45, 1.2);
      state.speedFactor = between(random, .82, 1.18);
    }
    return;
  }
  state.runClock += dt;
  if (state.phase === "brake") {
    const t = clamp01(state.elapsed / state.duration);
    // Ease-out lets both sprites visibly slow down before resting.
    state.position = state.brakeFrom + (state.brakeTo - state.brakeFrom) * (1 - (1 - t) * (1 - t));
    if (t >= 1) startGreeting(state, random);
    return;
  }
  state.stopIn -= dt;
  state.hopIn -= dt;
  if (!state.hop && state.phase === "chase" && state.hopIn <= 0) {
    state.hop = {
      actor: random() < .58 ? "bini" : "voko",
      elapsed: 0, duration: between(random, .36, .58), strength: between(random, .72, 1)
    };
    state.hopIn = between(random, .95, 2.15);
  }
  const cruise = Math.max(82, Math.min(230, travel / 4.5 + 45)) * state.speedFactor;
  const speed = state.phase === "launch" ? cruise * (.14 + .86 * mascotEase(state.elapsed / state.duration)) : cruise;
  if (state.phase === "launch" && state.elapsed >= state.duration) {
    state.phase = "chase";
    state.elapsed = 0;
  }
  const edgeDistance = (state.direction === 1 ? 1 - state.position : state.position) * travel;
  if (edgeDistance <= Math.max(5, speed * .23)) {
    startBrake(state, travel, speed, true, random);
  } else if (state.stopIn <= 0 && !state.hop) {
    startBrake(state, travel, speed, false, random);
  } else {
    state.position = clamp01(state.position + state.direction * speed * dt / travel);
  }
}
