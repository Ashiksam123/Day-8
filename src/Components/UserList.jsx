import React from 'react';

function UserList() {
  const users = ['Alice', 'Bob', 'Charlie', 'Diana'];

  return (
    <ul>
      {users.map((user, index) => (
        <React.Fragment key={index}>
          <li>{user}</li>
        </React.Fragment>
      ))}
    </ul>
  );
}

export default UserList;
