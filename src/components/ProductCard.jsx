
import React from "react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useParams } from "react-router-dom";

const ProductCard = ({ product, addToCart, handleLike, isLiked }) => {
   const { id } = useParams();
  return (
    <div className="border p-4 rounded-lg shadow-md">
      <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded-md" />
      <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
      <p className="text-gray-600">₹{product.price}</p>

      {/* ❤️ Like Button */}
      <button 
        className={`text-2xl ${isLiked ? "text-red-500" : "text-gray-400"}`} 
        onClick={() => handleLike(product)}
      >
        <FaHeart />
      </button>

      {/* 🛒 Add to Cart Button */}
      <button 
        className="ml-4 bg-green-500 text-white px-4 py-2 rounded-lg"
        onClick={() => addToCart(product)}
      >
        <div className="flex items-center"> <FaShoppingCart /> <h1 className="ml-[0%]">Add to Cart</h1></div>
      </button>
    </div>
  );
};

export default ProductCard;