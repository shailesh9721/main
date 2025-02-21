import React from "react";

const CartComponent = ({ cart  }) => {
  // 🛒 Increase Quantity
  const increaseQuantity = (index) => {
    setCart((prevCart) =>
      prevCart.map((item, i) =>
        i === index
          ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.price }
          : item
      )
    );
  };

  // 🛒 Decrease Quantity
  const decreaseQuantity = (index) => {
    setCart((prevCart) =>
      prevCart.map((item, i) =>
        i === index && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1, total: (item.quantity - 1) * item.price }
          : item
      )
    );
  };

  // 🗑️ Remove Item from Cart
  const removeItem = (index) => {
    setCart((prevCart) => prevCart.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full max-w-lg mx-auto mt-4 bg-white shadow-lg p-5 rounded-lg border">
      <h3 className="text-lg font-bold mb-3 border-b pb-2 text-center">🛍️ Your Cart</h3>

      {cart.length === 0 ? (
        <p className="text-gray-500 text-center">Your cart is empty 🛒</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item, index) => (
            <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg shadow-sm">
              {/* 🖼 Product Image */}
              <img src={item.image} alt={item.name} className="w-16 h-16 rounded-md object-cover" />

              {/* 📜 Product Details */}
              <div className="flex-1 ml-3">
                <p className="font-semibold text-sm">{item.name}</p>
                <p className="text-gray-600 text-xs">₹{item.total || item.price}</p>
              </div>

              {/* ➖🔢➕ Quantity Controls */}
              <div className="flex items-center">
                <button
                  className="bg-gray-300 px-2 py-1 rounded text-lg hover:bg-gray-400 transition"
                  onClick={() => decreaseQuantity(index)}
                  aria-label="Decrease quantity"
                >
                  ➖
                </button>
                <span className="px-3 font-medium">{item.quantity}</span>
                <button
                  className="bg-gray-300 px-2 py-1 rounded text-lg hover:bg-gray-400 transition"
                  onClick={() => increaseQuantity(index)}
                  aria-label="Increase quantity"
                >
                  ➕
                </button>
              </div>

              {/* ❌ Remove Item */}
              <button
                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition ml-4"
                onClick={() => removeItem(index)}
                aria-label="Remove item"
              >
                ❌
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CartComponent;
