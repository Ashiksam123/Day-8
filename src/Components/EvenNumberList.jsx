import React from 'react';

function EvenNumberList() {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <ul>
      {numbers.map((num) =>
        num % 2 === 0 ? (
          <React.Fragment key={num}>
            <li>{num}</li>
          </React.Fragment>
        ) : null
      )}
    </ul>
  );
}

export default EvenNumberList;
