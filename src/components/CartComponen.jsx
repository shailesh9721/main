import React from "react";
import { motion } from "framer-motion";

const CartComponent = ({ cart, setCart }) => {
  // 🛒 Increase Quantity
  const increaseQuantity = (index) => {
    setCart((prevCart) =>
      prevCart.map((item, i) =>
        i === index
          ? { 
              ...item, 
              quantity: (item.quantity || 1) + 1, 
              total: ((item.quantity || 1) + 1) * Number(item.price)
            }
          : item
      )
    );
  };

  // 🛒 Decrease Quantity
  const decreaseQuantity = (index) => {
    setCart((prevCart) =>
      prevCart.map((item, i) =>
        i === index && item.quantity > 1
          ? { 
              ...item, 
              quantity: item.quantity - 1, 
              total: (item.quantity - 1) * Number(item.price)
            }
          : item
      )
    );
  };

  // 🗑️ Remove Item from Cart
  const removeItem = (index) => {
    setCart((prevCart) => prevCart.filter((_, i) => i !== index));
  };

  // 📌 Calculate Total Price Dynamically
  const totalPrice = cart.reduce((acc, item) => acc + (item.total || Number(item.price)), 0);

  return (
    <div className="flex flex-col lg:flex-row justify-between p-5 space-y-5 lg:space-y-0 lg:space-x-5">
      {/* 🛒 Cart Items */}
      <div className="w-full lg:w-2/3 bg-white shadow-lg p-5 rounded-lg border-gray-300 overflow-y-auto max-h-[70vh]">
        <h3 className="text-lg font-bold mb-5 border-b pb-2 text-center">🛍️ Your Cart</h3>

        {cart.length === 0 ? (
          <p className="text-gray-500 text-center">Your cart is empty 🛒</p>
        ) : (
          <div className="space-y-4">
            {cart.map((item, index) => (
              <div key={index} className="flex flex-col sm:flex-row items-center justify-between bg-gray-50 p-3 rounded-lg shadow-sm">
                {/* 🖼 Product Image */}
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-md object-cover" />

                {/* 📜 Product Details */}
                <div className="flex-1 text-center sm:text-left">
                  <p className="font-semibold text-lg">{item.name}</p>
                  <p className="text-gray-600 text-lg">₹{item.total || Number(item.price)}</p>
                </div>

                {/* ➖🔢➕ Quantity Controls */}
                <div className="flex items-center space-x-2 mt-2 sm:mt-0">
                  <button
                    className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400 transition"
                    onClick={() => decreaseQuantity(index)}
                    aria-label="Decrease quantity"
                  >
                    ➖
                  </button>
                  <span className="px-3 font-medium">{item.quantity || 1}</span>
                  <button
                    className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400 transition"
                    onClick={() => increaseQuantity(index)}
                    aria-label="Increase quantity"
                  >
                    ➕
                  </button>
                </div>

                {/* ❌ Remove Item */}
                <button
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition mt-2 sm:mt-0"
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

      {/* 📌 Price Details */}
      {cart.length > 0 && (
        <div className="w-full lg:w-1/3 bg-white shadow-lg p-5 rounded-lg">
          <h3 className="text-lg font-bold mb-5 border-b pb-2 text-center">💰 Price Details</h3>
          <div className="flex justify-between text-lg">
            <span>Total Amount:</span>
            <span className="font-bold">₹{totalPrice.toFixed(2)}</span>
          </div>

          {/* 🛒 Buy Now Button */}
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "#2563EB" }}
            whileTap={{ scale: 0.95 }}
            className="w-full mt-4 bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
          >
            Buy Now
          </motion.button>
        </div>
      )}
    </div>
  );
};

export default CartComponent;
