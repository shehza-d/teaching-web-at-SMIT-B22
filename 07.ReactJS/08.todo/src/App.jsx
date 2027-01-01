import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [isEditing, setIsEditing] = useState(null);
  const [editingValue, setEditedValue] = useState("");

  const addTodo = (event) => {
    event.preventDefault();

    const todo = event.target.children[0].value;

    const todoObject = {
      todoValue: todo,
      id: Date.now(),
      isCompleted: false,
      createdAt: new Date(),
    };
    setTodos([...todos, todoObject]);
  };

  function toggleStatus(id) {
    // for (let i = 0; i < todos.length; i++){
    // 	if (id === todos[i].id) {
    // 		todos[i].isCompleted = true
    // 	}
    // }
    // setTodos([...todos])

    setTodos(
      todos.map((element) =>
        element.id === id
          ? { ...element, isCompleted: !element.isCompleted }
          : element,
      ),
    );
  }

  function deleteTodo(id) {
    setTodos(todos.filter((element) => element.id !== id));
  }

  function editTodo() {
    setTodos(
      todos.map((element) => {
        return element.id === isEditing
          ? { ...element, todoValue: editingValue }
          : element;
      }),
    );
    setIsEditing(null);
  }
  return (
    <div>
      <form onSubmit={addTodo}>
        <input type="text" />
        <button>Add</button>
      </form>

      <ul>
        {todos.map((element) => {
          return (
            <li
              key={element.id}
              style={{
                textDecoration: element.isCompleted ? "line-through" : "",
              }}
            >
              {isEditing === element.id ? (
                <div>
                  <input
                    value={editingValue}
                    onChange={(e) => setEditedValue(e.target.value)}
                  />
                  <button onClick={() => setIsEditing(null)}>cancel</button>
                  <button onClick={editTodo}>save</button>
                </div>
              ) : (
                <div>
                  <input
                    type="checkbox"
                    checked={element.isCompleted}
                    onChange={() => toggleStatus(element.id)}
                  />
                  {element.todoValue}
                  <button
                    onClick={() => {
                      setIsEditing(element.id);
                      setEditedValue(element.todoValue);
                    }}
                  >
                    edit
                  </button>
                  <button onClick={() => deleteTodo(element.id)}>delete</button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;
