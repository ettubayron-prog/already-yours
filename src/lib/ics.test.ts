import { describe, expect, it } from "vitest";
import { PERKS } from "../data/perks";
import { reminderIcs } from "./ics";

describe("reminderIcs (real data)", () => {
  const perk = PERKS.find((p) => p.id === "cuny-career-launch")!;
  const ics = reminderIcs({ ...perk, remind: perk.remind! }, "https://example.com/p");
  it("is a one-day event on the reminder date", () => expect(ics).toContain("DTSTART;VALUE=DATE:20270301\r\nDTEND;VALUE=DATE:20270302"));
  it("does not claim applications open that day", () => expect(ics).toContain("SUMMARY:Check if applications opened: CUNY Career Launch"));
});
