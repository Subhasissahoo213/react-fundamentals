import React from "react";
import "./TodoList.css";

function TodoList() {
  const initialTasks = [
    { id: 1, text: "Master React Props ⚛️", priority: "High" },
    { id: 2, text: "Understand State Hooks 🎣", priority: "Medium" },
    { id: 3, text: "Learn List Mapping 🗺️", priority: "High" },
    { id: 4, text: "Build a Portfolio Project 🚀", priority: "Low" },
  ];

  return (
    <div className="todo-container">
      <h2>My Learning Path</h2>
      <p className="todo-subtitle">Tracking {initialTasks.length} core concepts</p>
      
      <ul className="todo-list">
        {initialTasks.map((task) => (
          <li key={task.id} className="todo-item">
            <div className="task-info">
              <span className={`priority-dot ${task.priority.toLowerCase()}`}></span>
              <span className="task-text">{task.text}</span>
            </div>
            
            <button className="delete-btn" title="Delete Task">
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;