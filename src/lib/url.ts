import { NEEDS, type NeedId } from "./needs";
import { parseCollege, type Choice } from "./personal";

// What the student is looking at lives in the address, so refresh, back and a shared link all show it.
export type View = { q: string; need: NeedId | ""; college: Choice };

export function readView(search: string): View {
  const p = new URLSearchParams(search);
  const need = NEEDS.find((n) => n.id === p.get("need"))?.id ?? "";
  return { q: p.get("q") ?? "", need, college: parseCollege(p.get("college") ?? "") };
}

export function viewUrl(path: string, { q, need, college }: View, search = ""): string {
  const p = new URLSearchParams(search);
  const set = (key: string, value: string) => (value ? p.set(key, value) : p.delete(key));
  set("q", q);
  set("need", need);
  set("college", college === "all" ? "" : college);
  const query = p.toString();
  return query ? `${path}?${query}` : path;
}
