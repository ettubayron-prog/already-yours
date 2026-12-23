import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PerkCard from "@/components/PerkCard";
import RememberCollege from "@/components/RememberCollege";
import ShareButton from "@/components/ShareButton";
import { COLLEGES } from "@/data/colleges";
import { PERKS } from "@/data/perks";
import { collegeMeta, collegePerks } from "@/lib/college";
import { SITE_URL } from "@/lib/config";
import type { Perk } from "@/lib/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return COLLEGES.map((c) => ({ id: c.id }));
}

const find = (id: string) => COLLEGES.find((c) => c.id === id);

export async function generateMetadata({ params }: PageProps<"/college/[id]">): Promise<Metadata> {
  const college = find((await params).id);
  if (!college) return {};
  const { title, description } = collegeMeta(PERKS, college.id);
  return { title, description, alternates: { canonical: `/college/${college.id}` } };
}

export default async function CollegePage({ params }: PageProps<"/college/[id]">) {
  const college = find((await params).id);
  if (!college) notFound();
  const { h1, short } = collegeMeta(PERKS, college.id);
  const { own, cuny } = collegePerks(PERKS, college.id);
  return (
    <main className="mx-auto w-full max-w-2xl space-y-4 px-4 py-6">
      <RememberCollege id={college.id} />
      <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-blue-700 underline">
        Back to all perks
      </Link>
      <h1 className="text-2xl font-bold leading-tight">{h1}</h1>
      <ShareButton perk={`college-${college.id}`} text={`Perks and discounts for ${short} students`} url={`${SITE_URL}/college/${college.id}`} />
      {own.length ? <Section title={`${short} perks`} perks={own} /> : <p>We have no {short}-only perks listed yet. These are the CUNY-wide ones.</p>}
      <Section title="CUNY-wide perks" perks={cuny} />
    </main>
  );
}

function Section({ title, perks }: { title: string; perks: Perk[] }) {
  return (
    <section className="space-y-2">
      <h2 className="font-bold">
        {title} ({perks.length})
      </h2>
      <ul className="space-y-2">
        {perks.map((p) => (
          <PerkCard key={p.id} perk={p} />
        ))}
      </ul>
    </section>
  );
}
