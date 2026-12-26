import data from "./ieltsData.json";
import { IeltsDatabase } from "../types/ielts";
import { readingTests } from "./readingTestsData";

type ExpansionMock = {
  [K in keyof IeltsDatabase]: IeltsDatabase[K][number];
};
const sectionData = data as unknown as IeltsDatabase;
// One file per original, reviewed, four-skill expansion mock.
// The validation script discovers the same files and enforces aligned IDs.
const expansion = Object.values(
  import.meta.glob<ExpansionMock>("./expansion/mock-*.json", { eager: true, import: "default" })
).sort((a, b) => a.reading.id - b.reading.id);

export const ieltsDatabase: IeltsDatabase = {
  reading: [...readingTests, ...expansion.map(mock => mock.reading)],
  listening: [...sectionData.listening, ...expansion.map(mock => mock.listening)],
  writing: [...sectionData.writing, ...expansion.map(mock => mock.writing)],
  speaking: [...sectionData.speaking, ...expansion.map(mock => mock.speaking)],
};
