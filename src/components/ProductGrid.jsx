import React from "react";
import { Link } from "react-router-dom"; // ✅ Import Link

const products = [
  { id: 1, name: "Product 1", price: "$100", image: "https://m.media-amazon.com/images/I/61Axhy9QtOL._AC_UL480_FMwebp_QL65_.jpg", description: "This is a high-quality product 1." },
  { id: 2, name: "Product 2", price: "$150", image: "https://m.media-amazon.com/images/I/61Axhy9QtOL._AC_UL480_FMwebp_QL65_.jpg", description: "This is an amazing product 2." },
  { id: 3, name: "Product 3", price: "$200", image: "https://m.media-amazon.com/images/I/61Axhy9QtOL._AC_UL480_FMwebp_QL65_.jpg", description: "This product 3 is best for daily use." },
  { id: 4, name: "Product 4", price: "$250", image: "https://m.media-amazon.com/images/I/61Axhy9QtOL._AC_UL480_FMwebp_QL65_.jpg", description: "Product 4 comes with advanced features." },
];

const ProductGrid = ({ addToCart, handleLike }) => {
  return (
    <>
      <h1 className="text-4xl font-bold text-center mb-10">Own Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300 relative">
            <button onClick={handleLike} className="absolute top-2 right-2 text-red-500 text-2xl">❤️</button>

            {/* Product Image */}
            <img src={product.image} alt={product.name} className="w-full max-h-50 object-cover" />

            {/* Product Name and Price */}
            <div className="p-4">
              <h3 className="font-semibold">{product.name}</h3>
              <p className="text-gray-600">{product.price}</p>

              {/* Add to Cart Button */}
              <button onClick={() => addToCart(product)} className="mt-2 bg-green-500 text-white py-2 px-4 rounded">
                Add to Cart
              </button>

              {/* View Details Link */}
              <Link
                to={`/product/${product.id}`}
                className="mt-4 inline-block text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductGrid;
