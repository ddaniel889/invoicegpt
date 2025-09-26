import React from 'react';

const Render = () => {

  return (
    <div>
        Este es el render personalizado
      {[1, 2, 3].map((item) => (
        <button key={item}>
          {item}
        </button>
      ))}
    </div>
  );
};

export default Render;