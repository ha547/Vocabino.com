import data from "./ieltsData.json";
import expansionCatalogue from "./expansion/catalogue.json";
import type { IeltsCatalogue, IeltsDatabase, IeltsMock } from "../types/ielts";
import { readingTests } from "./readingTestsData";

const sectionData = data as unknown as IeltsDatabase;
const legacy: IeltsDatabase = {
  reading: readingTests,
  listening: sectionData.listening,
  writing: sectionData.writing,
  speaking: sectionData.speaking,
};
type CatalogueEntry = { [K in keyof IeltsCatalogue]: IeltsCatalogue[K][number] };
const expansion = expansionCatalogue as CatalogueEntry[];
const metadata = <T extends { id: number; title: string }>(test: T) => ({ id: test.id, title: test.title });

// Only the existing legacy bank and compact expansion metadata are eager.
// Each additional full mock is emitted as an independent on-demand Vite chunk.
const loaders = import.meta.glob<IeltsMock>("./expansion/mock-*.json", { import: "default" });

export const ieltsDatabase: IeltsCatalogue = {
  reading: [...legacy.reading.map(metadata), ...expansion.map(mock => mock.reading)],
  listening: [...legacy.listening.map(metadata), ...expansion.map(mock => mock.listening)],
  writing: [...legacy.writing.map(t => ({ ...metadata(t), task1_type: t.task1_type })), ...expansion.map(mock => mock.writing)],
  speaking: [...legacy.speaking.map(metadata), ...expansion.map(mock => mock.speaking)],
};

export async function loadIeltsMock(id: number): Promise<IeltsMock> {
  if (!Number.isSafeInteger(id) || id < 1) throw new Error("Invalid practice test ID.");
  const legacyReading = legacy.reading.find(t => t.id === id);
  if (legacyReading) {
    const listening = legacy.listening.find(t => t.id === id);
    const writing = legacy.writing.find(t => t.id === id);
    const speaking = legacy.speaking.find(t => t.id === id);
    if (!listening || !writing || !speaking) throw new Error("This practice test is incomplete.");
    return { reading: legacyReading, listening, writing, speaking };
  }
  const loader = loaders[`./expansion/mock-${String(id).padStart(4, "0")}.json`];
  if (!loader) throw new Error("This practice test is not in the published catalogue.");
  const mock = await loader();
  if (mock.reading?.id !== id || mock.listening?.id !== id || mock.writing?.id !== id || mock.speaking?.id !== id) {
    throw new Error("A mismatched practice test was received.");
  }
  return mock;
}

export function singleMockDatabase(mock: IeltsMock): IeltsDatabase {
  return { reading: [mock.reading], listening: [mock.listening], writing: [mock.writing], speaking: [mock.speaking] };
}
