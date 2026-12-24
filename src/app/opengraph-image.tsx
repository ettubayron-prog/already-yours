import { PERKS } from "@/data/perks";
import { firstThree } from "@/lib/needs";
import { ogImage } from "@/lib/og";
import { yearlyTotal } from "@/lib/personal";

export const dynamic = "force-static";
export const alt = "Already Yours: free and discounted things CUNY students get";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const three = firstThree(PERKS);
  return ogImage(`$${yearlyTotal(three)} a year. $0 with your CUNY ID.`, three.map((p) => p.name).join(", "));
}
