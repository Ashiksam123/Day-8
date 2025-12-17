import React from 'react';

function ItemList() {
  const items = ['Apple', 'Banana', 'Cherry', 'Date'];

  return (
    <ul>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <li>{item}</li>
        </React.Fragment>
      ))}
    </ul>
  );
}

export default ItemList;
