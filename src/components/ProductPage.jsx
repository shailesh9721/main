import { useState } from "react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "High-quality sound with noise cancellation.",
    price: "$99",
    image: "https://m.media-amazon.com/images/I/61eNW65rU0L._AC_UL480_FMwebp_QL65_.jpg",
  },
  {
    id: 2,
    name: "Bluetooth Speaker",
    description: "Portable and powerful.",
    price: "$59",
    image: "https://m.media-amazon.com/images/I/61eNW65rU0L._AC_UL480_FMwebp_QL65_.jpg",
  },
];

const ProductPage = ({ addToCart }) => {
  const [likedProducts, setLikedProducts] = useState([]);

  const handleLike = (productId) => {
    setLikedProducts((prevLiked) =>
      prevLiked.includes(productId)
        ? prevLiked.filter((id) => id !== productId)
        : [...prevLiked, productId]
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Product Store</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow-md p-4">
            <button
              onClick={() => handleLike(product.id)}
              className={`absolute top-2 right-2 text-2xl ${
                likedProducts.includes(product.id) ? "text-gray-500" : "text-gray-500"
              }`}
            >
             
            </button>

            {/* ✅ Wrapped Image and Title in a Link */}
            <Link to={`/product/${product.id}`} className="block">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-40 object-cover"
              />
              <h2 className="text-xl font-semibold mt-2">{product.name}</h2>
            </Link>

            <p>{product.description}</p>
            <span className="font-bold">{product.price}</span>

            <div className="mt-4">
              <button
                className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>

              {/* ✅ Added "View Details" Link */}
              <Link
                to={`/product/${product.id}`}
                className="block mt-2 text-blue-500 hover:underline"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center text-xl">
        <span className="font-bold">Total Likes: {likedProducts.length}</span>
      </div>
    </div>
  );
};

export default ProductPage;
