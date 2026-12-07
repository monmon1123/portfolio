import { describe, expect, it } from "vitest";
import { experience, profile, projects, skills } from "@/data/portfolio";

describe("portfolio data", () => {
  const featured = projects.filter((p) => p.featured);

  it("has exactly 6 featured projects, Thai Wordle first", () => {
    expect(featured).toHaveLength(6);
    expect(featured[0].title).toBe("Thai Wordle");
  });

  it("never mentions excluded work", () => {
    const text = JSON.stringify({ profile, projects, skills, experience });
    expect(text).not.toMatch(/roblox|blender|acc track/i);
  });

  it("uses only https links, and no empty link lists", () => {
    for (const p of projects) {
      if (p.links) {
        expect(p.links.length).toBeGreaterThan(0);
        for (const l of p.links) expect(l.href).toMatch(/^https:\/\//);
      }
    }
  });

  it("has the agreed contact details", () => {
    expect(profile.email).toBe("samawit07@gmail.com");
    expect(profile.github).toBe("https://github.com/monmon1123");
  });
});
