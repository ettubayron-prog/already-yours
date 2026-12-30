import { COLLEGES, type CollegeId } from "../data/colleges";
import { openToAllCuny } from "./filter";
import { english, type T } from "./i18n";
import { available } from "./personal";
import type { Perk } from "./types";

// Same split filterPerks sorts by: a campus perk shared by several colleges and open to all counts as CUNY-wide.
export function collegePerks(perks: Perk[], id: CollegeId) {
  const all = available(perks, id);
  const isOwn = (p: Perk) => p.colleges !== "all" && p.colleges.includes(id) && !(openToAllCuny(p) && p.colleges.length > 1);
  return { own: all.filter(isOwn), cuny: all.filter((p) => !isOwn(p)) };
}

export function collegeMeta(perks: Perk[], id: CollegeId, t: T = english) {
  const { name, short } = COLLEGES.find((c) => c.id === id)!;
  const { own, cuny } = collegePerks(perks, id);
  const h1 = t("{n} perks and discounts for {short} students", { n: own.length + cuny.length, short });
  const split = own.length
    ? t("{own} from {short} and {cuny} CUNY-wide", { own: own.length, short, cuny: cuny.length })
    : t("no {short}-only perks listed yet, all {cuny} are CUNY-wide", { short, cuny: cuny.length });
  return {
    name,
    short,
    h1,
    title: t("{short} student perks and discounts | Already Yours", { short }),
    description: `${h1} (${name}): ${split}.`,
  };
}
