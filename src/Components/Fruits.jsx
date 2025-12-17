import React from 'react';

function Fruits() {
  const fruits = [
    { id: 201, name: 'Mango' },
    { id: 202, name: 'Pineapple' },
    { id: 203, name: 'Kiwi' },
    { id: 204, name: 'Strawberry' },
  ];

  return (
    <ul>
      {fruits.map((fruit) => (
        <React.Fragment key={fruit.id}>
          <li>{fruit.name}</li>
        </React.Fragment>
      ))}
    </ul>
  );
}

export default Fruits;
