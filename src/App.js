import { useReducer } from "react";
import { counterReducer } from "./reducer";
import Display from "./Display";
import IncrementButton from "./IncrementButton";
import LogList from "./LogList";

export default function App() {
  const [state, dispatch] = useReducer(counterReducer, {
    count: 0,
    logs: [],
  });

  return (
    <div>
      <Display count={state.count} />
      <IncrementButton dispatch={dispatch} />
      <LogList logs={state.logs} />
    </div>
  );
}
