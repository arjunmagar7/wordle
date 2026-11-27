import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import GameBoard from "./components/GameBoard.jsx";
import Keyboard from "./components/Keyboard.jsx";
import GameModal from "./components/GameModal.jsx";
import { SOLUTIONS, VALID_GUESSES } from "./words.js";
import { evaluateGuess, getKeyboardStatuses } from "./utils.js";

function chooseWord() {
  return SOLUTIONS[Math.floor(Math.random() * SOLUTIONS.length)];
}

export default function App() {
  const [solutionWord, setSolutionWord] = useState(chooseWord);
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [guessResults, setGuessResults] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [message, setMessage] = useState("");
  const [messageId, setMessageId] = useState(0);
  const messageTimer = useRef(null);

  const keyStatuses = useMemo(
    () => getKeyboardStatuses(pastGuesses, solutionWord),
    [pastGuesses, solutionWord]
  );

  const showMessage = useCallback((text) => {
    setMessage(text);
    setMessageId((id) => id + 1);
    window.clearTimeout(messageTimer.current);
    messageTimer.current = window.setTimeout(() => setMessage(""), 1800);
  }, []);

  const handleKeyPress = useCallback((key) => {
    if (gameStatus !== "IN_PROGRESS") return;

    if (key === "BACKSPACE") {
      setCurrentGuess((guess) => guess.slice(0, -1));
      return;
    }

    if (key === "ENTER") {
      if (currentGuess.length !== 5) {
        showMessage("Enter a 5-letter word");
        return;
      }

      if (!VALID_GUESSES.has(currentGuess)) {
        showMessage("Word not in word list");
        return;
      }

      const nextGuesses = [...pastGuesses, currentGuess];
      const nextResults = [...guessResults, evaluateGuess(currentGuess, solutionWord)];

      setPastGuesses(nextGuesses);
      setGuessResults(nextResults);
      setCurrentGuess("");

      if (currentGuess === solutionWord) {
        setGameStatus("WON");
      } else if (nextGuesses.length === 6) {
        setGameStatus("LOST");
      }
      return;
    }

    if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((guess) => (guess.length < 5 ? guess + key : guess));
    }
  }, [currentGuess, gameStatus, pastGuesses, guessResults, solutionWord, showMessage]);

  // A single global listener supports physical keyboard input.
  // The callback is refreshed through its dependencies, and cleanup
  // prevents duplicate listeners when the component updates.
  useEffect(() => {
    const handlePhysicalKey = (event) => {
      if (event.ctrlKey || event.altKey || event.metaKey) return;

      if (event.key === "Enter") {
        event.preventDefault();
        handleKeyPress("ENTER");
      } else if (event.key === "Backspace") {
        event.preventDefault();
        handleKeyPress("BACKSPACE");
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKeyPress(event.key.toUpperCase());
      }
    };

    window.addEventListener("keydown", handlePhysicalKey);
    return () => window.removeEventListener("keydown", handlePhysicalKey);
  }, [handleKeyPress]);

  useEffect(() => () => window.clearTimeout(messageTimer.current), []);

  const restartGame = () => {
    setSolutionWord(chooseWord());
    setCurrentGuess("");
    setPastGuesses([]);
    setGuessResults([]);
    setGameStatus("IN_PROGRESS");
    setMessage("");
  };

  return (
    <main className="app-shell">
      <header className="top-bar">
        <div className="brand-mark">W</div>
        <div>
          <h1>WORDLY</h1>
          <p className="tagline">A little word challenge</p>
        </div>
        <button className="new-game-button" onClick={restartGame}>New game</button>
      </header>

      <div className="game-content">
        <div className="game-heading">
          <span className="eyebrow">DAILY-STYLE WORD PUZZLE</span>
          <h2>Find the hidden word.</h2>
          <p>Guess the five-letter word in six tries.</p>
        </div>

        <div className="message-area" aria-live="polite">
          {message && <div className="toast" key={messageId}>{message}</div>}
        </div>

        <GameBoard
          pastGuesses={pastGuesses}
          guessResults={guessResults}
          currentGuess={currentGuess}
          gameStatus={gameStatus}
        />

        <div className="keyboard-wrap">
          <Keyboard
            onKeyPress={handleKeyPress}
            keyStatuses={keyStatuses}
            disabled={gameStatus !== "IN_PROGRESS"}
          />
        </div>

        <div className="legend">
          <span><i className="legend-square correct" /> Correct spot</span>
          <span><i className="legend-square present" /> Wrong spot</span>
          <span><i className="legend-square absent" /> Not in word</span>
        </div>
      </div>

      <footer className="footer">WORDLY <span>·</span> React word guessing game</footer>

      <GameModal status={gameStatus} solution={solutionWord} onRestart={restartGame} />
    </main>
  );
}
