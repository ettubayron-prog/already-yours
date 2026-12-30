import { SITE_URL } from "@/lib/config";

// Structured data for search engines. Only what the page really shows: the site's name, or the way back home.
const script = (data: object) => (
  // "<" is escaped so no text inside can close the script tag.
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />
);

export const SiteData = () => script({ "@type": "WebSite", name: "Already Yours", url: `${SITE_URL}/`, inLanguage: "en" });

export const Breadcrumbs = ({ name, path }: { name: string; path: string }) =>
  script({
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Already Yours", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  });
