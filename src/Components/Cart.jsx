import React from 'react';

function Cart({ state }) {
  return (
    <div>
      <h6>Your Cart</h6>
      <p>Total Items: {state.cart}</p>
    </div>
  );
}

export default Cart;
