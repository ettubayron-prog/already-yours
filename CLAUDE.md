@AGENTS.md

## Lessons
- Eligibility labels ("X only") must cite a source: the perk's `sourceUrl` has to state the restriction.
- "Offered at one campus" is not "only for that campus". Set `anyCuny: true` when any CUNY student can use it.
- Do not call a discount or pay-what-you-wish offer "free". Set `cost`.
- A renamed perk id needs redirects for `/perks/` and `/go/` in `vercel.json` (static export ignores Next redirects).
- Check for a university-wide license before listing software as one college's perk.
- Closed or reopening programs get `closed: true` and are not counted in "N perks".
- Money you apply for is `cost: "grant"`, a paid internship is `"paid"`. Neither is "Free".
- Every perk needs a `value` (from its source) and its own `emoji`.
- Visitor state (college, claimed) lives only in `localStorage` through `src/lib/personal.ts`. It is never sent anywhere.
- Static export writes `opengraph-image` with no extension; `vercel.json` must set its Content-Type. Check it after the next deploy with `curl -I`.
- Analytics is page views only (free plan): no `track()` calls, no utm links. "Get mine" is counted as `/go/<id>`; sources as `/from/<name>` (`src/lib/sources.ts`). Claimed state is never tracked.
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
