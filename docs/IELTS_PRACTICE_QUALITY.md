# IELTS Practice Content Quality Notes

## Automated structural audit

The data bank currently contains:

- Reading: 20 tests, 3 passages per test, 40 questions per test (60 passages / 800 questions).
- Listening: 20 tests, 4 parts per test, 10 questions per part (800 questions).
- Writing: 20 Task 1 / Task 2 sets with visual prompts.
- Speaking: 20 sets with Parts 1, 2 and 3.

The validator checks section IDs, required fields, question counts, answer-key presence, TRUE/FALSE/NOT GIVEN values, MCQ option indexes and full-mock catalogue size.

Run `npm run test:data` to repeat the structural audit. Run `npm test` for scoring utility tests. Run `npm run check` for the complete local release check.

## Editorial issues that remain

- The current Reading bank contains 14 repeated question prompt texts across different tests. The validator reports these as warnings. They need human rewriting and passage-evidence review; wording changes should not be made automatically because that could invalidate answer keys.
- Reading currently uses MCQ, TRUE/FALSE/NOT GIVEN and completion questions; the `short` type is not represented in this bank. Consider adding other IELTS-style task formats after authoring and reviewing the material.
- Listening prompts use browser text-to-speech. The generated voice depends on the visitor's browser and installed voices; these are practice audio, not official IELTS recordings.
- Reading and Listening band conversions are approximate practice estimates. They are not official IELTS scores.
- Automated structural checks cannot establish factual accuracy, appropriate difficulty, ambiguity-free wording or whether every answer is supported by its passage/audio script. Human academic review is required before describing the bank as examiner-validated or official.

## Advertising isolation

The global AdSense loader has been removed from `index.html`. The dedicated Promotions page is the only location where the advertising loader can be enabled. No ad-slot ID was present in the repository, so the loader remains inactive until a valid slot ID is configured. Test runners do not load advertising code.

## Affiliation

These are independent IELTS-style practice resources; every item must be reviewed for originality, factual accuracy and answer-key support before publication. Vocabino is not presented as IELTS, IDP, British Council or Cambridge, and its practice reports are not official IELTS Test Report Forms.
