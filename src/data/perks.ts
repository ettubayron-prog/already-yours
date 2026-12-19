import type { Perk } from "@/lib/types";

export const PERKS: Perk[] = [
  {
    "id": "linkedin-learning",
    "name": "LinkedIn Learning courses",
    "category": "Software",
    "colleges": "all",
    "eligibility": "CUNY students, faculty, and staff. CUNY lists it under a university-wide license.",
    "summary": "Free video courses on software, creative skills, and business through CUNY's LinkedIn Learning license.",
    "howToClaim": "Go to linkedin.com/learning and choose the single sign-on option. Sign in with your CUNY Login (firstname.lastname##@login.cuny.edu).",
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/cis/technology-services/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "adobe-express",
    "name": "Adobe Express",
    "category": "Software",
    "colleges": "all",
    "eligibility": "Listed by CUNY as free for all CUNY students. Full Adobe Creative Cloud is a different thing and is limited to classes that need it.",
    "summary": "Free access to Adobe Express, a tool for making videos, presentations, flyers, and graphics.",
    "howToClaim": "Open new.express.adobe.com. Sign in with your CUNY Login.",
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/cis/technology-services/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "microsoft-365-bmcc",
    "name": "Microsoft 365 (Word, Excel, PowerPoint)",
    "category": "Software",
    "colleges": [
      "bmcc"
    ],
    "eligibility": "BMCC students. CUNY's own pages say Microsoft 365 is free at participating colleges, so other campuses may differ.",
    "summary": "BMCC students can use Microsoft 365 apps such as Word, Excel, PowerPoint, and Copilot at no cost.",
    "howToClaim": "Open the Office 365 link on BMCC's Software for Students page. Sign in with your BMCC or CUNY Login account and install the apps.",
    "sourceUrl": "https://www.bmcc.cuny.edu/academics/digitaleducation/student-support/software-for-students/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "maplesoft",
    "name": "Maplesoft math software",
    "category": "Software",
    "colleges": "all",
    "eligibility": "CUNY students, faculty, and staff, using CUNY Login. Your campus may have extra licenses.",
    "summary": "Free download of Maplesoft (Maple) math and technical computing software for CUNY students.",
    "howToClaim": "Open the CUNY site licenses page and click the Maplesoft link. Sign in with your CUNY Login and download.",
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/cis/technology-services/cuny-site-licenses/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "bmcc-supplemental-instruction",
    "name": "BMCC Supplemental Instruction",
    "category": "Research & academic",
    "colleges": [
      "bmcc"
    ],
    "eligibility": "Only offered for certain hard Gateway courses, so check whether yours has an SI leader.",
    "summary": "Free weekly review sessions led by a student who did well in the course, where you compare notes and prep for tests.",
    "howToClaim": "Ask your professor or the Learning Resource Center whether your course has Supplemental Instruction. Call the LRC at (212) 220-1383 for session times.",
    "sourceUrl": "https://www.bmcc.cuny.edu/students/lrc/si/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "nyt-digital-pass",
    "name": "New York Times digital access",
    "category": "Research & academic",
    "colleges": "all",
    "eligibility": "CUNY students, faculty, and staff with a CUNY email ending in cuny.edu or cuny.tv. The pass lasts 52 weeks and can be renewed. It excludes print delivery, Premium Crosswords, and the Games app, and gives limited access to articles from 1923 to 1980.",
    "summary": "A free NYTimes.com and app subscription paid for by the CUNY libraries (normally $17 a month).",
    "howToClaim": "Open the CUNY library guide (source link) and follow its link to the New York Times registration page. Create an account with your CUNY email and click the verification link within 15 minutes. Register again after a year to renew.",
    "sourceUrl": "https://guides.cuny.edu/NYTimesDigitalToolkit",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "cuny-academic-commons",
    "name": "CUNY Academic Commons",
    "category": "Research & academic",
    "colleges": "all",
    "eligibility": "Anyone with a CUNY email address.",
    "summary": "A free CUNY-wide network where you can join course sites and groups, and build your own site.",
    "howToClaim": "Go to commons.gc.cuny.edu and click Register. Sign up with your CUNY email.",
    "sourceUrl": "https://guides.cuny.edu/digital-toolkit/exhibits/cuny-academic-commons",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "cuny-library-databases",
    "name": "CUNY library databases",
    "category": "Research & academic",
    "colleges": "all",
    "eligibility": "Currently enrolled CUNY students, faculty, and staff.",
    "summary": "Search articles, books, and research databases from the CUNY library network.",
    "howToClaim": "Open cuny-network.primo.exlibrisgroup.com. Sign in with your CUNY Login to get full-text access.",
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/cis/technology-services/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "ccny-bloomberg-lab",
    "name": "Bloomberg terminals at City College",
    "category": "Research & academic",
    "colleges": [
      "city"
    ],
    "eligibility": "Current City College students, faculty, and staff. Sessions are limited to 2 hours. Market data is delayed 15 minutes.",
    "summary": "Use any of nine Bloomberg terminals in the City TECH Center at the NAC Cohen Library, no reservation needed for open terminals.",
    "howToClaim": "Walk into the City TECH Center, first floor of the NAC Cohen Library. Use an open terminal in the lobby, or email bloomberg@ccny.cuny.edu to reserve the group room.",
    "sourceUrl": "https://www.ccny.cuny.edu/colinpowellschool/bloomberg-lab",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "fair-fares-half-price-transit",
    "name": "Fair Fares NYC: half-price subway and bus",
    "category": "Transit",
    "colleges": "all",
    "eligibility": "Open to NYC residents ages 18 to 64 whose household income is under the program limit (2026: $31,920 for a household of 1). Not available if you already get full carfare from DSS/HRA or a reduced fare through another NYC program.",
    "summary": "Fair Fares takes 50% off subway and eligible bus fares, including the Staten Island Railway. It also takes 50% off Access-A-Ride trips.",
    "howToClaim": "Check your eligibility and apply online at nyc.gov/accessfairfares. Upload any needed documents in the ACCESS HRA mobile app, or call 311 for help.",
    "sourceUrl": "https://www.nyc.gov/site/fairfares/index.page",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "baruch-nj-transit-discount",
    "name": "Baruch: 25% off NJ Transit monthly passes",
    "category": "Transit",
    "colleges": [
      "baruch"
    ],
    "eligibility": "Full-time Baruch undergraduate and graduate students only.",
    "summary": "Baruch students get 25% off NJ Transit monthly bus, rail and light rail passes through NJ Transit's University Partnership Program.",
    "howToClaim": "Open Baruch's transit discounts page and follow its link to the NJ Transit discount details. Use the process described there to buy your discounted monthly pass.",
    "sourceUrl": "https://studentaffairs.baruch.cuny.edu/dean-of-students/transit-discounts/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "met-museum-pay-what-you-wish",
    "name": "The Met: pay what you wish for NY, NJ and CT students",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "New York State residents, and students in New York, New Jersey or Connecticut, can pay any amount (minimum $0.01). Online tickets need a New York State billing address. NJ and CT students must buy in person with a valid student ID. Other students pay $17.",
    "summary": "If you live in New York State or study in NY, NJ or CT, you choose what to pay for general admission to the Met. Other students pay a $17 student rate.",
    "howToClaim": "Buy a pay-what-you-wish ticket online with a New York State billing address, or at the museum. Bring your student ID or another accepted proof of residency such as a NY driver license, IDNYC or NY library card.",
    "sourceUrl": "https://www.metmuseum.org/plan-your-visit",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "whitney-free-cuny",
    "name": "Whitney Museum: free for CUNY students",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "CUNY students, faculty and staff. Closed Tuesdays.",
    "summary": "The Whitney is listed as free for CUNY students, faculty and staff.",
    "howToClaim": "The CUNY Arts page lists this as free for CUNY students but gives no steps. Check whitney.org before you go.",
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "whitney-free-25-and-under",
    "name": "Whitney Museum: free for ages 25 and under, plus free nights",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "Free for visitors ages 25 and under. Free Friday Nights (5 to 10 pm) and the second Sunday of each month are free for all ages. Advance tickets are recommended.",
    "summary": "Visitors 25 and under get in free, and anyone can visit free on Friday nights and the second Sunday of each month.",
    "howToClaim": "Reserve a timed ticket on whitney.org. Bring ID that shows your age.",
    "sourceUrl": "https://whitney.org/visit",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "guggenheim-student-rate",
    "name": "Guggenheim: student ticket and pay-what-you-wish hours",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "Students need a valid ID for the $19 rate. Pay What You Wish runs Tuesdays and Sundays, 4 to 5:30 pm.",
    "summary": "Students pay $19 instead of $30 at the Guggenheim. Anyone can pay what they wish during the Tuesday and Sunday late-afternoon window.",
    "howToClaim": "Reserve online or buy at the museum. Show your student ID at entry.",
    "sourceUrl": "https://www.guggenheim.org/plan-your-visit",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "amnh-pay-what-you-wish",
    "name": "American Museum of Natural History: pay what you wish for NY residents",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "New York State residents with ID. The pay-what-you-wish price covers general admission only. Students from outside NY pay the posted student rate.",
    "summary": "New York State residents choose what to pay for general admission. The museum also lists a separate student ticket price.",
    "howToClaim": "Choose the New York State Resident pay-what-you-wish option when booking on amnh.org. Bring ID showing a NY State address.",
    "sourceUrl": "https://www.amnh.org/plan-your-visit",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "el-museo-free-cuny",
    "name": "El Museo del Barrio: free for CUNY",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "CUNY students, faculty and staff. Open Thursday to Sunday, 11am to 5pm.",
    "summary": "El Museo del Barrio in East Harlem lists free admission for CUNY students, faculty and staff.",
    "howToClaim": "The CUNY Arts page lists this as free for CUNY students, faculty and staff but gives no steps. Check elmuseo.org before you go.",
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "intrepid-free-cuny",
    "name": "Intrepid Museum: free for CUNY",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "CUNY students, faculty and staff. Open daily 10am to 5pm.",
    "summary": "The Intrepid Sea, Air & Space Museum lists free admission for CUNY students, faculty and staff.",
    "howToClaim": "The CUNY Arts page lists this as free for CUNY students, faculty and staff but gives no steps. Check intrepidmuseum.org before you go.",
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "jewish-museum-free-cuny",
    "name": "The Jewish Museum: free for CUNY students",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "CUNY students. Closed Tuesday and Wednesday. Free for everyone on Saturdays and select holidays.",
    "summary": "The Jewish Museum lists free admission for CUNY students. Saturdays are also free for everyone.",
    "howToClaim": "The CUNY Arts page lists this as free for CUNY students but gives no steps. Check thejewishmuseum.org before you go.",
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "mcny-free-cuny",
    "name": "Museum of the City of New York: free for CUNY",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "CUNY students, faculty and staff. Open daily.",
    "summary": "The Museum of the City of New York lists free admission for CUNY students, faculty and staff.",
    "howToClaim": "The CUNY Arts page lists this as free for CUNY students, faculty and staff but gives no steps. Check mcny.org before you go.",
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "museum-jewish-heritage-free-cuny",
    "name": "Museum of Jewish Heritage: free for CUNY students",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "CUNY students. Closed Monday and Tuesday. Open Wednesday, Thursday, Friday and Sunday.",
    "summary": "The Museum of Jewish Heritage in Battery Park City lists free admission for CUNY students.",
    "howToClaim": "The CUNY Arts page lists this as free for CUNY students but gives no steps. Check mjhnyc.org before you go.",
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "911-museum-free-cuny",
    "name": "9/11 Memorial Museum: free for CUNY students",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "CUNY students with a valid school ID. Free admission anytime, walk-up tickets only as available.",
    "summary": "CUNY students get free admission to the National September 11 Memorial & Museum at any time.",
    "howToClaim": "Show a valid school ID. Walk-up tickets are available only as supply allows. Check 911memorial.org before you go.",
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "poster-house-free-cuny",
    "name": "Poster House: free for CUNY students",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "CUNY students. Closed Monday to Wednesday. Free for everyone every Friday and the third Sunday of each month.",
    "summary": "Poster House lists free admission for CUNY students. Fridays and the third Sunday of each month are free for everyone.",
    "howToClaim": "The CUNY Arts page lists this as free for CUNY students but gives no steps. Check posterhouse.org before you go.",
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "the-shed-free-cuny",
    "name": "The Shed: free exhibitions for CUNY students",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "CUNY students with a valid CUNY ID. Does not include live performances in the galleries.",
    "summary": "CUNY students get free admission to exhibitions at The Shed in Hudson Yards.",
    "howToClaim": "Visit 545 West 30th St, closed Mondays. Show your valid CUNY ID.",
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "leslie-lohman-free-cuny",
    "name": "Leslie-Lohman Museum: free for CUNY students plus one",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "CUNY students plus one guest. Open Wednesday to Sunday, noon to 6pm. Closed Monday, Tuesday and major holidays.",
    "summary": "The Leslie-Lohman Museum of Art in SoHo lists free admission for CUNY students and one guest.",
    "howToClaim": "The CUNY Arts page lists this as free for CUNY students plus one guest but gives no steps. Check leslielohman.org before you go.",
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "frick-free-tickets-cuny",
    "name": "The Frick Collection: two free tickets for CUNY students",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "CUNY students and faculty with a valid school ID. Closed Tuesdays.",
    "summary": "CUNY students get two free tickets to the Frick Collection. CUNY classes can also schedule free guided visits.",
    "howToClaim": "Bring a valid school ID to get the two free tickets. See frick.org/tickets/discounted_free for details.",
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "jacques-marchais-free-cuny",
    "name": "Jacques Marchais Museum of Tibetan Art: free for CUNY",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "CUNY students. Open Thursday to Sunday, 1 to 5pm.",
    "summary": "The Staten Island museum lists free admission for CUNY students.",
    "howToClaim": "Take the S74 bus from the Staten Island Ferry to Lighthouse Ave. The CUNY Arts page gives no other steps, so check tibetanmuseum.org before you go.",
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "tdf-reduced-membership-cuny",
    "name": "TDF theater membership at a reduced rate",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "The entire CUNY community, because CUNY is a TDF Community Partner. The page does not state the price.",
    "summary": "Anyone in the CUNY community can join Theatre Development Fund's membership program at a reduced rate for discounted theater tickets.",
    "howToClaim": "The CUNY Arts page says the CUNY community can join the TDF membership program at a reduced rate but gives no steps or price. Check tdf.org before you sign up.",
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "kaufman-music-center-cuny-tickets",
    "name": "Kaufman Music Center: free and discounted concert tickets",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "CUNY students and faculty, plus one guest. Free tickets are first come, first served while they last.",
    "summary": "Kaufman Music Center on the Upper West Side offers free and discounted concert tickets to CUNY students.",
    "howToClaim": "Call the box office at 212-501-3330 and say you are a CUNY student. Bring your ID when you pick up tickets.",
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "new-42-free-tickets-cuny",
    "name": "New Victory and Duke theaters: free tickets for select shows",
    "category": "Museums & culture",
    "colleges": "all",
    "eligibility": "CUNY students, for select performances only at the New Victory Theater and the Duke Theater on 42nd Street. Announced 1 to 2 weeks ahead.",
    "summary": "CUNY students get free tickets to select performances at the New Victory Theater and the Duke Theater on 42nd Street.",
    "howToClaim": "The page says free-ticket announcements are posted on the New 42 website and social media 1 to 2 weeks ahead. Watch for them there.",
    "sourceUrl": "https://www.cuny.edu/academics/current-initiatives/cuny-arts/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "cuny-campus-counseling",
    "name": "Free campus counseling",
    "category": "Health",
    "colleges": "all",
    "eligibility": "Currently enrolled full-time or part-time students. You use the center at your own campus; centers cannot take students from other campuses (Macaulay students can use Macaulay's or their home campus). Only short-term counseling is free; referrals outside CUNY carry that agency's fees, and you pay for any medication.",
    "summary": "Short-term counseling at your college's counseling center costs nothing. Topics include stress, anxiety, depression and relationships, and some centers also run groups and workshops.",
    "howToClaim": "1. Contact your own college's Counseling Center by phone or in person. 2. Book an appointment (walk-in times exist for emergencies). 3. Pick online, in-person or hybrid if your campus offers it.",
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/student-affairs/programs-services/counseling/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "cuny-crisis-text-line",
    "name": "24/7 crisis text line",
    "category": "Health",
    "colleges": "all",
    "eligibility": "CUNY students.",
    "summary": "Text a trained crisis counselor any time of day for help with stress, depression or anxiety. They can also point you to resources on and off campus.",
    "howToClaim": "1. Text CUNY to 741741. 2. Wait for a counselor to reply.",
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/student-affairs/programs-services/counseling/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "york-uwill-teletherapy",
    "name": "Uwill teletherapy and urgent care (York)",
    "category": "Health",
    "colleges": [
      "york"
    ],
    "eligibility": "York College students. The page does not list further conditions.",
    "summary": "York students get free online therapy, virtual urgent care for minor illnesses, on-demand wellness content, and a 24/7 crisis phone line.",
    "howToClaim": "1. Create a profile at app.uwill.com. 2. Choose a therapist and a time that works. 3. In a crisis, call 833.646.1526.",
    "sourceUrl": "https://www.york.cuny.edu/counseling-center/uwill",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "bmcc-counseling",
    "name": "Free counseling at BMCC",
    "category": "Health",
    "colleges": [
      "bmcc"
    ],
    "eligibility": "Currently enrolled BMCC students. Appointments only.",
    "summary": "Free, confidential counseling for stress, anxiety, depression and relationship concerns, in person, by phone or on Zoom.",
    "howToClaim": "1. Fill out the online appointment request form on the page, or call (212) 220-8140. 2. Or visit Room S-343 at 199 Chambers Street.",
    "sourceUrl": "https://www.bmcc.cuny.edu/student-affairs/counseling/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "queens-college-counseling",
    "name": "Free counseling at Queens College",
    "category": "Health",
    "colleges": [
      "queens"
    ],
    "eligibility": "Currently enrolled Queens College students. Appointments only.",
    "summary": "Free, confidential individual and group counseling with licensed clinicians, plus an after-hours crisis line.",
    "howToClaim": "1. Call 718-997-5420 or email CounselingServices@qc.cuny.edu to book a short screening. 2. For urgent same-day needs, come in during office hours (Frese Hall).",
    "sourceUrl": "https://www.qc.cuny.edu/cs/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "kingsborough-counseling",
    "name": "Free counseling at Kingsborough",
    "category": "Health",
    "colleges": [
      "kingsborough"
    ],
    "eligibility": "Currently enrolled, registered Kingsborough students.",
    "summary": "Free, confidential individual and group counseling, including the first needs assessment, in person, by phone or on Zoom.",
    "howToClaim": "1. Call (718) 368-5975 or email Counseling.Center@kbcc.cuny.edu with your name and ID number. 2. Fill out the intake forms sent to your KBCC email; a counselor will contact you.",
    "sourceUrl": "https://www.kbcc.cuny.edu/sws/counseling-center.html",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "cuny-snap-help",
    "name": "Help applying for SNAP (food benefits)",
    "category": "Food",
    "colleges": "all",
    "eligibility": "Most students ages 18 to 49 enrolled at least half-time are not eligible unless they meet an exemption (for example working about 20 hours a week, work-study, public assistance, or a qualifying career and technical program). Only U.S. citizens and certain lawfully present non-citizens qualify. HRA, not CUNY, decides eligibility.",
    "summary": "CUNY explains who can get SNAP as a student and provides the form that proves your student exemption. The Swipe Out Hunger Food Navigator program will contact you to help apply.",
    "howToClaim": "1. Text FOOD to 855-230-6746 and wait for a navigator to contact you. 2. In CUNYfirst, go to Student Center, Financial Aid, SNAP Enrollment Verification, and print the form for your semester. 3. Apply online through ACCESS HRA.",
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/student-affairs/programs-services/snap/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "cuny-resource-centers",
    "name": "CUNY Resource Centers (benefits screening and food pantries)",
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
    "eligibility": "Serves CUNY students and their families. Food pantries are at 18 campuses and 2 professional schools, not every college listed.",
    "summary": "Resource Centers screen you for public and community benefits and help with applications. Most also host a free food pantry, and you can use any CUNY pantry, not only your own college's.",
    "howToClaim": "1. Visit the Resource Center at your college and share basic household information. 2. Check pantry hours on the CUNY site before you go.",
    "sourceUrl": "https://cuny.edu/current-students/student-affairs/cuny-resource-centers",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "baruch-bearcat-food-pantry",
    "name": "Bearcat Food Pantry (Baruch)",
    "category": "Food",
    "colleges": [
      "baruch"
    ],
    "eligibility": "Any currently enrolled CUNY student with a valid CUNY ID. Appointment only; closed on college holidays. Items are limited and available while supplies last. Fall 2026 hours on the page: Tuesday 1 to 3 pm, Wednesday 11 am to 2 pm. Check the page for spring hours.",
    "summary": "Free groceries at Baruch. Students from other CUNY colleges are welcome too.",
    "howToClaim": "1. Fill out the online appointment form with your preferred time. 2. Bring your valid CUNY student ID.",
    "sourceUrl": "https://studentaffairs.baruch.cuny.edu/dean-of-students/bearcat-food-pantry/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "ccny-bennys-food-pantry",
    "name": "Benny's Food Pantry (City College)",
    "category": "Food",
    "colleges": [
      "city"
    ],
    "eligibility": "Open to anyone in the CUNY community, including staff and faculty. Appointment only.",
    "summary": "Free food in the NAC building. Take what you need for a family of up to four.",
    "howToClaim": "1. Book a time through the appointment system on the page. 2. Go to the Hoffman Lounge in the NAC building (Mon to Fri, 10 AM to 4 PM).",
    "sourceUrl": "https://www.ccny.cuny.edu/bennysfoodpantry",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "city-tech-nest-food-pantry",
    "name": "N.E.S.T. Resource Center food pantry (City Tech)",
    "category": "Food",
    "colleges": [
      "city-tech"
    ],
    "eligibility": "Active CUNY students enrolled in classes (in summer, enrolled for the following fall). Limit of one visit per week.",
    "summary": "Free food for City Tech students and their families.",
    "howToClaim": "1. Fill out the intake form (once a semester). 2. Book an appointment through the Calendly link on the page, or walk in during open hours. 3. Bring your CUNY ID.",
    "sourceUrl": "https://www.citytech.cuny.edu/student-life/food-pantry.aspx",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "york-hungry-for-knowledge-pantry",
    "name": "Hungry for Knowledge food pantry (York)",
    "category": "Food",
    "colleges": [
      "york"
    ],
    "eligibility": "Open to all members of the CUNY community. Emergency vouchers are for students whose food insecurity affects their academic progress.",
    "summary": "Free food, plus a grab-and-go snack station and emergency food vouchers for students with serious food insecurity.",
    "howToClaim": "1. Book a time through the Plentiful online system. 2. Check in at room AC-1G06, Mon to Fri 10 AM to 4 PM. For after-hours pickup, email foodpantry@york.cuny.edu.",
    "sourceUrl": "https://www.york.cuny.edu/food-pantry",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "brooklyn-college-food-pantry",
    "name": "Brooklyn College food pantry",
    "category": "Food",
    "colleges": [
      "brooklyn"
    ],
    "eligibility": "Currently enrolled Brooklyn College and CUNY students. Limit of two visits per month.",
    "summary": "Free groceries at the Student Center, with walk-in or appointment visits.",
    "howToClaim": "1. Fill out the short intake form before or at your first visit. 2. Go to Student Center, Room 312 during open hours, or call 718-951-5059.",
    "sourceUrl": "https://www.brooklyn.edu/dosa/student-support-services/food-pantry/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "lehman-food-bank",
    "name": "Lehman Food Bank",
    "category": "Food",
    "colleges": [
      "lehman"
    ],
    "eligibility": "Lehman students.",
    "summary": "Free grocery bags by appointment, plus grab-and-go snacks twice a week with no appointment.",
    "howToClaim": "1. Book a grocery pickup with the online scheduler. 2. Pick up in the Old Gymnasium Building, Room B015A (Wed and Thu).",
    "sourceUrl": "https://lcw.lehman.edu/student-affairs/basic-needs-center/food-bank/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "queensborough-lucille-bova-food-pantry",
    "name": "Lucille A. Bova Food Pantry (Queensborough)",
    "category": "Food",
    "colleges": [
      "queensborough"
    ],
    "eligibility": "Limit of 8 items per visit. The page does not state who qualifies beyond being for Queensborough students.",
    "summary": "Free food items in Room A-119 of the Administration building, open most weekdays this semester.",
    "howToClaim": "1. Go to A-119 during open hours and bring your own bag. 2. If it is closed, ask for a prepackaged bag at the library reference desk.",
    "sourceUrl": "https://www.qcc.cuny.edu/foodPantry/index.html",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "nyc-free-tax-prep",
    "name": "NYC Free Tax Prep",
    "category": "Money & careers",
    "colleges": "all",
    "eligibility": "A city program for New Yorkers who file as an individual or married couple, not only CUNY students. Based on 2026 income: $102,000 or less with qualifying children or dependents, $71,000 or less without. More than 100 sites open starting January 2027.",
    "summary": "IRS-certified volunteers prepare your tax return for free at sites across all five boroughs. Self-employed filers can get year-round help.",
    "howToClaim": "Open the NYC tax site map and find a location near you. Read the document checklist for your 2026 return. Bring those documents to the site.",
    "sourceUrl": "https://nyc.gov/taxprep",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "lehman-basic-needs-emergency-grants",
    "name": "Lehman emergency grants (Basic Needs Support Grants)",
    "category": "Money & careers",
    "colleges": [
      "lehman"
    ],
    "eligibility": "Lehman students with a documented emergency. Awards cannot exceed your unmet need, and cannot cover tuition, fees, residence hall costs, mortgages, car loans, insurance, or credit card bills. Applications stay open until funds run out.",
    "summary": "Money for unexpected costs like lost income, illness in the family, an accident, or lost childcare. Up to $1,250 per semester plus an OMNY card from the Petrie fund, or up to $950 per semester from the Student Affairs fund.",
    "howToClaim": "Fill out the pre-screening form on the page to check eligibility. Apply through the link for the grant you want and upload bills, leases or letters with a short statement of need. Review can take up to a month.",
    "sourceUrl": "https://www.lehman.edu/emergency-grants/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "york-emergency-relief-fund",
    "name": "York Emergency Relief Fund",
    "category": "Money & careers",
    "colleges": [
      "york"
    ],
    "eligibility": "Enrolled in a degree program, good academic standing (2.0+ GPA) and facing immediate financial hardship. One award per student for your whole time at York. Cannot pay tuition, fees or student loans.",
    "summary": "A one-time cash grant of up to $1,500 to help you stay enrolled through an emergency like an eviction notice or a shut-off warning.",
    "howToClaim": "Log in to the York scholarship portal and open the York Emergency Relief Fund application. Attach proof of the emergency, such as an eviction notice or overdue bill. Submit, and send a follow-up statement later about how the money helped.",
    "sourceUrl": "https://www.york.cuny.edu/emergency-fund",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "queens-student-emergency-grant",
    "name": "Queens College Student Emergency Grant",
    "category": "Money & careers",
    "colleges": [
      "queens"
    ],
    "eligibility": "Matriculated students in good academic standing. You must pursue other financial aid first. Lifetime maximum of $3,000 per student. Cannot cover tuition and fees, personal debts or legal fees. The grant may count as taxable income.",
    "summary": "A one-time grant that does not need to be repaid, for emergencies like overdue rent, utilities, medical bills or short-term transportation and childcare. It is paid directly to the company you owe.",
    "howToClaim": "Submit the online application on the page. You will then be asked for a letter with an expense chart, two months of bank statements, and overdue bills or shut-off notices. Each payee also needs to provide a W-9.",
    "sourceUrl": "https://www.qc.cuny.edu/sl/student-emergency-grant/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "medgar-evers-petrie-emergency-fund",
    "name": "Medgar Evers Petrie Emergency Fund",
    "category": "Money & careers",
    "colleges": [
      "medgar-evers"
    ],
    "eligibility": "Matriculated degree-seeking students with a 2.0+ GPA and good academic and conduct standing. No e-Permit or visiting students. Not for tuition, vehicle costs, credit card debt or textbooks. You must have used up other resources and not received a refund that semester. Not available if you already got a Petrie or Helping Hands grant.",
    "summary": "A one-time grant of up to $3,000 for a short-term financial crisis. Approved money is paid straight to the vendor you owe. Decisions come 10 to 14 business days after review.",
    "howToClaim": "Write a detailed statement of the emergency and gather proof such as past-due bills or an eviction notice. Submit the online form through the Apply Now link. Check your MEC email for follow-up requests.",
    "sourceUrl": "https://www.mec.cuny.edu/student-success/carroll-and-milton-petrie-emergency-fund/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "cuny-law-emergency-grants",
    "name": "CUNY Law emergency grants",
    "category": "Money & careers",
    "colleges": [
      "law"
    ],
    "eligibility": "Any currently enrolled CUNY Law student. Funds are limited and reviewed on a rolling basis until they run out. Up to $3,000 per calendar year, one award per emergency. Not for tuition, fees, old college debts or long-term needs.",
    "summary": "Short-term grants for unexpected expenses that you do not have to repay. They do not replace financial aid.",
    "howToClaim": "Apply as soon as the emergency happens using the online form linked on the page. Send itemized costs, bills, leases or provider letters to emergency.grants@law.cuny.edu if asked.",
    "sourceUrl": "https://www.law.cuny.edu/students/student-emergency-grants-funds/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "cuny-reconnect",
    "name": "CUNY Reconnect",
    "category": "Money & careers",
    "colleges": "all",
    "eligibility": "NYC Reconnect is at senior colleges for students 24 and over, with limited grants awarded at each college's discretion. NYS Reconnect is for ages 25 to 55 in an approved high-demand associate degree at community or comprehensive colleges, with no prior postsecondary degree (the page says this changes in Spring 2027), and requires NY residency or in-state tuition eligibility and the FAFSA.",
    "summary": "Help for adults returning to finish a degree. NYS Reconnect covers tuition, fees and books. NYC Reconnect offers grants for small balances, past balances that block re-enrollment, and unexpected hardship.",
    "howToClaim": "Use the Apply Now link on the CUNY Reconnect page. File the FAFSA, and apply for TAP if you may qualify. Contact a Reconnect navigator through the page for help with re-enrolling.",
    "sourceUrl": "https://www.cuny.edu/reconnect/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "cuny-career-launch",
    "name": "CUNY Career Launch paid internship",
    "category": "Money & careers",
    "colleges": "all",
    "eligibility": "Ages 18 to 24, currently enrolled CUNY undergraduate with a 2.0+ GPA, no prior paid internship during college, and eligible to work in the US. Summer 2026 applications are closed. The page says to check back in Spring 2027 for Summer 2027.",
    "summary": "A paid summer internship at an NYC nonprofit or government office. It pays $20 an hour for about 19 hours a week over 8 weeks, including one week of training.",
    "howToClaim": "Watch for the Summer 2027 application in Spring 2027. Questions go to css.careerlaunch@qc.cuny.edu or 718-570-0566. You can also ask your campus career center.",
    "sourceUrl": "https://www.qc.cuny.edu/academics/ee/?p=17832",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "cuny-spring-forward",
    "name": "CUNY Spring Forward paid internship",
    "category": "Money & careers",
    "colleges": "all",
    "eligibility": "For CUNY undergraduates, all majors. Spring 2027 applications are closed. The page says to check back next September for Spring 2028.",
    "summary": "A nine-week paid spring internship with nonprofits and government offices serving NYC. It pays $20 an hour for 15 hours a week.",
    "howToClaim": "Check the CUNY Spring Forward website next September for the Spring 2028 application. Questions go to css.springforward@qc.cuny.edu or 718-570-0566.",
    "sourceUrl": "https://www.qc.cuny.edu/academics/ee/cuny-spring-forward",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "york-handshake-career-platform",
    "name": "Handshake career platform (York College)",
    "category": "Money & careers",
    "colleges": [
      "york"
    ],
    "eligibility": "York students and alumni. Alumni without an account can request one.",
    "summary": "Free access to job and internship listings matched to your profile, virtual events with recruiters, resume samples, career assessments, and coaching appointments with the Career Center.",
    "howToClaim": "Go to the York Career Services login page and choose Current Students: Single Sign-On. Sign in with your CUNY Login.",
    "sourceUrl": "https://www.york.cuny.edu/career-services/intern-volunteer/handshake",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "hostos-suited-for-success",
    "name": "Free interview clothing (Hostos Suited for Success)",
    "category": "Money & careers",
    "colleges": [
      "hostos"
    ],
    "eligibility": "Hostos students and recent graduates. You must be scheduled for an interview or a professional development activity.",
    "summary": "Free business suits, professional clothing and accessories from the Caiman Professional Wardrobe, stocked by donations from staff, faculty and local businesses.",
    "howToClaim": "Contact the program coordinator at agonzalez@hostos.cuny.edu, who is named on the page, about your interview or event.",
    "sourceUrl": "https://hostos.cuny.edu/Administrative-Offices/Career-Services-Office/Students/Job-Preparation/Suited-for-Success",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "lehman-career-closet",
    "name": "Lightning Career Closet (Lehman)",
    "category": "Money & careers",
    "colleges": [
      "lehman"
    ],
    "eligibility": "Current Lehman undergraduate and graduate students. Appointment required, one shopper at a time. Items may be unwashed and have small imperfections. Bring your own bag.",
    "summary": "Gently used professional clothing and accessories, including blazers, dress pants, dresses, ties, belts and shoes. The page lists no price.",
    "howToClaim": "Book a one-on-one appointment with the link on the page, or email basic.needs@lehman.cuny.edu. Go to Old Gym Building, Suite 302 on Wednesdays (10:00 am to 7:45 pm) or Thursdays (10:00 am to 4:45 pm).",
    "sourceUrl": "https://www.lehman.edu/student-affairs/basic-needs-center/career-closet/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "hostos-financial-empowerment-center",
    "name": "Free financial counseling (Hostos / NYC Financial Empowerment Centers)",
    "category": "Money & careers",
    "colleges": [
      "hostos"
    ],
    "eligibility": "Ages 18 and up who live or work in NYC. The page says income and immigration status do not matter.",
    "summary": "Free, confidential one-on-one help with budgeting, credit, saving, student loan and other debt, and opening a safe bank account.",
    "howToClaim": "Ask the Hostos One Stop Resource Center to schedule an appointment with a financial counselor.",
    "sourceUrl": "https://hostos.cuny.edu/Programs/One-Stop-Resource-Center/FREE-Financial-Info",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "cuny-citizenship-now",
    "name": "CUNY Citizenship Now! free immigration legal help",
    "category": "Other",
    "colleges": "all",
    "eligibility": "Open to CUNY students and non-students. Full-time locations are by appointment only, some council-sponsored sites are virtual only, and the BMCC site is for immigration consultations and CUNY students only.",
    "summary": "Free, confidential help with citizenship, family petitions, TPS and DACA. Events also offer application help and a fee waiver station.",
    "howToClaim": "Email citizenshipnowinfo@cuny.edu, or call 212-652-2071 for council-sponsored locations. Full-time site phone numbers are listed on the page. This describes the service only and is not legal advice.",
    "sourceUrl": "https://www.cuny.edu/about/administration/offices/communications-marketing/citizenship-now/about/",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "bmcc-student-laptop-loaner",
    "name": "BMCC student laptop loaner",
    "category": "Other",
    "colleges": [
      "bmcc"
    ],
    "eligibility": "Students only, registered for the current semester, one device each. Supplies are limited. Return it at the end of the semester or if you leave BMCC. Reservation only.",
    "summary": "Borrow a laptop for the semester. The page lists no fee.",
    "howToClaim": "Reserve one at bmcc.webcheckout.net with your CUNY login. Wait for the ready email, then pick it up at 199 Chambers Street, Room S-135, Tuesday to Thursday, 9:30 am to 4:30 pm.",
    "sourceUrl": "https://www.bmcc.cuny.edu/irt/it/student-laptop-loaner",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "city-tech-device-loan",
    "name": "City Tech device loan",
    "category": "Other",
    "colleges": [
      "city-tech"
    ],
    "eligibility": "Currently enrolled City Tech students who do not have access to a computer or internet. The request form on the page was labeled Fall 2026, so check that it is open for the spring term.",
    "summary": "Borrow an iPad for as long as you are enrolled. The page also links to Chromebook and mobile hotspot loans.",
    "howToClaim": "Fill out the Device Request Form at citytech.cuny.edu/loaner. Questions go to StudentHelpDesk@citytech.cuny.edu or 718-260-4900.",
    "sourceUrl": "https://www.citytech.cuny.edu/device-loan",
    "lastVerified": "2026-12-18"
  },
  {
    "id": "baruch-technology-loan",
    "name": "Baruch technology loan desk",
    "category": "Other",
    "colleges": [
      "baruch"
    ],
    "eligibility": "Currently enrolled Baruch students with their student ID (some items are for Baruch students only). Late fines apply: $15 per day for laptops and cameras, $5 for graphing calculators and headphones, $1 for other items.",
    "summary": "Borrow laptops, iPads, cameras, chargers, calculators and more from the library. The page lists no borrowing fee. Loans run from same-day to semester.",
    "howToClaim": "Bring your student ID to the Technology Loan Desk on the 3rd floor of the library on weekdays, or the 2nd floor Circulation Desk on weekends. Check desk hours first.",
    "sourceUrl": "https://library.baruch.cuny.edu/students/borrowing-library-materials/technology-loan-service/",
    "lastVerified": "2026-12-18"
  },
];
