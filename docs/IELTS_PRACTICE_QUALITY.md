# IELTS Practice Content Quality Notes

## Catalogue and phased expansion

The existing 20 aligned mocks are preserved. Mock 21 adds:
- Three newly written Reading passages (approximately 2,000 words) and 40 questions.
- Four newly written Listening scripts (approximately 2,200 words), including conversations and monologues, with 40 questions.
- Two Academic Writing tasks including an internally consistent, explicitly fictional data table.
- Three Speaking interview parts (four warm-up questions, a cue card and four discussion questions).
- An evidence excerpt and explanation for every objective question.

All four sections share the same ID, so each mock appears in the skill libraries and in the full simulation catalogue. The expansion target is 3,000 full mocks, not 3,000 variations of a small pool.

## New mock intake

1. Author each mock independently. Do not use synonym replacement, number swaps or recycled passages to inflate the catalogue.
2. Place one file in `src/data/expansion/mock-NNNN.json` per new four-skill mock. IDs must be consecutive after 20 and match the filename and all four skills.
3. Use the existing `IeltsDatabase` interfaces. Reading uses 14, 14 and 12 questions per passage to match the current runner; Listening uses 10 questions per part.
4. Include an explanation and evidence excerpt from the relevant passage/script for every objective item. A NOT GIVEN item should cite the closest relevant context and explain the missing information.
5. Verify full question types, correct keys, distractors, word limits, chart labels/units, numerical consistency, prompt clarity, and listening sequence and pacing. Use the app's native supported item types.
6. Run `npm run test:data` to check aligned IDs, required sections, exact normalised duplicate prompts/passages/scripts, extensive five-word lexical overlap in new passages/scripts, word counts, visual structure and evidence anchors. Run `npm run check` for type checks, scoring tests and production build.
7. Review every item editorially. An automated pass cannot certify ambiguity-free questions, factual accuracy, difficulty equivalence, semantic originality or naturalness of speech. Do not make official or superiority claims about the bank.
8. Publish in small verified batches. Before the catalogue becomes large, replace eager inclusion of expansion content with indexed on-demand delivery, paginate the browse screens, and test mobile performance and offline behaviour.

Listening scripts are independent practice scenarios. They are not official IELTS recordings; browser text-to-speech voice quality depends on the visitor's device and installed voices. Reading/listening band conversions and automated writing/speaking feedback are practice estimates, not official IELTS scores.

## Advertising and affiliation

The global AdSense loader is not present in the test runner. The dedicated Promotions page is the only place where an advertising loader may be enabled; it remains inactive until a valid ad-slot ID is configured. These are independent IELTS-style resources. Vocabino is not IELTS, IDP, the British Council or Cambridge, and its practice reports are not official IELTS Test Report Forms.

