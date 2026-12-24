import data from "./ieltsData.json";
import { IeltsDatabase } from "../types/ielts";
import { readingTests } from "./readingTestsData";

// The curated Reading bank is maintained separately. Only import the other
// section arrays here so the obsolete JSON Reading bank is tree-shaken.
export const ieltsDatabase: IeltsDatabase = {
  reading: readingTests,
  listening: data.listening,
  writing: data.writing,
  speaking: data.speaking,
};
