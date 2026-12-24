import { readFile } from "node:fs/promises";

const readJson = async (path) => JSON.parse(await readFile(path, "utf8"));
const fail = (message) => {
  console.error(`FAIL: ${message}`);
  process.exitCode = 1;
};
const assert = (condition, message) => {
  if (!condition) fail(message);
};
const normalize = (value) => String(value ?? "").toLowerCase().replace(/\s+/g, " ").trim();

const readingSource = await readFile("src/data/readingTestsData.ts", "utf8");
const readingStart = readingSource.indexOf("= [", readingSource.indexOf("export const readingTests")) + 2;
const readingEnd = readingSource.lastIndexOf("];");
assert(readingStart > 1 && readingEnd > readingStart, "Could not locate the reading test data array.");
const readingTests = JSON.parse(readingSource.slice(readingStart, readingEnd + 1));
const database = await readJson("src/data/ieltsData.json");
const fullTestsSource = await readFile("src/data/fullTestsData.ts", "utf8");

const checkIds = (items, label, expectedCount) => {
  const ids = (items ?? []).map((item) => item.id).sort((a, b) => a - b);
  const expected = Array.from({ length: expectedCount }, (_, index) => index + 1);
  assert(ids.length === expectedCount, `${label}: expected ${expectedCount} tests, found ${ids.length}.`);
  assert(ids.every((id, index) => id === expected[index]), `${label}: IDs must be exactly 1–${expectedCount}.`);
};

assert(readingTests.length >= 3 && readingTests.length <= 20, `Reading: expected between 3 and 20 curated tests, found ${readingTests.length}.`);
checkIds(readingTests, "Reading", readingTests.length);
checkIds(database.listening, "Listening", database.listening.length);
checkIds(database.writing, "Writing", 20);
checkIds(database.speaking, "Speaking", 20);
assert(fullTestsSource.includes("allIds.map(id => {"), "Full mock catalogue must be generated from matching skill test IDs.");
assert(fullTestsSource.includes("readingId: reading.id") && fullTestsSource.includes("listeningId: listening.id") && fullTestsSource.includes("writingId: writing.id") && fullTestsSource.includes("speakingId: speaking.id"), "Each full mock must pair the same numbered test from all four skills.");
assert(database.listening.length === 20 && database.writing.length === 20 && database.speaking.length === 20 && readingTests.length === 20, "All four skill libraries must contain 20 tests before assembling 20 full mocks.");
const expectedFullMockCount = new Set(readingTests.map(test => test.id)).size;
assert(expectedFullMockCount === 20, `Full mock catalogue: expected 20 aligned test IDs, found ${expectedFullMockCount}.`);
assert(!/Official Cambridge Simulation|Cambridge Academic Mock Examination/i.test(fullTestsSource), "Practice catalogue must not claim Cambridge affiliation.");


let readingQuestionCount = 0;
const promptCounts = new Map();
for (const test of readingTests) {
  assert(Array.isArray(test.passages) && test.passages.length === 3, `Reading ${test.id}: expected 3 passages.`);
  assert(test.passages.every((passage) => typeof passage === "string" && passage.length >= 1800), `Reading ${test.id}: each published passage must contain substantial text.`);
  assert(!test.passages.some((passage) => /Scientific research into .* has accelerated over recent decades/i.test(passage)), `Reading ${test.id}: generic draft passage must not be published.`);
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
    assert(typeof question.q === "string" && question.q.trim().length > 0, `Reading ${test.id} Q${index + 1}: empty question prompt.`);
    if (question.type === "completion" || question.type === "short") {
      const passageText = normalize(test.passages.join(" "));
      const answerVariants = String(question.answer).split("|").map(normalize).filter(answer => answer.length >= 4);
      assert(answerVariants.length === 0 || answerVariants.some(answer => passageText.includes(answer)),
        `Reading ${test.id} Q${index + 1}: answer key is not textually supported by its passages; review manually.`);
    }
    const prompt = normalize(question.q);
    promptCounts.set(prompt, (promptCounts.get(prompt) ?? 0) + 1);
  }
}
assert(readingQuestionCount === readingTests.length * 40, `Reading: expected ${readingTests.length * 40} questions, found ${readingQuestionCount}.`);

let listeningQuestionCount = 0;
const listeningPrompts = new Set();
const listeningScripts = new Set();
for (const test of database.listening) {
  assert(Array.isArray(test.parts) && test.parts.length === 4, `Listening ${test.id}: expected four parts.`);
  for (const [partIndex, part] of test.parts.entries()) {
    assert(typeof part.script === "string" && part.script.trim().length > 0, `Listening ${test.id} Part ${partIndex + 1}: missing script.`);
    const scriptKey = normalize(part.script);
    assert(!listeningScripts.has(scriptKey), `Listening ${test.id} Part ${partIndex + 1}: duplicate script.`);
    listeningScripts.add(scriptKey);
    assert(!/^Official IELTS Listening Practice/i.test(part.script), `Listening ${test.id} Part ${partIndex + 1}: must not claim official IELTS authorship.`);
    assert(Array.isArray(part.questions) && part.questions.length === 10, `Listening ${test.id} Part ${partIndex + 1}: expected 10 questions.`);
    for (const [questionIndex, question] of part.questions.entries()) {
      listeningQuestionCount += 1;
      const listeningPrompt = normalize(question.q);
      assert(listeningPrompt && !listeningPrompts.has(listeningPrompt), `Listening ${test.id} P${partIndex + 1} Q${questionIndex + 1}: duplicate or empty question prompt.`);
      listeningPrompts.add(listeningPrompt);
      assert(["completion", "mcq"].includes(question.type), `Listening ${test.id} P${partIndex + 1} Q${questionIndex + 1}: unsupported question type.`);
      assert(question.answer !== undefined && question.answer !== null && String(question.answer).trim() !== "", `Listening ${test.id} P${partIndex + 1} Q${questionIndex + 1}: missing answer key.`);
      if (question.type === "mcq") {
        assert(Array.isArray(question.options) && question.options.length >= 3, `Listening ${test.id} P${partIndex + 1} Q${questionIndex + 1}: MCQ needs at least three options.`);
        assert(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length, `Listening ${test.id} P${partIndex + 1} Q${questionIndex + 1}: MCQ answer index is out of range.`);
      }
    }
  }
}
assert(listeningQuestionCount === database.listening.length * 40, `Listening: expected ${database.listening.length * 40} questions, found ${listeningQuestionCount}.`);
assert(listeningPrompts.size === database.listening.length * 40, `Listening: expected ${database.listening.length * 40} distinct question prompts, found ${listeningPrompts.size}.`);

const writingPrompts = new Set();
const writingTask1Prompts = new Set();
const writingVisuals = new Set();
for (const test of database.writing) {
  assert(test.task1?.trim() && test.task2?.trim() && test.visual, `Writing ${test.id}: incomplete Task 1, Task 2 or visual prompt.`);
  writingPrompts.add(normalize(test.task2));
  writingTask1Prompts.add(normalize(test.task1));
  writingVisuals.add(JSON.stringify(test.visual));
}
assert(writingPrompts.size === 20, "Writing Task 2 prompts must be distinct across all 20 published sets.");
assert(writingTask1Prompts.size === 20, "Writing Task 1 prompts must be distinct across all 20 published sets.");
assert(writingVisuals.size === 20, "Writing Task 1 visuals must be distinct across all 20 published sets.");
const speakingPart1 = new Set();
const speakingPart2 = new Set();
const speakingPart3 = new Set();
for (const test of database.speaking) {
  assert(test.part1?.length === 4 && test.part2?.trim() && test.part3?.length === 4, `Speaking ${test.id}: expected four questions in Parts 1 and 3 and one Part 2 cue card.`);
  for (const prompt of test.part1) speakingPart1.add(normalize(prompt));
  speakingPart2.add(normalize(test.part2));
  for (const prompt of test.part3) speakingPart3.add(normalize(prompt));
}
assert(speakingPart1.size === 80, "All 80 Speaking Part 1 questions must be distinct.");
assert(speakingPart2.size === 20, "Speaking Part 2 cue cards must be distinct.");
assert(speakingPart3.size === 80, "Speaking Part 3 discussion prompts must be distinct.");

const repeatedReadingPrompts = [...promptCounts.values()].filter((count) => count > 1).length;
console.log(`Reading: ${readingTests.length} curated tests, ${readingTests.reduce((n, item) => n + item.passages.length, 0)} passages, ${readingQuestionCount} questions.`);
console.log(`Listening: ${database.listening.length}/20 tests, ${listeningQuestionCount} questions across four parts each.`);
console.log(`Writing: ${database.writing.length} distinct Task 1 visuals and Task 2 prompts. Speaking: ${database.speaking.length} sets, 80 distinct Part 1 questions, 20 distinct cue cards and 80 distinct Part 3 prompts. Full mocks: ${expectedFullMockCount}.`);
assert(repeatedReadingPrompts === 0, `Reading: ${repeatedReadingPrompts} duplicate question prompts remain in the published bank.`);
if (process.exitCode) {
  console.error("IELTS data validation failed.");
} else {
  console.log("IELTS data structure and answer-key validation passed.");
}
