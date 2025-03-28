import React from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaHeart } from "react-icons/fa";

const products = [
  
  { id: 7, name: "Vito Plus", price: 200, image: "https://www.shaakhiherbals.in/upload/Vito%20plusIMG-20240331-WA0019.jpg" },
  { id: 7, name: "Vito Plus", price: 200, image: "https://www.shaakhiherbals.in/upload/Vito%20plusIMG-20240331-WA0019.jpg" },
  { id: 8, name: "Diabetic Tablets", price: 250, image: "https://www.shaakhiherbals.in/upload/DIABETIC%2060%20TAB.IMG-20240331-WA0004.jpg" },
  { id: 8, name: "Diabetic Tablets", price: 250, image: "https://www.shaakhiherbals.in/upload/DIABETIC%2060%20TAB.IMG-20240331-WA0004.jpg" },
  { id: 8, name: "Diabetic Tablets", price: 250, image: "https://www.shaakhiherbals.in/upload/DIABETIC%2060%20TAB.IMG-20240331-WA0004.jpg" },
];

const ProductGrid = ({ addToCart, handleLike }) => {
  return (
    <div className=" m-10 mb-0">
      <div class="flex items-center gap-4 justify-center m-10">
        <hr class="flex-1 border-t-2 border-green-300"/>
        <h1 class="text-4xl font-bold text-center text-green-400">🛍️ Our Premium Products</h1>
        <hr class="flex-1 border-t-2 border-green-300 "/>
        </div>


          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 max-w-8xl mx-auto  ">
          {products.map((product) => (
          <div 
            key={product.id} 
            className="bg-gradient-to-b from-blue-50 to-green-100 rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition duration-300 relative"
          >
            {/* ❤️ Like Button */}
            <button 
              onClick={handleLike} 
              className="absolute top-3 right-3 text-white hover:text-red-500 bg-green-600 rounded-full p-2 text-xl transition"
            >
              <FaHeart />
            </button>

            {/* 🖼 Product Image */}
            <Link to={`/product/${product.id}`} className="block">
              <div className="w-full h-52 flex items-center justify-center  p-2 rounded-lg ">  
                <img src={product.image} alt={product.name} className="max-w-full max-h-full object-contain rounded-lg mt-10" />
              </div>
            </Link>

            {/* 📜 Product Name & Price */}
            <div className="p-4">
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <p className="text-gray-600 text-lg">₹{product.price}</p>

              {/* 🛒 Add to Cart Button */}
              <button 
                className="flex items-center justify-center bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500 transition w-full mt-4"
                onClick={() => addToCart(product)}
              >
                <FaShoppingCart className="mr-2" /> Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default ProductGrid;
