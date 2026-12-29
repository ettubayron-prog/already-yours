import type { Deadline } from "../data/deadlines";

// Today and later, soonest first.
export const upcoming = (all: Deadline[], today: string): Deadline[] =>
  all.filter((d) => d.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
