import { useState } from "react";
import Counter from "./components/Counter";

function App() {
  const [num, setNum] = useState(0);

  console.log(" App component is running ");

  const increment = () => {
    setNum(num + 1);
  };

  const decrement = () => {
    setNum(num - 1);
  };

  return (
    <div>
      <Counter num={num} increment={increment} decrement={decrement} />
      <br />
      <Counter num={num} increment={increment} decrement={decrement} />
    </div>
  );
}

export default App;
