import { useReducer, useMemo } from "react";
import {
  ACTIONS,
  historyReducer,
  initialState,
} from "../../hooks/useHistoryReducer";
import Controls from "../controls/Controls";
import CanvasArea from "../area/CanvasArea";
import Stats from "../stats/Stats";

import "./Canvas.css";

const COLORS = ["#22c55e", "#f59e0b", "#ef4444", "#ec4899", "#06b6d4"];

function makePoint(x, y, idx) {
  return {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    x,
    y,
    color: COLORS[idx % COLORS.length],
  };
}

export default function Canvas() {
  const [state, dispatch] = useReducer(historyReducer, initialState);
  const present = useMemo(
    () => state.history[state.history.length - 1],
    [state]
  );
  const canUndo = state.history.length > 1;
  const canRedo = state.future.length > 0;

  const addPointAt = ({ x, y }) => {
    const nextIndex = present.length;
    dispatch({ type: ACTIONS.ADD_POINT, payload: makePoint(x, y, nextIndex) });
  };

  return (
    <section aria-label="Drawing App" className="panel">
      <h2 className="title">Drawing App with Undo/Redo</h2>

      <Controls
        canUndo={canUndo}
        canRedo={canRedo}
        historyLen={state.history.length}
        futureLen={state.future.length}
        onUndo={() => dispatch({ type: ACTIONS.UNDO })}
        onRedo={() => dispatch({ type: ACTIONS.REDO })}
      />

      <CanvasArea points={present} onAddPoint={addPointAt} />

      <Stats
        pointsCount={present.length}
        historyCount={state.history.length}
        futureCount={state.future.length}
      />
    </section>
  );
}
