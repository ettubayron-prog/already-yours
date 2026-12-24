# Design

Rules for any new screen. Values live in `src/app/globals.css`.

- Color: black (`--ink`), white, gray (`--gray`). Marigold only on tickets and the ticket mark, and on a ticket it means "this is yours now". No full-screen color backgrounds, no dark mode.
- Type: the system font (SF on Apple devices). Big, tight headlines; little body text.
- Layout: one strong idea per screen, lots of space. The first phone screen holds the headline, one ticket, Food and Money help.
- Ticket: gray body plus gray stub, notched. The stub turns marigold on "Got it?"; only the home hero ticket starts marigold. No "New" pill on tickets, only on the perk page. It shows name, value, cost and who qualifies. The `blurb` and summary stay on the perk page.
- Motion: one memorable moment, the stub tearing off on "Got it?". Sensitive perks (health, emergency money) stay quiet: no tear, no marigold. No animation with reduced motion.
- Filtered list heading: the name with a gray count ("Food 16"); screen readers hear "Food, 16 perks".
