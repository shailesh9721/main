import React from "react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";

const ProductCard = ({ product, addToCart, handleLike, isLiked }) => {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-green-100 p-6 rounded-lg shadow-lg transform hover:scale-105 transition duration-300">
      {/* ❤️ Like Button */}
      <button 
        className={`absolute top-3 right-3 text-2xl transition bg-green-600 rounded-full p-2 hover:text-red-500 ${
          isLiked ? "text-red-500" : "text-white"
        }`} 
        onClick={() => handleLike(product)}
      >
        <FaHeart />
      </button>

      {/* 🖼 Product Image */}
      <Link to={`/product/${product.id}`} className="block">
        <div className="w-full h-56 flex items-center justify-center bg-white p-4 rounded-md shadow-md">
          <img src={product.image} alt={product.name} className="max-w-full max-h-full object-contain" />
        </div>
      </Link>

      {/* 📜 Product Name & Price */}
      <h3 className="text-lg font-semibold text-gray-800 mt-3">{product.name}</h3>
      <p className="text-gray-600 text-lg font-semibold">₹{product.price}</p>

      {/* 🛒 Add to Cart Button */}
      <button 
        className="mt-4 flex items-center justify-center bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-500 transition duration-200 w-full shadow-md"
        onClick={() => addToCart(product)}
      >
        <FaShoppingCart className="mr-2" /> Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
