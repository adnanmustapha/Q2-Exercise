export default function LogList({ logs }) {
  return (
    <ul>
      {logs.map((log, i) => (
        <li key={i}>{log}</li>
      ))}
    </ul>
  );
}
