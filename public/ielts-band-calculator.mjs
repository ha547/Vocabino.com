export function calculateOverallBand(scores) {
  if (!Array.isArray(scores) || scores.length !== 4 || !scores.every(score => typeof score === "number" && Number.isFinite(score) && score >= 0 && score <= 9 && Number.isInteger(score * 2))) {
    throw new RangeError("Enter four section bands between 0 and 9, in whole or half bands.");
  }
  const average = scores.reduce((sum, score) => sum + score, 0) / 4;
  return { average, overall: Math.round(average * 2) / 2 };
}
if (typeof document !== "undefined") {
  const form = document.getElementById("band-calculator");
  const result = document.getElementById("band-result");
  const explanation = document.getElementById("band-explanation");
  if (form && result && explanation) {
    const names = ["listening", "reading", "writing", "speaking"];
    form.addEventListener("submit", event => {
      event.preventDefault();
      try {
        const values = names.map(name => form.elements.namedItem(name).valueAsNumber);
        const { average, overall } = calculateOverallBand(values);
        result.value = overall.toFixed(1);
        explanation.textContent = "Average of the four section bands: " + average + ". Rounded to the nearest half band: " + overall.toFixed(1) + ". This is a calculation, not an official result.";
      } catch (error) {
        result.value = "—";
        explanation.textContent = error.message;
      }
    });
  }
}
