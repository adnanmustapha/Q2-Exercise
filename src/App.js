import { CounterProvider } from "./Counter";
import Display from "./Display";
import IncrementButton from "./IncrementButton";
import LogList from "./LogList";

export default function App() {
  return (
    <CounterProvider>
      <Display />
      <IncrementButton />
      <LogList />
    </CounterProvider>
  );
}
