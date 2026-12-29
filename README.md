# Already Yours

[![CI](https://github.com/ettubayron-prog/already-yours/actions/workflows/ci.yml/badge.svg)](https://github.com/ettubayron-prog/already-yours/actions/workflows/ci.yml)

A mobile-first site that lists the free perks CUNY students can get (software, transit, museums, health, food, money help and more), with a college picker, search and "What do you need?" buttons, so students do not have to dig through dozens of college pages. Everything is in English and in Spanish (under `/es`).

Accuracy rule: a perk is listed only if an official page confirms it. Every entry links to that page and shows the day it was last checked. If no official page confirms a perk, it stays off the site.

Formerly called CUNY Perks. This site is not affiliated with CUNY and uses no CUNY logos. "CUNY" only describes who the perks are for; keep it out of the site's name.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start   # the built site, as deployed
npm run lint
npm run typecheck
npm run validate   # perk data; also runs before every build
npm test        # unit tests
npm run check-links   # open every sourceUrl and report dead ones
```

## How the pages work

- Every perk is drawn as a ticket (`PerkCard`): name, value and condition on the body, the "Got it?" box on the stub.
- `src/lib/needs.ts` holds the need buttons, the group order (food and money first, museums last), the five first picks and which claims stay quiet.
- A group of 6 or fewer tickets is shown whole; a longer one shows 4. The rest are in the HTML but hidden, so search engines still see the links.
- Motion is CSS plus React `ViewTransition`, under 300ms, and off with `prefers-reduced-motion`.
- Search (`src/lib/search.ts`) understands Spanish, slang and typos. `src/lib/search-queries.ts` lists what students type and which perk must be in the first three results; a test runs them all.
- The search, need and college are kept in the address (`src/lib/url.ts`), so refresh, back and a shared link show the same list.
- `public/sw.js` keeps the home pages and visited pages readable offline. Rename its `CACHE` to empty every phone's saved copy.
- "Got it?" marks and the college stay in `localStorage`. Read and write them only through `src/lib/personal.ts`.
- `node scripts/icons.mjs` redraws the app icons.

## Spanish

The English sentence is the key: `t("Send to a friend")` looks it up in `src/data/es.ts` and falls back to English. Each page is one component in `src/components/pages/`, used by both `src/app/` and `src/app/es/`. `scripts/lang.mjs` runs after the build and marks the Spanish pages `lang="es"`. A test fails when a shown sentence has no Spanish, or when a number, price, date, time, email or link differs. [docs/spanish-review.md](docs/spanish-review.md) lists the sentences to check.

## Analytics

Vercel Web Analytics, free plan: page views only, no cookies. [docs/metrics.md](docs/metrics.md) says what each number means and how to stop counting your own visits.

## Dates

Every date is read as a New York day. Nothing on the site needs a deploy when a date passes:

- `expires`: the perk leaves every list the day after, and its page says it ended.
- `freeUntil`: "Free if you apply by" disappears after that day.
- Deadlines and "Remind me" buttons disappear after their day.
- `reopens`: from that day a closed perk says "Set to open ... Check first." Only a person removes `closed`.
- The winter notice names only closures still to come and ends after Jan 28.

To see the site on another day, build with a fake clock:

```bash
FAKE_NOW=2027-02-02T12:00:00-05:00 NODE_OPTIONS="--require $PWD/scripts/fake-date.cjs" npm run build
```

## Weekly link check

`.github/workflows/links.yml` runs every Monday. A 404, 410 or unknown domain opens (or updates) one issue called "Broken perk links". 403s and timeouts are listed as "check by hand", because some CUNY sites block bots. The same issue lists perks whose `lastVerified` is more than 35 days old, closed perks within a week of `reopens`, and offers or deadlines that ended or end within 14 days.

## Add a perk

Perks live in `src/data/perks.ts`, and their Spanish in `src/data/es.ts` (the tests list any sentence that is missing). Each entry has 13 required fields:

| Field | Notes |
| --- | --- |
| `id` | Lowercase letters, digits and single hyphens. Must be unique. |
| `name` | Short name. |
| `category` | One of the categories in `src/lib/types.ts`. |
| `colleges` | `"all"` or a list of college ids from `src/data/colleges.ts`. |
| `cost` | `"free"`, `"discount"`, `"paid"` (paid internship), `"grant"` (money you apply for) or `"unlisted"` (no price claim). Pay-what-you-wish counts as a discount. |
| `blurb` | Short description on the perk page, 6 words max. Searched too. |
| `value` | Big text on the card ("Free", "$20/hr"), 16 characters max, only from the source. |
| `emoji` | One per perk, never repeated. |
| `summary` | What the student gets, one line. |
| `howToClaim` | List of short steps, taken from the official page. |
| `sourceUrl` | The official page. Must start with `https://`. |
| `addedOn` | `YYYY-MM-DD`, the day the perk entered the list. Drives the "New" badge for 30 days. |
| `lastVerified` | `YYYY-MM-DD`, the day you opened the page. |

And these optional fields:

- `hours`: opening or pickup hours. Keep them out of `howToClaim`.
- `price` and `priceSource`: the normal public price, struck through on the perk page, and the page that states it.
- `valueUsd`: dollar figure exactly as the source states it (needs `priceSource`); feeds the "Savings" line.
- `period`: `year`, `month` or `once`, required with `valueUsd`. Monthly is counted x12 per year; one-time is shown apart.
- `limited`: `true` when only some students qualify (age, income, returning adults); it sorts after the rest.
- `remind`: `YYYY-MM-DD` to check back, only when the page names a month or season. Adds a "Remind me" button.
- `keywords`: comma-separated words a student might type ("metrocard, omny").
- `closed`: `true` while a program is closed or reopening; it moves to "Coming back soon".
- `anyCuny`: `true` when a campus perk is open to any CUNY student, so the college filter keeps it.
- `replaces`: id of a general perk to hide when this college is selected (campus counseling).
- `tag`: the one short condition shown on the card ("BMCC only", "Full-time only").
- `eligibility`: list of every condition the page states (full-time only, NYC residents, limited spots), one bullet each. Leave it out if the page states none.
- `expires`: `YYYY-MM-DD`, only when the page states an end date.
- `openToAll`: `true` for city or museum offers that CUNY does not provide.
- `reopens`: `YYYY-MM-DD` the page gives for a closed perk.
- `freeUntil`: `YYYY-MM-DD`, last day the page says an `unlisted` perk is free.
- `gets`, `keep`, `ends`: what you receive, what you must do to keep it, and what ends it or costs you. Money, loans and programs need `gets` plus `keep` or `nothingToKeep`.
- `atCollege`: rules that differ by college. `moreSources`: other official pages the text comes from.
- `phone`, `pantry`, `winterNote`, `top` (first in its group), `also` (other groups it appears in).

Example:

```ts
{
  id: "example-museum-pass",
  name: "Example museum free entry",
  category: "Museums & culture",
  colleges: ["bmcc"],
  cost: "free",
  blurb: "Free museum entry",
  value: "Free",
  emoji: "🏺",
  tag: "BMCC only",
  eligibility: ["Valid BMCC ID", "2 visits per term"],
  expires: "2027-05-31",
  summary: "Free entry to the museum for BMCC students.",
  howToClaim: ["Show your BMCC ID at the front desk"],
  sourceUrl: "https://example.org/students",
  addedOn: "2026-12-18",
  lastVerified: "2026-12-18",
}
```

Rules:

- Set `colleges` to `"all"` only when the official page says the perk is CUNY-wide. If it is confirmed for some colleges only, list just those.
- Claim steps must come from the page. Never guess them.
- If the page is vague about who is eligible or which colleges, do not add the perk.
- If you rename an `id`, add the `/perks/` and `/go/` redirects to `vercel.json` and the old id to `RENAMED` in `src/lib/personal.ts`, so students keep their mark.

## Press screenshots

`.github/workflows/screenshots.yml` takes two screenshots of the live site once a day (or from the Actions tab) and commits them to `public/press/` when they change. It runs on Linux with the Inter font (macOS runners were slow to start and sometimes never did) and gives up after 5 minutes. Run on another branch, it only attaches the pictures to the run. Run `git pull` before you push. Pushing `main` deploys to Vercel, so they show a new version on the next run after that.

## SUGGEST_FORM_URL and PORTFOLIO_URL

Both are in `src/lib/config.ts`.

- `SUGGEST_FORM_URL`: the Google Form. While it is empty, "Suggest a perk" and "Report a problem" open an email to `CONTACT_EMAIL`.
- `CONTACT_EMAIL`: a public address used only for this site. With no form and no email, both buttons are hidden.
- `PORTFOLIO_URL`: the portfolio link in the footer. It must be a real `https://` URL, or `npm run validate` and `npm run build` fail on purpose.

## What `npm run validate` checks

It runs before every build (`prebuild`) and exits with an error if any perk has:

- a duplicate `id`, or an `id` that is not lowercase letters, digits and single hyphens
- an empty `name`, `summary` or `howToClaim`, or a `blurb` over 6 words
- an unknown `category`
- an unknown college id in `colleges`
- an empty `eligibility` or `tag`
- a `sourceUrl` that does not start with `https://`
- a `lastVerified` that is not a valid `YYYY-MM-DD` date
- an `expires` that is not a valid date
- a missing or repeated `emoji`, or a `value` over 16 characters
- broken optional fields (the full list is in `src/lib/validate.ts`)

A date that has passed never fails the build. See "Dates" below.

It also fails if `PORTFOLIO_URL` is not an `https://` URL.

## Random spot-check

Before a deploy, check a random sample against the official pages:

```bash
npm run spot-check:pick
```

This prints a random sample of at least 10 perks (30% of the list) as JSON. Open each `sourceUrl` in a browser and compare it with the entry: what is offered, who is eligible, `eligibility`, `expires`, how to claim, which colleges, and that the page still loads. Never trust a summarizer for this; read the page. Fix or remove anything that does not match.

For the monthly routine, see `docs/monthly-update-checklist.md`.
