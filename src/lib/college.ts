import { COLLEGES, type CollegeId } from "../data/colleges";
import { openToAllCuny } from "./filter";
import { available } from "./personal";
import type { Perk } from "./types";

// Same split filterPerks sorts by: a campus perk shared by several colleges and open to all counts as CUNY-wide.
export function collegePerks(perks: Perk[], id: CollegeId) {
  const all = available(perks, id);
  const isOwn = (p: Perk) => p.colleges !== "all" && p.colleges.includes(id) && !(openToAllCuny(p) && p.colleges.length > 1);
  return { own: all.filter(isOwn), cuny: all.filter((p) => !isOwn(p)) };
}

export function collegeMeta(perks: Perk[], id: CollegeId) {
  const { name, short } = COLLEGES.find((c) => c.id === id)!;
  const { own, cuny } = collegePerks(perks, id);
  const h1 = `${own.length + cuny.length} perks and discounts for ${short} students`;
  const split = own.length ? `${own.length} from ${short} and ${cuny.length} CUNY-wide` : `no ${short}-only perks listed yet, all ${cuny.length} are CUNY-wide`;
  return {
    name,
    short,
    h1,
    title: `${short} student perks and discounts | Already Yours`,
    description: `${h1} (${name}): ${split}.`,
  };
}
