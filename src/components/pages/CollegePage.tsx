import Link from "next/link";
import CollegeLists from "@/components/CollegeLists";
import RememberCollege from "@/components/RememberCollege";
import ShareButton from "@/components/ShareButton";
import { PERKS } from "@/data/perks";
import type { CollegeId } from "@/data/colleges";
import { collegeMeta } from "@/lib/college";
import { SITE_URL } from "@/lib/config";
import { localePath, type Lang } from "@/lib/i18n";
import { serverT } from "@/lib/server-t";

export default function CollegePage({ id, lang }: { id: CollegeId; lang: Lang }) {
  const t = serverT(lang);
  const { short } = collegeMeta(PERKS, id);
  return (
    <main className="page space-y-10">
      <RememberCollege id={id} />
      <Link href={localePath(lang, "/")} className="link">
        {t("Back to all perks")}
      </Link>
      <CollegeLists id={id} />
      <div className="max-w-sm">
        <ShareButton text={t("Perks and discounts for {short} students", { short })} url={`${SITE_URL}${localePath(lang, `/college/${id}`)}`} />
      </div>
    </main>
  );
}
