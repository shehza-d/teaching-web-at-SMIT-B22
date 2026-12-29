import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (event) => {
    event.preventDefault();

    const todo = event.target.children[0].value;

    setTodos([...todos, todo]);
  };

  return (
    <div>
      <form onSubmit={addTodo}>
        <input type="text" />
        <button>Add</button>
      </form>

      <ul>
        {todos.map((element) => {
          return <li>{element}</li>;
        })}
      </ul>
    </div>
  );
}

export default App;
