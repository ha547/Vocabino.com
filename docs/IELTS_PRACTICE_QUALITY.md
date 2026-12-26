# IELTS Practice Content Quality Notes

## Catalogue and phased expansion

The 20 base mocks retain their IDs. Each new expansion mock is authored independently and includes the following material.
- Three newly written Reading passages (at least 550 words per passage) and 40 questions.
- Four newly written Listening scripts (at least 400 words per part), including conversations and monologues, with 40 questions.
- Two Academic Writing tasks including an internally consistent, explicitly fictional chart or data table.
- Three Speaking interview parts (four warm-up questions, a cue card and four discussion questions).
- An exact evidence excerpt and explanation for every objective question. Completion evidence includes a valid answer variant. Listening evidence follows the sequence of the audio.

All four sections share the same ID, so each mock appears in the skill libraries and in the full simulation catalogue. The expansion target is 3,000 full mocks, not 3,000 variations of a small pool.

## New mock intake

1. Author each mock independently. Do not use synonym replacement, number swaps or recycled passages to inflate the catalogue.
2. Place one file in `src/data/expansion/mock-NNNN.json` per new four-skill mock. IDs must be consecutive after 20 and match the filename and all four skills. Regenerate the metadata using `node scripts/generate-expansion-catalogue.mjs`; the validator rejects stale metadata.
3. Use the existing `IeltsDatabase` interfaces. Reading uses 14, 14 and 12 questions per passage to match the current runner; Listening uses 10 questions per part.
4. Include an explanation and evidence excerpt from the relevant passage/script for every objective item. A NOT GIVEN item should cite the closest relevant context and explain the missing information.
5. Verify full question types, correct keys, distractors, word limits, chart labels/units, numerical consistency, prompt clarity, and listening sequence and pacing. Use the app's native supported item types.
6. Run `npm run test:data` to check aligned IDs, required sections, exact normalised duplicate prompts/passages/scripts, extensive five-word lexical overlap in new passages/scripts (deterministic sampled candidate screening followed by exact overlap measurement), word counts, visual structure, completion keys in evidence excerpts and listening evidence order. Speaking Part 2 cards are also compared for repeated four-word phrases after removing common instructions. Eight or more shared phrases covering at least half the smaller set trigger review. Run `npm run check` for type checks, scoring tests and production build.
7. Review every item editorially. An automated pass cannot certify ambiguity-free questions, factual accuracy, difficulty equivalence, semantic originality or naturalness of speech. Do not make official or superiority claims about the bank.
8. Publish in small verified batches. Expansion content loads on demand from individual build chunks, and browse screens paginate 24 items at a time. Offline packs use bounded concurrent downloads with an inactivity timeout; downloading thousands of mocks will still consume storage and bandwidth. Load-test the catalogue at its production target and test mobile/offline behaviour before claiming large-scale performance.

Listening scripts are independent practice scenarios. They are not official IELTS recordings; browser text-to-speech voice quality depends on the visitor's device and installed voices. Reading/listening band conversions and automated writing/speaking feedback are practice estimates, not official IELTS scores.

## Advertising and affiliation

The global AdSense loader is not present in the test runner. The dedicated Promotions page is the only place where an advertising loader may be enabled; it remains inactive until a valid ad-slot ID is configured. These are independent IELTS-style resources. Vocabino is not IELTS, IDP, the British Council or Cambridge, and its practice reports are not official IELTS Test Report Forms.

