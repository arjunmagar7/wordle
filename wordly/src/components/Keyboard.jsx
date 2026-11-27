
const KEY_ROWS = [
  "QWERTYUIOP",
  "ASDFGHJKL",
  "ZXCVBNM"
];

export default function Keyboard({
  onKeyPress,
  keyStatuses,
  disabled
}) {
  return (
    <div className="keyboard" aria-label="On-screen keyboard">
      {KEY_ROWS.map((row, rowIndex) => (
        <div className="keyboard-row" key={row}>
          {rowIndex === 2 && (
            <button
              className="key key-wide action-key"
              onClick={() => onKeyPress("ENTER")}
              disabled={disabled}
            >
              ENTER
            </button>
          )}

          {row.split("").map((letter) => (
            <button
              key={letter}
              className={`key ${
                keyStatuses[letter]
                  ? `key-${keyStatuses[letter]}`
                  : ""
              }`}
              onClick={() => onKeyPress(letter)}
              disabled={disabled}
              aria-label={letter}
            >
              {letter}
            </button>
          ))}

          {rowIndex === 2 && (
            <button
              className="key key-wide action-key backspace-key"
              onClick={() => onKeyPress("BACKSPACE")}
              disabled={disabled}
              aria-label="Backspace"
            >
              ⌫
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
