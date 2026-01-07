export default function IncrementButton({ dispatch }) {
  return (
    <button onClick={() => dispatch({ type: "increment" })}>
      Increment
    </button>
  );
}
