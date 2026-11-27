# Wordly – React Word Guessing Game

Wordly is a responsive Wordle-style game built with React and Vite. It uses a six-row, five-letter board, physical and on-screen keyboards, word validation, letter evaluation, keyboard color syncing, and win/loss dialogs.

## Requirements

- Node.js 18 or newer
- npm

## Run the project

1. Extract the `wordly.zip` file.
2. Open the extracted `wordly` folder in VS Code.
3. Open the terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
wordly/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── words.js
    ├── utils.js
    └── components/
        ├── GameBoard.jsx
        ├── Row.jsx
        ├── Tile.jsx
        ├── Keyboard.jsx
        └── GameModal.jsx
```

## Controls

- Type A–Z on your physical keyboard or click the on-screen letter keys.
- Press Enter to submit a complete five-letter word.
- Press Backspace or click the backspace key to remove the last letter.
- Select **New game** or **Play again** to start another round.

## Notes

The project uses a small built-in answer and accepted-word list so it works offline after dependencies are installed. Add more five-letter words to `src/words.js` to expand the game dictionary.
