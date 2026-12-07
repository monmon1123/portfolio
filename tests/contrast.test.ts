import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

describe("primary button contrast", () => {
  it("meets WCAG AA (4.5:1) for white text, normal and hover", () => {
    const css = readFileSync("app/globals.css", "utf8");
    const bg = css.match(/--color-btn:\s*(#[0-9a-f]{6})/i)?.[1];
    const hover = css.match(/--color-btn-hover:\s*(#[0-9a-f]{6})/i)?.[1];
    expect(bg && hover).toBeTruthy();
    expect(ratio("#ffffff", bg!)).toBeGreaterThanOrEqual(4.5);
    expect(ratio("#ffffff", hover!)).toBeGreaterThanOrEqual(4.5);
  });
});
