import { createContext, useState } from "react";

export const Counter = createContext();

export function CounterProvider({ children }) {
  const [count, setCount] = useState(0);
  const [logs, setLogs] = useState([]);

  function increment() {
    setCount(count + 1);
    setLogs([...logs, `Count is now ${count}`]);
  }

  return (
    <Counter.Provider value={{ count, logs, increment }}>
      {children}
    </Counter.Provider>
  );
}
