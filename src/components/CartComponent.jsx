import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPlus } from "react-icons/fa";
import { TiMinus } from "react-icons/ti";
import { RiDeleteBinLine } from "react-icons/ri";
import { Link } from "react-router-dom";

const CartComponent = ({ cart, setCart }) => {
  // Update Quantity
  const updateQuantity = (index, delta) => {
    setCart((prevCart) =>
      prevCart.map((item, i) =>
        i === index
          ? {
              ...item,
              quantity: Math.max(1, (item.quantity || 1) + delta),
              total: Math.max(1, (item.quantity || 1) + delta) * Number(item.price),
            }
          : item
      )
    );
  };

  // Remove Item from Cart
  const removeItem = (index) => {
    setCart((prevCart) => prevCart.filter((_, i) => i !== index));
  };

  // Calculate Total Price
  const totalPrice = cart.reduce(
    (acc, item) => acc + (item.total || Number(item.price)),
    0
  );

  return (
    <div className="flex flex-col lg:flex-row justify-between p-6 space-y-6 lg:space-y-0 lg:space-x-6 bg-gradient-to-br from-green-100 to-blue-200 min-h-screen">
      {/* Cart Items */}
      <div className="w-full lg:w-2/3 bg-white bg-opacity-30 backdrop-blur-md shadow-2xl p-6 rounded-2xl border border-gray-200 overflow-y-auto max-h-[70vh]">
        <h3 className="text-xl font-bold mb-6 text-center text-gray-800">
          🛍️ Your Shopping Cart
        </h3>
        {cart.length === 0 ? (
          <p className="text-gray-600 text-center text-lg">Your cart is empty 🛒</p>
        ) : (
          <div className="space-y-4">
            {cart.map((item, index) => (
              <motion.div
                key={item.id || index} // Use a unique identifier
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-between bg-white bg-opacity-80 backdrop-blur-lg p-4 rounded-lg shadow-md hover:shadow-lg transition"
              >
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-1 text-center sm:text-left">
                  <p className="text-sm font-medium text-black">{item.name}</p>
                  <p className="text-base font-normal text-black">₹{item.total || Number(item.price)}</p>
                </div>
                <div className="flex items-center space-x-3">
                  {/* Decrease Quantity */}
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    className="bg-gray-200 text-[#fcbd78] px-3 py-1 rounded-md hover:bg-gray-300 transition"
                    onClick={() => updateQuantity(index, -1)}
                    
                  >
                    {item.quantity > 1 ? <TiMinus /> : <RiDeleteBinLine onClick={() => removeItem(index)} className="text-red-500" />}
                  </motion.button>

                  <span className="px-3  bg-green-500 text-white font-bold">{item.quantity || 1}</span>

                  {/* Increase Quantity */}
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    className="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600 transition"
                    onClick={() => updateQuantity(index, 1)}
                  >
                    <FaPlus />
                  </motion.button>
                </div>
                
                
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Price Details */}
      {cart.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full lg:w-1/3 bg-white bg-opacity-40 backdrop-blur-lg shadow-2xl p-6 rounded-2xl border border-gray-200"
        >
          <h3 className="text-xl font-bold mb-6 text-center text-gray-800">
            💰 Price Details
          </h3>
          {/* <div className="flex justify-between text-xl font-semibold text-gray-700"> */}
          <div className="flex justify-between text-sm font-medium text-green-500">
            <span>Total Amount:</span>
            <span className="text-base font-normal text-black">₹{totalPrice.toFixed(2)}</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "#34D399" }}
            whileTap={{ scale: 0.95 }}
            className="w-full mt-6 bg-green-500 text-white font-medium py-2 rounded-xl shadow-lg hover:bg-green-600 transition"
          > <Link to="/CheckoutPage" > Buy Now 🛍️</Link>
           
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};

export default CartComponent;
