import React, { useState } from "react";

export default function TodoList() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const handleAddTodo = (e) => {
    e.preventDefault(); 

    if (task.trim() === "") return;

    setTodos([...todos, { id: Date.now(), text: task, completed: false }]);
    setTask("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div style={styles.container}>
      <h1>Todo List</h1>

      <form onSubmit={handleAddTodo} style={styles.form}>
        <input
          type="text"
          placeholder="Enter a new task..."
          value={task} 
          onChange={(e) => setTask(e.target.value)} 
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Add</button>
      </form>

      <ul style={styles.list}>
        {todos.map((todo) => (
          <li key={todo.id} style={styles.listItem}>
            <span
              onClick={() => toggleTodo(todo.id)}
              style={{
                ...styles.todoText,
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? "#888" : "#000",
                cursor: "pointer"
              }}
            >
              {todo.text}
            </span>

            <button
              onClick={() => deleteTodo(todo.id)}
              style={styles.deleteButton}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    width: "400px",
    margin: "auto",
    padding: "20px",
    background: "#f5f5f5",
    borderRadius: "8px",
    textAlign: "center"
  },
  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px"
  },
  input: {
    flex: "1",
    padding: "8px",
    fontSize: "16px"
  },
  button: {
    padding: "8px 12px",
    fontSize: "16px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    cursor: "pointer"
  },
  list: {
    listStyle: "none",
    padding: 0
  },
  listItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px",
    background: "white",
    marginBottom: "8px",
    borderRadius: "4px",
    alignItems: "center"
  },
  todoText: {
    fontSize: "16px"
  },
  deleteButton: {
    background: "transparent",
    border: "none",
    fontSize: "18px",
    cursor: "pointer"
  }
};
