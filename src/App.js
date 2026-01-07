import { useState } from "react";
import Display from "./Display";
import IncrementButton from "./IncrementButton";
import LogList from "./LogList";

export default function App() {
  const [count, setCount] = useState(0);
  const [logs, setLogs] = useState([]);

  function increment() {
    setCount(count + 1);
    setLogs([...logs, `Count is now ${count}`]);
  }

  return (
    <div>
      <Display count={count} />
      <IncrementButton onIncrement={increment} />
      <LogList logs={logs} />
    </div>
  );
}
