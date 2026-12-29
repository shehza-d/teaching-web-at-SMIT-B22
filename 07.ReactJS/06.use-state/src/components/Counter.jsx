import "../meri-css-file.css";

export default function Counter({ num, increment, decrement }) {
  return (
    <div className="counter-container">
      <button onClick={increment}>+</button>

      <span>{num}</span>

      <button onClick={decrement}>-</button>
    </div>
  );
}
