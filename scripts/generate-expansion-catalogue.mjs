import { readFile, readdir, writeFile } from "node:fs/promises";

const directory = "src/data/expansion";
const names = (await readdir(directory)).filter(name => /^mock-\d{4,}\.json$/.test(name)).sort();
const metadata = ({ id, title }) => ({ id, title });
const catalogue = [];
for (const name of names) {
  const mock = JSON.parse(await readFile(`${directory}/${name}`, "utf8"));
  catalogue.push({
    reading: metadata(mock.reading),
    listening: metadata(mock.listening),
    writing: { ...metadata(mock.writing), task1_type: mock.writing.task1_type },
    speaking: metadata(mock.speaking)
  });
}
catalogue.sort((a, b) => a.reading.id - b.reading.id);
await writeFile(`${directory}/catalogue.json`, JSON.stringify(catalogue, null, 2) + "\n");
console.log(`Indexed ${catalogue.length} original expansion mocks.`);
