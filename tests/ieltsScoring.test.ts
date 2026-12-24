import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateOverallBand,
  getListeningBand,
  getReadingBand,
  isAnswerCorrect,
  normalizeAnswer,
} from "../src/utils/ieltsScoring.ts";

test("Reading practice band boundaries", () => {
  assert.equal(getReadingBand(39), "9.0");
  assert.equal(getReadingBand(37), "8.5");
  assert.equal(getReadingBand(30), "7.0");
  assert.equal(getReadingBand(0), "0.0");
});

test("Listening practice band boundaries", () => {
  assert.equal(getListeningBand(39), "9.0");
  assert.equal(getListeningBand(32), "7.5");
  assert.equal(getListeningBand(23), "6.0");
  assert.equal(getListeningBand(0), "0.0");
});

test("answer normalization removes punctuation and currency symbols", () => {
  assert.equal(normalizeAnswer(" £25.00! "), "25.00");
  assert.equal(isAnswerCorrect("25.00", "25 pounds"), true);
  assert.equal(isAnswerCorrect("25abc", "25 pounds"), false);
});

test("MCQ answer keys compare numeric option indexes", () => {
  assert.equal(isAnswerCorrect("2", 2), true);
  assert.equal(isAnswerCorrect("1", 2), false);
  assert.equal(isAnswerCorrect("", 0), false);
});

test("accepted answer alternatives and spacing are handled", () => {
  assert.equal(isAnswerCorrect("colour", "color|colour"), true);
  assert.equal(isAnswerCorrect("07700 900342", "07700900342"), true);
  assert.equal(isAnswerCorrect(undefined, "answer"), false);
});

test("overall band rounding follows half-band thresholds", () => {
  assert.equal(calculateOverallBand([6.0, 6.5]), "6.5");
  assert.equal(calculateOverallBand([6.5, 7.0]), "7.0");
  assert.equal(calculateOverallBand([6.0, 6.0]), "6.0");
  assert.equal(calculateOverallBand([null, Number.NaN]), "—");
});

test("spoken number answers accept numeric equivalents", () => {
  assert.equal(isAnswerCorrect("ninety", "90"), true);
  assert.equal(isAnswerCorrect("twenty-four", "24"), true);
  assert.equal(isAnswerCorrect("two hundred and five", "205"), true);
});

test("spoken clock answers accept numeric time equivalents", () => {
  assert.equal(isAnswerCorrect("ten thirty", "10:30"), true);
  assert.equal(isAnswerCorrect("six-forty-five", "6.45"), true);
  assert.equal(isAnswerCorrect("6:15", "six fifteen"), true);
});
