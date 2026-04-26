# StudyMind Web

StudyMind Web is the browser-based frontend for the StudyMind learning platform. It includes AI-assisted tools for summarizing notes, generating flashcards, creating quizzes, building study plans, and showing exam tips.

This project is the Hostinger deployment target. It builds to static files, while Supabase remains the backend for AI features and data access.

## Tech stack

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Supabase Edge Functions

## Features

- Notes summarizer
- Flashcard generator
- Quiz generator
- Study plan generator
- Exam tips
- Contact page
- APK download link for the Android app

## Environment variables

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

Required variables:

- `VITE_SUPABASE_PROJECT_ID`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_SUPABASE_URL`

Optional variable:

- `VITE_ANDROID_APP_URL` to point the landing page download button to a hosted APK

These values are used at build time for local development and production builds. They are not uploaded to Hostinger as a server runtime config.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

For Hostinger-specific deployment builds, you can also use:

```bash
npm run build:hostinger
```

The build output is generated in `dist/`.

## Hostinger deployment

Hostinger Business hosting can serve this app as a static site from the domain root.

1. Run `npm run build:hostinger`
2. Open the generated `dist/` folder
3. Upload the contents of `dist/` into Hostinger `public_html`
4. Keep the generated `.htaccess` file in `public_html` so direct links like `/about` and `/contact` resolve to `index.html`

The uploaded artifact set should include:

- `index.html`
- `assets/`
- `manifest.json`
- favicon and icon files
- `downloads/studykro.apk`
- `.htaccess`

## GitHub upload checklist

- Keep `.env` local only
- Commit `.env.example` instead of secrets
- Make sure your Supabase Edge Functions are deployed
- Update `VITE_ANDROID_APP_URL` when the APK is published
- Upload only the contents of `dist/` to Hostinger, not the source project
