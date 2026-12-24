import { test } from "node:test";
import { strict as assert } from "node:assert";
import { allIeltsStories } from "../src/data/blogStoriesData";

test("editorial learning guides are original, complete and usable", () => {
  assert.equal(allIeltsStories.length, 8);
  const ids = new Set(allIeltsStories.map(item => item.id));
  const slugs = new Set(allIeltsStories.map(item => item.slug));
  const titles = new Set(allIeltsStories.map(item => item.title));
  assert.equal(ids.size, allIeltsStories.length, "guide IDs must be unique");
  assert.equal(slugs.size, allIeltsStories.length, "guide slugs must be unique");
  assert.equal(titles.size, allIeltsStories.length, "guide titles must be unique");

  for (const guide of allIeltsStories) {
    assert.ok(guide.summary.trim().length >= 80, guide.title + ": summary should explain the guide");
    assert.ok(guide.sections.length >= 3, guide.title + ": include multiple teaching sections");
    assert.ok(guide.sections.every(section => section.heading.trim() && section.body.trim().length >= 80));
    assert.ok(guide.vocabularyBank.length >= 3, guide.title + ": include vocabulary in context");
    assert.ok(guide.exercise.options.length >= 2);
    assert.ok(guide.exercise.answerIndex >= 0 && guide.exercise.answerIndex < guide.exercise.options.length);
    assert.ok(guide.exercise.explanation.trim().length >= 40);
    assert.ok(guide.tags.length >= 2);
  }
});

test("editorial guides do not contain candidate credentials or invented engagement metrics", () => {
  const serialized = JSON.stringify(allIeltsStories).toLowerCase();
  for (const prohibited of ["verifiedscore", "former ielts senior examiner", "million views", "million likes", "oxford rhodes scholar"]) {
    assert.equal(serialized.includes(prohibited), false, "unexpected synthetic claim: " + prohibited);
  }
});


test("automated feedback prompts do not claim official IELTS examiner credentials", async () => {
  const { readFile } = await import("node:fs/promises");
  const server = await readFile(new URL("../server.ts", import.meta.url), "utf8");
  assert.equal(server.includes("certified IELTS Academic Writing Senior Examiner"), false);
  assert.match(server, /You are an AI IELTS Academic Writing feedback assistant/);
  assert.match(server, /You are not an IELTS examiner/);
  assert.equal(server.includes("examiner-intelligence-brain"), false);
});
