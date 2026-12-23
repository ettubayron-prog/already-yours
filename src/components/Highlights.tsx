import Link from "next/link";
import { PERKS } from "@/data/perks";
import { STYLE } from "./categories";
import CollegePrompt from "./CollegePrompt";
import PerkCard from "./PerkCard";
import Progress from "./Progress";

export default function Highlights() {
  return (
    <>
      <CollegePrompt />
      <ul aria-label="Top perks" className="grid gap-2 sm:grid-cols-3">
        {PERKS.filter((p) => p.featured).map((p) => (
          <PerkCard key={p.id} perk={p} big />
        ))}
      </ul>
      <Progress />
      <section className="space-y-2">
        <h2 className="text-lg font-bold">Start here</h2>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {PERKS.filter((p) => p.startHere).map((p) => (
            <li key={p.id}>
              <Link href={`/perks/${p.id}`} className={`flex h-full min-h-16 items-center gap-2 rounded-xl p-2 ${STYLE[p.category].color}`}>
                <span aria-hidden className="text-2xl">{p.emoji}</span>
                <span className="min-w-0 text-sm leading-tight">
                  <span className="block font-extrabold">{p.value}</span>
                  <span className="block">{p.name}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
