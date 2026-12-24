# Vocabino

Vocabino is an IELTS Academic preparation platform with focused practice for Reading, Listening, Writing and Speaking, alongside full mock tests and learning resources.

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

Google AdSense is the configured advertising provider. Ad placements should remain separate from active test-taking screens. Do not add pop-under scripts or third-party advertising code without an explicit product decision.

## Important note

Vocabino is an independent IELTS preparation resource. It is not affiliated with, endorsed by, or an official test centre of IELTS, the British Council, IDP or Cambridge University Press & Assessment. Practice scores and automated feedback are estimates and do not replace an official IELTS result.
