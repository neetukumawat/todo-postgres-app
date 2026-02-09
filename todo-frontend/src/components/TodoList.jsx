import { useState } from "react";

function TodoList({ todos, deleteTodo, updateTodo }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.title);
  };

  const saveEdit = (id) => {
    updateTodo(id, { title: editText });
    setEditingId(null);
  };

  return (
    <ul className="list-group">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className="list-group-item d-flex justify-content-between align-items-center"
        >
          <div>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() =>
                updateTodo(todo.id, {
                  completed: !todo.completed,
                })
              }
              className="me-2"
            />

            {editingId === todo.id ? (
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
            ) : (
              <span
                style={{
                  textDecoration: todo.completed
                    ? "line-through"
                    : "none",
                }}
              >
                {todo.title}
              </span>
            )}
          </div>

          <div>
            {editingId === todo.id ? (
              <button
                className="btn btn-success btn-sm me-2"
                onClick={() => saveEdit(todo.id)}
              >
                Save
              </button>
            ) : (
              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => startEdit(todo)}
              >
                Edit
              </button>
            )}

            <button
              className="btn btn-danger btn-sm"
              onClick={() => deleteTodo(todo.id)}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
