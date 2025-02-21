import React from "react";

const Cart = ({ cart }) => {
  return (
    <div>
      <h1>Cart Page</h1>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} className="border p-4 shadow-md rounded-lg bg-gray-100">
            <img src={item.image} alt={item.name} width="100" />
            <h3>{item.name}</h3>
            <p>Price: ${item.price}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Cart;
