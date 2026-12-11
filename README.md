# roamr-website

Marketing landing site for Roamr. Next.js 16 App Router, Tailwind 4,
Framer Motion, lucide-react. Dark theme mirroring the mobile app.

## Local dev

```bash
cd ~/roamr-website
npm run dev
```

Opens on http://localhost:3000.

## Sections

- **Hero** — headline, subheadline, CTAs, CSS phone mockup
- **Features** — 6 feature cards (swipe, chat, community, jobs, stories, meet locals)
- **HowItWorks** — 3 steps to first hangout
- **Testimonials** — placeholder quotes, note that real ones are coming
- **FAQ** — 5 questions with expand/collapse
- **Footer** — legal links, company name, support email

## Legal pages

`/terms` and `/privacy` are Next.js redirects to the Notion pages linked
from the mobile app (`src/lib/legal.ts`). Editing the terms happens in
Notion; this site inherits automatically.

## Deploy to Vercel

```bash
cd ~/roamr-website
npx vercel                # first time — pick "roamr-website" as project name
npx vercel --prod         # promote to production
```

## Not this site

This is **separate** from `~/roamr-landing/`, which is the static
deep-link redirect at `roamr-share.vercel.app` used when users share topic
or job links from the app. Two purposes, two Vercel projects.

## Roadmap

- Replace CSS phone mockup in Hero with a real screenshot once the app
  UI is stable.
- Replace placeholder testimonials with real user quotes (with consent).
- Update the Google Play link once the store listing is live — the current
  href already points at the expected package id.
- Add an App Store link once TestFlight / production iOS ships.
