import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { parseScriptToDialogue } from "../src/utils/listeningDialogue.ts";
import { isAnswerCorrect } from "../src/utils/ieltsScoring.ts";
import type { IeltsMock, Question } from "../src/types/ielts.ts";

function checkScoring(question: Question, context: string) {
  const key = question.answer;
  assert.equal(isAnswerCorrect("", key), false, context + " accepts a blank answer");
  for (const variant of String(key).split("|")) {
    assert.equal(isAnswerCorrect(variant.trim(), key), true, context + " rejects a listed answer");
  }
  if (question.type === "mcq") {
    question.options!.forEach((_, i) => {
      assert.equal(isAnswerCorrect(String(i), key), i === key, context + " option " + i);
    });
  }
  if (question.type === "tfng") {
    for (const value of ["TRUE", "FALSE", "NOT GIVEN"]) {
      assert.equal(isAnswerCorrect(value, key), value === key, context + " option " + value);
    }
  }
}

test("all expansion keys work in the scorer and all listening evidence survives dialogue parsing", () => {
  const dir = "src/data/expansion";
  const files = readdirSync(dir).filter(file => /^mock-\d{4,}\.json$/.test(file));
  assert.ok(files.length > 0);
  for (const file of files) {
    const mock: IeltsMock = JSON.parse(readFileSync(dir + "/" + file, "utf8"));
    mock.reading.questions.forEach((q, i) => checkScoring(q, file + " reading " + (i + 1)));
    for (const part of mock.listening.parts) {
      const audio = parseScriptToDialogue(part.script, part.part);
      const spoken = audio.turns.map(turn => turn.text).join(" ");
      let offset = 0;
      part.questions.forEach((q, i) => {
        const label = file + " listening part " + part.part + " question " + (i + 1);
        checkScoring(q, label);
        assert.ok(q.evidence, label + " lacks evidence");
        const pos = spoken.indexOf(q.evidence, offset);
        assert.ok(pos >= 0, label + " evidence missing or out of sequence in spoken text");
        offset = pos + 1;
      });
    }
  }
});
