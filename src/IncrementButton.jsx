import { useContext } from "react";
import { Counter } from "./Counter";

export default function IncrementButton() {
  const { increment } = useContext(Counter);
  return <button onClick={increment}>Increment</button>;
}
