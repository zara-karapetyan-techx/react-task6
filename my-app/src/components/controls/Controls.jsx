import "./Controls.css";

export default function Controls({
  canUndo,
  canRedo,
  historyLen,
  futureLen,
  onUndo,
  onRedo,
}) {
  return (
    <div className="controls">
      <button
        aria-label={`Undo (${historyLen - 1})`}
        onClick={onUndo}
        disabled={!canUndo}
      >
        Undo ({historyLen - 1})
      </button>

      <button
        aria-label={`Redo (${futureLen})`}
        onClick={onRedo}
        disabled={!canRedo}
      >
        Redo ({futureLen})
      </button>
    </div>
  );
}
