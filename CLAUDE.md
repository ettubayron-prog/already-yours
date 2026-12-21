@AGENTS.md

## Lessons
- Eligibility labels ("X only") must cite a source: the perk's `sourceUrl` has to state the restriction.
- "Offered at one campus" is not "only for that campus". Set `anyCuny: true` when any CUNY student can use it.
- Do not call a discount or pay-what-you-wish offer "free". Set `cost`.
- A renamed perk id needs redirects for `/perks/` and `/go/` in `vercel.json` (static export ignores Next redirects).
- Check for a university-wide license before listing software as one college's perk.
- Closed or reopening programs get `closed: true` and are not counted in "N perks".
- Money you apply for is `cost: "grant"`, a paid internship is `"paid"`. Neither is "Free".
- Every perk needs a `value` (from its source) and its own `emoji`; `featured`/`startHere` only for perks open to every student.
- Visitor state (college, claimed) lives only in `localStorage` through `src/lib/personal.ts`. It is never sent anywhere.
- Static export writes `opengraph-image` with no extension; `vercel.json` must set its Content-Type. Check it after the next deploy with `curl -I`.
- Analytics events (`perk_open`, `get_it_click`, `share_click`, `search_no_results`) need Vercel Pro to show up. Claimed state is never tracked.
- A local Lighthouse run loses Best Practices points because `/_vercel/insights` only exists on Vercel.
