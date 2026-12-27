import React, { useState } from "react";
import { Pause, Play } from "lucide-react";
import "./VocabinoMascots.css";

/** Voko and Bini: original illustrated word-sprites. Each has a separate
 * 16-frame transparent atlas, independent gait and expressive poses.
 */
export function VocabinoMascots() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="vb-mascots" data-paused={paused ? "true" : "false"}>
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
