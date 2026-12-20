# Mento

Lead-generation website and private admin dashboard for Mento, an academic tutoring and learning-support agency in Sri Lanka serving Sri Lankan students in Australia.

Next.js (App Router, JavaScript), Tailwind CSS, Supabase (PostgreSQL and Auth).

## Run it locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The public pages work without Supabase. The form and `/admin` need the steps in [docs/setup.md](docs/setup.md).

## Where things are

| To change | Edit |
|---|---|
| Price, session duration, inclusions, menu | `src/config/site.js` |
| Contact details and social links | Environment variables (`.env.example`) |
| Services and the five steps | `src/content/services.js` |
| FAQs | `src/content/faqs.js` |
| Tutor profiles | `src/content/tutors.js` |
| Articles | `src/content/articles/*.md` |
| Campaign pages (`/start/...`) | `src/content/campaigns.js` |
| Colours and type | `src/app/globals.css` |
| Database and access rules | `supabase/migrations/` |

The original Stitch export is in `design/stitch/` and is not used by the site at run time.

## Checks

```bash
npm run lint
npm test          # attribution, validation, CSV
npm run test:db   # database access rules, needs PostgreSQL 14+ installed
```

`node tests/local-backend.mjs` starts a temporary stand-in for Supabase, for trying the form and dashboard without an account. It is for local testing only.

## Documents

- [Setup and deployment](docs/setup.md)
- [Launch checklist](docs/launch-checklist.md)
- [Business details still needed](docs/business-content.md)
- [SEO plan](docs/seo-plan.md)
- [Marketing plan](docs/marketing-plan.md)
- [Phase 1 research](docs/phase-1-research.md)
