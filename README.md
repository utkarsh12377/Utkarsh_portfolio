# Utkarsh Vats — Portfolio

A dark, editorial/brutalist personal site built with Next.js (Pages Router) and Tailwind v4.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Add your photo

Drop a square-ish portrait at `public/avatar.jpg`. The hero picks it up automatically and
applies the duotone treatment; if the file is missing it falls back to
`public/avatar-placeholder.svg` without breaking the layout.

## Edit the content

Everything readable lives in [`lib/data.js`](lib/data.js) — profile, stats, stack groups,
featured projects, experience timeline, certifications and the nav. No copy is hard-coded in
components, so changing a job title or adding a project is a one-line edit there.

Projects are rendered from the curated `featuredProjects` list and then **enriched** at runtime
with live GitHub data (stars, language, last push). If the GitHub API is rate-limited or
offline, the curated list still renders — the page never shows an empty state.

## Certificates

Certificate cards open in a lightbox. Drop the actual files into `public/certs/` using the
filenames listed in `lib/data.js` (see [`public/certs/README.md`](public/certs/README.md)) and
they render inline — PDFs in a frame, images full-bleed. Files that aren't there yet show a
tidy "not attached" panel rather than an empty frame, so the page is never broken while you
collect them.

## Contact form — where messages go

Submissions hit `pages/api/contact.js`, which writes to **two** sinks:

1. **`data/messages.json`** — a local inbox, readable at **`/messages`**. Open by default in
   development. It's gitignored.
2. **Email** — via SMTP, when configured. This is the sink that survives production, because
   Vercel gives every request a fresh read-only filesystem, so the JSON file resets on deploy.

Copy `.env.local.example` to `.env.local` and fill in:

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=utkarshvats4108@gmail.com
SMTP_PASS=your-16-char-app-password
```

For Gmail, turn on 2FA and generate an **App Password** at
[myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords) — your normal
password won't authenticate. Add the same variables in Vercel → Project → Settings →
Environment Variables when you deploy.

Without SMTP the form still succeeds and stores locally, so it's safe to demo offline.

To read `/messages` on a live deploy, set `MESSAGES_TOKEN` and visit
`/messages?token=<value>`; without it the page 404s in production so submissions never leak.

## Design system

Tokens live at the top of [`styles/globals.css`](styles/globals.css):
near-black `--ink`, bone text, acid-yellow `--acid` accent, Anton for display type,
Space Grotesk for body, JetBrains Mono for labels.

## Deploy

Push to GitHub and import the repo on Vercel. Zero config needed.
