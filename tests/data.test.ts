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
    expect(profile.linkedin).toBe("https://www.linkedin.com/in/samawit-theerakunchaikit-472421416/");
  });
});

describe("accuracy fixes from final review", () => {
  it("marks the co-op as upcoming planned scope", () => {
    expect(experience[0].period).toMatch(/upcoming/i);
    expect(experience[0].summary).toMatch(/planned scope/i);
  });
  it("does not claim OCR as a skill yet", () => {
    expect(skills.flatMap((s) => s.items)).not.toContain("OCR");
  });
  it("does not overclaim unfinished work", () => {
    expect(profile.summary).not.toMatch(/discord bots/i);
    const text = JSON.stringify(projects);
    expect(text).not.toMatch(/superset/i);
    const car = projects.find((p) => p.title === "Car Damage Detection")!;
    expect(car.status).toBe("In progress");
  });
});
