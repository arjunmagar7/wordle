
import Tile from "./Tile.jsx";

export default function Row({
  guess = "",
  result = [],
  isCurrent = false,
  reveal = false
}) {
  return (
    <div className={`board-row ${isCurrent ? "current-row" : ""}`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Tile
          key={index}
          letter={guess[index] || ""}
          status={result[index] || ""}
          reveal={reveal && Boolean(result[index])}
          delay={index * 180}
        />
      ))}
    </div>
  );
}
