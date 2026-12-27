import { readFile, writeFile } from "node:fs/promises";
const source = await readFile("src/data/readingTestsData.ts", "utf8");
const start = source.indexOf("= [", source.indexOf("export const readingTests")) + 2;
const end = source.lastIndexOf("];");
if (start < 2 || end <= start) throw new Error("Cannot locate the legacy Reading data.");
const reading = JSON.parse(source.slice(start, end + 1));
const database = JSON.parse(await readFile("src/data/ieltsData.json", "utf8"));
const meta = ({ id, title }) => ({ id, title });
const catalogue = {
  reading: reading.map(meta),
  listening: database.listening.map(meta),
  writing: database.writing.map(item => ({ ...meta(item), task1_type: item.task1_type })),
  speaking: database.speaking.map(meta),
};
await writeFile("src/data/legacy-catalogue.json", JSON.stringify(catalogue, null, 2) + "\n");
console.log("Generated compact catalogue for", reading.length, "legacy mock tests.");
