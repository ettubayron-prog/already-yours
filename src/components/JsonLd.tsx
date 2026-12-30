import { SITE_URL } from "@/lib/config";
import { localePath, type Lang } from "@/lib/i18n";

// Structured data for search engines. Only what the page really shows: the site's name, or the way back home.
const script = (data: object) => (
  // "<" is escaped so no text inside can close the script tag.
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />
);

const url = (lang: Lang, path: string) => `${SITE_URL}${localePath(lang, path)}`;

export const SiteData = ({ lang }: { lang: Lang }) => script({ "@type": "WebSite", name: "Already Yours", url: url(lang, "/"), inLanguage: lang });

export const Breadcrumbs = ({ lang, name, path }: { lang: Lang; name: string; path: string }) =>
  script({
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Already Yours", item: url(lang, "/") },
      { "@type": "ListItem", position: 2, name, item: url(lang, path) },
    ],
  });
