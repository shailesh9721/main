import React, { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";

const CartComponent = () => {
  const [cart, setCart] = useState([]);  // 🛒 Cart State
  const [showCart, setShowCart] = useState(false); // Cart Visibility

  // 🛍️ **Add to Cart Function**
  const addToCart = (product) => {
    setCart([...cart, product]); // Cart में नया प्रोडक्ट जोड़ें
  };

  return (
    <div>
      {/* 🛒 Cart Icon */}
      <button 
        className="relative bg-green-500 text-white p-2 rounded-lg"
        onClick={() => setShowCart(!showCart)}
      >
        <FaShoppingCart className="text-2xl" />
        {cart.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-2 rounded-full">
            {cart.length}
          </span>
        )}
      </button>

      {/* 🛒 Cart List (Dropdown) */}
      {showCart && (
        <div className="absolute right-0 mt-2 w-64 bg-white shadow-lg p-4 rounded-lg">
          <h3 className="text-lg font-bold mb-2">Cart Items</h3>
          {cart.length === 0 ? (
            <p className="text-gray-500">Cart is empty</p>
          ) : (
            <ul>
              {cart.map((item, index) => (
                <li key={index} className="border-b py-2">
                  {item.name} - ₹{item.price}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* 🛍️ Dummy Product Button */}
      <button 
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg"
        onClick={() => addToCart({ name: "Herbal Product", price: 299 })}
      >
        Add Sample Product
      </button>
    </div>
  );
};

export default CartComponent;
