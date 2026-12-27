import legacyCatalogue from "./legacy-catalogue.json";
import expansionCatalogue from "./expansion/catalogue.json";
import type { IeltsCatalogue, IeltsDatabase, IeltsMock } from "../types/ielts";

type CatalogueEntry = { [K in keyof IeltsCatalogue]: IeltsCatalogue[K][number] };
const legacy = legacyCatalogue as IeltsCatalogue;
const expansion = expansionCatalogue as CatalogueEntry[];
const legacyIds = new Set(legacy.reading.map(test => test.id));

// The initial dashboard loads compact catalogue metadata only. The unchanged
// legacy question banks and each expansion mock load when a learner opens a test.
const loaders = import.meta.glob<IeltsMock>("./expansion/mock-*.json", { import: "default" });

export const ieltsDatabase: IeltsCatalogue = {
  reading: [...legacy.reading, ...expansion.map(mock => mock.reading)],
  listening: [...legacy.listening, ...expansion.map(mock => mock.listening)],
  writing: [...legacy.writing, ...expansion.map(mock => mock.writing)],
  speaking: [...legacy.speaking, ...expansion.map(mock => mock.speaking)],
};

export async function loadIeltsMock(id: number): Promise<IeltsMock> {
  if (!Number.isSafeInteger(id) || id < 1) throw new Error("Invalid practice test ID.");
  if (legacyIds.has(id)) {
    // Parallel imports avoid an extra network round trip. Vite preserves
    // these assets in the offline manifest, and caches successful imports.
    const [{ readingTests }, { default: data }] = await Promise.all([
      import("./readingTestsData"),
      import("./ieltsData.json"),
    ]);
    const sectionData = data as unknown as IeltsDatabase;
    const reading = readingTests.find(t => t.id === id);
    const listening = sectionData.listening.find(t => t.id === id);
    const writing = sectionData.writing.find(t => t.id === id);
    const speaking = sectionData.speaking.find(t => t.id === id);
    if (!reading || !listening || !writing || !speaking) throw new Error("This practice test is incomplete.");
    return { reading, listening, writing, speaking };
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
