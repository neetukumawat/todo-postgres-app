import { useEffect, useState } from "react";
import axios from "axios";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  const API = "http://localhost:5000/todos";

  const getTodos = async () => {
    const res = await axios.get(API);
    setTodos(res.data);
  };

  useEffect(() => {
    getTodos();
  }, []);

  const addTodo = async (title) => {
    await axios.post(API, {
      title,
      completed: false,
    });
    getTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API}/${id}`);
    getTodos();
  };

  const updateTodo = async (id, data) => {
    await axios.put(`${API}/${id}`, data);
    getTodos();
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "pending") return !todo.completed;
    return true;
  });

  return (
    <div className="container mt-5">
      <marquee behavior="" direction="">
        <h1 className="text-center mb-3 text-white p-1 bg-info">Welcome to My Todo App</h1>
      </marquee>
      {/* <h2 className="text-center ">Todo App</h2> */}

      <TodoForm addTodo={addTodo} />

      <div className="mb-3">
        <button
          className="btn btn-secondary me-2"
          onClick={() => setFilter("all")}
        >
          All
        </button>

        <button
          className="btn btn-success me-2"
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>

        <button
          className="btn btn-warning"
          onClick={() => setFilter("pending")}
        >
          Pending
        </button>
      </div>

      <TodoList
        todos={filteredTodos}
        deleteTodo={deleteTodo}
        updateTodo={updateTodo}
      />
    </div>
  );
}

export default App;
