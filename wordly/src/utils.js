
export function evaluateGuess(guess, solution) {
  const result = Array(5).fill("absent");
  const remaining = solution.split("");

  // First check letters in the correct position.
  for (let i = 0; i < 5; i++) {
    if (guess[i] === solution[i]) {
      result[i] = "correct";
      remaining[i] = null;
    }
  }

  // Then check letters in the wrong position.
  for (let i = 0; i < 5; i++) {
    if (result[i] === "correct") continue;

    const index = remaining.indexOf(guess[i]);

    if (index !== -1) {
      result[i] = "present";
      remaining[index] = null;
    }
  }

  return result;
}

export function getKeyboardStatuses(guesses, solution) {
  const priority = {
    absent: 1,
    present: 2,
    correct: 3
  };

  const statuses = {};

  guesses.forEach((guess) => {
    const results = evaluateGuess(guess, solution);

    guess.split("").forEach((letter, index) => {
      const status = results[index];

      if (
        !statuses[letter] ||
        priority[status] > priority[statuses[letter]]
      ) {
        statuses[letter] = status;
      }
    });
  });

  return statuses;
}
