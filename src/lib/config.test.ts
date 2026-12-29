import { describe, expect, it } from "vitest";
import { suggestHref } from "./config";

describe("suggestHref", () => {
  it("uses email when there is no form", () =>
    expect(suggestHref("", "a@example.com", "Suggest a perk")).toBe("mailto:a@example.com?subject=Suggest%20a%20perk"));
  it("uses the form when it is set", () =>
    expect(suggestHref("https://forms.gle/x", "a@example.com", "s")).toBe("https://forms.gle/x"));
  it("encodes special characters in a perk's name", () =>
    expect(suggestHref("", "a@example.com", "Report a problem: Q&A #1? 50% café")).toBe(
      "mailto:a@example.com?subject=Report%20a%20problem%3A%20Q%26A%20%231%3F%2050%25%20caf%C3%A9",
    ));
  it("prefills the form with the perk's name only when asked", () =>
    expect(suggestHref("https://forms.gle/x", "", "s", "Benny's Q&A")).toBe("https://forms.gle/x?usp=pp_url&entry.825795380=Benny's%20Q%26A"));
  it("is empty when neither is set", () => expect(suggestHref("", "", "s")).toBe(""));
});
