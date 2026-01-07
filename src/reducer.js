export function counterReducer(state, action) {
  switch (action.type) {
    case "increment":
      return {
        count: state.count + 1,
        logs: [...state.logs, `Count is now ${state.count}`],
      };
    default:
      return state;
  }
}
