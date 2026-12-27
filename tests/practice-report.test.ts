import { test } from "node:test";
import assert from "node:assert/strict";
import { combinedPracticeBand, exactAttempt, fullReport, reportEntry } from "../src/components/practiceReportModel";
import type { FullIeltsTest, TestSection, UserTestAttempt } from "../src/types/ielts";
import type { ProgressState } from "../src/utils/storage";

const attempt = (section: TestSection, testId: number, band = "7.5", status: UserTestAttempt["reportStatus"] = "submitted"): UserTestAttempt =>
  ({ section, testId, band, reportStatus: status, completedAt: "2026-12-27T00:00:00Z", ...(["reading","listening"].includes(section) ? {score: 33, answers: {"0":"answer"}} : {}) });
const mock: FullIeltsTest = { id: 27, title: "Example", subTitle: "", readingId: 27, listeningId: 28, writingId: 29, speakingId: 30, difficulty: "Standard Academic Practice", estimatedTime: "" };
test("exact scope never substitutes a higher score, wrong skill or mismatched ID", () => {
  const progress: ProgressState = {completed:{}, attempts:{"reading-1":attempt("reading",1,"9"), "reading-27":attempt("reading",1,"9"), "reading_27":attempt("reading",27,"6.5"), "listening-27":attempt("listening",27,"9"), "writing-29":attempt("speaking",29,"9")}};
  assert.equal(exactAttempt(progress,"reading",27)?.band,"6.5");
  const entries = fullReport(progress,mock);
  assert.deepEqual(entries.map(e => [e.section,e.id,e.band]), [["listening",28,null],["reading",27,6.5],["writing",29,null],["speaking",30,null]]);
  assert.equal(combinedPracticeBand(entries),null);
});
test("legacy records preserve scores but cannot imply unseen submission", () => {
  const prior = attempt("writing",29);
  delete prior.reportStatus;
  const progress: ProgressState = {completed:{"speaking_30":true},attempts:{"writing_29":prior,"reading-27":{...attempt("reading",27),reportStatus:undefined}}};
  assert.equal(reportEntry(progress,"writing",29).status,"saved");
  assert.equal(reportEntry(progress,"reading",27).status,"submitted");
  assert.equal(reportEntry(progress,"speaking",30).status,"saved");
  assert.equal(reportEntry(progress,"reading",28).status,"not-started");
});
test("only four submitted scored skills produce a combined estimate, with correct rounding", () => {
  const progress: ProgressState = {completed:{},attempts:{"listening-28":attempt("listening",28,"7"),"reading-27":attempt("reading",27,"6.5"),"writing-29":attempt("writing",29,"6"),"speaking-30":attempt("speaking",30,"7.5")}};
  assert.equal(combinedPracticeBand(fullReport(progress,mock)),7);
  progress.attempts["speaking-30"].reportStatus = "in-progress";
  assert.equal(combinedPracticeBand(fullReport(progress,mock)),null);
  progress.attempts["speaking-30"].reportStatus = "submitted";
  progress.attempts["speaking-30"].band = "9.9";
  assert.equal(combinedPracticeBand(fullReport(progress,mock)),null);
});
