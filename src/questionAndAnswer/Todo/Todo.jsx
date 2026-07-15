import React, { useState, useEffect } from "react";
import './Todo.css'
const Todo = () => {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  // get
  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(storedTodos);
  }, []);

  // set
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!text.trim()) return;
    const newTodo = {
      id: Date.now(),
      title: text,
      status: "Pending",
    };
    setTodos([...todos, newTodo]);
    setText("");
  };

  const handleUpdate = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              status: todo.status === "Pending" ? "Completed" : "Pending",
            }
          : todo,
      ),
    );
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="container">
      <h3>Todo</h3>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo..."
      />
      <button onClick={addTodo}>Submit</button>
      {todos.map((item) => (
        <div key={item.id} className="todo">
          <p
            style={{
              textDecoration:
                item.status === "Completed" ? "line-through" : "none",
            }}
          >
            {item.title}
          </p>
          <p>{item.status}</p>
          <button onClick={() => handleUpdate(item.id)}>Update</button>
          <button onClick={() => handleDelete(item.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};
export default Todo;
