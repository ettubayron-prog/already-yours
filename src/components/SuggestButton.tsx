import { FORM_URL, isRealUrl } from "@/lib/config";

export default function SuggestButton() {
  if (!isRealUrl(FORM_URL)) return null;
  return (
    <a
      href={FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center rounded-lg border-2 border-blue-700 px-4 font-semibold text-blue-700"
    >
      Suggest a perk
    </a>
  );
}
