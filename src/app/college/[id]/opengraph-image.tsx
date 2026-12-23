import { COLLEGES } from "@/data/colleges";
import { PERKS } from "@/data/perks";
import { ogImage } from "@/lib/og";
import { available } from "@/lib/personal";

export const dynamic = "force-static";
export const alt = "Perks and discounts for students at this CUNY college";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return COLLEGES.map((c) => ({ id: c.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const college = COLLEGES.find((c) => c.id === id)!;
  return ogImage(`${available(PERKS, college.id).length} perks`, `for ${college.name} students`);
}
