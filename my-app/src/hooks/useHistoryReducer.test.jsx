import { ACTIONS, historyReducer, initialState } from "./useHistoryReducer";

const p = (n) => ({ id: `p${n}`, x: n, y: n, color: "#000" });

const reduceSeq = (actions, start = initialState) =>
  actions.reduce(historyReducer, start);

describe("historyReducer coverage", () => {
  test("default branch: unknown action returns same reference", () => {
    const start = initialState;
    const next = historyReducer(start, { type: "@@UNKNOWN" });
    expect(next).toBe(start);
  });

  test("UNDO guard: when history has only the initial snapshot, return same ref", () => {
    const next = historyReducer(initialState, { type: ACTIONS.UNDO });
    expect(next).toBe(initialState);
  });

  test("REDO guard: when future is empty, return same ref", () => {
    const next = historyReducer(initialState, { type: ACTIONS.REDO });
    expect(next).toBe(initialState);
  });

  test("ADD_POINT appends new present snapshot and clears future", () => {
    let s1 = reduceSeq([
      { type: ACTIONS.ADD_POINT, payload: p(1) },
      { type: ACTIONS.ADD_POINT, payload: p(2) },
    ]);
    expect(s1.history).toHaveLength(3);
    expect(s1.future).toHaveLength(0);

    const prevHistoryRef = s1.history;
    const prevPresentRef = s1.history[s1.history.length - 1];

    const s2 = historyReducer(s1, { type: ACTIONS.ADD_POINT, payload: p(3) });
    const newHistoryRef = s2.history;
    const newPresentRef = s2.history[s2.history.length - 1];

    expect(newHistoryRef).not.toBe(prevHistoryRef);
    expect(newPresentRef).not.toBe(prevPresentRef);

    expect(prevPresentRef.map((x) => x.id)).toEqual(["p1", "p2"]);
    expect(newPresentRef.map((x) => x.id)).toEqual(["p1", "p2", "p3"]);

    let s3 = historyReducer(s2, { type: ACTIONS.UNDO });
    expect(s3.future).toHaveLength(1);
    s3 = historyReducer(s3, { type: ACTIONS.ADD_POINT, payload: p(99) });
    expect(s3.future).toHaveLength(0);
  });

  test("UNDO normal path: moves present from history to future", () => {
    let s = reduceSeq([
      { type: ACTIONS.ADD_POINT, payload: p(1) },
      { type: ACTIONS.ADD_POINT, payload: p(2) },
    ]);

    const beforeHistoryRef = s.history;
    const beforePresent = s.history[s.history.length - 1];

    s = historyReducer(s, { type: ACTIONS.UNDO });

    expect(s.history).toHaveLength(2);
    expect(s.future).toHaveLength(1);
    expect(s.future[0].map((x) => x.id)).toEqual(["p1", "p2"]);

    expect(s.history).not.toBe(beforeHistoryRef);
    expect(beforePresent.map((x) => x.id)).toEqual(["p1", "p2"]);
  });

  test("REDO normal path: moves from future back to history", () => {
    let s = reduceSeq([
      { type: ACTIONS.ADD_POINT, payload: p(1) },
      { type: ACTIONS.ADD_POINT, payload: p(2) },
      { type: ACTIONS.UNDO },
    ]);

    const beforeFutureRef = s.future;

    s = historyReducer(s, { type: ACTIONS.REDO });

    expect(s.history).toHaveLength(3);
    expect(s.future).toHaveLength(0);
    expect(s.history.at(-1).map((x) => x.id)).toEqual(["p1", "p2"]);

    expect(s.future).not.toBe(beforeFutureRef);
  });

  test("invariant: history never goes below one snapshot", () => {
    const s1 = historyReducer(initialState, { type: ACTIONS.UNDO });
    expect(s1.history).toHaveLength(1);

    let s2 = reduceSeq([
      { type: ACTIONS.ADD_POINT, payload: p(1) },
      { type: ACTIONS.UNDO },
    ]);
    expect(s2.history).toHaveLength(1);
    const s3 = historyReducer(s2, { type: ACTIONS.UNDO });
    expect(s3.history).toHaveLength(1);
  });
});
