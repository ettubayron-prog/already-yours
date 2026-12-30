@AGENTS.md

## Commands

`npm run lint`, `npm run typecheck`, `npm run validate`, `npm test`, `npm run build`, `npm start` (built site on port 3000). Run the first five before every commit. CI runs lint, test and build.

## Rules that never change

- A perk is on the site only if an official page confirms it. Never guess eligibility, prices, hours or claim steps. Open the page and read it yourself; a summary of it does not count.
- Change `lastVerified` only on a perk whose official page you opened and compared that day.
- Not affiliated with CUNY. No CUNY logos. "CUNY" describes who the perks are for and stays out of the site's name.
- No accounts, no ads, no personal data, no paid services, no database.
- Keep the look (white, black text, gray tickets, one amber accent), the name, the ticket idea and "Got it?".
- Plain words a tired student understands. No marketing filler, no emoji added to copy, no em dashes.
- Everything works with a keyboard, a screen reader and reduced motion.
- Never delete, skip or loosen a test to make it pass. Work on a branch; the owner merges.
- For anything visual, look at real screenshots at 390px and 1280px, before and after.

## Where things live

- Perks `src/data/perks.ts`, Spanish `src/data/es.ts`, deadlines `src/data/deadlines.ts`.
- Pages: `src/components/pages/` (shared), routes in `src/app/` and `src/app/es/`.
- Dates `src/lib/dates.ts` (New York day), search `src/lib/search.ts` + `search-queries.ts`, address `url.ts`, saved marks `personal.ts`, analytics `count.ts`, offline `public/sw.js`.
- `docs/`: decisions, metrics, needs-check, spanish-review, monthly checklist.

## Lessons
- Eligibility labels ("X only") must cite a source: the perk's `sourceUrl` has to state the restriction.
- "Offered at one campus" is not "only for that campus". Set `anyCuny: true` when any CUNY student can use it.
- Do not call a discount or pay-what-you-wish offer "free". Set `cost`.
- A renamed perk id needs redirects for `/perks/` and `/go/` in `vercel.json` (static export ignores Next redirects) and the old id in `RENAMED` (`src/lib/personal.ts`).
- Check for a university-wide license before listing software as one college's perk.
- Closed or reopening programs get `closed: true` and are not counted in "N perks".
- Money you apply for is `cost: "grant"`, a paid internship is `"paid"`. Neither is "Free".
- Every perk needs a `value` (from its source) and its own `emoji`.
- Visitor state (college, claimed) lives in `localStorage` through `src/lib/personal.ts`. Claimed marks and search words are never sent. A college tap is counted as `/picked/<id>` (owner asked, Dec 29, 2026).
- Static export writes `opengraph-image` with no extension; `vercel.json` must set its Content-Type. Check it after the next deploy with `curl -I`.
- Analytics is page views only (free plan): no `track()` calls, no utm links. "Get mine" is `/go/<id>`, sources `/from/<name>`, plus the markers in `src/lib/count.ts`. `beforeSend` removes the query string: keep it that way.
- A local Lighthouse run loses Best Practices points because `/_vercel/insights` only exists on Vercel.
- The five "New to CUNY?" picks (`PICKS` in `src/lib/needs.ts`) must be open to every student. The home page headline and tickets use the first two.
- The headline total is computed from sourced prices (`yearlyTotal`): never type a dollar total by hand.
- Do not write "you already paid for this": city offers and grants are not paid by tuition.
- "What do you need?" buttons match by category, cost, the `laptop` keyword or an id list in `src/lib/needs.ts`. A new money or job perk may need its id there.
- Explain SNAP, matriculated and FAFSA in a few words wherever a perk uses them (tests check it).
- A `ViewTransition` name must be unique on a page: only the grouped list, search results and own-college tickets pass `morph`, never the first picks.
- Do not let typing start a view transition (no `useDeferredValue` on the search box): it dropped keystrokes.
- A hidden notice in a page's HTML ("programs are now CLOSED") is not a status. Check it is visible before setting `closed`.
- Pushing `main` publishes the site. Work on a branch until the owner says "go".
- Say "Got it", not "Claim": the box only records that the student already has the perk. The storage key stays `claimed`.
- Opening hours go in `hours`, never as a numbered step.
- A loan perk must list the late, loss and damage fees its source states.
- Design rules live in `DESIGN.md`: black, white and gray; marigold only on tickets; one motion (the stub tearing off).
- A list stub is gray until "Got it?"; marigold means "yours". The home hero stays marigold; health and emergency stubs stay gray. The "New" pill is only on the perk page. A filtered list is headed "Food 16" (gray count, sr-only ", 16 perks"). Read it before touching UI.
- A list ticket has no blurb; the perk page shows it. A condition a student must know goes in `tag`, not only in `blurb`.
- A perk page says what you get (`gets`) and what you must do to keep it (`keep`), from an official page. Leave `keep` out when no page states it.
- Perk text is for a student: never "the page states". No amount: "Amount not published. Ask the office.", once per page. No rule to keep: set `nothingToKeep` (never shown). A fact goes in one section. College-only rules go in `atCollege`.
- Every new sentence on screen needs Spanish in `es.ts`, keyed by the English. Do not match translations by line number: adding sentences shifted every one once.
- Keep one root layout. Two (route groups) broke share images and the 404; `scripts/lang.mjs` sets `lang="es"` instead.
- `ShareButton` adds a colon after `shareText`, so the message must not end with a period.
- Check a perk's id in `perks.ts` before testing its page: a wrong id looks like a bug (React #418 on the 404).
- The analytics script ignores automated browsers; to test what it sends, set `navigator.webdriver` to false.
- Test offline by stopping the local server, not only with the browser's offline switch.
- A date passing must never fail the build or CI: `validate` warns, it does not error.
