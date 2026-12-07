import { describe, expect, it } from "vitest";
import { scoreGuess, BOARD, ANSWER } from "@/lib/wordle";

describe("scoreGuess", () => {
  it("scores DATASET against SAMAWIT", () => {
    expect(scoreGuess("DATASET", "SAMAWIT")).toEqual([
      "grey", "green", "grey", "green", "amber", "grey", "green",
    ]);
  });
  it("scores MACHINE against SAMAWIT", () => {
    expect(scoreGuess("MACHINE", "SAMAWIT")).toEqual([
      "amber", "green", "grey", "grey", "amber", "grey", "grey",
    ]);
  });
  it("does not over-count repeated letters", () => {
    expect(scoreGuess("SSSSSSS", "SAMAWIT")).toEqual([
      "green", "grey", "grey", "grey", "grey", "grey", "grey",
    ]);
  });
  it("ends the board on the solved name", () => {
    expect(BOARD.at(-1)).toBe(ANSWER);
    expect(scoreGuess(ANSWER, ANSWER).every((s) => s === "green")).toBe(true);
    for (const row of BOARD) expect(row).toHaveLength(ANSWER.length);
  });
});
