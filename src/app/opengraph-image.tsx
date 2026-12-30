import { PERKS } from "@/data/perks";
import { headlinePerks } from "@/lib/needs";
import { ogImage } from "@/lib/og";
import { yearlyTotal } from "@/lib/personal";

export const dynamic = "force-static";
export const alt = "Already Yours: free and discounted things CUNY students get";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const top = headlinePerks(PERKS);
  return ogImage(`$${yearlyTotal(top)} a year. $0 with your CUNY ID.`, top.map((p) => p.name).join(", "));
}
