import { isRealUrl, SUGGEST_FORM_URL } from "@/lib/config";

export default function SuggestButton({ label = "Suggest a perk" }: { label?: string }) {
  if (!isRealUrl(SUGGEST_FORM_URL)) return null;
  return (
    <a
      href={SUGGEST_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center rounded-lg border-2 border-blue-700 px-4 font-semibold text-blue-700"
    >
      {label}
    </a>
  );
}
