# Decisions

One line per choice made without asking, newest section last.

## Dates (Phase 1)

- An expired offer is now a warning, not a validation error, so no date can stop a deploy. This replaces the old test "rejects expires before today" with one that expects the offer to be accepted and hidden.
- On and after a reopening date nobody has checked, a ticket says "Set to open Jan 26. Check first." It stays in the closed list and is not counted as a perk.
- The closed list is now called "Closed or reopening", because "Coming back soon" is wrong once the date has passed.
- Deadline labels say "set to reopen" and "set to open", so the list never claims something opened.
- Card tags no longer carry dates ("Reopens Jan 26"): a tag cannot change by itself. The date comes from `reopens`.
- IDNYC after Dec 31: the city's FAQ gives no later price, so the page says we have no price and to check first.

## Press screenshots (Phase 1)

- Moved from macOS to Linux: macOS runners queued 5 to 10 minutes and twice never started. The screenshots now use Inter instead of Apple's font.

## First screen (Phase 2)

- Food and Money help now sit above the newspaper ticket. The $672 headline and its one-line explanation are unchanged.
- "Got it?" keeps its words. A line under the first ticket says "Already have it? Check the box." It is always there, so there is no pop-up, no tour and nothing to remember.
- A ticket's checkbox is still named "Got it? <perk>", because a list of 95 boxes called "Got it?" would be useless with a screen reader. The category and the loose second copy of the name are gone.
- The hero fills the screen only on phones. On wide screens that left a blank screen above Deadlines.
- The transfer fee waiver ticket reads "$70 crossed out, No fee".

## Thin entries (Phase 2)

- Opening hours moved out of "Who can get it" into the hours line for El Museo, Intrepid and the Museum of the City of New York.
- The LaGuardia basic needs grant mixed the rules of two funds. The amount and "not tuition" belong to the Petrie grant, so the page now lists both funds.
- Where no official page says how to claim, the step stays "Check the website" and the entry is listed in `docs/needs-check.md`.

## Search and links (Phase 3)

- Results are ranked: a match in the name or keywords beats one in the summary, and your college's own perks come first.
- A word that matches nothing is corrected to the closest word the list uses. If no open perk has every word, the ones with the most of them are shown.
- `src/lib/search-queries.ts` holds what students type. The first list passed at 71% before this work. A second, unseen batch of 24 found only 11 on its first run, so those searches were added to the list.
- Need, search and college are in the address. A shared link shows its college for that visit and does not replace the reader's saved one.
- Back leaves a filtered view in one step: typing does not add a history entry per letter.
- A search with no results offers three need buttons and "Suggest a perk", not newspaper tickets.

## Spanish (Phase 4)

- The English sentence is the translation key (`src/data/es.ts`). One file to review, and a changed English sentence fails a test.
- Spanish pages live under `/es` with the same paths, so the switch keeps the student on the same page and search.
- Nobody is sent to Spanish. After choosing it, `/` and `/app` open in Spanish on that device (`localStorage`, never sent).
- One root layout, plus a 5-line build step (`scripts/lang.mjs`) that marks the Spanish pages `lang="es"`. Two root layouts would have renamed every share image and left the 404 page unstyled.
- Official program names and the button names on official pages stay in English.

## Analytics (Phase 5)

- Stayed on the free plan. It has page views only, so "college picked", "no results" and official links tapped are sent as page views of addresses nobody visits (`/picked/...`, `/no-results`, `/out/...`).
- The college name is sent as that marker when a student taps it. Nothing links it to a person. This replaces the old rule that the college never leaves the phone.
- The query string is removed before sending, so search words never leave the phone.
- The owner opts a device out with `?count=off`. No setting on the page for students.

## Speed, sharing and offline (Phase 6)

- Offline: pages come from the network when there is one and from the phone when there is not. No "install" or "update" prompt.
- A perk that several colleges share is not named after one of them in the share message. A condition that matters to a friend is in parentheses.
- Structured data is only the site name and breadcrumbs. A perk is not a product or an offer we sell, and organization markup could read as a link to CUNY.

## Upkeep (Phase 7)

- The monthly checklist is five steps, and the checking itself is one prompt to paste into Claude Code.
