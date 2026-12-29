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
