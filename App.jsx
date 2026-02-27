import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [dark, setDark] = useState(false);

  // Load Data
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) setTodos(saved);
  }, []);

  // Save Data
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add Task
  const addTodo = () => {
    if (!task.trim()) return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: task,
        completed: false
      }
    ]);

    setTask("");
  };

  // Delete
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Complete
  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Filter Logic
  const filteredTodos = todos.filter(todo => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <div className={dark ? "app dark" : "app"}>

      <div className="todoBox">

        <h1>🚀 Advanced Todo App</h1>

        <button
          className="mode"
          onClick={() => setDark(!dark)}
        >
          {dark ? "☀ Light" : "🌙 Dark"}
        </button>

        <div className="inputArea">

          <input
            type="text"
            placeholder="Enter task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button onClick={addTodo}>
            Add
          </button>

        </div>

        {/* Filter Buttons */}

        <div className="filters">

          <button onClick={() => setFilter("all")}>
            All
          </button>

          <button onClick={() => setFilter("active")}>
            Active
          </button>

          <button onClick={() => setFilter("completed")}>
            Completed
          </button>

        </div>

        <ul>

          {filteredTodos.map(todo => (

            <li key={todo.id}>

              <span
                className={todo.completed ? "done" : ""}
                onClick={() => toggleTodo(todo.id)}
              >
                {todo.text}
              </span>

              <button
                className="delete"
                onClick={() => deleteTodo(todo.id)}
              >
                ❌
              </button>

            </li>

          ))}

        </ul>

      </div>

    </div>
  );
}

export default App;