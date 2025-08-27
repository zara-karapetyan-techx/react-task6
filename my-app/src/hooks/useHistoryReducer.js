export const initialState = {
  history: [[]],
  future: [],
};

export const ACTIONS = {
  ADD_POINT: "ADD_POINT",
  UNDO: "UNDO",
  REDO: "REDO",
};

const push = (arr, item) => [...arr, item];
const pop = (arr) => arr.slice(0, -1);
const last = (arr) => arr[arr.length - 1];

export function historyReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_POINT: {
      const point = action.payload;
      const present = last(state.history);
      const nextPresent = [...present, point];
      return {
        history: push(state.history, nextPresent),
        future: [],
      };
    }

    case ACTIONS.UNDO: {
      if (state.history.length <= 1) return state;

      const present = last(state.history);
      const past = pop(state.history);

      return {
        history: past,
        future: push(state.future, present),
      };
    }

    case ACTIONS.REDO: {
      if (state.future.length === 0) return state;

      const next = last(state.future);
      const remainingFuture = pop(state.future);

      return {
        history: push(state.history, next),
        future: remainingFuture,
      };
    }

    default:
      return state;
  }
}
