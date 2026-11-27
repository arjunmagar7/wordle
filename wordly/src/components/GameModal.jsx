
export default function GameModal({
  status,
  solution,
  onRestart
}) {
  if (status === "IN_PROGRESS") return null;

  const won = status === "WON";

  return (
    <div className="modal-backdrop">
      <section className="result-modal" role="dialog" aria-modal="true">
        <div className="result-icon">
          {won ? "🎉" : "💡"}
        </div>

        <h2>{won ? "You got it!" : "Game over"}</h2>

        <p>
          {won
            ? "Excellent work. You found the hidden word."
            : "Better luck next time. The word was:"}
        </p>

        <div className="solution-word">{solution}</div>

        <button
          className="restart-button"
          onClick={onRestart}
        >
          Play again
        </button>
      </section>
    </div>
  );
}
