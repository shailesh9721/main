import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { AiOutlineMinus as Minus, AiOutlinePlus as Plus } from "react-icons/ai";

const products = [
  { id: 1, name: "Product 1", price: 100, brand: "Brand 1", discount: 14, originalPrice: 114, discountAmount: 14, image: "https://cdn.shopify.com/s/files/1/0722/2059/files/amino-pro.jpg?v=1738045297&width=256", description: "This is a high-quality product 1." },
  { id: 2, name: "Product 2", price: 150, brand: "Brand 2", discount: 16, originalPrice: 114, discountAmount: 14, image: "https://cdn.shopify.com/s/files/1/0722/2059/files/biovita_1_AadyaVarma.jpg?v=1738233830&width=384", description: "This is an amazing product 2." },
  { id: 3, name: "Product 3", price: 200, brand: "Brand 3", discount: 14, originalPrice: 114, discountAmount: 14, image: "https://cdn.shopify.com/s/files/1/0722/2059/files/…nic-viricide-file-5370.jpg?v=1737431785&width=256", description: "This product 3 is best for daily use." },
  { id: 4, name: "Product 4", price: 250, brand: "Brand 4", discount: 14, originalPrice: 114, discountAmount: 14, image: "https://m.media-amazon.com/images/I/61Axhy9QtOL._AC_UL480_FMwebp_QL65_.jpg", description: "Product 4 comes with advanced features." },
];

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  const [cartCount, setCartCount] = useState(0);

  if (!product) {
    return <div className="text-center text-red-600 font-bold text-xl mt-10">Product Not Found</div>;
  }

  const increment = () => setCartCount(cartCount + 1);
  const decrement = () => setCartCount(cartCount > 1 ? cartCount - 1 : 0);
  const addItems = () => setCartCount(1);

  return (
    <div className="flex flex-col md:flex-row items-center justify-center min-h-screen bg-gray-100 p-4">
      {/* Product Image */}
      <div className="max-w-xs md:max-w-sm w-full bg-white shadow-lg rounded-2xl overflow-hidden transition-transform hover:scale-105">
        <img src={product.image} alt={product.name} className="w-full h-60 object-contain p-4" />
      </div>

      {/* Product Details */}
      <div className="p-6 max-w-md text-center md:text-left">
        <h2 className="text-2xl font-semibold mb-2">{product.name}</h2>
        <p className="text-gray-600 text-lg font-semibold">
          Price: ₹{cartCount > 0 ? (product.price * cartCount).toFixed(2) : product.price.toFixed(2)}
        </p>
        <p className="text-gray-500 mb-4">{product.description}</p>

        {/* Quantity Controls */}
        <div className="flex justify-center md:justify-start space-x-4">
          {cartCount === 0 ? (
            <button onClick={addItems} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Add to Cart
            </button>
          ) : (
            <div className="flex items-center space-x-2">
              <button onClick={decrement} className="bg-gray-300 text-black p-2 rounded-lg">
                <Minus size={16} />
              </button>
              <span className="text-lg font-bold">{cartCount}</span>
              <button onClick={increment} className="bg-gray-300 text-black p-2 rounded-lg">
                <Plus size={16} />
              </button>
            </div>
          )}
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
