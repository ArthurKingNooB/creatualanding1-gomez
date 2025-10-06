import React from 'react';

const CartWidget = () => {
  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <span role="img" aria-label="cart" style={{ fontSize: '1.5em' }}></span>
      <span style={{ marginLeft: '5px', fontWeight: 'bold' }}>0</span> {}
    </div>
  );
};

export default CartWidget;