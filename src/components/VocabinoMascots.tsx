import React, { useEffect, useRef } from "react";
import { Pause, Play } from "lucide-react";
import { advanceChase, createChaseState, mascotEase, type ChaseState } from "./mascotChase";
import vokoGreeting from "../assets/images/vocabino-voko-greet.webp";
import biniGreeting from "../assets/images/vocabino-bini-greet.webp";
import "./VocabinoMascots.css";

/** Original transparent Voko/Bini characters, with independently timed
 * leaps, pauses, face-to-face expression atlases and smooth restarts.
 */
export function VocabinoMascots({ paused }: { paused: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const chase = useRef<ChaseState | null>(null);
  const greetingsReady = useRef(false);
  if (!chase.current) chase.current = createChaseState();

  // Preload the expressive standing atlas before switching poses.
  useEffect(() => {
    let mounted = true;
    Promise.all([vokoGreeting, biniGreeting].map(src => new Promise<void>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve();
      image.onerror = reject;
      image.src = src;
    }))).then(() => { if (mounted) greetingsReady.current = true; }).catch(() => {});
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    const stage = root.current;
    const state = chase.current;
    if (!stage || !state) return;
    const track = stage.querySelector<HTMLDivElement>(".vb-mascots-track");
    const route = stage.querySelector<HTMLDivElement>(".vb-mascots-route");
    const duo = stage.querySelector<HTMLDivElement>(".vb-mascots-duo");
    const voko = stage.querySelector<HTMLElement>(".vb-mascots-runner--voko");
    const bini = stage.querySelector<HTMLElement>(".vb-mascots-runner--bini");
    if (!track || !route || !duo || !voko || !bini) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let travel = 0;
    let jumpHeight = 4;
    let sway = 4;

    function paint() {
      const action = state!.phase === "chase" && state!.hop ? "jump" : state!.phase;
      if (stage!.dataset.action !== action) stage!.dataset.action = action;
      const facing = String(state!.direction);
      if (stage!.dataset.direction !== facing) stage!.dataset.direction = facing;
      const pose = state!.phase === "greet" && greetingsReady.current ? "greet" : "run";
      if (stage!.dataset.pose !== pose) stage!.dataset.pose = pose;
      route!.style.transform = `translate3d(${(state!.position * travel).toFixed(2)}px,0,0)`;
      const greeting = state!.phase === "greet";
      const progress = greeting ? state!.elapsed / state!.duration : 0;
      const settle = greeting ? mascotEase(Math.min(progress * 5, (1 - progress) * 5)) : 0;
      // The pair closes their gap when chatting and otherwise varies spacing naturally.
      const a = greeting ? sway * settle : Math.sin(state!.runClock * 2.4) * sway * .65;
      const b = greeting ? -sway * settle : Math.sin(state!.runClock * 3.1 + 1) * sway * .65;
      function leap(actor: "voko" | "bini") {
        const hop = state!.hop;
        if (!hop || hop.actor !== actor) return { y: 0, angle: 0 };
        const p = Math.min(1, hop.elapsed / hop.duration);
        return { y: -jumpHeight * hop.strength * 4 * p * (1 - p), angle: (p - .5) * 7 };
      }
      const v = leap("voko");
      const n = leap("bini");
      voko!.style.transform = `translate3d(${a.toFixed(2)}px,${v.y.toFixed(2)}px,0) rotate(${v.angle.toFixed(2)}deg)`;
      bini!.style.transform = `translate3d(${b.toFixed(2)}px,${n.y.toFixed(2)}px,0) rotate(${n.angle.toFixed(2)}deg)`;
    }
    function measure() {
      travel = Math.max(0, track!.clientWidth - duo!.offsetWidth);
      jumpHeight = Math.max(3, Math.min(9, track!.clientHeight - voko!.offsetHeight - 3));
      sway = Math.max(2, Math.min(8, track!.clientWidth * .009));
      paint();
    }
    function tick(now: number) {
      if (paused || document.hidden || reduce.matches) { last = 0; return; }
      if (last) advanceChase(state!, (now - last) / 1000, travel);
      last = now;
      paint();
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (!paused && !document.hidden && !reduce.matches) frame = requestAnimationFrame(tick);
    }
    const resize = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    resize?.observe(track);
    resize?.observe(duo);
    window.addEventListener("resize", measure);
    document.addEventListener("visibilitychange", sync);
    if (reduce.addEventListener) reduce.addEventListener("change", sync);
    else reduce.addListener(sync);
    measure();
    sync();
    return () => {
      cancelAnimationFrame(frame);
      resize?.disconnect();
      window.removeEventListener("resize", measure);
      document.removeEventListener("visibilitychange", sync);
      if (reduce.removeEventListener) reduce.removeEventListener("change", sync);
      else reduce.removeListener(sync);
    };
  }, [paused]);

  return (
    <div ref={root} className="vb-mascots" data-paused={paused ? "true" : "false"}>
      <div className="vb-mascots-track" aria-hidden="true">
        <div className="vb-mascots-route">
          <div className="vb-mascots-duo">
            <span className="vb-mascots-runner vb-mascots-runner--voko">
              <span className="vb-mascots-frame vb-mascots-frame--voko" />
            </span>
            <span className="vb-mascots-runner vb-mascots-runner--bini">
              <span className="vb-mascots-frame vb-mascots-frame--bini" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Lives in the existing navigation row; never overlaps another action. */
export function VocabinoMascotsControl({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      className="vb-mascots-control"
      aria-label={paused ? "Play header animations" : "Pause header animations"}
      title={paused ? "Play logo and mascots" : "Pause logo and mascots"}
      onClick={onToggle}
    >
      {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
    </button>
  );
}
