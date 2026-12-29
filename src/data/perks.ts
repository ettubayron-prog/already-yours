import type { Perk } from "@/lib/types";

export const PERKS: Perk[] = [
  {
    "id": "linkedin-learning",
    "name": "LinkedIn Learning",
    "category": "Software",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🎓",
    "keywords": "courses, certificate",
    "blurb": "Free video courses",
    "eligibility": [
      "CUNY students, faculty and staff"
    ],
    "summary": "Free software, creative and business courses.",
    "howToClaim": [
      "Open CUNY's Technology Services page",
      "Use the Log into LinkedIn link"
    ],
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/cis/technology-services/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "adobe-express",
    "name": "Adobe Express",
    "category": "Software",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🎨",
    "blurb": "Free design and video tool",
    "eligibility": [
      "All CUNY students"
    ],
    "summary": "Make videos, presentations, flyers and graphics free.",
    "howToClaim": [
      "Open CUNY's Technology Services page",
      "Use the Log into Adobe Express link"
    ],
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/cis/technology-services/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "microsoft-365",
    "valueUsd": 99.99,
    "period": "year",
    "priceSource": "https://www.microsoft.com/en-us/microsoft-365/buy/compare-all-microsoft-365-products",
    "price": "$99.99/yr",
    "name": "Microsoft 365",
    "category": "Software",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "📊",
    "keywords": "office, word, excel, powerpoint",
    "blurb": "Word, Excel, PowerPoint",
    "eligibility": [
      "Active CUNY students",
      "Confirm participation with your college"
    ],
    "summary": "Word, Excel and PowerPoint at no cost.",
    "howToClaim": [
      "Open CUNY's Microsoft 365 page",
      "Use Log Into Microsoft 365",
      "Trouble signing in? Contact your college Help Desk"
    ],
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/cis/technology-services/microsoft-office-365-for-education/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "maplesoft",
    "name": "Maplesoft",
    "category": "Software",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "📐",
    "blurb": "Free Maple math software",
    "eligibility": [
      "CUNY students, faculty and staff with CUNY Login",
      "Your campus may have extra licenses"
    ],
    "summary": "Download Maple math and technical computing software free.",
    "howToClaim": [
      "Open CUNY's Technology Services page",
      "Use the Log into Maplesoft link"
    ],
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/cis/technology-services/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "bmcc-supplemental-instruction",
    "name": "Supplemental Instruction",
    "category": "Research & academic",
    "colleges": [
      "bmcc"
    ],
    "cost": "free",
    "value": "Free",
    "emoji": "🧑‍🏫",
    "keywords": "tutoring, tutor",
    "blurb": "Free peer-led review sessions",
    "tag": "At BMCC",
    "eligibility": [
      "BMCC students",
      "Only selected Gateway courses"
    ],
    "summary": "Review sessions for hard courses, led by a student who did well.",
    "howToClaim": [
      "Call (212) 220-1383 or email lrc@bmcc.cuny.edu"
    ],
    "sourceUrl": "https://www.bmcc.cuny.edu/students/lrc/si/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "nyt-digital-pass",
    "valueUsd": 17,
    "period": "month",
    "priceSource": "https://guides.cuny.edu/NYTimesDigitalToolkit",
    "price": "$17/mo",
    "name": "New York Times",
    "category": "Research & academic",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "📰",
    "keywords": "news, newspaper",
    "blurb": "NYT subscription",
    "eligibility": [
      "Students, faculty and staff with a cuny.edu or cuny.tv email",
      "No print, Premium Crosswords or Games app",
      "Limited access to 1923–1980 articles"
    ],
    "summary": "NYTimes.com and app, free through CUNY libraries (normally $17 a month).",
    "howToClaim": [
      "Click Create Account with your CUNY email",
      "Already used that email on NYT? Change that account to a personal email first",
      "Click the verification link within the email (check spam)",
      "Register again after 52 weeks"
    ],
    "sourceUrl": "https://guides.cuny.edu/NYTimesDigitalToolkit",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "gets": [
      "364 days of full New York Times access",
      "Not included: print delivery, Premium Crosswords, the Games app; some 1923–1980 articles are limited"
    ],
    "keep": [
      "Renew on the New York Times registration page when the pass ends"
    ]
  },
  {
    "id": "cuny-academic-commons",
    "name": "CUNY Academic Commons",
    "category": "Research & academic",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🌐",
    "blurb": "Free website and groups",
    "eligibility": [
      "Anyone with a CUNY email"
    ],
    "summary": "Join course sites and groups, or build your own site.",
    "howToClaim": [
      "Register a free account with your CUNY email"
    ],
    "sourceUrl": "https://guides.cuny.edu/digital-toolkit/exhibits/cuny-academic-commons",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "cuny-library-databases",
    "name": "Library databases",
    "category": "Research & academic",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "📚",
    "keywords": "articles, research, journals",
    "blurb": "Free articles, books, research",
    "eligibility": [
      "Currently enrolled students, faculty and staff"
    ],
    "summary": "Search the CUNY library network.",
    "howToClaim": [
      "Open cuny-network.primo.exlibrisgroup.com",
      "Sign in with CUNY Login for full text"
    ],
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/cis/technology-services/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "ccny-bloomberg-lab",
    "name": "Bloomberg terminals",
    "category": "Research & academic",
    "colleges": [
      "city"
    ],
    "cost": "free",
    "value": "Free",
    "emoji": "📈",
    "blurb": "Free Bloomberg terminal access",
    "tag": "At City College",
    "eligibility": [
      "Current City College students, faculty and staff",
      "2-hour sessions",
      "Market data delayed 15 minutes"
    ],
    "summary": "Nine terminals at the City TECH Center, NAC Cohen Library.",
    "howToClaim": [
      "Walk into the City TECH Center, NAC Cohen Library, 1st floor",
      "Use an open terminal in the lobby, no reservation",
      "Group room: email bloomberg@ccny.cuny.edu",
      "Earn Bloomberg Market Concepts (BMC) on these terminals"
    ],
    "sourceUrl": "https://www.ccny.cuny.edu/colinpowellschool/bloomberg-lab",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "lehman-bloomberg-lab",
    "name": "Lehman Bloomberg Lab",
    "category": "Research & academic",
    "colleges": [
      "lehman"
    ],
    "cost": "free",
    "value": "Free",
    "emoji": "💹",
    "blurb": "Free Bloomberg certifications",
    "tag": "Lehman only",
    "eligibility": [
      "Lehman students, faculty and staff",
      "Finance and Business School students have priority when busy"
    ],
    "summary": "Bloomberg terminals plus Bloomberg Market Concepts and other certifications, free.",
    "howToClaim": [
      "Go to room 226A, Leonard Lief Library, during open lab hours",
      "Create a Bloomberg account",
      "On a terminal, run BCER and sign up for BMC with your Lehman email"
    ],
    "sourceUrl": "https://www.lehman.cuny.edu/academics/business/bloomberg-lab/",
    "addedOn": "2026-12-20",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "fair-fares-half-price-transit",
    "limited": true,
    "name": "Fair Fares NYC",
    "category": "Transit",
    "colleges": "all",
    "cost": "discount",
    "value": "Half price",
    "emoji": "🚇",
    "keywords": "metrocard, omny, subway, bus, train, mta",
    "openToAll": true,
    "blurb": "Half-price subway and bus",
    "tag": "Low-income NYC",
    "eligibility": [
      "NYC residents with low incomes",
      "The questions on the Fair Fares page tell you if you qualify"
    ],
    "summary": "50% off subway, eligible buses, SI Railway, Roosevelt Island Tram, Hudson Rail Link and linked Access-A-Ride.",
    "howToClaim": [
      "Answer the eligibility questions",
      "Apply online",
      "Send documents in the ACCESS HRA app",
      "Need help? Call 311"
    ],
    "sourceUrl": "https://www.nyc.gov/site/fairfares/index.page",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "gets": [
      "50% off subway and eligible bus fares, Staten Island Railway, Roosevelt Island Tram and Hudson Rail Link",
      "50% off Access-A-Ride once the two accounts are linked"
    ],
    "keep": [
      "The page states no renewal rule"
    ],
    "ends": [
      "Lost or stolen card: report it in your ACCESS HRA account"
    ]
  },
  {
    "id": "baruch-nj-transit-discount",
    "name": "NJ Transit passes",
    "category": "Transit",
    "colleges": [
      "baruch"
    ],
    "cost": "discount",
    "value": "25% off",
    "emoji": "🚆",
    "keywords": "nj transit, bus, train, commute",
    "blurb": "25% off monthly passes",
    "tag": "Full-time Baruch only",
    "eligibility": [
      "Full-time Baruch undergraduate and graduate students"
    ],
    "summary": "25% off monthly bus, rail and light rail passes.",
    "howToClaim": [
      "Open Baruch's transit discounts page",
      "Follow its NJ Transit link and buy your pass there"
    ],
    "sourceUrl": "https://studentaffairs.baruch.cuny.edu/dean-of-students/transit-discounts/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "met-museum-pay-what-you-wish",
    "name": "The Met",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "discount",
    "value": "From $0.01",
    "emoji": "🏛️",
    "keywords": "date, things to do, weekend",
    "openToAll": true,
    "blurb": "Pay what you wish",
    "tag": "NY/NJ/CT students",
    "eligibility": [
      "New York State residents, or students in NY, NJ or CT",
      "Online tickets need a NY State billing address",
      "NJ and CT students must buy in person with student ID",
      "Everyone else: $17 student rate"
    ],
    "summary": "Choose your admission price, from $0.01.",
    "howToClaim": [
      "Buy online or at the museum",
      "Bring student ID or proof of residency (NY license, IDNYC, NY library card)"
    ],
    "sourceUrl": "https://www.metmuseum.org/plan-your-visit",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "whitney-free-cuny",
    "name": "Whitney Museum",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🖼️",
    "keywords": "date, things to do, weekend",
    "blurb": "Free museum entry",
    "eligibility": [
      "CUNY students, faculty and staff"
    ],
    "summary": "Free admission for CUNY.",
    "howToClaim": [
      "Check whitney.org before you go"
    ],
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "hours": "Closed Tuesdays"
  },
  {
    "id": "whitney-free-25-and-under",
    "priceSource": "https://whitney.org/visit",
    "valueUsd": 24,
    "period": "once",
    "limited": true,
    "name": "Whitney: 25 and under",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "free",
    "value": "Free to 25",
    "emoji": "🌙",
    "keywords": "date, things to do, weekend",
    "openToAll": true,
    "blurb": "Free entry, plus free nights",
    "tag": "Open to all NYC",
    "eligibility": [
      "25 and under: free every day"
    ],
    "summary": "Free at 25 or younger, and free for everyone some days.",
    "howToClaim": [
      "Book online in advance (recommended) or at the museum"
    ],
    "sourceUrl": "https://whitney.org/visit",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "gets": [
      "Everyone: Fridays 5–10 pm and second Sunday of the month"
    ]
  },
  {
    "id": "guggenheim-student-rate",
    "name": "Guggenheim",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "discount",
    "value": "$19",
    "emoji": "🌀",
    "keywords": "date, things to do, weekend",
    "openToAll": true,
    "blurb": "$19 ticket, or pay-what-you-wish",
    "tag": "Open to all NYC",
    "eligibility": [
      "$19 rate needs a valid student ID"
    ],
    "summary": "$19 student ticket instead of $30.",
    "howToClaim": [
      "Reserve online or buy at the museum",
      "Show student ID at entry"
    ],
    "sourceUrl": "https://www.guggenheim.org/plan-your-visit",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "gets": [
      "Pay what you wish: Tuesdays and Sundays, 4–5:30 pm, anyone"
    ]
  },
  {
    "id": "amnh-pay-what-you-wish",
    "name": "Natural History Museum",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "discount",
    "value": "You choose",
    "emoji": "🦖",
    "keywords": "date, things to do, weekend",
    "openToAll": true,
    "blurb": "Pay what you wish",
    "tag": "NY residents",
    "eligibility": [
      "New York State residents with ID",
      "General Admission only"
    ],
    "summary": "Choose your price for general admission.",
    "howToClaim": [
      "Get tickets on amnh.org",
      "Choose New York State Resident Pay What You Wish",
      "Bring ID"
    ],
    "sourceUrl": "https://www.amnh.org/plan-your-visit",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "el-museo-free-cuny",
    "name": "El Museo del Barrio",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🪅",
    "keywords": "date, things to do, weekend",
    "blurb": "Free museum entry",
    "eligibility": [
      "CUNY students, faculty and staff",
      "Thursday–Sunday, 11 am–5 pm"
    ],
    "summary": "Free admission in East Harlem.",
    "howToClaim": [
      "Check elmuseo.org before you go"
    ],
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "intrepid-free-cuny",
    "valueUsd": 38,
    "period": "once",
    "priceSource": "https://intrepidmuseum.org/plan-your-visit/visitor-information/tickets",
    "price": "$38",
    "name": "Intrepid Museum",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🚀",
    "keywords": "date, things to do, weekend",
    "blurb": "Sea, air, space museum",
    "eligibility": [
      "CUNY students, faculty and staff",
      "Daily, 10 am–5 pm"
    ],
    "summary": "Free admission for CUNY.",
    "howToClaim": [
      "Check intrepidmuseum.org before you go"
    ],
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "jewish-museum-free-cuny",
    "name": "The Jewish Museum",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🕎",
    "keywords": "date, things to do, weekend",
    "blurb": "Free museum entry",
    "eligibility": [
      "CUNY students"
    ],
    "summary": "Free admission for CUNY students.",
    "howToClaim": [
      "Check thejewishmuseum.org before you go"
    ],
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "hours": "Closed Tuesday and Wednesday",
    "gets": [
      "Free for everyone Saturdays and select holidays"
    ]
  },
  {
    "id": "mcny-free-cuny",
    "name": "Museum of the City of New York",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🏙️",
    "keywords": "date, things to do, weekend",
    "blurb": "Free museum entry",
    "eligibility": [
      "CUNY students, faculty and staff",
      "Open daily"
    ],
    "summary": "Free admission for CUNY.",
    "howToClaim": [
      "Check mcny.org before you go"
    ],
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "museum-jewish-heritage-free-cuny",
    "name": "Museum of Jewish Heritage",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🕯️",
    "keywords": "date, things to do, weekend",
    "blurb": "Free museum entry",
    "eligibility": [
      "CUNY students"
    ],
    "summary": "Free admission in Battery Park City.",
    "howToClaim": [
      "Check mjhnyc.org before you go"
    ],
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "hours": "Open Wednesday–Friday and Sunday; closed Monday and Tuesday"
  },
  {
    "id": "911-museum-free-cuny",
    "name": "9/11 Memorial Museum",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🕊️",
    "keywords": "date, things to do, weekend",
    "blurb": "Free museum entry anytime",
    "eligibility": [
      "CUNY students with valid school ID",
      "Walk-up tickets only as available"
    ],
    "summary": "Free admission to the memorial and museum.",
    "howToClaim": [
      "Check 911memorial.org before you go",
      "Show your school ID"
    ],
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "poster-house-free-cuny",
    "name": "Poster House",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🪧",
    "keywords": "date, things to do, weekend",
    "blurb": "Free museum entry",
    "eligibility": [
      "CUNY students"
    ],
    "summary": "Free admission for CUNY students.",
    "howToClaim": [
      "Check posterhouse.org before you go"
    ],
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "hours": "Closed Monday–Wednesday",
    "gets": [
      "Free for everyone Fridays and third Sunday of the month"
    ]
  },
  {
    "id": "the-shed-free-cuny",
    "name": "The Shed",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🎪",
    "keywords": "date, things to do, weekend",
    "blurb": "Free art exhibitions",
    "eligibility": [
      "CUNY students with valid CUNY ID",
      "Not live performances in the galleries"
    ],
    "summary": "Free exhibitions in Hudson Yards.",
    "howToClaim": [
      "Go to 545 West 30th St",
      "Show your CUNY ID"
    ],
    "hours": "Closed Mondays",
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "leslie-lohman-free-cuny",
    "name": "Leslie-Lohman Museum",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🏳️‍🌈",
    "keywords": "date, things to do, weekend",
    "blurb": "Free entry plus one guest",
    "eligibility": [
      "CUNY students plus one guest"
    ],
    "summary": "Free admission to this SoHo art museum.",
    "howToClaim": [
      "Check leslielohman.org before you go"
    ],
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "hours": "Wednesday–Sunday, noon–6 pm; closed major holidays"
  },
  {
    "id": "frick-free-tickets-cuny",
    "name": "The Frick Collection",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "free",
    "value": "2 free tickets",
    "emoji": "🎟️",
    "keywords": "date, things to do, weekend",
    "blurb": "Two free tickets",
    "eligibility": [
      "CUNY students and faculty with valid school ID"
    ],
    "summary": "Two free tickets for CUNY students.",
    "howToClaim": [
      "Bring your school ID",
      "Details: frick.org/tickets/discounted_free"
    ],
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "hours": "Closed Tuesdays"
  },
  {
    "id": "jacques-marchais-free-cuny",
    "name": "Tibetan Art Museum",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🏔️",
    "keywords": "date, things to do, weekend",
    "blurb": "Free museum entry",
    "eligibility": [
      "CUNY students",
      "Thursday–Sunday, 1–5 pm"
    ],
    "summary": "Jacques Marchais Museum, free on Staten Island.",
    "howToClaim": [
      "Check tibetanmuseum.org before you go",
      "From the SI Ferry, take the S74 bus to Lighthouse Ave"
    ],
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "tdf-reduced-membership-cuny",
    "name": "TDF theater membership",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "discount",
    "value": "$20/year",
    "emoji": "🎭",
    "keywords": "date, things to do, weekend",
    "blurb": "Discounted theater tickets",
    "eligibility": [
      "The entire CUNY community"
    ],
    "summary": "Reduced-rate membership for discounted theater tickets.",
    "howToClaim": [
      "Check the price and sign up at tdf.org"
    ],
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "gets": [
      "TDF membership for $20 a year with code CUNYArts",
      "Broadway and Off-Broadway tickets from $11 to $59"
    ],
    "ends": [
      "The membership costs $20 a year"
    ]
  },
  {
    "id": "kaufman-music-center-cuny-tickets",
    "name": "Kaufman Music Center",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "discount",
    "value": "Free tickets",
    "emoji": "🎻",
    "keywords": "date, things to do, weekend",
    "blurb": "Free and discounted concerts",
    "eligibility": [
      "CUNY students and faculty, plus one guest",
      "Free tickets while they last"
    ],
    "summary": "Concert tickets on the Upper West Side.",
    "howToClaim": [
      "Call 212-501-3330 and say you're a CUNY student",
      "Bring ID to pick up tickets"
    ],
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "gets": [
      "Free concert tickets, first come, first served, and discounted tickets"
    ]
  },
  {
    "id": "new-42-free-tickets-cuny",
    "name": "New Victory and Duke theaters",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🎬",
    "keywords": "date, things to do, weekend",
    "blurb": "Free theater tickets",
    "eligibility": [
      "CUNY students",
      "Select performances only"
    ],
    "summary": "Free tickets to select shows on 42nd Street.",
    "howToClaim": [
      "Watch the New 42 website and social media",
      "Announcements come 1–2 weeks ahead"
    ],
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "cuny-campus-counseling",
    "name": "Campus counseling",
    "category": "Health",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "💬",
    "keywords": "therapy, therapist, mental health, anxiety",
    "blurb": "Free confidential counseling",
    "eligibility": [
      "Enrolled full-time or part-time, at your own campus (Macaulay: either)",
      "You pay for medication and outside referrals",
      "Confidential, with legal limits"
    ],
    "summary": "Short-term counseling for stress, anxiety, depression and more.",
    "howToClaim": [
      "Find your center on CUNY's Mental Health Services page",
      "Call or go in to book; walk-in times for emergencies"
    ],
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/student-affairs/programs-services/counseling/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "cuny-crisis-text-line",
    "name": "Crisis text line",
    "category": "Health",
    "colleges": "all",
    "cost": "free",
    "value": "Free 24/7",
    "emoji": "📱",
    "keywords": "therapy, therapist, mental health, anxiety",
    "blurb": "24/7 crisis support by text",
    "eligibility": [
      "CUNY students"
    ],
    "summary": "A trained counselor, any time of day.",
    "howToClaim": [
      "Text CUNY to 741741",
      "Wait for a counselor to reply"
    ],
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/student-affairs/programs-services/counseling/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "york-uwill-teletherapy",
    "name": "Uwill teletherapy",
    "category": "Health",
    "colleges": [
      "york"
    ],
    "cost": "free",
    "value": "Free",
    "emoji": "🛋️",
    "keywords": "therapy, therapist, mental health, anxiety",
    "blurb": "Free online therapy",
    "tag": "York only",
    "eligibility": [
      "York College students"
    ],
    "summary": "Teletherapy, virtual urgent care, wellness programs and 24/7 crisis line.",
    "howToClaim": [
      "Create a Uwill profile",
      "Pick a therapist and time (nights and weekends too)",
      "Crisis: call 833.646.1526"
    ],
    "sourceUrl": "https://www.york.cuny.edu/counseling-center/uwill",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "bmcc-counseling",
    "name": "BMCC counseling",
    "category": "Health",
    "colleges": [
      "bmcc"
    ],
    "replaces": "cuny-campus-counseling",
    "cost": "free",
    "value": "Free",
    "emoji": "🫶",
    "keywords": "therapy, therapist, mental health, anxiety",
    "blurb": "Free confidential counseling",
    "tag": "BMCC only",
    "eligibility": [
      "Currently enrolled BMCC students",
      "Appointments only"
    ],
    "summary": "In person, by phone or on Zoom.",
    "howToClaim": [
      "Fill out the appointment form or call (212) 220-8140",
      "Or visit Room S-343, 199 Chambers Street"
    ],
    "sourceUrl": "https://www.bmcc.cuny.edu/student-affairs/counseling/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "queens-college-counseling",
    "name": "Queens College counseling",
    "category": "Health",
    "colleges": [
      "queens"
    ],
    "replaces": "cuny-campus-counseling",
    "cost": "free",
    "value": "Free",
    "emoji": "🌱",
    "keywords": "therapy, therapist, mental health, anxiety",
    "blurb": "Free confidential counseling",
    "tag": "Queens College only",
    "eligibility": [
      "Currently enrolled Queens College students",
      "Appointments only"
    ],
    "summary": "Individual and group counseling, plus an after-hours crisis line.",
    "howToClaim": [
      "Call 718-997-5420 or email CounselingServices@qc.cuny.edu",
      "Urgent: walk in at Frese Hall during office hours"
    ],
    "sourceUrl": "https://www.qc.cuny.edu/cs/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "kingsborough-counseling",
    "name": "Kingsborough counseling",
    "category": "Health",
    "colleges": [
      "kingsborough"
    ],
    "replaces": "cuny-campus-counseling",
    "cost": "free",
    "value": "Free",
    "emoji": "🌊",
    "keywords": "therapy, therapist, mental health, anxiety",
    "blurb": "Free confidential counseling",
    "tag": "Kingsborough only",
    "eligibility": [
      "Currently enrolled, registered Kingsborough students"
    ],
    "summary": "Individual and group counseling, in person, phone or Zoom.",
    "howToClaim": [
      "Call (718) 368-5975 or email Counseling.Center@kbcc.cuny.edu with name and ID",
      "Fill out the intake forms sent to your KBCC email"
    ],
    "sourceUrl": "https://www.kbcc.cuny.edu/sws/counseling-center.html",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "cuny-snap-help",
    "limited": true,
    "name": "SNAP help",
    "category": "Food",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🛒",
    "keywords": "groceries, free food, hungry, ebt, food stamps",
    "blurb": "Help getting food benefits",
    "tag": "Eligibility rules apply",
    "eligibility": [
      "Most students 18–49 enrolled half-time or more need an exemption (e.g. working about 20 hrs/week, work-study, public assistance, qualifying career program)",
      "U.S. citizens and certain lawfully present non-citizens only",
      "HRA decides eligibility"
    ],
    "summary": "A helper walks you through applying for SNAP (food stamps).",
    "howToClaim": [
      "Text FOOD to 855-230-6746",
      "In CUNYfirst: Student Center → Financial Aid → SNAP Enrollment Verification, print it",
      "Apply on ACCESS HRA"
    ],
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/student-affairs/programs-services/snap/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "gets": [
      "Help applying for SNAP (food stamps)",
      "If approved: money for food on an EBT card every month. The page does not state an amount"
    ],
    "keep": [
      "Recertify (renew) through ACCESS HRA when asked. The page does not state how often"
    ]
  },
  {
    "id": "cuny-resource-centers",
    "name": "CUNY Resource Centers",
    "category": "Food",
    "colleges": [
      "baruch",
      "bmcc",
      "bronx",
      "brooklyn",
      "csi",
      "graduate-center",
      "labor-urban-studies",
      "law",
      "professional-studies",
      "guttman",
      "hostos",
      "hunter",
      "john-jay",
      "kingsborough",
      "laguardia",
      "lehman",
      "medgar-evers",
      "city-tech",
      "queens",
      "queensborough",
      "city",
      "york"
    ],
    "anyCuny": true,
    "cost": "free",
    "value": "Free",
    "emoji": "🧺",
    "keywords": "groceries, free food, hungry, pantry",
    "blurb": "Benefits help and food pantries",
    "tag": "Check your campus",
    "eligibility": [
      "CUNY students and their families",
      "Pantries at 18 campuses and 2 professional schools",
      "You can use any CUNY pantry"
    ],
    "summary": "Benefits screening, application help and food pantries.",
    "howToClaim": [
      "Visit your college's Resource Center with basic household info",
      "Check pantry hours first"
    ],
    "sourceUrl": "https://cuny.edu/current-students/student-affairs/cuny-resource-centers",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "baruch-bearcat-food-pantry",
    "closed": true,
    "reopens": "2027-01-26",
    "name": "Bearcat Food Pantry",
    "category": "Food",
    "colleges": [
      "baruch"
    ],
    "anyCuny": true,
    "cost": "free",
    "value": "Free",
    "emoji": "🥫",
    "keywords": "groceries, free food, hungry, pantry",
    "blurb": "Free groceries at Baruch",
    "tag": "Reopens Jan 26",
    "eligibility": [
      "Currently enrolled CUNY students with valid CUNY ID",
      "While supplies last, per-student limits"
    ],
    "summary": "Free groceries for students from any CUNY college.",
    "howToClaim": [
      "Closed for winter 2027 while it moves; reopens Tuesday, January 26",
      "New location and hours: @baruch_foodpantry on Instagram",
      "Then fill out the online appointment form and bring your CUNY ID"
    ],
    "pantry": true,
    "phone": "646-312-4570",
    "sourceUrl": "https://studentaffairs.baruch.cuny.edu/dean-of-students/bearcat-food-pantry/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "hours": "Appointment only; closed on college holidays and closures"
  },
  {
    "id": "ccny-bennys-food-pantry",
    "name": "Benny's Food Pantry",
    "category": "Food",
    "colleges": [
      "city"
    ],
    "anyCuny": true,
    "cost": "free",
    "value": "Free",
    "emoji": "🍎",
    "keywords": "groceries, free food, hungry, pantry",
    "blurb": "Free food at City College",
    "tag": "Any CUNY student",
    "eligibility": [
      "Anyone in the CUNY community",
      "Appointment only"
    ],
    "summary": "Take what you need for a family of up to four.",
    "howToClaim": [
      "Book a time on the page",
      "Go to Hoffman Lounge, NAC building"
    ],
    "hours": "Mon–Fri 10–4",
    "pantry": true,
    "sourceUrl": "https://www.ccny.cuny.edu/bennysfoodpantry",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "city-tech-nest-food-pantry",
    "name": "N.E.S.T. food pantry",
    "category": "Food",
    "colleges": [
      "city-tech"
    ],
    "anyCuny": true,
    "cost": "free",
    "value": "Free",
    "emoji": "🪺",
    "keywords": "groceries, free food, hungry, pantry",
    "blurb": "Free food at City Tech",
    "tag": "Any CUNY student",
    "eligibility": [
      "Active CUNY students enrolled in classes (summer: enrolled for fall)",
      "One visit per week",
      "Follows CUNY holiday closures; check winter schedule"
    ],
    "summary": "Free food for students and their families.",
    "howToClaim": [
      "Fill out the intake form once a semester",
      "Book through the Calendly link; winter session is walk-in",
      "Bring your CUNY ID"
    ],
    "hours": "Mon–Thu",
    "pantry": true,
    "phone": "718-260-5764",
    "winterNote": "City Tech: winter session is walk-in, no appointment needed.",
    "sourceUrl": "https://www.citytech.cuny.edu/student-life/food-pantry.aspx",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "york-hungry-for-knowledge-pantry",
    "name": "Hungry for Knowledge pantry",
    "category": "Food",
    "colleges": [
      "york"
    ],
    "anyCuny": true,
    "cost": "free",
    "value": "Free",
    "emoji": "🥪",
    "keywords": "groceries, free food, hungry, pantry",
    "blurb": "Free food at York",
    "tag": "Any CUNY student",
    "eligibility": [
      "All members of the CUNY community",
      "Vouchers: trouble affording food that affects your classes"
    ],
    "summary": "Free food, snacks and emergency food vouchers.",
    "howToClaim": [
      "Book on Plentiful",
      "Check in at AC-1G06",
      "After hours: email foodpantry@york.cuny.edu"
    ],
    "hours": "Mon–Fri 10–4",
    "pantry": true,
    "phone": "718-262-2008",
    "sourceUrl": "https://www.york.cuny.edu/food-pantry",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "brooklyn-college-food-pantry",
    "name": "Brooklyn College pantry",
    "category": "Food",
    "colleges": [
      "brooklyn"
    ],
    "anyCuny": true,
    "cost": "free",
    "value": "Free",
    "emoji": "🥕",
    "keywords": "groceries, free food, hungry, pantry",
    "blurb": "Free groceries, walk-ins welcome",
    "tag": "Any CUNY student",
    "eligibility": [
      "Currently enrolled Brooklyn College and CUNY students",
      "Two visits per month"
    ],
    "summary": "Free groceries at the Student Center.",
    "howToClaim": [
      "Fill out the intake form before or at your first visit",
      "Go to Student Center Room 312 or call 718-951-5059"
    ],
    "hours": "Mon, Tue and Thu 11:30 a.m.–4 p.m. Wed 11:30 a.m.–6:30 p.m.",
    "pantry": true,
    "phone": "718-951-5059",
    "sourceUrl": "https://www.brooklyn.edu/dosa/student-support-services/food-pantry/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "lehman-food-bank",
    "name": "Lehman Food Bank",
    "category": "Food",
    "colleges": [
      "lehman"
    ],
    "cost": "free",
    "value": "Free",
    "emoji": "🍞",
    "keywords": "groceries, free food, hungry, pantry",
    "blurb": "Free grocery bags and snacks",
    "tag": "Lehman only",
    "eligibility": [
      "Lehman students"
    ],
    "summary": "Grocery bags by appointment; snacks twice a week without one.",
    "howToClaim": [
      "Book a pickup with the online scheduler",
      "Old Gym Building B015A"
    ],
    "hours": "Wed 10 a.m.–7:45 p.m. Thu 10 a.m.–4:45 p.m.",
    "pantry": true,
    "phone": "718-960-5639",
    "sourceUrl": "https://lcw.lehman.edu/student-affairs/basic-needs-center/food-bank/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "queensborough-lucille-bova-food-pantry",
    "name": "Lucille A. Bova pantry",
    "category": "Food",
    "colleges": [
      "queensborough"
    ],
    "cost": "free",
    "value": "Free",
    "emoji": "🥣",
    "keywords": "groceries, free food, hungry, pantry",
    "blurb": "Free food at Queensborough",
    "tag": "At Queensborough",
    "eligibility": [
      "Queensborough students",
      "8 items per visit"
    ],
    "summary": "Free food in Administration Room A-119.",
    "howToClaim": [
      "Go to A-119 with your own bag",
      "Closed? Get a bag at the library reference desk, or ask library Room 440"
    ],
    "pantry": true,
    "sourceUrl": "https://www.qcc.cuny.edu/foodPantry/index.html",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "hours": "Open only on class or exam days; volunteers may miss shifts"
  },
  {
    "id": "nyc-free-tax-prep",
    "limited": true,
    "name": "NYC Free Tax Prep",
    "category": "Money & careers",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🧾",
    "keywords": "taxes, refund",
    "openToAll": true,
    "blurb": "Free tax return filing",
    "tag": "Income limits",
    "eligibility": [
      "New Yorkers filing as individual or married couple",
      "2026 income: $102,000 or less with dependents, $71,000 without",
      "Sites open from January 2027; year-round help for self-employed"
    ],
    "summary": "IRS-certified volunteers file your taxes, all five boroughs.",
    "howToClaim": [
      "Find a site on the NYC tax map",
      "Bring the documents on the 2026 checklist"
    ],
    "sourceUrl": "https://nyc.gov/taxprep",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "lehman-basic-needs-emergency-grants",
    "name": "Lehman emergency grants",
    "category": "Money & careers",
    "colleges": [
      "lehman"
    ],
    "cost": "grant",
    "value": "Up to $1,250",
    "emoji": "🆘",
    "keywords": "rent, money, emergency",
    "blurb": "Up to $1,250 for emergencies",
    "tag": "Lehman only",
    "eligibility": [
      "Lehman students with an emergency: lost property or income, illness or death in family, accident, crime, lost childcare",
      "Capped at your unmet need"
    ],
    "summary": "Covers unexpected costs, paid toward the expense, not to you.",
    "howToClaim": [
      "Fill out the Pre-Screening Form or the grant's link",
      "Send documents and a short statement of need",
      "Review can take a month",
      "Open since Sept 18, 2026 until deadlines or funds run out"
    ],
    "sourceUrl": "https://www.lehman.edu/emergency-grants/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "gets": [
      "Petrie grant: up to $1,250 per semester plus an OMNY card",
      "Student Affairs grant: up to $950 per semester",
      "Not cash: the money does not come to you directly, and it cannot be more than your unmet financial need",
      "Not covered: tuition, fees, residence hall costs, mortgage, car loan, insurance or credit card bills"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "york-emergency-relief-fund",
    "name": "York Emergency Relief Fund",
    "category": "Money & careers",
    "colleges": [
      "york"
    ],
    "cost": "grant",
    "value": "Up to $1,500",
    "emoji": "⛑️",
    "keywords": "rent, money, emergency",
    "blurb": "Up to $1,500 cash grant",
    "tag": "York only",
    "eligibility": [
      "Degree student, 2.0+ GPA, immediate financial hardship"
    ],
    "summary": "One-time cash for emergencies like eviction or shut-off notices.",
    "howToClaim": [
      "Open the application in York's scholarship portal",
      "Attach proof, like an eviction notice",
      "Later, send a follow-up statement"
    ],
    "sourceUrl": "https://www.york.cuny.edu/emergency-fund",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "gets": [
      "Cash grant up to $1,500, once in your time at York",
      "Covers utilities, housing, transit, childcare and lost income",
      "Not covered: tuition, fees, car costs, credit card debt, elective medical care, legal fees or old loans"
    ],
    "keep": [
      "Send a follow-up statement saying how the grant helped you stay in school"
    ]
  },
  {
    "id": "queens-student-emergency-grant",
    "name": "Queens emergency grant",
    "category": "Money & careers",
    "colleges": [
      "queens"
    ],
    "cost": "grant",
    "value": "Up to $3,000",
    "emoji": "🏠",
    "keywords": "rent, money, emergency",
    "blurb": "Emergency bills paid, no repayment",
    "tag": "Queens College only",
    "eligibility": [
      "Matriculated (in a degree program), good academic standing",
      "Pursue other financial aid first"
    ],
    "summary": "Pays overdue rent, utilities, medical, transport or childcare directly.",
    "howToClaim": [
      "Submit the online application",
      "Then send a letter with expense chart, 2 months of bank statements and overdue bills",
      "Each payee provides a W-9"
    ],
    "sourceUrl": "https://www.qc.cuny.edu/sl/student-emergency-grant/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "gets": [
      "Up to $3,000 over your whole time at Queens College",
      "You do not repay it",
      "Not covered: tuition, fees, personal debt, advance or monthly payments, or legal fees for criminal or CUNY disciplinary cases"
    ],
    "ends": [
      "May be taxable"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "medgar-evers-petrie-emergency-fund",
    "name": "Petrie Emergency Fund",
    "category": "Money & careers",
    "colleges": [
      "medgar-evers"
    ],
    "cost": "grant",
    "value": "Up to $3,000",
    "emoji": "🛟",
    "keywords": "rent, money, emergency",
    "blurb": "Up to $3,000 emergency grant",
    "tag": "Medgar Evers only",
    "eligibility": [
      "Matriculated (in a degree program), 2.0+ GPA, good conduct standing",
      "No e-Permit or visiting students",
      "Used other resources first; no refund this semester",
      "No prior Petrie or Helping Hands grant"
    ],
    "summary": "One-time grant paid straight to who you owe.",
    "howToClaim": [
      "Write a statement and gather proof",
      "Submit through Apply Now",
      "Watch your MEC email (decision 10–14 business days after review)"
    ],
    "sourceUrl": "https://www.mec.cuny.edu/student-success/carroll-and-milton-petrie-emergency-fund/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "gets": [
      "One-time help up to $3,000",
      "Not covered: tuition",
      "Also not covered: vehicle costs, card debt or textbooks"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "cuny-law-emergency-grants",
    "name": "CUNY Law emergency grants",
    "category": "Money & careers",
    "colleges": [
      "law"
    ],
    "cost": "grant",
    "value": "Up to $3,000",
    "emoji": "⚖️",
    "keywords": "rent, money, emergency",
    "blurb": "Up to $3,000, no repayment",
    "tag": "CUNY Law only",
    "eligibility": [
      "Currently enrolled CUNY Law students",
      "Limited funds, rolling review"
    ],
    "summary": "Short-term grants for unexpected expenses.",
    "howToClaim": [
      "Apply as soon as it happens, using the form on the page",
      "If asked, email bills to emergency.grants@law.cuny.edu"
    ],
    "sourceUrl": "https://www.law.cuny.edu/students/student-emergency-grants-funds/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "gets": [
      "Up to $3,000 per calendar year, one award per emergency",
      "You do not repay it",
      "Not covered: old college debt, tuition or fees, legal representation in criminal or disciplinary cases, or long-term needs"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "cuny-reconnect",
    "limited": true,
    "name": "CUNY Reconnect",
    "category": "Money & careers",
    "colleges": "all",
    "cost": "grant",
    "value": "Tuition aid",
    "emoji": "🔁",
    "keywords": "tuition, money",
    "blurb": "Money to finish your degree",
    "tag": "Returning adults",
    "eligibility": [
      "NYC Reconnect: 24+, NYC resident, HS diploma or GED, returning or new adult learner, Satisfactory Academic Progress; grants limited, at college discretion",
      "NYC colleges: Baruch, Brooklyn, City, Hunter, John Jay, Lehman, Queens, York, SLU, SPS, Public Health",
      "NYS Reconnect: 25–55 on Jan 1 of your semester, NY resident or in-state eligible, approved high-demand associate program",
      "NYS colleges: BMCC, Bronx, Hostos, Kingsborough, Guttman, LaGuardia, Queensborough, Staten Island, Medgar Evers, City Tech",
      "NYS: no prior degree (nursing excepted; allowed from Spring 2027)",
      "NYS: file FAFSA (the federal financial aid form) and apply for TAP or DREAM Act if eligible"
    ],
    "summary": "Tuition coverage and grants for adults returning to college.",
    "howToClaim": [
      "NYS: no application; file FAFSA (the federal financial aid form) and TAP or DREAM Act, you're reviewed automatically",
      "NYC: use Get Help or Virtual Consultation to reach a Navigator"
    ],
    "sourceUrl": "https://www.cuny.edu/reconnect/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "keep": [
      "NYS: 6+ credits a semester, 12+ a year, Satisfactory Academic Progress, finish in 10 semesters",
      "NYS: file FAFSA (the federal financial aid form) and apply for TAP (state aid) if eligible",
      "NYC Reconnect: the page states no rule to keep it once you get it"
    ],
    "gets": [
      "NYS Reconnect: covers tuition, fees and books at CUNY community and comprehensive colleges",
      "NYC Reconnect (senior colleges): completion, debt forgiveness or retention grants. The page does not state an amount; grants are limited",
      "A Navigator, an advisor who helps you re-enroll"
    ]
  },
  {
    "id": "cuny-career-launch",
    "remind": "2027-01-11",
    "limited": true,
    "name": "CUNY Career Launch",
    "category": "Money & careers",
    "colleges": "all",
    "cost": "paid",
    "value": "$20/hr",
    "emoji": "☀️",
    "keywords": "job, internship",
    "closed": true,
    "reopens": "2027-01-11",
    "blurb": "$20/hour paid summer internship",
    "tag": "Applications open Jan 11",
    "eligibility": [
      "Ages 18–24, enrolled undergraduate, 2.0+ GPA",
      "No prior paid internship in college",
      "Eligible to work in the US"
    ],
    "summary": "19 hours a week for 8 weeks at NYC nonprofits or government.",
    "howToClaim": [
      "Apply from January 11, 2027 for Summer 2027",
      "Questions: css.careerlaunch@qc.cuny.edu, 718-570-0566"
    ],
    "sourceUrl": "https://www.qc.cuny.edu/academics/ee/?p=17832",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "gets": [
      "$20 an hour before taxes",
      "19 hours a week for 8 weeks, early July to mid August, including one week of training"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "cuny-spring-forward",
    "remind": "2027-09-01",
    "name": "CUNY Spring Forward",
    "category": "Money & careers",
    "colleges": "all",
    "cost": "paid",
    "value": "$20/hr",
    "emoji": "🌷",
    "keywords": "job, internship",
    "closed": true,
    "blurb": "$20/hour paid spring internship",
    "tag": "Closed for now",
    "eligibility": [
      "CUNY undergraduates, all majors"
    ],
    "summary": "15 hours a week for 9 weeks at NYC nonprofits or government.",
    "howToClaim": [
      "Check back next September for Spring 2028",
      "Questions: css.springforward@qc.cuny.edu, 718-570-0566"
    ],
    "sourceUrl": "https://www.qc.cuny.edu/academics/ee/cuny-spring-forward",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "gets": [
      "$20 an hour",
      "15 hours a week for 9 weeks in the spring"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "york-handshake-career-platform",
    "name": "Handshake",
    "category": "Money & careers",
    "colleges": [
      "york"
    ],
    "cost": "free",
    "value": "Free",
    "emoji": "🤝",
    "keywords": "job, internship",
    "blurb": "Jobs, internships and coaching",
    "tag": "York login",
    "eligibility": [
      "York students and alumni",
      "Alumni without an account can request one"
    ],
    "summary": "Listings, recruiter events, resume samples and career coaching.",
    "howToClaim": [
      "Open York Career Services login",
      "Choose Current Students: Single Sign-On and use CUNY Login"
    ],
    "sourceUrl": "https://www.york.cuny.edu/career-services/intern-volunteer/handshake",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "hostos-suited-for-success",
    "name": "Suited for Success",
    "category": "Money & careers",
    "colleges": [
      "hostos"
    ],
    "cost": "free",
    "value": "Free",
    "emoji": "👔",
    "keywords": "suit, clothes, interview",
    "blurb": "Free interview clothes",
    "tag": "Hostos only",
    "eligibility": [
      "Hostos students and recent graduates",
      "Need a scheduled interview or professional event"
    ],
    "summary": "Business suits, professional clothes and accessories.",
    "howToClaim": [
      "Email agonzalez@hostos.cuny.edu about your interview or event"
    ],
    "sourceUrl": "https://hostos.cuny.edu/Administrative-Offices/Career-Services-Office/Students/Job-Preparation/Suited-for-Success",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "lehman-career-closet",
    "name": "Lightning Career Closet",
    "category": "Money & careers",
    "colleges": [
      "lehman"
    ],
    "cost": "free",
    "value": "No listed price",
    "emoji": "👗",
    "keywords": "suit, clothes, interview",
    "blurb": "Professional clothes, no listed price",
    "tag": "Lehman only",
    "eligibility": [
      "Current Lehman undergrad and grad students",
      "By appointment",
      "Items may be unwashed or imperfect"
    ],
    "summary": "Gently used blazers, pants, dresses, ties and shoes.",
    "howToClaim": [
      "Book on the page or email basic.needs@lehman.cuny.edu",
      "Bring a bag to Old Gym Suite 302"
    ],
    "hours": "Wed 10–7:45, Thu 10–4:45",
    "sourceUrl": "https://www.lehman.edu/student-affairs/basic-needs-center/career-closet/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "hostos-financial-empowerment-center",
    "limited": true,
    "name": "Financial counseling",
    "category": "Money & careers",
    "colleges": [
      "hostos"
    ],
    "anyCuny": true,
    "cost": "free",
    "value": "Free",
    "emoji": "💰",
    "blurb": "Free one-on-one money help",
    "tag": "Ages 18+",
    "eligibility": [
      "18+ and live or work in NYC",
      "Income and immigration status don't matter"
    ],
    "summary": "Budgeting, credit, savings, debt and bank accounts.",
    "howToClaim": [
      "Ask Hostos One Stop Resource Center for an appointment"
    ],
    "sourceUrl": "https://hostos.cuny.edu/Programs/One-Stop-Resource-Center/FREE-Financial-Info",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "cuny-citizenship-now",
    "name": "CUNY Citizenship Now!",
    "category": "Family, ID and legal help",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🗽",
    "keywords": "immigration, lawyer, daca, green card",
    "blurb": "Free immigration legal help",
    "eligibility": [
      "CUNY students and non-students",
      "BMCC site: CUNY students, consultations only",
      "Monday–Friday, 9–5; full-time sites by appointment; some council sites virtual only"
    ],
    "summary": "Help with citizenship, family petitions, TPS and DACA.",
    "howToClaim": [
      "Email citizenshipnowinfo@cuny.edu or request a callback",
      "Council sites: call 212-652-2071"
    ],
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/communications-marketing/citizenship-now/about/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "bmcc-student-laptop-loaner",
    "name": "Laptop loaner",
    "category": "Laptops",
    "colleges": [
      "bmcc"
    ],
    "cost": "free",
    "value": "Free loan",
    "emoji": "💻",
    "keywords": "computer, ipad, tablet, laptop",
    "blurb": "Borrow a laptop all semester",
    "tag": "BMCC only",
    "eligibility": [
      "Registered this semester, with proof",
      "Limited supply, reservation only"
    ],
    "summary": "One laptop per student, no fee listed.",
    "howToClaim": [
      "Reserve at bmcc.webcheckout.net with CUNY Login",
      "Pick up within 5 business days: 199 Chambers St, S-135",
      "Bring proof of registration",
      "Confirm the room (page also lists S-141): loaner@bmcc.cuny.edu"
    ],
    "hours": "Pickup Tue–Thu 9:30–4:30",
    "sourceUrl": "https://www.bmcc.cuny.edu/irt/it/student-laptop-loaner",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "keep": [
      "Return at semester end or if you leave BMCC",
      "Renew in person with proof of registration"
    ],
    "gets": [
      "A laptop for the semester, one per student, while supplies last",
      "The page states no fee"
    ],
    "ends": [
      "A reservation not picked up in 5 business days is cancelled"
    ]
  },
  {
    "id": "city-tech-device-loan",
    "name": "City Tech device loan",
    "category": "Laptops",
    "colleges": [
      "city-tech"
    ],
    "cost": "free",
    "value": "Free loan",
    "emoji": "📲",
    "keywords": "computer, ipad, tablet, laptop",
    "blurb": "Borrow an iPad",
    "tag": "City Tech only",
    "eligibility": [
      "Enrolled City Tech students without a computer or internet",
      "City Tech ID for pickup",
      "Laptops and MacBooks: only for students in specialized technology courses"
    ],
    "summary": "Keep it while enrolled; Chromebook and hotspot guides too.",
    "howToClaim": [
      "Fill out the form at citytech.cuny.edu/loaner",
      "Form was labeled Fall 2026; check it's open",
      "Questions: StudentHelpDesk@citytech.cuny.edu, 718-260-4900"
    ],
    "sourceUrl": "https://www.citytech.cuny.edu/device-loan",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "ends": [
      "Lost device: you pay its original price",
      "Damage: you pay the repair cost",
      "Not returning it can mean paying for a replacement, losing the right to borrow and a hold on your account"
    ],
    "gets": [
      "An iPad to use while you are enrolled"
    ],
    "keep": [
      "Return it at the end of each academic year, or right away if you withdraw",
      "Report a lost or stolen device to the college right away"
    ],
    "moreSources": [
      "https://www.citytech.cuny.edu/loaner/"
    ]
  },
  {
    "id": "baruch-technology-loan",
    "name": "Technology loan desk",
    "category": "Laptops",
    "colleges": [
      "baruch",
      "professional-studies"
    ],
    "cost": "free",
    "value": "Free loan",
    "emoji": "📷",
    "keywords": "computer, ipad, tablet, laptop",
    "blurb": "Borrow laptops, iPads, cameras",
    "tag": "Baruch and SPS",
    "eligibility": [
      "Enrolled Baruch students with ID; CUNY SPS students can borrow some laptops (same-day, on campus)"
    ],
    "summary": "Also chargers and calculators; same-day to semester loans.",
    "howToClaim": [
      "Bring ID to the library's 3rd-floor desk (weekends: 2nd-floor Circulation)",
      "Check desk hours first"
    ],
    "sourceUrl": "https://library.baruch.cuny.edu/students/borrowing-library-materials/technology-loan-service/",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28",
    "ends": [
      "Late fees per day: $15 laptops and cameras, $5 graphing calculators and headphones, $1 other"
    ],
    "gets": [
      "Laptops, chargers and calculators, from same-day to semester loans"
    ],
    "keep": [
      "Return each item by its due date"
    ]
  },
  {
    "id": "github-student-developer-pack",
    "name": "GitHub Student Developer Pack",
    "category": "Software",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🐙",
    "keywords": "coding, programming",
    "blurb": "Free developer tools and offers",
    "eligibility": [
      "CUNY students with a student email"
    ],
    "summary": "Developer tools and partner offers for students.",
    "howToClaim": [
      "Verify your student email on GitHub",
      "Apply through GitHub Education"
    ],
    "sourceUrl": "https://education.github.com/pack",
    "addedOn": "2026-12-18",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "bmcc-panther-pantry",
    "name": "Panther Pantry",
    "category": "Food",
    "colleges": [
      "bmcc"
    ],
    "cost": "free",
    "value": "Free",
    "emoji": "🐾",
    "keywords": "groceries, free food, hungry, pantry",
    "blurb": "Free groceries at BMCC",
    "tag": "At BMCC",
    "eligibility": [
      "BMCC students who have trouble affording food"
    ],
    "summary": "Non-perishable, refrigerated and frozen food to take home, including halal, vegan and gluten-free.",
    "howToClaim": [
      "Walk into the ARC, 199 Chambers St., Room S-230",
      "Meet with staff to be assessed"
    ],
    "hours": "Mon–Fri 8 a.m.–6:30 p.m. Sat 10 a.m.–1 p.m., pre-packed bags only.",
    "pantry": true,
    "phone": "212-220-8195",
    "sourceUrl": "https://www.bmcc.cuny.edu/student-affairs/arc/panther-pantry/",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "john-jay-food-pantry",
    "name": "John Jay Food Pantry",
    "category": "Food",
    "colleges": [
      "john-jay"
    ],
    "cost": "free",
    "value": "Free",
    "emoji": "🥦",
    "keywords": "groceries, free food, hungry, pantry",
    "blurb": "Free groceries, once a week",
    "tag": "John Jay only",
    "eligibility": [
      "Currently enrolled John Jay students",
      "One visit per week"
    ],
    "summary": "Free groceries from the John Jay Wellness Center.",
    "howToClaim": [
      "Visit the Wellness Center, L68.00NB",
      "Show your student ID",
      "Do the short check-in interview"
    ],
    "hours": "Mon–Thu 10 a.m.–3 p.m.",
    "pantry": true,
    "sourceUrl": "https://www.jjay.cuny.edu/student-life/wellness-center/food-pantry",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28",
    "keep": [
      "Proof of enrollment once per semester"
    ]
  },
  {
    "id": "laguardia-food-pantry",
    "name": "Food4Students Pantry",
    "category": "Food",
    "colleges": [
      "laguardia"
    ],
    "cost": "free",
    "value": "Free",
    "emoji": "🥗",
    "keywords": "groceries, free food, hungry, pantry",
    "blurb": "Free groceries at LaGuardia",
    "tag": "At LaGuardia",
    "eligibility": [
      "LaGuardia students",
      "New users register by email first"
    ],
    "summary": "Free groceries, toiletries, snacks and lunches, with evening pickup lockers.",
    "howToClaim": [
      "Email laguardiacares@lagcc.cuny.edu to register",
      "Order online through PantrySoft",
      "Pick up at C-235, or from evening lockers"
    ],
    "hours": "Mon–Fri 9–5 at C-235",
    "pantry": true,
    "phone": "718-482-5135",
    "sourceUrl": "https://www.laguardia.edu/cares/",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "bcc-hope-market",
    "name": "Bronco HOPE Market",
    "category": "Food",
    "colleges": [
      "bronx"
    ],
    "cost": "free",
    "value": "Free",
    "emoji": "🐎",
    "keywords": "groceries, free food, hungry, pantry",
    "blurb": "Free groceries every other week",
    "tag": "At BCC",
    "eligibility": [
      "Bronx Community College students",
      "Shop every other week"
    ],
    "summary": "Free groceries, plus emergency food bags and healthy snacks on campus.",
    "howToClaim": [
      "Fill out the BCC HOPE Intake Form",
      "Check the Market schedule for the next date",
      "Pick up at Nichols Hall, Room 103"
    ],
    "pantry": true,
    "phone": "718-289-5179",
    "sourceUrl": "https://www.bcc.cuny.edu/campus-resources/bcc-hope/",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "guttman-grizzly-pantry",
    "name": "Grizzly Pantry",
    "category": "Food",
    "colleges": [
      "guttman"
    ],
    "anyCuny": true,
    "cost": "free",
    "value": "Free",
    "emoji": "🐻",
    "keywords": "groceries, free food, hungry, pantry",
    "blurb": "Free groceries at Guttman",
    "tag": "Any CUNY student",
    "eligibility": [
      "Any CUNY student"
    ],
    "summary": "Shelf-stable, refrigerated and frozen food, based on availability.",
    "howToClaim": [
      "Go to room LL006A"
    ],
    "hours": "Mon–Fri 9 a.m.–5 p.m.",
    "pantry": true,
    "phone": "646-313-8857",
    "sourceUrl": "https://guttman.cuny.edu/students/connect-center/",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "laguardia-laptop-loan",
    "name": "LaGuardia laptop loan",
    "category": "Laptops",
    "colleges": [
      "laguardia"
    ],
    "cost": "free",
    "value": "Free loan",
    "emoji": "🖥️",
    "keywords": "computer, ipad, tablet, laptop",
    "blurb": "Borrow a laptop for 7 days",
    "tag": "LaGuardia only",
    "eligibility": [
      "Students only",
      "First come, first served, not during intersession"
    ],
    "summary": "Borrow a laptop or iPad from the library's Media Help Desk.",
    "howToClaim": [
      "Go to the Media Help Desk, E-101",
      "Read the loan guidelines linked on the page",
      "Return it with the case and power supply"
    ],
    "sourceUrl": "https://library.laguardia.edu/services/media/",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28",
    "gets": [
      "A laptop or iPad for 7 days maximum, no renewals"
    ],
    "ends": [
      "$15 per day late fee",
      "You pay repair or replacement if it is lost, damaged or stolen",
      "A lost item also costs you your technology borrowing privileges"
    ],
    "keep": [
      "Return it within 7 days with the case and power supply (iPads also need the cover and cable), or it counts as late"
    ],
    "moreSources": [
      "https://library.laguardia.edu/services/media/equipment-loan-guidelines/"
    ]
  },
  {
    "id": "bcc-device-loan",
    "name": "BCC device loaners",
    "category": "Laptops",
    "colleges": [
      "bronx"
    ],
    "cost": "free",
    "value": "Free loan",
    "emoji": "⌨️",
    "keywords": "computer, ipad, tablet, laptop",
    "blurb": "Borrow a laptop per semester",
    "tag": "BCC only",
    "eligibility": [
      "BCC students"
    ],
    "summary": "Chromebooks, iPads and laptops to borrow for the semester.",
    "howToClaim": [
      "Contact the Technology Service Center: tsc@bcc.cuny.edu or 718-289-5970"
    ],
    "sourceUrl": "https://www.bcc.cuny.edu/information-technology/technology-support-services-students/",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28",
    "gets": [
      "A Chromebook, iPad or laptop for the semester, as available"
    ],
    "keep": [
      "The page does not state return rules: ask the Technology Service Center"
    ]
  },
  {
    "id": "john-jay-emergency-grant",
    "name": "John Jay emergency grant",
    "category": "Money & careers",
    "colleges": [
      "john-jay"
    ],
    "cost": "grant",
    "value": "Grant",
    "emoji": "🚨",
    "keywords": "rent, money, emergency",
    "blurb": "Emergency help, no repayment",
    "tag": "John Jay only",
    "eligibility": [
      "Currently enrolled this semester",
      "Tried financial aid and other options first",
      "Unexpected, urgent expense"
    ],
    "summary": "One-time help with an unexpected emergency that could keep you from staying in school.",
    "howToClaim": [
      "Complete the application form",
      "Write a 500-word personal statement",
      "Attach supporting documents"
    ],
    "sourceUrl": "https://www.jjay.cuny.edu/student-life/wellness-center/emergency-funding",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28",
    "gets": [
      "One-time grant. The page does not state an amount",
      "You do not repay it. Money for most expenses is paid straight to the company you owe",
      "Not covered: planned moves, regular rent, routine bills, credit card debt, legal fees or laptops",
      "Also not covered: tuition"
    ],
    "keep": [
      "Finish a Financial Wellness and Budgeting session, or the money is not released"
    ],
    "ends": [
      "May be taxable income"
    ]
  },
  {
    "id": "bcc-petrie-emergency-grant",
    "name": "BCC emergency grant",
    "category": "Money & careers",
    "colleges": [
      "bronx"
    ],
    "cost": "grant",
    "value": "Grant",
    "emoji": "🪙",
    "keywords": "rent, money, emergency",
    "blurb": "Help with a financial emergency",
    "tag": "BCC only",
    "eligibility": [
      "Enrolled in courses for a degree program (matriculated)",
      "Registered with BCC HOPE",
      "Typed statement and documents"
    ],
    "summary": "Carroll & Milton Petrie grant for rent, medical, childcare and other emergencies.",
    "howToClaim": [
      "Fill out the BCC HOPE Intake Form",
      "A HOPE case manager checks eligibility and helps you apply"
    ],
    "sourceUrl": "https://www.bcc.cuny.edu/campus-resources/bcc-hope/",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28",
    "gets": [
      "Emergency grant. The page does not state an amount",
      "Can help with rent, utilities, childcare, medical costs, lost income, food, transportation and more",
      "You may receive it only once, depending on the emergency"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "guttman-emergency-grant",
    "name": "Guttman emergency grant",
    "category": "Money & careers",
    "colleges": [
      "guttman"
    ],
    "cost": "grant",
    "value": "Grant",
    "emoji": "🧯",
    "keywords": "rent, money, emergency",
    "blurb": "Emergency bills, no repayment",
    "tag": "Guttman only",
    "eligibility": [
      "Currently enrolled, any immigration status"
    ],
    "summary": "Help with rent, utilities, childcare, medical bills and books in an emergency.",
    "howToClaim": [
      "Complete the Online Universal Student Application",
      "Send the documents they email you"
    ],
    "sourceUrl": "https://guttman.cuny.edu/students/connect-center/",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28",
    "gets": [
      "Emergency grant. The page does not state an amount",
      "You do not repay it. Most of the time it is paid straight to the company you owe"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "laguardia-clothing-boutique",
    "name": "LaGuardia clothing boutique",
    "category": "Family, ID and legal help",
    "colleges": [
      "laguardia"
    ],
    "cost": "free",
    "value": "Free",
    "emoji": "👕",
    "keywords": "clothes, shoes, baby",
    "blurb": "Free clothes and baby items",
    "tag": "At LaGuardia",
    "eligibility": [
      "While supplies last"
    ],
    "summary": "Free new and gently used clothing, shoes, accessories and baby items.",
    "howToClaim": [
      "Ask to visit at Room C-235"
    ],
    "hours": "Daily 10 a.m.–3 p.m.",
    "sourceUrl": "https://www.laguardia.edu/cares/",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "laguardia-basic-needs-grant",
    "name": "LaGuardia basic needs grant",
    "category": "Money & careers",
    "colleges": [
      "laguardia"
    ],
    "cost": "grant",
    "value": "Up to $3,000",
    "emoji": "🤲",
    "keywords": "rent, money, emergency",
    "blurb": "Help with rent and bills",
    "tag": "LaGuardia only",
    "eligibility": [
      "LaGuardia degree or continuing education students, full or part time",
      "Any citizenship status",
      "Apply for Fall or Spring"
    ],
    "summary": "Money for rent, transit, childcare, books, bills or medical costs.",
    "howToClaim": [
      "Open the Basic Needs Grant Application on the LaGuardia CARES page",
      "Send the documents listed for your expense"
    ],
    "sourceUrl": "https://www.laguardia.edu/cares/",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28",
    "gets": [
      "Petrie emergency help from $100 to $3,000",
      "Not covered: tuition"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ],
    "ends": [
      "No award after two academic years in a row of awards"
    ]
  },
  {
    "id": "guttman-hot-meals",
    "name": "Guttman hot lunch",
    "category": "Food",
    "colleges": [
      "guttman"
    ],
    "cost": "free",
    "closed": true,
    "reopens": "2027-03-03",
    "value": "Free",
    "emoji": "🍱",
    "keywords": "meal, lunch, food, hungry",
    "blurb": "One hot lunch each week",
    "tag": "At Guttman",
    "eligibility": [
      "Offered only in the Fall 1 and Spring 1 terms",
      "Spring 1 2027 classes begin March 3"
    ],
    "summary": "A prepared hot meal once a week in the Grizzly Pantry.",
    "howToClaim": [
      "Go to the Grizzly Pantry, Room LL006A",
      "Pick up your lunch"
    ],
    "sourceUrl": "https://guttman.cuny.edu/students/connect-center/",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "wsj-academic-pass",
    "name": "Wall Street Journal",
    "category": "Research & academic",
    "colleges": "all",
    "cost": "free",
    "value": "Free",
    "emoji": "🗞️",
    "keywords": "news, newspaper, wsj",
    "blurb": "News site and app",
    "eligibility": [
      "CUNY students, faculty and staff"
    ],
    "summary": "Full digital Wall Street Journal (normally $39 a month).",
    "howToClaim": [
      "Open the CUNY Wall Street Journal guide",
      "Choose the registration page",
      "Sign in with CUNY Login and create your account"
    ],
    "sourceUrl": "https://guides.cuny.edu/wsj",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28",
    "price": "$39/mo",
    "priceSource": "https://guides.cuny.edu/wsj",
    "valueUsd": 39,
    "period": "month"
  },
  {
    "id": "bmcc-lunch-discounts",
    "name": "BMCC lunch discounts",
    "category": "Food",
    "colleges": [
      "bmcc"
    ],
    "cost": "discount",
    "value": "10–15% off",
    "emoji": "🥯",
    "keywords": "restaurant, coffee, bagel, discount",
    "blurb": "Cheaper food near campus",
    "tag": "BMCC only",
    "eligibility": [
      "Show a valid BMCC student ID"
    ],
    "summary": "BQ Bagels 15%, Joe & the Juice 15% (app), Hummus & Pita, Van Leeuwen and Zucker's 10%.",
    "howToClaim": [
      "Check the BMCC discounts page",
      "Show your BMCC ID when you pay"
    ],
    "sourceUrl": "https://www.bmcc.cuny.edu/student-affairs/discounts/",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "hunter-laptop-loan",
    "name": "Hunter laptop loan",
    "category": "Laptops",
    "colleges": [
      "hunter"
    ],
    "cost": "free",
    "value": "Free loan",
    "emoji": "🧑‍💻",
    "keywords": "computer, ipad, tablet, laptop, chromebook",
    "blurb": "Borrow a laptop or iPad",
    "tag": "Hunter only",
    "eligibility": [
      "Current Hunter students",
      "For laptops: matriculated (in a degree program)",
      "No fines or blocks on your library account",
      "Bring your Hunter ID and a second photo ID",
      "First come, first served; some models may all be out"
    ],
    "summary": "Borrow laptops, Chromebooks or iPads. Most laptop loans are 3 hours or all day.",
    "howToClaim": [
      "Go to the Technology Loan Desk, Cooperman Library, 3rd floor",
      "Show both IDs",
      "Sign the loan agreement"
    ],
    "sourceUrl": "https://library.hunter.cuny.edu/technology-loans",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28",
    "ends": [
      "Late laptop: $40 per hour, plus $10 per 15 minutes",
      "Late iPad: $50 per day",
      "Lost or damaged laptop: $1,000 (Dell, Lenovo, Chromebook) or $2,000 (MacBook)",
      "Lost or damaged iPad: $500; iPad charger: $40"
    ],
    "gets": [
      "Short loans: laptops for 3 hours or all day, iPads for 3 days",
      "Some laptops and iPads for the whole semester, while they last"
    ],
    "keep": [
      "Return short loans 1 hour before the library closes",
      "Semester loans are due the last day of the semester (Fall 2026: Dec 21 by noon)"
    ]
  },
  {
    "id": "csi-emergency-grant",
    "name": "CSI emergency grant",
    "category": "Money & careers",
    "colleges": [
      "csi"
    ],
    "cost": "grant",
    "value": "$500–$2,000 avg",
    "emoji": "🐬",
    "keywords": "rent, money, emergency",
    "blurb": "Help with a sudden crisis",
    "tag": "CSI only",
    "eligibility": [
      "Matriculated CSI student (in a degree program)",
      "Good academic and financial standing",
      "Sudden, documented emergency"
    ],
    "summary": "Carroll and Milton Petrie grant. The page says the average award is $500–$2,000.",
    "howToClaim": [
      "Read the rules on the Emergency Funding page",
      "Apply with documents that show the emergency"
    ],
    "sourceUrl": "https://www.csi.cuny.edu/campus-life/student-services/emergency-funding",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28",
    "gets": [
      "Average award $500 to $2,000, based on need and funds",
      "One application per academic year",
      "Not covered: tuition, fees, campus housing, debts to CSI, credit cards, legal costs, child support or problems from before the emergency"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "csi-health-center",
    "name": "CSI Health Center",
    "category": "Health",
    "colleges": [
      "csi"
    ],
    "cost": "free",
    "value": "Free",
    "emoji": "🩺",
    "keywords": "doctor, nurse, health",
    "blurb": "Free health visits on campus",
    "tag": "CSI only",
    "eligibility": [
      "Registered CSI students"
    ],
    "summary": "Confidential health and wellness services at no cost.",
    "howToClaim": [
      "Call 718-982-3045 or go to Room 1C-112",
      "Walk in if staff are free"
    ],
    "hours": "Mon–Fri 9–5",
    "sourceUrl": "https://www.csi.cuny.edu/campus-life/student-services/health-and-wellness-services",
    "addedOn": "2026-12-23",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "ccny-emergency-grant",
    "name": "City College emergency grant",
    "category": "Money & careers",
    "colleges": [
      "city"
    ],
    "cost": "grant",
    "value": "Grant",
    "emoji": "🧰",
    "keywords": "money, emergency, rent",
    "tag": "City College only",
    "eligibility": [
      "Matriculated (in a degree program), 2.0+ GPA (3.0 for graduate students)",
      "You do not owe City College tuition"
    ],
    "blurb": "Help in a money emergency",
    "summary": "One-time help with a sudden, short-term money crisis.",
    "howToClaim": [
      "Read the rules on the Emergency Grants page",
      "Apply with documents; reviews are rolling until funds run out"
    ],
    "sourceUrl": "https://www.ccny.cuny.edu/health-wellness/emergency-grants-program",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28",
    "gets": [
      "One grant in your time at City College, with a lifetime maximum. The page does not state an amount",
      "Can cover rent, bills, groceries, childcare, a winter coat or interview suit, travel for family illness or death, and stolen belongings",
      "Not covered: tuition, fees, old college debt or non-emergency travel"
    ],
    "keep": [
      "Be enrolled both when you apply and when the grant is paid"
    ]
  },
  {
    "id": "brooklyn-college-emergency-grant",
    "name": "Brooklyn College emergency grant",
    "category": "Money & careers",
    "colleges": [
      "brooklyn"
    ],
    "cost": "grant",
    "value": "Up to $1,500",
    "emoji": "🪂",
    "keywords": "money, emergency, rent",
    "tag": "Brooklyn College only",
    "eligibility": [
      "Enrolled, tuition paid, good conduct record",
      "2.0+ GPA (3.0 for graduate students)"
    ],
    "blurb": "Help in a money emergency",
    "summary": "One-time grant for an unexpected emergency.",
    "howToClaim": [
      "Open the Student Emergency Grant page",
      "Apply and attach documents for your emergency"
    ],
    "sourceUrl": "https://www.brooklyn.edu/dosa/student-support-services/student-emergency-grant/",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28",
    "gets": [
      "Up to $1,500",
      "One grant in your time at Brooklyn College",
      "Not covered: tuition, college debts or legal help"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "sps-emergency-grant",
    "name": "SPS emergency grant",
    "category": "Money & careers",
    "colleges": [
      "professional-studies"
    ],
    "cost": "grant",
    "value": "Up to $3,000",
    "emoji": "🧷",
    "keywords": "money, emergency, rent",
    "tag": "SPS only",
    "eligibility": [
      "Registered this semester in a bachelor's or master's program",
      "Certificate and non-degree students cannot apply",
      "Hardship within the past 3 months, living in the U.S."
    ],
    "blurb": "Help in a money emergency",
    "summary": "Help with a sudden money emergency.",
    "howToClaim": [
      "Read the rules on the Student Emergency Grant page",
      "Apply with documents that show the hardship"
    ],
    "sourceUrl": "https://sps.cuny.edu/financial-aid-and-tuition/short-term-assistance/student-emergency-grant",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28",
    "gets": [
      "Up to $3,000, based on need; no more than one award every 12 months",
      "Not covered: tuition, old school debt, textbooks, credit cards, loans, legal help, electronics, transportation or upcoming expenses"
    ],
    "keep": [
      "Take part in follow-up questionnaires and interviews"
    ]
  },
  {
    "id": "bmcc-emergency-grant",
    "name": "BMCC emergency grant",
    "category": "Money & careers",
    "colleges": [
      "bmcc"
    ],
    "cost": "grant",
    "closed": true,
    "value": "Grant",
    "emoji": "🫂",
    "keywords": "money, emergency, rent",
    "tag": "BMCC only",
    "eligibility": [
      "Currently enrolled, matriculated (in a degree program)"
    ],
    "blurb": "Help in a money emergency",
    "summary": "Help with rent, utilities, textbooks and other emergencies.",
    "howToClaim": [
      "Email ARC@bmcc.cuny.edu with the subject: Requesting Emergency Grant Application",
      "Include your name, CUNYfirst number and phone number",
      "Fall 2026 requests closed Nov 6; the page gives no spring date yet"
    ],
    "sourceUrl": "https://www.bmcc.cuny.edu/student-affairs/arc/",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28",
    "gets": [
      "Emergency grant. The page does not state an amount",
      "Can help with rent, utilities, textbooks and other emergencies",
      "Not covered: tuition"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "baruch-emergency-fund",
    "name": "Baruch emergency fund",
    "category": "Money & careers",
    "colleges": [
      "baruch"
    ],
    "cost": "grant",
    "closed": true,
    "reopens": "2027-01-27",
    "value": "Grant",
    "emoji": "🕰️",
    "keywords": "money, emergency, rent",
    "tag": "Baruch only",
    "eligibility": [
      "Enrolled this semester, good conduct record",
      "2.0+ GPA (3.0 for graduate students)"
    ],
    "blurb": "Help in a money emergency",
    "summary": "One-time grant for a short-term emergency.",
    "howToClaim": [
      "Meet the requirements on the Student Emergency Fund page",
      "Apply there, then meet with the Dean of Students office",
      "Not reviewed in Winter 2027; reopens Jan 27, 2027"
    ],
    "sourceUrl": "https://studentaffairs.baruch.cuny.edu/dean-of-students/emergencyfunds/",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28",
    "gets": [
      "Emergency grant. The page does not state an amount",
      "Not covered: tuition or college debts"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "city-tech-emergency-grant",
    "name": "City Tech emergency grant",
    "category": "Money & careers",
    "colleges": [
      "city-tech"
    ],
    "cost": "grant",
    "value": "Grant",
    "emoji": "💵",
    "keywords": "money, emergency, rent",
    "tag": "City Tech only",
    "eligibility": [
      "Enrolled this semester, 2.0+ GPA, good conduct"
    ],
    "blurb": "Help in a money emergency",
    "summary": "Petrie grant for an unexpected hardship.",
    "howToClaim": [
      "Open the Student Emergency Grant page",
      "Fill out the CUNY Petrie application"
    ],
    "sourceUrl": "https://www.citytech.cuny.edu/relief/",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28",
    "gets": [
      "Emergency grant. The page does not state an amount",
      "Can help with lost work, fire, overdue bills, family illness or death travel, housing, childcare, food and transportation",
      "Not covered: tuition or other college debts"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "hunter-emergency-funding",
    "name": "Hunter emergency funding",
    "category": "Money & careers",
    "colleges": [
      "hunter"
    ],
    "cost": "grant",
    "value": "Grant",
    "emoji": "🪜",
    "keywords": "money, emergency, rent",
    "tag": "Hunter only",
    "eligibility": [
      "Matriculated (in a degree program) and in classes that semester",
      "Upload your Hunter ID and State ID"
    ],
    "blurb": "Help in a money emergency",
    "summary": "Help to stay in school during a short-term money emergency.",
    "howToClaim": [
      "Open Emergency Support and Resources",
      "Submit the Emergency Funding Application"
    ],
    "sourceUrl": "https://www.hunter.cuny.edu/students/health-wellness/emergency-support-resources/",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28",
    "gets": [
      "Emergency money for a short-term crisis. The page does not state an amount"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "hostos-emergency-grant",
    "name": "Hostos emergency grant",
    "category": "Money & careers",
    "colleges": [
      "hostos"
    ],
    "cost": "grant",
    "value": "Grant",
    "emoji": "🧭",
    "keywords": "money, emergency, rent",
    "tag": "Hostos only",
    "eligibility": [
      "Hostos students; ask Single Stop what applies to you"
    ],
    "blurb": "Help in a money emergency",
    "summary": "Petrie and Gerstner emergency help through Single Stop.",
    "howToClaim": [
      "Contact Single Stop at Hostos",
      "Ask about the Petrie Student Emergency Grant"
    ],
    "sourceUrl": "https://www.hostos.cuny.edu/Programs/Single-Stop-USA-Resource-Center/Hostos-Supplemental-Resources",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28",
    "gets": [
      "Petrie and Gerstner emergency grants. The page does not state an amount"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "kingsborough-emergency-fund",
    "name": "Kingsborough emergency fund",
    "category": "Money & careers",
    "colleges": [
      "kingsborough"
    ],
    "cost": "grant",
    "value": "Grant",
    "emoji": "🔑",
    "keywords": "money, emergency, rent",
    "tag": "Kingsborough only",
    "eligibility": [
      "Matriculated (in a degree program) and registered this semester",
      "Not if you already had a Petrie or KCC COVID-19 emergency grant"
    ],
    "blurb": "Help in a money emergency",
    "summary": "One-time grant for a short-term money emergency.",
    "howToClaim": [
      "Complete the Scholarship Application",
      "Upload proof, like bills or an employer letter"
    ],
    "sourceUrl": "https://www.kbcc.cuny.edu/financialaid/other-grants-scholarships.html",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28",
    "gets": [
      "One-time grant. The page does not state an amount",
      "Can help with job loss, disasters, theft, dental or vision care, family death travel, homelessness, childcare, work clothing, meals and transportation",
      "Not covered: tuition, college debts or legal fees"
    ],
    "keep": [
      "Thank-you letter due in 30 days, or you cannot register",
      "Send a thank-you letter within 30 days, or you cannot register"
    ],
    "ends": [
      "$600 or more may be reported on a tax form",
      "Awards of $600 or more may be reported on a tax form"
    ]
  },
  {
    "id": "queensborough-emergency-grant",
    "name": "Queensborough emergency grant",
    "category": "Money & careers",
    "colleges": [
      "queensborough"
    ],
    "cost": "grant",
    "value": "Grant",
    "emoji": "🛡️",
    "keywords": "money, emergency, rent",
    "tag": "Queensborough only",
    "eligibility": [
      "Enrolled and in good academic standing"
    ],
    "blurb": "Help in a money emergency",
    "summary": "One-time Petrie grant for a short-term emergency.",
    "howToClaim": [
      "Apply online for the Petrie Emergency Grant",
      "Questions: ARC@qcc.cuny.edu"
    ],
    "sourceUrl": "https://www.qcc.cuny.edu/scholarships/",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28",
    "gets": [
      "One-time Petrie emergency grant. The page does not state an amount",
      "Not covered: tuition, fees, old debt, legal help or program licensing costs"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "slu-emergency-fund",
    "name": "SLU emergency fund",
    "category": "Money & careers",
    "colleges": [
      "labor-urban-studies"
    ],
    "cost": "grant",
    "value": "Up to $1,500",
    "emoji": "🧲",
    "keywords": "money, emergency, rent",
    "tag": "SLU only",
    "eligibility": [
      "Current SLU students"
    ],
    "blurb": "Help in a money emergency",
    "summary": "Help for a temporary money crisis.",
    "howToClaim": [
      "Read the Emergency Funding page",
      "Follow its steps to apply for the YLB Fund"
    ],
    "sourceUrl": "https://slu.cuny.edu/tuition-and-financial-aid/education-financing/emergency-funding/",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28",
    "gets": [
      "Up to $1,500 a semester, two awards per academic year at most",
      "Two funds: YLB and Petrie",
      "The YLB fund does not cover tuition, fees, old school debt, textbooks, credit cards or loans"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ],
    "ends": [
      "The school can reduce or cancel a grant if funds require it or you stop being eligible"
    ]
  },
  {
    "id": "graduate-center-emergency-grants",
    "name": "Grad Center emergency grants",
    "category": "Money & careers",
    "colleges": [
      "graduate-center"
    ],
    "cost": "grant",
    "value": "Up to $3,000",
    "emoji": "🐝",
    "keywords": "money, emergency, rent",
    "tag": "Grad Center only",
    "eligibility": [
      "Graduate Center students"
    ],
    "blurb": "Help in a money emergency",
    "summary": "Quick-response funds for unexpected emergencies.",
    "howToClaim": [
      "Press Apply Now on the Student Emergency Grants page",
      "Apply before paying the bill: Helping Hands pays the vendor"
    ],
    "sourceUrl": "https://www.gc.cuny.edu/fellowships-and-financial-aid/student-emergency-grants",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28",
    "gets": [
      "Up to $3,000",
      "One application per emergency",
      "Not covered: credit card debt, cable, phone or internet, computers (unless replacing a broken or stolen one), legal help, tuition, books, job training, immigration fees, CUNY Housing or CUNY payment delays"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "cuny-asap",
    "name": "ASAP (associate)",
    "category": "Money & careers",
    "colleges": [
      "bmcc",
      "bronx",
      "hostos",
      "kingsborough",
      "laguardia",
      "queensborough",
      "medgar-evers",
      "city-tech",
      "csi"
    ],
    "cost": "free",
    "top": true,
    "also": [
      "Transit"
    ],
    "value": "Free OMNY",
    "emoji": "🎒",
    "limited": true,
    "keywords": "money, metrocard, textbooks, tuition",
    "tag": "Full-time, NY residents",
    "eligibility": [
      "Current or newly accepted student at a participating college",
      "NYC or New York State resident",
      "Enroll full-time in an approved major",
      "BMCC: no more than 21 college credits"
    ],
    "blurb": "Support to finish your degree",
    "summary": "OMNY cards, textbook help and advisors for associate students.",
    "gets": [
      "OMNY card: unlimited free rides on subways, local buses, Staten Island Railway and Roosevelt Island Tram",
      "Free rides run from the first to the last day of the semester. Between semesters you pay: add your own money to the card",
      "The card does not cover express buses, NICE, Westchester Bee-Line, JFK AirTrain, LIRR or Metro-North",
      "Textbook money. The page does not state an amount",
      "Tuition and fee gap award: covers tuition and fees your financial aid does not (needs Pell or TAP). The page does not state an amount",
      "Your own advisor, career support, tutoring and priority registration"
    ],
    "keep": [
      "Stay full time every semester, in good academic standing. The CUNY page states no GPA number: ask your ASAP advisor",
      "Take any developmental courses right away, without stopping",
      "Meet regularly with your advisor, career specialist and tutors, and attend required activities",
      "File FAFSA (the federal financial aid form) and TAP (state aid) every year",
      "Finish your associate degree within six semesters of joining",
      "BMCC: at least 12 credits until you graduate, advisor twice a month, workshops and tutoring as required",
      "BMCC: finish developmental math and English in your first two semesters. Talk to an advisor before you drop a class",
      "City Tech: credits, GPA and advisor meetings beyond the CUNY rules are not on a current page. Ask your ASAP advisor"
    ],
    "howToClaim": [
      "Choose your college on the ASAP page",
      "File the FAFSA (the federal financial aid form) and TAP (state aid) each year",
      "Attend an info session or contact your campus recruiter",
      "City Tech: the card is given once your registration is complete and your advisor confirms it (S4S students attend a workshop first)"
    ],
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/student-success-initiatives/asap/join/",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28",
    "ends": [
      "The OMNY pass turns on each semester only while you keep meeting program rules",
      "No page states when you are removed from the program: ask your ASAP advisor",
      "Lost or damaged card: tell your advisor. City Tech says a new one may take a month"
    ],
    "moreSources": [
      "https://www.cuny.edu/about/administration/offices/student-success-initiatives/asap/join/",
      "https://openlab.citytech.cuny.edu/asap/files/2024/08/CUNY_OMNY_Benefit_FAQ.pdf",
      "https://openlab.citytech.cuny.edu/asap/omny-card/",
      "https://www.bmcc.cuny.edu/academics/success-programs/asap/application-and-requirements/",
      "https://www.bmcc.cuny.edu/academics/success-programs/asap/faqs/"
    ]
  },
  {
    "id": "cuny-ace",
    "name": "ASAP (bachelor's), was ACE",
    "category": "Money & careers",
    "colleges": [
      "brooklyn",
      "city",
      "csi",
      "hunter",
      "john-jay",
      "lehman",
      "city-tech",
      "queens",
      "york"
    ],
    "cost": "free",
    "top": true,
    "also": [
      "Transit"
    ],
    "value": "Free OMNY",
    "emoji": "🏅",
    "limited": true,
    "keywords": "money, metrocard, textbooks, tuition, ace",
    "tag": "Full-time, NY residents",
    "eligibility": [
      "Current or newly accepted student at a participating college",
      "NYC or New York State resident",
      "Enroll full-time, at least 12 credits",
      "City College: at most 21 credits entering as a first-year or continuing student, 90 as a transfer with an associate degree"
    ],
    "blurb": "Support to finish your bachelor's",
    "summary": "OMNY cards, textbook help and advisors for bachelor's students.",
    "gets": [
      "OMNY card: unlimited free rides on subways, local buses, Staten Island Railway and Roosevelt Island Tram",
      "Free rides run from the first to the last day of the semester. Between semesters you pay: add your own money to the card",
      "The card does not cover express buses, NICE, Westchester Bee-Line, JFK AirTrain, LIRR or Metro-North",
      "Textbook money. The page does not state an amount",
      "Tuition and fee gap award: covers tuition and fees your financial aid does not (needs Pell or TAP). The page does not state an amount",
      "Your own advisor, career support, tutoring and priority registration"
    ],
    "keep": [
      "Stay full time every semester, in good academic standing. The CUNY page states no GPA number: ask your ASAP advisor",
      "Take any developmental courses right away, without stopping",
      "Meet regularly with your advisor, career specialist and tutors, and attend required activities",
      "File FAFSA (the federal financial aid form) and TAP (state aid) every year",
      "Finish within 8 semesters, or 4 if you enter as a two-year transfer",
      "City College: at least 12 credits, career activities every semester, accept the grant aid you are awarded",
      "City College: meet your ASAP advisor. Its FAQ says twice a month and its benefits page says monthly: ask your ASAP advisor"
    ],
    "howToClaim": [
      "Choose your college on the ASAP page",
      "File the FAFSA (the federal financial aid form) and TAP (state aid) each year",
      "Contact your campus program"
    ],
    "sourceUrl": "https://www.cuny.edu/wp-content/uploads/sites/4/media-assets/Financial-Award-Program-Guide-2026-2027_Final.pdf",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28",
    "ends": [
      "The OMNY pass turns on each semester only while you keep meeting program rules",
      "No page states when you are removed from the program: ask your ASAP advisor",
      "Lost or damaged card: tell your advisor. City Tech says a new one may take a month"
    ],
    "moreSources": [
      "https://www.cuny.edu/about/administration/offices/student-success-initiatives/asap/join/",
      "https://openlab.citytech.cuny.edu/asap/files/2024/08/CUNY_OMNY_Benefit_FAQ.pdf",
      "https://openlab.citytech.cuny.edu/asap/omny-card/",
      "https://www.ccny.cuny.edu/asap/why-asap-0",
      "https://www.ccny.cuny.edu/asap/frequently-asked-questions-faqs",
      "https://www.ccny.cuny.edu/asap/requirements"
    ]
  },
  {
    "id": "cuny-zero-textbook-cost",
    "name": "Zero Textbook Cost classes",
    "category": "Research & academic",
    "colleges": "all",
    "cost": "free",
    "value": "$0 books",
    "emoji": "📘",
    "keywords": "textbooks, books, ztc, free",
    "blurb": "Classes with no textbook to buy",
    "summary": "Filter the class search to sections marked ZERO Textbook Cost.",
    "howToClaim": [
      "Open CUNY Global Search, tick your college, pick the term, press Next",
      "Choose a Subject",
      "In Course Attribute, choose ZERO Textbook Cost, then search",
      "Register for the section in CUNYfirst"
    ],
    "sourceUrl": "https://globalsearch.cuny.edu/CFGlobalSearchTool/search.jsp",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "cuny-transfer-fee-waiver",
    "name": "CUNY transfer fee waiver",
    "category": "Money & careers",
    "colleges": "all",
    "cost": "free",
    "value": "$70 waived",
    "emoji": "🔀",
    "keywords": "transfer, application, money",
    "tag": "Transfer with no gap",
    "eligibility": [
      "Currently enrolled at a CUNY college",
      "Transferring without a gap in enrollment"
    ],
    "price": "$70",
    "priceSource": "https://www.cuny.edu/admissions/undergraduate/apply/",
    "valueUsd": 70,
    "period": "once",
    "blurb": "Transfer inside CUNY, no fee",
    "summary": "Current CUNY students can transfer to another CUNY without the fee.",
    "howToClaim": [
      "On the application, answer the CUNY Enrollment question",
      "Add the courses you are taking now",
      "Fall priority deadline: February 1"
    ],
    "sourceUrl": "https://www.cuny.edu/admissions/undergraduate/apply/",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "cuny-child-care",
    "name": "Campus child care",
    "category": "Family, ID and legal help",
    "colleges": [
      "baruch",
      "bmcc",
      "bronx",
      "brooklyn",
      "csi",
      "graduate-center",
      "hostos",
      "hunter",
      "john-jay",
      "kingsborough",
      "laguardia",
      "lehman",
      "medgar-evers",
      "city-tech",
      "city",
      "queens",
      "york",
      "law"
    ],
    "cost": "discount",
    "value": "Child care",
    "emoji": "🧸",
    "limited": true,
    "keywords": "childcare, daycare, kids, parents",
    "tag": "Student parents",
    "eligibility": [
      "Baruch: 4 months to 5 years",
      "BMCC: 3 months to 12 years",
      "Bronx: 6 weeks to 12 years",
      "Brooklyn College: 4 months to 5 years",
      "City College: 2 to 5 years",
      "City Tech: 2 to 12 years",
      "CSI: 6 months to 9 years",
      "Grad Center: 2 to 5 years",
      "Hostos: 6 weeks to 5 years",
      "Hunter: 2 to 12 years",
      "John Jay: 6 months to 5 years",
      "Kingsborough: 2 to 10 years",
      "LaGuardia (also CUNY Law parents): 6 months to 12 years",
      "Lehman: 2 to 12 years",
      "Medgar Evers: 2 to 12 years",
      "Queens College: 30 months to 10 years",
      "York: 6 months to 10 years"
    ],
    "blurb": "Child care at your college",
    "summary": "CUNY's 17 campus child care centers for student parents.",
    "howToClaim": [
      "Open Child Care at CUNY",
      "Find your college's center and its hours",
      "Fill out the form so the center contacts you"
    ],
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/office-of-early-childhood-initiatives/childhood/",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28",
    "gets": [
      "Child care at CUNY campus centers (17 centers). The page does not state an amount for the price",
      "Some centers open evenings and weekends, some take children from 3 months, some serve school-age children up to 12"
    ],
    "keep": [
      "The page states no rule to keep it once you get it"
    ]
  },
  {
    "id": "idnyc",
    "name": "IDNYC",
    "category": "Family, ID and legal help",
    "colleges": "all",
    "cost": "unlisted",
    "freeUntil": "2026-12-31",
    "value": "City ID",
    "emoji": "🪪",
    "openToAll": true,
    "keywords": "id, identification, memberships",
    "eligibility": [
      "New York City residents, 10 and older",
      "Any immigration status"
    ],
    "blurb": "NYC photo ID card",
    "summary": "New York City's photo ID card.",
    "howToClaim": [
      "Check the documents IDNYC accepts",
      "Apply with proof of identity and NYC residency"
    ],
    "sourceUrl": "https://www.nyc.gov/site/idnyc/frequently-asked-questions/frequently-asked-questions.page",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28"
  },
  {
    "id": "culture-pass",
    "name": "Culture Pass",
    "category": "Museums & culture",
    "colleges": "all",
    "cost": "free",
    "value": "Free passes",
    "emoji": "🎫",
    "openToAll": true,
    "keywords": "museum, library, free",
    "tag": "Library card, 13+",
    "eligibility": [
      "13 or older",
      "Full library card; e-cards do not count",
      "One pass per place per year, four active at a time",
      "School in NYC counts for getting a card"
    ],
    "blurb": "Free passes with a library card",
    "summary": "Reserve free admission to NYC cultural institutions with your library card.",
    "howToClaim": [
      "Get a full NYPL, Brooklyn or Queens library card",
      "Reserve a pass on the Culture Pass site"
    ],
    "sourceUrl": "https://www.culturepass.nyc/faq",
    "addedOn": "2026-12-28",
    "lastVerified": "2026-12-28"
  }
];
