# Vocabino

Vocabino is an IELTS Academic preparation platform with focused practice for Reading, Listening, Writing and Speaking, alongside full mock tests and learning resources.

## Published learning catalogue

The base catalogue contains 20 aligned sets per skill, with original expansion mocks maintained as independent files (currently 23 total):
- 23 Reading practice sets, each with three passages and 40 questions.
- 23 Listening practice sets, each with four parts and 40 questions.
- 23 Writing practice sets with distinct Task 1 visuals and Task 2 prompts.
- 23 Speaking practice sets, each with three interview parts.
- 23 four-skill practice simulations.
- 8 original learning guides with worked examples, vocabulary in context and knowledge checks.

Additional reviewed-format mocks are maintained as separate files in `src/data/expansion/`. Add only aligned, original sets with unique consecutive IDs, regenerate the lightweight catalogue with `node scripts/generate-expansion-catalogue.mjs`, and pass the full quality checks before release. Expansion tests are loaded individually on demand; browse screens are paginated. See `docs/IELTS_PRACTICE_QUALITY.md`.

Practice estimates and automated feedback are educational aids only. They are not official IELTS scores or examiner reports.

## Features

- Section-based IELTS Academic practice.
- Full-length four-skill mock test experiences.
- Writing and Speaking feedback, with AI-assisted analysis when the configured provider is available.
- Progress tracking in the browser.
- Study guides and links to publicly available video learning resources.
- A local practice summary. It is not an IELTS Test Report Form or a credential, and Vocabino does not provide official result verification.

## Technology

- React and TypeScript
- Vite
- Tailwind CSS
- Express
- Optional Groq-powered writing and speaking analysis

## Requirements

- Node.js 22 or later
- npm

## Local development

```bash
npm install
npm run dev
```

The local server starts the Vite application and API. Set the `GROQ` environment variable in your local environment to enable AI-assisted analysis. Never commit API keys or place them in client-side code.

## Quality checks

```bash
npm run lint
npm test
npm run test:data
npm run build
```

Or run the combined checks:

```bash
npm run check
```

## Production

The production build is generated with `npm run build` and served with `npm start`. The Express health endpoint is available at `/api/health`.

## Advertising

Google AdSense is configured for the site. Its loader is requested only when the Promotions page is opened and a real approved ad-unit slot ID has been configured. Ads remain disabled by default and must stay separate from active test-taking screens. Do not add pop-under scripts or deceptive ad placements.

## Publisher information

Public pages are available at `/about.html`, `/contact.html`, `/editorial-policy.html`, `/privacy-policy.html` and `/terms.html`. Four skill-specific study guides are also published under `/ielts-*-guide.html`.

## Important note

Vocabino is an independent IELTS preparation resource. It is not affiliated with, endorsed by, or an official test centre of IELTS, the British Council, IDP or Cambridge University Press & Assessment. Practice scores and automated feedback are estimates and do not replace an official IELTS result.

