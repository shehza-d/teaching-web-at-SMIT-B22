import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [textCase, setTextCase] = useState("");

  const handleChange = (event) => {
    const inputValue = event.target.value;
    setText(inputValue);
  };

  return (
    <div>
      <h1
        onClick={(event) => {
          console.log(event);
          event.target.style.color = "red";
        }}
      >
        Text Case Converter
      </h1>
      <input type="text" onChange={handleChange} />
      <div>
        <button onClick={() => setTextCase("uppercase")}>Uppercase</button>
        <button onClick={() => setTextCase("lowercase")}>Lowercase</button>
      </div>
      Result: <p style={{ textTransform: textCase }}>{text}</p>
    </div>
  );
}

export default App;
