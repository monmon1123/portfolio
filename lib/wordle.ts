export type TileState = "green" | "amber" | "grey";

export const ANSWER = "SAMAWIT";
/** Guesses shown on the hero board, top to bottom. The last row is the solved name. */
export const BOARD = ["DATASET", "MACHINE", ANSWER];

/** Standard Wordle scoring: greens first, then ambers limited by remaining letter counts. */
export function scoreGuess(guess: string, answer: string): TileState[] {
  const result: TileState[] = Array(guess.length).fill("grey");
  const remaining = new Map<string, number>();

  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === answer[i]) result[i] = "green";
    else remaining.set(answer[i], (remaining.get(answer[i]) ?? 0) + 1);
  }
  for (let i = 0; i < guess.length; i++) {
    if (result[i] === "green") continue;
    const left = remaining.get(guess[i]) ?? 0;
    if (left > 0) {
      result[i] = "amber";
      remaining.set(guess[i], left - 1);
    }
  }
  return result;
}
