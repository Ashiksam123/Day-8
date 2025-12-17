// MyComponent.jsx
import React from 'react';
import BasicFragment from './BasicFragment';
import BasicFragmentShort from './BasicFragmentShort';
import ItemList from './Components/ItemList';
import FruitList from './Components/FruitList';
import UserList from './Components/UserList';
import TodoList from './Components/TodoList';
import EvenNumberList from './Components/EvenNumberList';
import Fruits from './Components/Fruits';
import UserTable from './Components/UserTable';
import TaskList from './Components/TaskList';
import NumberList from './Components/NumberList';

function MyComponent() {
  return (
    <div>
    <React.Fragment>
      <h1>Hello</h1>
      <p>This is a paragraph.</p>
    </React.Fragment>
    <BasicFragment />
    <BasicFragmentShort />
    <ItemList />
    <FruitList />
    <UserList />
    <TodoList />
    <EvenNumberList />
    <Fruits />
    <UserTable />
    <TaskList />
    <NumberList />
    </div>
  );
}

export default MyComponent;

