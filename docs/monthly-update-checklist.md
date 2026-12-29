# Monthly update checklist

## On the 1st of each month

- [ ] Fill in last month's row in `docs/numbers.md`. The free plan only guarantees one month of data.

## Re-verify the perks

- [ ] Open every `sourceUrl` in a real browser. Confirm the offer, eligibility, claim steps and colleges still match the entry.
- [ ] Update `lastVerified` only for perks you re-read.
- [ ] Fix or remove perks whose page is gone, stale (for example a past semester in the text) or changed.
- [ ] Re-check every `eligibility` note and `expires` date.
- [ ] Open every `priceSource` and confirm `price`, `valueUsd` and `period`.
- [ ] Move each past `remind` date forward, or remove it.
- [ ] Remove perks that expired or expire this month. The site already hides them; the weekly issue lists them.

## Seasonal items

- [ ] NYC Free Tax Prep and campus VITA sites open in January.
- [ ] Career Launch and Spring Forward application windows.
- [ ] Food pantry hours for the current term.
- [ ] Closed perks with a `reopens` date: the weekly issue lists them a week before. Check the official page, then remove `closed` and `reopens` by hand.
- [ ] Food pantry and counseling pages that name a semester.

## Suggestions

- [ ] Read new suggestions and problem reports in the Google Form (`SUGGEST_FORM_URL` in `src/lib/config.ts`). Verify each one on an official page before changing anything.

## Check and ship

- [ ] Run `npm test`.
- [ ] Run `npm run validate`.
- [ ] Run `npm run spot-check:pick` and verify the sample in a browser.
- [ ] Commit and push to `main`. Vercel deploys every push, so there is no separate deploy step.

The list of unverified candidates (perks not added because no official page confirmed them) lives in a private file outside this repo. Ask the owner for it.
