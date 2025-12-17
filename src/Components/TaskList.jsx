import React from "react";

function TaskList() {
  const tasks = [
    { id: 1, title: "Learn React", completed: true },
    { id: 2, title: "Practice JavaScript", completed: false },
    { id: 3, title: "Build a Mini Project", completed: true },
    { id: 4, title: "Review Concepts", completed: false },
  ];

  return (
    <div>
      <h2>Completed Tasks</h2>
      <ul>
        {tasks
          .filter(task => task.completed)
          .map(task => (
            <li key={task.id}>{task.title}</li>
          ))}
      </ul>
    </div>
  );
}

export default TaskList;
