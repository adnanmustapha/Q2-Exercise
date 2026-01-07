import { useContext } from "react";
import { Counter } from "./Counter";

export default function LogList() {
  const { logs } = useContext(Counter);
  return (
    <ul>
      {logs.map((log, i) => (
        <li key={i}>{log}</li>
      ))}
    </ul>
  );
}
