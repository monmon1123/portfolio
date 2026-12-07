import { BOARD, ANSWER, scoreGuess } from "@/lib/wordle";

/** Flat board shown before the 3D scene loads, or when WebGL is unavailable. */
export function BoardFallback() {
  return (
    <div className="board3d board-flat" aria-hidden="true">
      {BOARD.map((word, r) => {
        const states = scoreGuess(word, ANSWER);
        return (
          <div key={r} className="board-row">
            {[...word].map((ch, c) => (
              <span key={c} className={`flat-tile flat-${states[c]}`}>
                {ch}
              </span>
            ))}
          </div>
        );
      })}
    </div>
  );
}
