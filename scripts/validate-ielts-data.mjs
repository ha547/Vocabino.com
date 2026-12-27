import { readFile, readdir } from "node:fs/promises";
import { createHash } from "node:crypto";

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
const baseCount = readingTests.length;
const database = await readJson("src/data/ieltsData.json");
const legacyMeta = ({ id, title }) => ({ id, title });
const expectedLegacy = {
  reading: readingTests.map(legacyMeta),
  listening: database.listening.map(legacyMeta),
  writing: database.writing.map(item => ({ ...legacyMeta(item), task1_type: item.task1_type })),
  speaking: database.speaking.map(legacyMeta),
};
assert(JSON.stringify(await readJson("src/data/legacy-catalogue.json")) === JSON.stringify(expectedLegacy),
  "Legacy catalogue metadata does not match its question banks. Run node scripts/generate-legacy-catalogue.mjs.");
const fullTestsSource = await readFile("src/data/fullTestsData.ts", "utf8");
const expansionDirectory = "src/data/expansion";
const expansionFiles = (await readdir(expansionDirectory))
  .filter(name => /^mock-\d{4,}\.json$/.test(name)).sort();
const expansionMockIds = new Set();
const newlyAuthored = [];
const skills = ["reading", "listening", "writing", "speaking"];
for (const name of expansionFiles) {
  const mock = await readJson(`${expansionDirectory}/${name}`);
  const id = Number(name.match(/\d+/)[0]);
  assert(id > baseCount && !expansionMockIds.has(id), `${name}: duplicate or reserved mock ID.`);
  expansionMockIds.add(id);
  assert(Object.keys(mock).sort().join(",") === [...skills].sort().join(","), `${name}: expected exactly four skill sets.`);
  for (const skill of skills) {
    assert(mock[skill]?.id === id, `${name}: mismatched ${skill} ID.`);
    assert(typeof mock[skill]?.title === "string" && mock[skill].title.trim(), `${name}: missing ${skill} title.`);
  }
  readingTests.push(mock.reading);
  for (const skill of ["listening", "writing", "speaking"]) database[skill].push(mock[skill]);
  newlyAuthored.push(mock);
}
const expectedCount = baseCount + expansionFiles.length;
const meta = ({ id, title }) => ({ id, title });
const expectedCatalogue = newlyAuthored.map(mock => ({
  reading: meta(mock.reading), listening: meta(mock.listening),
  writing: { ...meta(mock.writing), task1_type: mock.writing.task1_type },
  speaking: meta(mock.speaking)
})).sort((a, b) => a.reading.id - b.reading.id);
const storedCatalogue = await readJson(`${expansionDirectory}/catalogue.json`);
assert(JSON.stringify(storedCatalogue) === JSON.stringify(expectedCatalogue),
  "Expansion metadata does not match its content. Run node scripts/generate-expansion-catalogue.mjs.");


const checkIds = (items, label, expectedCount) => {
  const ids = (items ?? []).map((item) => item.id).sort((a, b) => a - b);
  const expected = Array.from({ length: expectedCount }, (_, index) => index + 1);
  assert(ids.length === expectedCount, `${label}: expected ${expectedCount} tests, found ${ids.length}.`);
  assert(ids.every((id, index) => id === expected[index]), `${label}: IDs must be exactly 1–${expectedCount}.`);
};

assert(baseCount >= 3, "Existing Reading bank must be preserved.");
checkIds(readingTests, "Reading", expectedCount);
checkIds(database.listening, "Listening", expectedCount);
checkIds(database.writing, "Writing", expectedCount);
checkIds(database.speaking, "Speaking", expectedCount);
assert(fullTestsSource.includes("allIds.map(id => {"), "Full mock catalogue must be generated from matching skill test IDs.");
assert(fullTestsSource.includes("readingId: reading.id") && fullTestsSource.includes("listeningId: listening.id") && fullTestsSource.includes("writingId: writing.id") && fullTestsSource.includes("speakingId: speaking.id"), "Each full mock must pair the same numbered test from all four skills.");
assert([readingTests, database.listening, database.writing, database.speaking].every(items => items.length === expectedCount), "All four skill libraries must have equal counts.");
const expectedFullMockCount = new Set(readingTests.map(test => test.id)).size;
assert(expectedFullMockCount === expectedCount, `Full mock catalogue: expected ${expectedCount} aligned test IDs, found ${expectedFullMockCount}.`);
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
    assert(part.part === partIndex + 1, `Listening ${test.id}: incorrect part numbering at position ${partIndex + 1}.`);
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
assert(writingPrompts.size === expectedCount, "Writing Task 2 prompts must be distinct across all published sets.");
assert(writingTask1Prompts.size === expectedCount, "Writing Task 1 prompts must be distinct across all published sets.");
assert(writingVisuals.size === expectedCount, "Writing Task 1 visuals must be distinct across all published sets.");
const speakingPart1 = new Set();
const speakingPart2 = new Set();
const speakingPart3 = new Set();
for (const test of database.speaking) {
  assert(test.part1?.length === 4 && test.part2?.trim() && test.part3?.length === 4, `Speaking ${test.id}: expected four questions in Parts 1 and 3 and one Part 2 cue card.`);
  for (const prompt of test.part1) speakingPart1.add(normalize(prompt));
  speakingPart2.add(normalize(test.part2));
  for (const prompt of test.part3) speakingPart3.add(normalize(prompt));
}
assert(speakingPart1.size === expectedCount * 4, "All Speaking Part 1 questions must be distinct.");
assert(speakingPart2.size === expectedCount, "Speaking Part 2 cue cards must be distinct.");
assert(speakingPart3.size === expectedCount * 4, "Speaking Part 3 discussion prompts must be distinct.");

// Punctuation-insensitive exact deduplication across the full catalogue.
// Do not reject repeated answer words (or TRUE/FALSE/NOT GIVEN): those are
// conventional keys, not duplicated question content.
const words = text => (String(text ?? "").normalize("NFKC").toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []);
const fingerprint = text => words(text).join(" ");
const allPrompts = new Map();
const allTexts = new Map();
const duplicate = (bank, text, label) => {
  const normalized = fingerprint(text);
  const key = normalized ? createHash("sha256").update(normalized).digest("hex") : "";
  assert(key && !bank.has(key), `${label}: duplicate or empty content (matches ${bank.get(key) ?? "blank"}).`);
  bank.set(key, label);
};
const documents = [];
for (const test of readingTests) {
  test.passages.forEach((passage, index) => {
    const label = `Reading ${test.id} passage ${index + 1}`;
    duplicate(allTexts, passage, label);
    documents.push({label, text: passage, id: test.id});
  });
  test.questions.forEach((q, i) => duplicate(allPrompts, q.q, `Reading ${test.id} Q${i + 1}`));
}
for (const test of database.listening) {
  test.parts.forEach(part => {
    const label = `Listening ${test.id} part ${part.part}`;
    duplicate(allTexts, part.script, label);
    documents.push({label, text: part.script, id: test.id});
    part.questions.forEach((q, i) => duplicate(allPrompts, q.q, `${label} Q${i + 1}`));
  });
}
for (const test of database.writing) {
  duplicate(allPrompts, test.task1, `Writing ${test.id} task 1`);
  duplicate(allPrompts, test.task2, `Writing ${test.id} task 2`);
}
for (const test of database.speaking) {
  [...test.part1, test.part2, ...test.part3].forEach((q, i) => duplicate(allPrompts, q, `Speaking ${test.id} prompt ${i + 1}`));
}
// Five-token lexical screening. Use deterministic subsampling to shortlist
// heavily overlapping documents without retaining millions of full shingles.
// The final decision always uses exact full-shingle overlap for candidates;
// this is a probabilistic screening step, not semantic originality certification.
const shingles = text => {
  const tokens = words(text);
  return new Set(tokens.slice(0, -4).map((_, i) => tokens.slice(i, i + 5).join(" ")));
};
const hash = value => {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) h = Math.imul(h ^ value.charCodeAt(i), 16777619);
  return h >>> 0;
};
const sampled = set => [...set].map(hash).filter(h => (h & 7) === 0);
const shingleIndex = new Map();
const indexed = [];
documents.sort((a, b) => a.id - b.id);
for (const doc of documents) {
  const set = shingles(doc.text);
  const sample = [...new Set(sampled(set))];
  const matches = new Map();
  if (sample.length > 0) {
    for (const key of sample) for (const match of shingleIndex.get(key) ?? []) {
      matches.set(match, (matches.get(match) ?? 0) + 1);
    }
    for (const [match, shared] of matches) {
      const previous = indexed[match];
      const sampleRatio = shared / Math.max(1, Math.min(sample.length, previous.sampleSize));
      if (sampleRatio < 0.25) continue;
      const other = shingles(previous.text);
      let exactShared = 0;
      for (const shingle of set) if (other.has(shingle)) exactShared++;
      const ratio = exactShared / Math.max(1, Math.min(set.size, other.size));
      assert(ratio < 0.45, `${doc.label}: possible reused passage/script (${Math.round(ratio * 100)}% five-word phrase overlap with ${previous.label}).`);
    }
  }
  const index = indexed.length;
  indexed.push({ label: doc.label, text: doc.text, sampleSize: sample.length });
  for (const key of sample) {
    if (!shingleIndex.has(key)) shingleIndex.set(key, []);
    shingleIndex.get(key).push(index);
  }
}

// A topic swap in a shared speaking template can pass exact matching.
// Compare substantive four-word phrases, ignoring the cue-card directions.
const cueIndex = new Map();
const cueSizes = new Map();
for (const { id, part2 } of database.speaking) {
  const tokens = words(part2).join(" ").replace(/\byou should say\b|\band explain\b/g, " ").trim().split(/\s+/);
  const phrases = new Set(tokens.slice(0, -3).map((_, i) => tokens.slice(i, i + 4).join(" ")));
  const hits = new Map();
  for (const phrase of phrases) {
    for (const other of cueIndex.get(phrase) ?? []) hits.set(other, (hits.get(other) ?? 0) + 1);
    if (!cueIndex.has(phrase)) cueIndex.set(phrase, []);
    cueIndex.get(phrase).push(id);
  }
  for (const [other, count] of hits) {
    const overlap = count / Math.max(1, Math.min(phrases.size, cueSizes.get(other)));
    assert(count < 8 || overlap < 0.5, `Speaking ${id}: possible reused cue-card template from Speaking ${other} (${Math.round(overlap * 100)}% overlap).`);
  }
  cueSizes.set(id, phrases.size);
}

const checkReviewedQuestion = (q, source, label) => {
  assert(typeof q.explanation === "string" && q.explanation.trim().length >= 20, `${label}: missing meaningful explanation.`);
  assert(typeof q.evidence === "string" && q.evidence.trim().length >= 12 && source.includes(q.evidence), `${label}: evidence must be an exact excerpt of the relevant text.`);
  if (q.type === "mcq") {
    assert(q.options?.length === 4 && new Set(q.options.map(fingerprint)).size === 4, `${label}: expected four distinct choices.`);
  } else if (q.type === "completion" || q.type === "short") {
    const variants = String(q.answer).split("|").map(fingerprint);
    const haystack = " " + fingerprint(q.evidence) + " ";
    assert(variants.some(v => v && haystack.includes(" " + v + " ")), `${label}: no answer variant occurs in the cited evidence.`);
  }
};
for (const mock of newlyAuthored) {
  const id = mock.reading.id;
  const ranges = [[0, 14], [14, 28], [28, 40]];
  mock.reading.passages.forEach((passage, p) => {
    assert(words(passage).length >= 550, `Reading ${id} passage ${p + 1}: must contain at least 550 words.`);
    for (let i = ranges[p][0]; i < ranges[p][1]; i++) {
      checkReviewedQuestion(mock.reading.questions[i], passage, `Reading ${id} Q${i + 1}`);
    }
  });
  mock.listening.parts.forEach((part, index) => {
    assert(words(part.script).length >= 400, `Listening ${id} part ${index + 1}: script must contain at least 400 words.`);
    if (index < 3) assert(part.script.includes("[pause]"), `Listening ${id} part ${index + 1}: missing question preview pause.`);
    let previousStart = -1;
    part.questions.forEach((q, i) => {
      const label = `Listening ${id} part ${index + 1} Q${i + 1}`;
      checkReviewedQuestion(q, part.script, label);
      const start = part.script.indexOf(q.evidence, previousStart + 1);
      assert(start > previousStart, `${label}: evidence must follow the preceding question in the script.`);
      if (start >= 0) previousStart = start;
    });
  });
  const v = mock.writing.visual;
  const label = `Writing ${id} task 1`;
  assert(mock.writing.task1.length >= 60 && mock.writing.task2.length >= 70, `Writing ${id}: incomplete task instructions.`);
  assert(["table", "pie", "bar", "line", "process", "map"].includes(v.kind), `${label}: unsupported visual type.`);
  if (v.kind === "table") assert(v.headers.length >= 2 && v.rows.length >= 3 && v.rows.every(row => row.length === v.headers.length), `${label}: inconsistent table dimensions.`);
  if (v.kind === "pie") assert(v.labels.length === v.values.length && v.values.every(n => Number.isFinite(n) && n >= 0) && Math.abs(v.values.reduce((a,b) => a+b, 0) - 100) < 0.001, `${label}: pie values must total 100.`);
  if (v.kind === "line" || v.kind === "bar") assert(v.labels.length >= 2 && v.series.length >= 1 && v.series.every(series => series.name?.trim() && series.values.length === v.labels.length && series.values.every(Number.isFinite)), `${label}: inconsistent chart data.`);
  if (v.kind === "process") assert(v.steps?.length >= 4 && v.steps.every(step => step.trim()), `${label}: incomplete process.`);
  if (v.kind === "map") assert(v.before?.length >= 2 && v.after?.length >= 2, `${label}: incomplete map.`);
  assert(mock.speaking.part2.length >= 100, `Speaking ${id}: incomplete cue card.`);
}
console.log(`Expansion: ${newlyAuthored.length} reviewed-format mock(s), ${allPrompts.size} distinct normalised prompts, ${allTexts.size} distinct passages/scripts; all texts screened for extensive lexical reuse.`);

const repeatedReadingPrompts = [...promptCounts.values()].filter((count) => count > 1).length;
console.log(`Reading: ${readingTests.length} curated tests, ${readingTests.reduce((n, item) => n + item.passages.length, 0)} passages, ${readingQuestionCount} questions.`);
console.log(`Listening: ${database.listening.length} tests, ${listeningQuestionCount} questions across four parts each.`);
console.log(`Writing: ${database.writing.length} distinct Task 1 visuals and Task 2 prompts. Speaking: ${database.speaking.length} sets, ${expectedCount * 4} distinct Part 1 questions, ${expectedCount} distinct cue cards and ${expectedCount * 4} distinct Part 3 prompts. Full mocks: ${expectedFullMockCount}.`);
assert(repeatedReadingPrompts === 0, `Reading: ${repeatedReadingPrompts} duplicate question prompts remain in the published bank.`);
if (process.exitCode) {
  console.error("IELTS data validation failed.");
} else {
  console.log("IELTS data structure and answer-key validation passed.");
}

