import { PERKS } from "../src/data/perks";
import { PORTFOLIO_URL } from "../src/lib/config";
import { isExpired, nyDay } from "../src/lib/dates";
import { validatePerks } from "../src/lib/validate";

const errors = validatePerks(PERKS, PORTFOLIO_URL);
for (const e of errors) console.error(`ERROR ${e}`);
// A warning, never a failure: the site already hides these.
for (const p of PERKS) if (isExpired(p, nyDay(new Date()))) console.warn(`WARNING ${p.id}: expired on ${p.expires}; update or remove it`);
if (errors.length) process.exit(1);
console.log(`OK: ${PERKS.length} perks valid`);
