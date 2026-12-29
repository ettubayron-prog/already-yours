// Winter break 2026-27. Closures: CUNY employee holiday calendar, September 2026 - August 2027.
export const WINTER_NOTICE = "Winter break: hours may change. Colleges are closed Dec 31, Jan 1 and Jan 18. Call before you go.";

// The New York day, so the notice lasts through Jan 28 there and then goes away without a deploy.
export const nyDay = (now: Date): string => now.toLocaleDateString("en-CA", { timeZone: "America/New_York" });
// True through the last day the source names.
export const stillFree = (until: string, now: Date): boolean => nyDay(now) <= until;
export const showWinter = (now: Date): boolean => nyDay(now) <= "2027-01-28";
