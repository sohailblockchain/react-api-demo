// =============================================
// TodoItem.js — Displays a single todo item
//
// Props:
//   todo {object} — Todo object from the API:
//     { id, userId, title, completed }
// =============================================

import React, { useState } from "react";
import "./TodoItem.css";

function TodoItem({ todo }) {
  // Local state allows the user to toggle the todo as done/undone
  // We initialize it from the API's "completed" field
  const [done, setDone] = useState(todo.completed);

  return (
    <div
      className={`todo-item ${done ? "todo-done" : ""}`}
      // Clicking anywhere on the row toggles done state
      onClick={() => setDone(!done)}
    >
      {/* Checkbox circle — visually indicates completion */}
      <div className={`todo-check ${done ? "checked" : ""}`}>
        {done ? "✓" : ""}
      </div>

      {/* Todo text */}
      <p className="todo-title">
        {todo.title.charAt(0).toUpperCase() + todo.title.slice(1)}
      </p>

      {/* Right side: user tag and status badge */}
      <div className="todo-meta">
        <span className="todo-user">User {todo.userId}</span>
        <span className={`todo-badge ${done ? "badge-done" : "badge-pending"}`}>
          {done ? "Done" : "Pending"}
        </span>
      </div>
    </div>
  );
}

export default TodoItem;
