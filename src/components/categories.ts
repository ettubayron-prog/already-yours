import type { Category } from "@/lib/types";

export const STYLE: Record<Category, { icon: string; color: string }> = {
  Software: { icon: "💻", color: "bg-blue-100 text-blue-900" },
  Transit: { icon: "🚇", color: "bg-amber-100 text-amber-900" },
  "Museums & culture": { icon: "🎟️", color: "bg-purple-100 text-purple-900" },
  Health: { icon: "💚", color: "bg-green-100 text-green-900" },
  Food: { icon: "🍎", color: "bg-red-100 text-red-900" },
  "Research & academic": { icon: "📚", color: "bg-cyan-100 text-cyan-900" },
  "Money & careers": { icon: "💵", color: "bg-emerald-100 text-emerald-900" },
  Other: { icon: "✨", color: "bg-gray-200 text-gray-900" },
};
