# Monthly update checklist

Do this on the 1st. Five steps.

1. **Write down last month's numbers** in [numbers.md](numbers.md). Vercel deletes them after a month.
2. **Open the "Broken perk links" issue** on GitHub. It lists dead links, pages to check by hand, perks not checked in 35 days, programs about to reopen and offers ending soon.
3. **Ask Claude Code to do the check.** Paste this:

   > Do the monthly check: open the official page of every perk in the "Broken perk links" issue and of the `npm run spot-check:pick` sample, plus every item under "This month" in docs/monthly-update-checklist.md. Fix what changed, set lastVerified only on pages you opened, update src/data/es.ts to match, run lint, typecheck, validate, test and build, and push a branch. Do not push to main.

4. **Read your suggestions** and problem reports (`SUGGEST_FORM_URL` in `src/lib/config.ts`, or the site's email). A report counts only if an official page confirms it.
5. **Look at the change and merge it.** Merging into `main` publishes the site.

## This month

- January: NYC Free Tax Prep and campus VITA sites open. Winter pantry hours.
- When a page names a new term: food pantry and counseling hours.
- Any time: Career Launch and Spring Forward application windows. A closed perk stays closed until a person checks its page and removes `closed` and `reopens`.
- Every `remind` date that passed: move it forward or remove it.
- Every `price` and `valueUsd`: open its `priceSource`.

Pages that refuse automated visits are listed in [needs-check.md](needs-check.md): open those in your own browser.

The list of unverified candidates (perks not added because no official page confirmed them) lives in a private file outside this repo.
