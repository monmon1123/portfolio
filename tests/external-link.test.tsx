import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ExternalLink } from "@/components/ExternalLink";

describe("ExternalLink", () => {
  it("opens in a new tab safely", () => {
    render(<ExternalLink href="https://thaiwordle.xyz">Live site</ExternalLink>);
    const a = screen.getByRole("link", { name: /live site/i });
    expect(a.getAttribute("href")).toBe("https://thaiwordle.xyz");
    expect(a.getAttribute("target")).toBe("_blank");
    expect(a.getAttribute("rel")).toBe("noopener noreferrer");
  });
});
