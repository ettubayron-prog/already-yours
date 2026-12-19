import type { Perk } from "@/lib/types";

export const PERKS: Perk[] = [
  // SAMPLE ENTRY: not a real perk. Removed in Task 6.
  {
    id: "sample-perk",
    name: "Sample perk (not real)",
    category: "Other",
    colleges: "all",
    eligibility: "Sample only. Full-time students at any CUNY college.",
    expires: "2099-12-31",
    summary: "Placeholder entry used to build the UI.",
    howToClaim: "There is nothing to claim.",
    sourceUrl: "https://www.cuny.edu/",
    lastVerified: "2026-12-18",
  },
];
