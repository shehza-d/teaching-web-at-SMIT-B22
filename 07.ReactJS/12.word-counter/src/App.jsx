import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");

  return (
    <div>
      <input type="text" onChange={(e) => setText(e.target.value)} />
      <p> {text === "" ? 0 : text.trim().split(" ").length} </p>
      <p> {text.length} </p>
    </div>
  );
}
