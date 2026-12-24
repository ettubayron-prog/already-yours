import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GroupedPerks from "@/components/GroupedPerks";
import PerkCard from "@/components/PerkCard";
import RememberCollege from "@/components/RememberCollege";
import ShareButton from "@/components/ShareButton";
import { COLLEGES } from "@/data/colleges";
import { PERKS } from "@/data/perks";
import { collegeMeta, collegePerks } from "@/lib/college";
import { SITE_URL } from "@/lib/config";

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
    <main className="page space-y-10">
      <RememberCollege id={college.id} />
      <Link href="/" className="link">
        Back to all perks
      </Link>
      <h1 className="page-title">{h1}</h1>
      {own.length ? (
        <section className="space-y-2">
          <h2 className="section-title">
            {short} perks <span className="count">({own.length})</span>
          </h2>
          <ul className="tickets">
            {own.map((p) => (
              <PerkCard key={p.id} perk={p} morph />
            ))}
          </ul>
        </section>
      ) : (
        <p>We have no {short}-only perks listed yet. These are the CUNY-wide ones.</p>
      )}
      <section className="space-y-5">
        <h2 className="section-title">
          CUNY-wide perks <span className="count">({cuny.length})</span>
        </h2>
        <GroupedPerks perks={cuny} />
      </section>
      <div className="max-w-sm">
        <ShareButton perk={`college-${college.id}`} text={`Perks and discounts for ${short} students`} url={`${SITE_URL}/college/${college.id}`} />
      </div>
    </main>
  );
}
