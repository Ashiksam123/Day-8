import React from 'react';

function TodoList() {
  const todos = [
    { id: 101, task: 'Buy groceries' },
    { id: 102, task: 'Walk the dog' },
    { id: 103, task: 'Read a book' },
    { id: 104, task: 'Exercise' },
  ];

  return (
    <ul>
      {todos.map((todo) => (
        <React.Fragment key={todo.id}>
          <li>{todo.task}</li>
        </React.Fragment>
      ))}
    </ul>
  );
}

export default TodoList;
