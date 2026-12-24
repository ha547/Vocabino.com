# Vocabino

Vocabino is an IELTS Academic preparation platform with focused practice for Reading, Listening, Writing and Speaking, alongside full mock tests and learning resources.

## Published learning catalogue

The current public catalogue contains:
- 2 curated Academic Reading practice sets (the other draft sets are not published until editorial review is complete).
- 20 Listening practice sets.
- 20 Writing practice sets with distinct Task 1 visuals and Task 2 prompts.
- 20 Speaking practice sets with distinct Part 2 cue cards and 80 distinct Part 3 discussion prompts.
- 2 four-skill practice simulations backed by the published reading sets.
- 8 original learning guides with examples, vocabulary in context and knowledge checks.

Practice estimates and automated feedback are educational aids only. They are not official IELTS scores or examiner reports.

## Features

- Section-based IELTS Academic practice.
- Full-length four-skill mock test experiences.
- Writing and Speaking feedback, with AI-assisted analysis when the configured provider is available.
- Progress tracking in the browser.
- Original IELTS learning guides with worked examples, vocabulary in context and knowledge checks; third-party video learning links.
- Downloadable practice reports and a local record lookup. These are platform-generated learning records, not IELTS Test Report Forms or official results.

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

## Site information and advertising

The public site includes About, Contact, Privacy, Terms and Editorial Policy pages. The AdSense loader is intentionally not loaded globally; configure an approved publisher ad-unit slot in the dedicated Promotions page before serving ads. Keep advertising separate from active test-taking screens.

## Important note

Vocabino is an independent IELTS preparation resource. It is not affiliated with, endorsed by, or an official test centre of IELTS, the British Council, IDP or Cambridge University Press & Assessment. Practice scores and automated feedback are estimates and do not replace an official IELTS result.
