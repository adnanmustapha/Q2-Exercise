import { useContext } from "react";
import { Counter } from "./Counter";

export default function Display() {
  const { count } = useContext(Counter);
  return <h2>Count: {count}</h2>;
}
