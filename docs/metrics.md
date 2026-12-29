# Metrics

Where to look: Vercel > the project > Analytics. The free (Hobby) plan counts page views only, keeps one month, and includes 50,000 events a month across all your projects. No cookies, no accounts, nothing that names a person.
Sources: [limits](https://vercel.com/docs/analytics/limits-and-pricing), [privacy](https://vercel.com/docs/analytics/privacy-policy), read on Dec 29, 2026.

## What each number means

| Number | Where to find it | What it means |
| --- | --- | --- |
| Visitors | Top of the page | Browsers seen, counted again each day. Vercel forgets who is who after 24 hours, so one student who comes on five days is five visitors. |
| Page views | Top of the page | Pages opened, plus the three markers below (`/picked`, `/no-results`, `/out`). Subtract those if you want real pages only. |
| Perk pages opened | Pages, paths starting `/perks/` or `/es/perks/` | Which perks students read about. |
| "Get mine" taps | Pages, paths starting `/go/` or `/es/go/` | The student asked to go to the official page. It does not mean they got the perk. |
| Other official links | Pages, paths starting `/out/` | "Official source", "See official page" and deadline links that were tapped. |
| Searches with no results | Pages, `/no-results` | How many searches found nothing. The words are never sent, so you cannot see what was searched. |
| College picked | Pages, paths starting `/picked/` | Taps on a college in the chooser. `/picked/all` is "Skip" or "All colleges". One person can tap several. |
| Spanish use | Pages, paths starting `/es` | How much the Spanish version is read. |
| Home screen opens | Pages, `/app` | Opened from the icon on a phone's home screen. |
| Where people came from | Referrers, and paths starting `/from/` | Sites that linked here, and the tagged links you shared. |

## What is not measured, and why

- **Number of students.** Nobody logs in, so this cannot be known.
- **Who claimed what.** The "Got it?" boxes stay on the phone.
- **Search words.** They are removed from the address before anything is sent.
- **Return visits.** Vercel does not link one day to the next.
- **Custom events and campaign tags.** Both need a paid plan.

## Your own visits and bots

- On each phone and computer you use, open `https://alreadyyours.vercel.app/?count=off` once. That browser is not counted again. `?count=on` undoes it. Clearing the browser's data also undoes it.
- Vercel's script does not count automated browsers. Its docs say nothing else about bot filtering, so treat a sudden spike from one country with no referrer as suspect.
- Test (preview) deployments are not in the production numbers.

## What you may claim

| You may say | You may not say |
| --- | --- |
| "1,200 visits in March" (use the Visitors number) | "1,200 students use it" |
| "Students from BMCC tapped their college 90 times" | "90 BMCC students use it" |
| "The food pantry page was opened 300 times" | "300 students got food" |
| "40 taps through to official pages" | "40 students signed up" |

If you need a real number of students, ask for it another way: a one-question form linked from a club or class, or a count of people you showed it to.

## Monthly log

Write the numbers down on the 1st in [numbers.md](numbers.md). Vercel deletes them after a month.
