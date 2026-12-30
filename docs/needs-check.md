# Needs check

Written Dec 29, 2026. A script went through every entry and flagged the ones with a single step, no "Who can get it", a summary under eight words, or a source link that only reaches a home page. No link reaches a home page.

## The claim step is not published

These four still say "Check the website before you go". Ask at the desk or email the museum, then add the answer.

- `el-museo-free-cuny`: CUNY's page says free but gives no steps. elmuseo.org refused an automated visit.
- `mcny-free-cuny`: mcny.org/visit does not mention CUNY.
- `jewish-museum-free-cuny`: the museum's own page lists students at $10 and does not mention CUNY. CUNY's page says free. This one is worth confirming first.
- `leslie-lohman-free-cuny`: leslielohman.org showed a bot check.

## One step is the whole process

Checked, nothing to add: `cuny-academic-commons`, `bcc-device-loan`, `hostos-suited-for-success`, `hostos-financial-empowerment-center`, `guttman-grizzly-pantry`, `laguardia-clothing-boutique`, `whitney-free-cuny`, `whitney-free-25-and-under`, `guggenheim-student-rate`, `intrepid-free-cuny`, `museum-jewish-heritage-free-cuny`, `poster-house-free-cuny`, `tdf-reduced-membership-cuny`.

## Short summaries left as they are

About 40 summaries have fewer than eight words but say what the perk is ("Pay half for the subway and bus."). Summaries that only repeated the price or the name were rewritten.

## Email address not confirmed

- `bmcc-supplemental-instruction`: the phone and room match BMCC's page. The page hides the email address from scripts, so `lrc@bmcc.cuny.edu` was not compared.

## Pages that refuse automated visits

The page for each of these refused this session's requests (403 or 429). Their `lastVerified` date did not change. Open each in a browser and compare.

- `met-museum-pay-what-you-wish`: https://www.metmuseum.org/plan-your-visit
- `amnh-pay-what-you-wish`: https://www.amnh.org/plan-your-visit
- `ccny-bloomberg-lab`: https://www.ccny.cuny.edu/colinpowellschool/bloomberg-lab
- `ccny-bennys-food-pantry`: https://www.ccny.cuny.edu/bennysfoodpantry
- `ccny-emergency-grant`: https://www.ccny.cuny.edu/health-wellness/emergency-grants-program
- `hunter-emergency-funding`: https://www.hunter.cuny.edu/students/health-wellness/emergency-support-resources/
- `graduate-center-emergency-grants`: https://www.gc.cuny.edu/fellowships-and-financial-aid/student-emergency-grants
