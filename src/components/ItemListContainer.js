import React from 'react';

const ItemListContainer = (props) => {
  return (
    <div style={{ padding: '2em', textAlign: 'center' }}>
      <h2>{props.greeting}</h2> {}
      <p>Aquí estarian los futuros productos</p> {}
    </div>
  );
};

export default ItemListContainer;