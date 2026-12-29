// Only dates an official page states. Past ones hide themselves; remove them when convenient.
export type Deadline = { id: string; date: string; label: string; sourceUrl: string };

export const DEADLINES: Deadline[] = [
  { id: "idnyc-free", date: "2026-12-31", label: "Last day to apply for a free IDNYC", sourceUrl: "https://www.nyc.gov/site/idnyc/frequently-asked-questions/frequently-asked-questions.page" },
  { id: "career-launch", date: "2027-01-11", label: "Career Launch applications open (paid internship)", sourceUrl: "https://www.qc.cuny.edu/academics/ee/cuny-career-launch/faqs/" },
  { id: "baruch-pantry", date: "2027-01-26", label: "Baruch food pantry reopens", sourceUrl: "https://studentaffairs.baruch.cuny.edu/dean-of-students/bearcat-food-pantry/" },
  { id: "baruch-emergency-fund", date: "2027-01-27", label: "Baruch emergency fund reopens", sourceUrl: "https://studentaffairs.baruch.cuny.edu/dean-of-students/emergencyfunds/" },
  // The page says "February 1" for fall admission, without a year.
  { id: "fall-transfer", date: "2027-02-01", label: "CUNY fall transfer priority deadline", sourceUrl: "https://www.cuny.edu/admissions/undergraduate/apply/" },
];
