import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/JsonLd";
import CollegeLists from "@/components/CollegeLists";
import RememberCollege from "@/components/RememberCollege";
import ShareButton from "@/components/ShareButton";
import { COLLEGES } from "@/data/colleges";
import { PERKS } from "@/data/perks";
import { collegeMeta } from "@/lib/college";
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
  return (
    <main className="page space-y-10">
      <Breadcrumbs name={short} path={`/college/${college.id}`} />
      <RememberCollege id={college.id} />
      <Link href="/" className="link">
        Back to all perks
      </Link>
      <CollegeLists id={college.id} />
      <div className="max-w-sm">
        <ShareButton text={h1} url={`${SITE_URL}/college/${college.id}`} />
      </div>
    </main>
  );
}
