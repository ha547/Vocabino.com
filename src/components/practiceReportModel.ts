import type { FullIeltsTest, TestSection, UserTestAttempt } from "../types/ielts";
import type { ProgressState } from "../utils/storage";

export const REPORT_SKILLS = ["listening", "reading", "writing", "speaking"] as const;
export type ReportScope = { kind: "full"; id: number } | { kind: "skill"; section: TestSection; id: number };
export type ReportStatus = "not-started" | "saved" | "in-progress" | "submitted";

export function exactAttempt(progress: ProgressState, section: TestSection, id: number): UserTestAttempt | undefined {
  for (const key of [`${section}-${id}`, `${section}_${id}`]) {
    const item = progress.attempts[key];
    if (item?.section === section && item.testId === id) return item;
  }
}

export function reportBand(attempt?: UserTestAttempt): number | null {
  if (typeof attempt?.band !== "string" || !attempt.band.trim()) return null;
  const band = Number(attempt.band);
  return Number.isFinite(band) && band >= 0 && band <= 9 && Number.isInteger(band * 2) ? band : null;
}

export function reportEntry(progress: ProgressState, section: TestSection, id: number) {
  const attempt = exactAttempt(progress, section, id);
  const flag = progress.completed[`${section}-${id}`] || progress.completed[`${section}_${id}`];
  const objective = section === "reading" || section === "listening";
  const status: ReportStatus = attempt?.reportStatus === "submitted" ? "submitted"
    : attempt?.reportStatus === "in-progress" ? "in-progress"
    : objective && attempt?.answers && typeof attempt.answers === "object" ? "submitted"
    : attempt || flag ? "saved" : "not-started";
  const raw = attempt?.score;
  const score = objective && typeof raw === "number" && Number.isInteger(raw) && raw >= 0 && raw <= 40 ? raw : null;
  return { section, id, attempt, status, band: reportBand(attempt), score };
}

export function fullReport(progress: ProgressState, test: FullIeltsTest) {
  return REPORT_SKILLS.map(section => reportEntry(progress, section, test[`${section}Id`]));
}

export function combinedPracticeBand(entries: ReturnType<typeof fullReport>): number | null {
  // A full estimate must use four submitted, scored skills belonging to this mock.
  if (entries.length !== 4 || new Set(entries.map(e => e.section)).size !== 4 ||
      entries.some(e => e.status !== "submitted" || e.band === null || ((e.section === "reading" || e.section === "listening") && e.score === null))) return null;
  return Math.round(entries.reduce((sum, e) => sum + (e.band ?? 0), 0) / 4 * 2) / 2;
}
