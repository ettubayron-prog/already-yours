import { isRealUrl, SUGGEST_FORM_URL } from "@/lib/config";

export default function SuggestButton({ label = "Suggest a perk" }: { label?: string }) {
  if (!isRealUrl(SUGGEST_FORM_URL)) return null;
  return (
    <a
      href={SUGGEST_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="chip inline-flex items-center"
    >
      {label}
    </a>
  );
}
