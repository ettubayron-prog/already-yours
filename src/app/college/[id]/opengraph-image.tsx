import { COLLEGES, type CollegeId } from "@/data/colleges";
import { collegeImage } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Perks and discounts for students at this CUNY college";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return COLLEGES.map((c) => ({ id: c.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  return collegeImage((await params).id as CollegeId, "en");
}
