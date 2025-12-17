import React from 'react';

function FruitList() {
  const fruits = ['Apple', 'Banana', 'Cherry', 'Date'];

  return (
    <ul>
      {fruits.map((fruit, index) => (
        <React.Fragment key={fruit}>
          <li>{fruit}</li>
        </React.Fragment>
      ))}
    </ul>
  );
}

export default FruitList;
