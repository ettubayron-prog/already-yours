# Design

Rules for any new screen. Values live in `src/app/globals.css`.

- Color: black (`--ink`), white, gray (`--gray`). Marigold only on tickets and the ticket mark. No full-screen color backgrounds, no dark mode.
- Type: the system font (SF on Apple devices). Big, tight headlines; little body text.
- Layout: one strong idea per screen, lots of space. The first phone screen holds the headline, one ticket, Food and Money help.
- Ticket: gray body plus marigold stub, notched. It shows name, value, cost and who qualifies. The `blurb` and summary stay on the perk page.
- Motion: one memorable moment, the stub tearing off on "Got it?". Sensitive perks (health, emergency money) do not tear. No animation with reduced motion.
