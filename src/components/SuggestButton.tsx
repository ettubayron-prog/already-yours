import { CONTACT_EMAIL, isRealUrl, SUGGEST_FORM_URL, suggestHref } from "@/lib/config";

export default function SuggestButton({ label = "Suggest a perk", perk, report }: { label?: string; perk?: string; report?: boolean }) {
  const href = suggestHref(SUGGEST_FORM_URL, CONTACT_EMAIL, perk ? `${label}: ${perk}` : label, report ? perk : undefined);
  if (!href) return null;
  // A new tab is only for the form: a mailto link would leave an empty one behind.
  const tab = isRealUrl(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={href} {...tab} className="chip inline-flex items-center">
      {label}
    </a>
  );
}
