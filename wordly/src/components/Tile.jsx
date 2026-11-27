
export default function Tile({
  letter = "",
  status = "",
  reveal = false,
  delay = 0
}) {
  const className = [
    "tile",
    letter ? "filled" : "",
    status ? `tile-${status}` : "",
    reveal ? "reveal" : ""
  ].filter(Boolean).join(" ");

  return (
    <div
      className={className}
      style={{ animationDelay: `${delay}ms` }}
    >
      {letter}
    </div>
  );
}
