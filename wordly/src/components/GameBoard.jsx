
import Row from "./Row.jsx";

export default function GameBoard({
  pastGuesses,
  guessResults,
  currentGuess,
  gameStatus
}) {
  return (
    <section className="game-board" aria-label="Word guessing board">
      {Array.from({ length: 6 }, (_, index) => {
        const isSubmitted = index < pastGuesses.length;

        const isCurrent =
          index === pastGuesses.length &&
          gameStatus === "IN_PROGRESS";

        const guess = isSubmitted
          ? pastGuesses[index]
          : isCurrent
            ? currentGuess
            : "";

        const result = isSubmitted
          ? guessResults[index]
          : [];

        return (
          <Row
            key={index}
            guess={guess}
            result={result}
            isCurrent={isCurrent}
            reveal={isSubmitted}
          />
        );
      })}
    </section>
  );
}
