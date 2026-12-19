import { PERKS } from "../src/data/perks";
import { PORTFOLIO_URL } from "../src/lib/config";
import { validatePerks } from "../src/lib/validate";

const errors = validatePerks(PERKS, PORTFOLIO_URL);
for (const e of errors) console.error(`ERROR ${e}`);
if (errors.length) process.exit(1);
console.log(`OK: ${PERKS.length} perks valid`);
