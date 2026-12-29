import type { Deadline } from "../data/deadlines";

// Today and later, soonest first. With a college picked: its dates and everyone's.
export const upcoming = (all: Deadline[], today: string, college = ""): Deadline[] =>
  all.filter((d) => d.date >= today && (!college || !d.college || d.college === college)).sort((a, b) => a.date.localeCompare(b.date));
