import type { Category } from "@/lib/types";

export const STYLE: Record<Category, { color: string }> = {
  Software: { color: "bg-blue-100 text-blue-900" },
  Transit: { color: "bg-amber-100 text-amber-900" },
  "Museums & culture": { color: "bg-purple-100 text-purple-900" },
  Health: { color: "bg-green-100 text-green-900" },
  Food: { color: "bg-red-100 text-red-900" },
  "Research & academic": { color: "bg-cyan-100 text-cyan-900" },
  "Money & careers": { color: "bg-emerald-100 text-emerald-900" },
  Other: { color: "bg-gray-200 text-gray-900" },
};
