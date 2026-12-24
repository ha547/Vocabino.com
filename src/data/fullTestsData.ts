import { FullIeltsTest } from "../types/ielts";
import { ieltsDatabase } from "./ieltsData";

/**
 * Build full mocks by matching the exact numeric test ID across all four skills.
 * This prevents a full mock from accidentally combining different module numbers.
 */
const sectionIds = {
  reading: new Set(ieltsDatabase.reading.map(test => test.id)),
  listening: new Set(ieltsDatabase.listening.map(test => test.id)),
  writing: new Set(ieltsDatabase.writing.map(test => test.id)),
  speaking: new Set(ieltsDatabase.speaking.map(test => test.id)),
};

const allIds = [...new Set([
  ...ieltsDatabase.reading.map(test => test.id),
  ...ieltsDatabase.listening.map(test => test.id),
  ...ieltsDatabase.writing.map(test => test.id),
  ...ieltsDatabase.speaking.map(test => test.id),
])].sort((a, b) => a - b);

const missingPairs = allIds.flatMap(id => (
  (Object.keys(sectionIds) as Array<keyof typeof sectionIds>)
    .filter(section => !sectionIds[section].has(id))
    .map(section => `Full Mock Test ${id}: missing ${section} test ${id}`)
));

if (missingPairs.length > 0) {
  throw new Error(`Cannot assemble full mock tests. ${missingPairs.join("; ")}`);
}

export const fullIeltsTests: FullIeltsTest[] = allIds.map(id => {
  const reading = ieltsDatabase.reading.find(test => test.id === id)!;
  const listening = ieltsDatabase.listening.find(test => test.id === id)!;
  const writing = ieltsDatabase.writing.find(test => test.id === id)!;
  const speaking = ieltsDatabase.speaking.find(test => test.id === id)!;

  return {
    id,
    title: `Full Mock Test ${String(id).padStart(2, "0")}`,
    subTitle: `Reading ${reading.id} • Listening ${listening.id} • Writing ${writing.id} • Speaking ${speaking.id}`,
    readingId: reading.id,
    listeningId: listening.id,
    writingId: writing.id,
    speakingId: speaking.id,
    difficulty: "Advanced Academic Practice",
    estimatedTime: "2 hrs 45 mins",
  };
});
