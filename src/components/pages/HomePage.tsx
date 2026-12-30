import Link from "next/link";
import { SiteData } from "@/components/JsonLd";
import InstallTip from "@/components/InstallTip";
import PerkList from "@/components/PerkList";
import { COLLEGES } from "@/data/colleges";
import { PERKS } from "@/data/perks";
import { checkedSince, shortDate } from "@/lib/filter";
import { localePath, type Lang } from "@/lib/i18n";
import { headlinePerks } from "@/lib/needs";
import { yearlyTotal } from "@/lib/personal";
import { serverT } from "@/lib/server-t";

export default function HomePage({ lang }: { lang: Lang }) {
  const t = serverT(lang);
  const top = headlinePerks(PERKS);
  const oldest = checkedSince(PERKS);
  return (
    <main className="page">
      <SiteData lang={lang} />
      <PerkList>
        <h1 className="promise">
          <span><s className="was">{t("${n} a year.", { n: yearlyTotal(top) })}</s></span> <span>{t("$0 with your CUNY ID.")}</span>
        </h1>
        <p className="lede">{t("The normal price of {names}.", { names: new Intl.ListFormat(lang === "es" ? "es-US" : "en-US").format(top.map((p) => t(p.name))) })}</p>
      </PerkList>
      <InstallTip />
      <p className="muted mt-10 text-center text-sm">{t("Every perk links to an official page. Each one was last checked on or after {date}, {year}.", { date: shortDate(oldest, lang), year: oldest.slice(0, 4) })}</p>
      <nav aria-labelledby="by-college" className="block text-center">
        <h2 id="by-college" className="section-title mb-4">{t("Perks by college")}</h2>
        <ul className="column grid grid-cols-2 gap-x-4 sm:grid-cols-4">
          {COLLEGES.map((c) => (
            <li key={c.id}>
              <Link href={localePath(lang, `/college/${c.id}`)} className="link">
                {c.short}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
