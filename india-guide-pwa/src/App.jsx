import { useState } from "react";

export default function App() {
  const [msg] = useState("India Guide is live!");
  return (
    <div style={{ fontFamily: "sans-serif", padding: 20 }}>
      <h1>India Guide</h1>
      <p>{msg}</p>
    </div>
  );
}
