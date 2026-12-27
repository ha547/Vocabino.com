import React, { useState } from "react";
import { Pause, Play } from "lucide-react";
import "./VocabinoMascots.css";

/** Original Vocabino word-sprites: Voko (teal) and Bini (coral).
 * Drawn entirely from our own CSS shapes; no licensed character assets.
 */
function WordSprite({ kind }: { kind: "voko" | "bini" }) {
  return (
    <span className={`vb-sprite vb-sprite--${kind}`}>
      <span className="vb-sprite-shadow" />
      <span className="vb-sprite-body">
        <span className="vb-sprite-arm vb-sprite-arm--back" />
        <span className="vb-sprite-leg vb-sprite-leg--back" />
        <span className="vb-sprite-leg vb-sprite-leg--front" />
        <span className="vb-sprite-main">
          <span className="vb-sprite-crest" />
          <span className="vb-sprite-belly" />
          <span className="vb-sprite-eye vb-sprite-eye--left" />
          <span className="vb-sprite-eye vb-sprite-eye--right" />
          <span className="vb-sprite-cheek" />
          <span className="vb-sprite-smile" />
          <span className="vb-sprite-scarf" />
        </span>
        <span className="vb-sprite-arm vb-sprite-arm--front" />
      </span>
    </span>
  );
}

export function VocabinoMascots() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="vb-mascots" data-paused={paused ? "true" : "false"}>
      <div className="vb-mascots-track" aria-hidden="true">
        <div className="vb-mascots-route">
          <div className="vb-mascots-duo">
            <WordSprite kind="voko" />
            <WordSprite kind="bini" />
          </div>
        </div>
      </div>
      <button
        type="button"
        className="vb-mascots-control"
        aria-label={paused ? "Play mascot animation" : "Pause mascot animation"}
        title={paused ? "Play mascots" : "Pause mascots"}
        onClick={() => setPaused(value => !value)}
      >
        {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
      </button>
    </div>
  );
}
