import { useRef } from "react";
import Dot from "../dot/Dot";

import "./CanvasArea.css";

export default function CanvasArea({ points, onAddPoint }) {
  const areaRef = useRef(null);

  const handleAreaClick = (e) => {
    const rect = areaRef.current.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    onAddPoint({ x, y });
  };

  return (
    <div
      ref={areaRef}
      role="button"
      aria-label="canvas"
      className="canvas"
      onClick={handleAreaClick}
      data-testid="canvas"
    >
      {points.map((p) => (
        <Dot key={p.id} {...p} />
      ))}
    </div>
  );
}
