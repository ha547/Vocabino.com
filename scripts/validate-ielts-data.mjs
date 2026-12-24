import { readFile } from "node:fs/promises";

const readJson = async (path) => JSON.parse(await readFile(path, "utf8"));
const fail = (message) => {
  console.error(`FAIL: ${message}`);
  process.exitCode = 1;
};
const assert = (condition, message) => {
  if (!condition) fail(message);
};
const normalize = (value) => String(value ?? "").toLowerCase().replace(/\\s+/g, " ").trim();

const readingSource = await readFile("src/data/readingTestsData.ts", "utf8");
const readingStart = readingSource.indexOf("= [", readingSource.indexOf("export const readingTests")) + 2;
const readingEnd = readingSource.lastIndexOf("];");
assert(readingStart > 1 && readingEnd > readingStart, "Could not locate the reading test data array.");
const readingTests = JSON.parse(readingSource.slice(readingStart, readingEnd + 1));
const database = await readJson("src/data/ieltsData.json");
const fullTestsSource = await readFile("src/data/fullTestsData.ts", "utf8");

const expectedIds = Array.from({ length: 20 }, (_, index) => index + 1);
const checkIds = (items, label) => {
  const ids = (items ?? []).map((item) => item.id).sort((a, b) => a - b);
  assert(ids.length === 20, `${label}: expected 20 tests, found ${ids.length}.`);
  assert(ids.every((id, index) => id === expectedIds[index]), `${label}: IDs must be exactly 1–20.`);
};

checkIds(readingTests, "Reading");
checkIds(database.listening, "Listening");
checkIds(database.writing, "Writing");
checkIds(database.speaking, "Speaking");
assert(/Array\.from\(\{\s*length:\s*20\s*\}/.test(fullTestsSource), "Full mock catalogue must generate exactly 20 entries.");
assert(!/Official Cambridge Simulation|Cambridge Academic Mock Examination/i.test(fullTestsSource), "Practice catalogue must not claim Cambridge affiliation.");

let readingQuestionCount = 0;
const promptCounts = new Map();
for (const test of readingTests) {
  assert(Array.isArray(test.passages) && test.passages.length === 3, `Reading ${test.id}: expected 3 passages.`);
  assert(Array.isArray(test.questions) && test.questions.length === 40, `Reading ${test.id}: expected 40 questions.`);
  for (const [index, question] of test.questions.entries()) {
    readingQuestionCount += 1;
    assert(["mcq", "tfng", "completion", "short"].includes(question.type), `Reading ${test.id} Q${index + 1}: unsupported question type.`);
    assert(question.answer !== undefined && question.answer !== null && String(question.answer).trim() !== "", `Reading ${test.id} Q${index + 1}: missing answer key.`);
    if (question.type === "mcq") {
      assert(Array.isArray(question.options) && question.options.length >= 3, `Reading ${test.id} Q${index + 1}: MCQ needs at least three options.`);
      assert(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length, `Reading ${test.id} Q${index + 1}: MCQ answer index is out of range.`);
    }
    if (question.type === "tfng") {
      assert(["TRUE", "FALSE", "NOT GIVEN"].includes(String(question.answer).toUpperCase()), `Reading ${test.id} Q${index + 1}: invalid TRUE/FALSE/NOT GIVEN key.`);
    }
    const prompt = normalize(question.q);
    promptCounts.set(prompt, (promptCounts.get(prompt) ?? 0) + 1);
  }
}
assert(readingQuestionCount === 800, `Reading: expected 800 questions, found ${readingQuestionCount}.`);

let listeningQuestionCount = 0;
for (const test of database.listening) {
  assert(Array.isArray(test.parts) && test.parts.length === 4, `Listening ${test.id}: expected four parts.`);
  for (const [partIndex, part] of test.parts.entries()) {
    assert(typeof part.script === "string" && part.script.trim().length > 0, `Listening ${test.id} Part ${partIndex + 1}: missing script.`);
    assert(Array.isArray(part.questions) && part.questions.length === 10, `Listening ${test.id} Part ${partIndex + 1}: expected 10 questions.`);
    for (const [questionIndex, question] of part.questions.entries()) {
      listeningQuestionCount += 1;
      assert(question.answer !== undefined && question.answer !== null && String(question.answer).trim() !== "", `Listening ${test.id} P${partIndex + 1} Q${questionIndex + 1}: missing answer key.`);
      if (question.type === "mcq") {
        assert(Array.isArray(question.options) && question.options.length >= 3, `Listening ${test.id} P${partIndex + 1} Q${questionIndex + 1}: MCQ needs at least three options.`);
        assert(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length, `Listening ${test.id} P${partIndex + 1} Q${questionIndex + 1}: MCQ answer index is out of range.`);
      }
    }
  }
}
assert(listeningQuestionCount === 800, `Listening: expected 800 questions, found ${listeningQuestionCount}.`);

for (const test of database.writing) {
  assert(test.task1?.trim() && test.task2?.trim() && test.visual, `Writing ${test.id}: incomplete Task 1, Task 2 or visual prompt.`);
}
for (const test of database.speaking) {
  assert(test.part1?.length && test.part2?.trim() && test.part3?.length, `Speaking ${test.id}: incomplete speaking parts.`);
}

const repeatedReadingPrompts = [...promptCounts.values()].filter((count) => count > 1).length;
console.log(`Reading: ${readingTests.length} tests, ${readingTests.reduce((n, item) => n + item.passages.length, 0)} passages, ${readingQuestionCount} questions.`);
console.log(`Listening: ${database.listening.length} tests, ${listeningQuestionCount} questions across four parts each.`);
console.log(`Writing: ${database.writing.length} complete tasks. Speaking: ${database.speaking.length} complete sets.`);
if (repeatedReadingPrompts > 0) {
  console.warn(`WARN: ${repeatedReadingPrompts} reading question prompts are repeated across the bank and should receive editorial review.`);
}
if (process.exitCode) {
  console.error("IELTS data validation failed.");
} else {
  console.log("IELTS data structure and answer-key validation passed.");
}
