// Only dates an official page states. Past ones hide themselves; remove them when convenient.
import type { CollegeId } from "./colleges";

// college: only that college's students see it once they pick one.
export type Deadline = { id: string; date: string; label: string; sourceUrl: string; college?: CollegeId };

export const DEADLINES: Deadline[] = [
  { id: "idnyc-free", date: "2026-12-31", label: "Last day to apply for a free IDNYC", sourceUrl: "https://www.nyc.gov/site/idnyc/frequently-asked-questions/frequently-asked-questions.page" },
  { id: "career-launch", date: "2027-01-11", label: "Career Launch applications set to open (paid internship)", sourceUrl: "https://www.qc.cuny.edu/academics/ee/cuny-career-launch/faqs/" },
  { id: "baruch-pantry", college: "baruch", date: "2027-01-26", label: "Baruch food pantry set to reopen", sourceUrl: "https://studentaffairs.baruch.cuny.edu/dean-of-students/bearcat-food-pantry/" },
  { id: "baruch-emergency-fund", college: "baruch", date: "2027-01-27", label: "Baruch emergency fund set to reopen", sourceUrl: "https://studentaffairs.baruch.cuny.edu/dean-of-students/emergencyfunds/" },
  // The page says "February 1" for fall admission, without a year.
  { id: "fall-transfer", date: "2027-02-01", label: "CUNY fall transfer priority deadline", sourceUrl: "https://www.cuny.edu/admissions/undergraduate/apply/" },
];
