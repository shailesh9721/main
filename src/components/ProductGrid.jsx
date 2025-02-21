import React from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaHeart } from "react-icons/fa";

const products = [
  { id: 1, name: "Sea Buckthorn Juice", price: 100, image: "https://www.shaakhiherbals.in/upload/Sea%20Backtron%20Juice%20500%20MLIMG-20240330-WA0031.jpg", description: "This is a high-quality product." },
  { id: 2, name: "Calcium Tablets", price: 150, image: "https://www.shaakhiherbals.in/upload/Calcium%20Tab.%2030%20IMG-20240330-WA0026.jpg", description: "This is an amazing product." },
  { id: 3, name: "Vito Plus", price: 200, image: "https://www.shaakhiherbals.in/upload/Vito%20plusIMG-20240331-WA0019.jpg", description: "Best for daily use." },
  { id: 4, name: "Diabetic Tablets", price: 250, image: "https://www.shaakhiherbals.in/upload/DIABETIC%2060%20TAB.IMG-20240331-WA0004.jpg", description: "Advanced features for health." },
  { id: 4, name: "Diabetic Tablets", price: 250, image: "https://www.shaakhiherbals.in/upload/DIABETIC%2060%20TAB.IMG-20240331-WA0004.jpg", description: "Advanced features for health." },
];

const ProductGrid = ({ addToCart, handleLike }) => {
  return (
    <>
      <h1 className="text-4xl font-bold text-center mb-10 mt-10">Our Products</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 px-4 md:px-10">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition duration-300 relative"
          >
            {/* ❤️ Like Button */}
            <button 
              onClick={handleLike} 
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl transition"
            >
              <FaHeart />
            </button>

            {/* 🖼 Product Image (No Cut, Full Fit) */}
            <Link to={`/product/${product.id}`} className="block">
              <div className="w-full h-52 flex items-center justify-center bg-gray-100 p-2">  
                <img src={product.image} alt={product.name} className="max-w-full max-h-full object-contain" />
              </div>
            </Link>

            {/* 📜 Product Name & Price */}
            <div className="p-4">
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <p className="text-gray-600 text-lg">₹{product.price}</p>

              <div className="flex justify-between items-center mt-4">
                {/* 🛒 Add to Cart Button */}
                <button 
                        className="mt-4 flex items-center justify-center bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500 transition w-full"
                        onClick={() => addToCart(product)}
                      >
                        <FaShoppingCart className="mr-2" /> Add to Cart
                      </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductGrid;
