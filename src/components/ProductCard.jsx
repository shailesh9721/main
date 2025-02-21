import React from "react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";

const ProductCard = ({ product, addToCart, handleLike, isLiked }) => {
  return (
    <div className="border-gray-700 p-4 rounded-lg shadow-md relative bg-white">
      
      {/* ❤️ Like Button (Correct Position) */}
      <button 
        className={`absolute top-3 right-3 text-2xl transition ${
          isLiked ? "text-red-500" : "text-gray-400"
        }`} 
        onClick={() => handleLike(product)}
      >
        <FaHeart />
      </button>

      {/* 🖼 Product Image (Perfect Fit, No Cut) */}
      <Link to={`/product/${product.id}`} className="block">
        <div className="w-full h-52 flex items-center justify-center bg-gray-100 p-3 rounded-md">
          <img src={product.image} alt={product.name} className="max-w-full max-h-full object-contain" />
        </div>
      </Link>

      {/* 📜 Product Name & Price */}
      <h3 className="text-lg font-semibold mt-3">{product.name}</h3>
      <p className="text-gray-600 text-lg">₹{product.price}</p>

      {/* 🛒 Add to Cart Button */}
      <button 
        className="mt-4 flex items-center justify-center bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500 transition w-full"
        onClick={() => addToCart(product)}
      >
        <FaShoppingCart className="mr-2" /> Add to Cart
      </button>

    </div>
  );
};

export default ProductCard;
