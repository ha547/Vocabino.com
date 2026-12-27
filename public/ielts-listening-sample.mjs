// Optional device-generated speech: no autoplay, no microphone or remote audio.
const controls = [...document.querySelectorAll("[data-listening-sample]")];
if ("speechSynthesis" in window && "SpeechSynthesisUtterance" in window) {
  let active = null;
  for (const sample of controls) {
    const bar = sample.querySelector(".sample-audio");
    const play = sample.querySelector("[data-sample-play]");
    const stop = sample.querySelector("[data-sample-stop]");
    const status = sample.querySelector("[data-sample-status]");
    const transcript = sample.querySelector("[data-sample-text]");
    if (!bar || !play || !stop || !status || !transcript) continue;
    bar.hidden = false;
    const reset = (message) => { play.disabled = false; stop.disabled = true; status.textContent = message; };
    play.addEventListener("click", () => {
      if (active) active.stop();
      const utterance = new SpeechSynthesisUtterance([...transcript.querySelectorAll("p")].map(p => p.textContent).join(" "));
      utterance.lang = "en-GB";
      utterance.rate = 0.94;
      const voices = speechSynthesis.getVoices();
      const voice = voices.find(v => v.lang === "en-GB") || voices.find(v => v.lang.startsWith("en"));
      if (voice) utterance.voice = voice;
      const run = {
        stop: () => {
          if (active !== run) return;
          active = null;
          speechSynthesis.cancel();
          reset("Playback stopped. You can play the dialogue again.");
        }
      };
      active = run;
      play.disabled = true;
      stop.disabled = false;
      status.textContent = "Playing the device-generated dialogue…";
      utterance.onend = () => { if (active === run) { active = null; reset("Dialogue finished. Review your answers."); } };
      utterance.onerror = () => { if (active === run) { active = null; reset("Playback is unavailable. Use the transcript instead."); } };
      try { speechSynthesis.speak(utterance); }
      catch { active = null; reset("Playback is unavailable. Use the transcript instead."); }
    });
    stop.addEventListener("click", () => active?.stop());
  }
  window.addEventListener("pagehide", () => active?.stop());
}
