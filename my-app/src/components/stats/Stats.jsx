import "./Stats.css";

export default function Stats({ pointsCount, historyCount, futureCount }) {
  return (
    <div className="stats">
      <div className="stat">
        <span className="stat-label">Points on canvas:</span>
        <span className="stat-value" data-testid="points-count">
          {pointsCount}
        </span>
      </div>
      <div className="stat">
        <span className="stat-label">History states:</span>
        <span className="stat-value" data-testid="history-count">
          {historyCount}
        </span>
      </div>
      <div className="stat">
        <span className="stat-label">Future states:</span>
        <span className="stat-value" data-testid="future-count">
          {futureCount}
        </span>
      </div>
    </div>
  );
}
