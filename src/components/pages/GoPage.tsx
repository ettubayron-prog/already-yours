import Redirect from "@/components/Redirect";
import type { Lang } from "@/lib/i18n";
import { serverT } from "@/lib/server-t";

export default function GoPage({ to, lang }: { to: string; lang: Lang }) {
  const t = serverT(lang);
  return (
    <main className="px-4 py-10 text-center">
      <Redirect to={to} />
      <noscript>
        <meta httpEquiv="refresh" content={`0;url=${to}`} />
      </noscript>
      <p>{t("Opening the official page…")}</p>
      <a href={to} className="link">
        {t("Tap here if nothing happens")}
      </a>
    </main>
  );
}
