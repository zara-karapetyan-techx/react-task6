import "./Dot.css";

export default function Dot({ id, x, y, color }) {
  return (
    <span
      key={id}
      className="dot"
      style={{ left: x, top: y, backgroundColor: color }}
      aria-label="point"
      data-testid="point"
    />
  );
}
