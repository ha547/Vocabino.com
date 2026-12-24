// Approximate IELTS-style Reading and Listening practice band conversion tables. Actual official scores may differ.

export function getReadingBand(score: number): string {
  if (score >= 39) return "9.0";
  if (score >= 37) return "8.5";
  if (score >= 35) return "8.0";
  if (score >= 33) return "7.5";
  if (score >= 30) return "7.0";
  if (score >= 27) return "6.5";
  if (score >= 23) return "6.0";
  if (score >= 19) return "5.5";
  if (score >= 15) return "5.0";
  if (score >= 13) return "4.5";
  if (score >= 10) return "4.0";
  if (score >= 8) return "3.5";
  if (score >= 6) return "3.0";
  if (score >= 4) return "2.5";
  if (score >= 2) return "2.0";
  if (score >= 1) return "1.0";
  return "0.0";
}

export function getListeningBand(score: number): string {
  if (score >= 39) return "9.0";
  if (score >= 37) return "8.5";
  if (score >= 35) return "8.0";
  if (score >= 32) return "7.5";
  if (score >= 30) return "7.0";
  if (score >= 26) return "6.5";
  if (score >= 23) return "6.0";
  if (score >= 18) return "5.5";
  if (score >= 16) return "5.0";
  if (score >= 13) return "4.5";
  if (score >= 10) return "4.0";
  if (score >= 8) return "3.5";
  if (score >= 6) return "3.0";
  if (score >= 4) return "2.5";
  if (score >= 2) return "2.0";
  if (score >= 1) return "1.0";
  return "0.0";
}

export function calculateOverallBand(bands: (number | null)[]): string {
  const valid = bands.filter((b): b is number => typeof b === "number" && !isNaN(b));
  if (valid.length === 0) return "—";
  const avg = valid.reduce((a, b) => a + b, 0) / valid.length;
  // IELTS rounds to the nearest half band
  // .25 rounds up to .5; .75 rounds up to next whole band
  const fraction = avg - Math.floor(avg);
  if (fraction < 0.25) return (Math.floor(avg)).toFixed(1);
  if (fraction < 0.75) return (Math.floor(avg) + 0.5).toFixed(1);
  return (Math.ceil(avg)).toFixed(1);
}

export function normalizeAnswer(str: string | number | undefined | null): string {
  if (str === undefined || str === null) return "";
  return String(str)
    .toLowerCase()
    .replace(/[£$€]/g, "")
    // Preserve decimal points between digits (for example, 25.50).
    .replace(/(?<!\d)\.|\.(?!\d)/g, "")
    .replace(/["'“”‘’,!?;()[\]{}]/g, "")
    .replace(/(?<!\d):|:(?!\d)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const numberWords: Record<string, number> = {
  zero: 0, oh: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
  ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16,
  seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50,
  sixty: 60, seventy: 70, eighty: 80, ninety: 90,
};

function parseNumberWords(value: string): number | null {
  const tokens = value.replace(/-/g, " ").replace(/\band\b/g, " ").split(/\s+/).filter(Boolean);
  if (!tokens.length) return null;
  let total = 0;
  let current = 0;
  for (const token of tokens) {
    if (Object.prototype.hasOwnProperty.call(numberWords, token)) {
      current += numberWords[token];
    } else if (token === "hundred") {
      current = (current || 1) * 100;
    } else if (token === "thousand") {
      total += (current || 1) * 1000;
      current = 0;
    } else {
      return null;
    }
  }
  return total + current;
}

function parseComparableNumber(value: string): number | null {
  const cleaned = value.replace(/,/g, "");
  if (/^\d+(?:\.\d+)?$/.test(cleaned)) return Number(cleaned);
  return parseNumberWords(cleaned);
}

function parseComparableTime(value: string): number | null {
  const direct = value.match(/^(\d{1,2})[.:](\d{2})$/);
  if (direct) {
    const hours = Number(direct[1]);
    const minutes = Number(direct[2]);
    return hours <= 23 && minutes <= 59 ? hours * 60 + minutes : null;
  }
  const tokens = value.replace(/-/g, " ").split(/\s+/).filter(Boolean);
  if (tokens.length < 2) return null;
  const hours = parseComparableNumber(tokens[0]);
  const minutes = parseComparableNumber(tokens.slice(1).join(" "));
  if (hours === null || minutes === null || hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  return hours * 60 + minutes;
}

function answersEquivalent(left: string, right: string): boolean {
  const a = left.replace(/-/g, " ").replace(/\s+/g, " ").trim();
  const b = right.replace(/-/g, " ").replace(/\s+/g, " ").trim();
  if (a === b || a.replace(/\s/g, "") === b.replace(/\s/g, "")) return true;
  const aTime = parseComparableTime(a);
  const bTime = parseComparableTime(b);
  if (aTime !== null && bTime !== null && aTime === bTime) return true;
  const aNumber = parseComparableNumber(a);
  const bNumber = parseComparableNumber(b);
  return aNumber !== null && bNumber !== null && aNumber === bNumber;
}

export function isAnswerCorrect(userAnswer: string | number | undefined, expectedAnswer: string | number): boolean {
  if (userAnswer === undefined || userAnswer === null) return false;

  if (typeof expectedAnswer === "number") {
    const normalized = normalizeAnswer(userAnswer).replace(/-/g, " ").trim();
    return normalized !== "" && (
      Number(normalized) === expectedAnswer ||
      parseComparableNumber(normalized) === expectedAnswer
    );
  }

  const normalizedUser = normalizeAnswer(userAnswer).replace(/-/g, " ").replace(/\s+/g, " ").trim();
  if (!normalizedUser) return false;
  const possibleAnswers = String(expectedAnswer).split("|").map(value => normalizeAnswer(value).replace(/-/g, " ").replace(/\s+/g, " ").trim());
  if (possibleAnswers.includes(normalizedUser)) return true;
  if (possibleAnswers.some(answer => answersEquivalent(normalizedUser, answer))) return true;

  const noSpaceUser = normalizedUser.replace(/\s+/g, "");
  if (possibleAnswers.some((answer) => answer.replace(/\s+/g, "") === noSpaceUser)) return true;

  // Accept a numeric response against an answer such as "25 pounds", but
  // do not accept malformed values such as "25abc".
  const userNumericMatch = normalizedUser.match(/^[+-]?(?:\d+\.?\d*|\.\d+)$/);
  if (userNumericMatch) {
    const userNum = Number(userNumericMatch[0]);
    for (const answer of possibleAnswers) {
      const answerNumericMatch = answer.match(/^[+-]?(?:\d+\.?\d*|\.\d+)/);
      if (answerNumericMatch && userNum === Number(answerNumericMatch[0])) return true;
    }
  }
  return false;
}
export function getBandDescription(band: string): string {
  const num = parseFloat(band);
  if (num >= 9.0) return "Expert User: Has fully operational command of the language with complete understanding.";
  if (num >= 8.0) return "Very Good User: Fully operational command with occasional unsystematic inaccuracies.";
  if (num >= 7.0) return "Good User: Operational command with occasional inaccuracies and misunderstandings.";
  if (num >= 6.0) return "Competent User: Generally effective command despite some inaccuracies and inappropriate usage.";
  if (num >= 5.0) return "Modest User: Partial command; copes with overall meaning in most situations with errors.";
  if (num >= 4.0) return "Limited User: Basic competence is limited to familiar situations; frequent problems.";
  return "Intermittent User: Formulates only basic meaning in very familiar situations.";
}
