import { useState } from "react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Garlic & Ajwain 30 cap.",
    price: 624,
    off: 36,
    p: " ",
    afterdiscount: 624,
    beforediscount: 660,
    save: 36,
    size: "10g",
    image:
      "https://www.shaakhiherbals.in/upload/Garlic%20&%20Ajwain%20%2030%20cap.IMG-20240330-WA0024.jpg",
  },
  {
    id: 2,
    name: "Heart Care 30 Cap",
    price: 624,
    off: 39,
    p: " ",
    afterdiscount: 624,
    beforediscount: 624,
    save: 70,
    size: "10g",
    image:
      "https://www.shaakhiherbals.in/upload/Heart%20Care%2030%20CapIMG-20240330-WA0022.jpg",
  },
  {
    id: 3,
    name: "Kidney care Cap 30",
    price: 624,
    off: 36,
    p: " ",
    afterdiscount: 624,
    beforediscount: 660,
    save: 80,
    size: "100g",
    image:
      "https://www.shaakhiherbals.in/upload/Kidney%20care%20Cap%2030IMG-20240330-WA0029.jpg",
  },
  {
    id: 4,
    name: "ORTHO CARE 60 cap.",
    price: 111,
    off: 39,
    p: " ",
    afterdiscount: 1200,
    beforediscount: 170,
    save: 80,
    size: "100g",
    image:
      "https://www.shaakhiherbals.in/upload/Glucosamine%2030%20Cap.IMG-20240330-WA0030.jpg",
  },
  {
    id: 5,
    name: "Panch Tulsi 20 ML",
    price: 111,
    off: 39,
    p: " ",
    afterdiscount: 312,
    beforediscount: 170,
    save: 80,
    size: "100g",
    image:
      "https://www.shaakhiherbals.in/upload/Panch%20Tulsi%2020%20MLIMG-20240330-WA0032.jpg",
  },
  {
    id: 6,
    name: "Liver Care 30 Cap.",
    price: 111,
    off: 39,
    p: " ",
    afterdiscount: 120,
    beforediscount: 170,
    save: 80,
    size: "100g",
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/jump-wg-file-708.jpg?v=1737430980&width=384",
  },
  {
    id: 7,
    name: "Liver Care 30 Cap.",
    price: 111,
    off: 39,
    p: " ",
    afterdiscount: 624,
    beforediscount: 170,
    save: 80,
    size: "100g",
    image:
      "https://www.shaakhiherbals.in/upload/Liver%20Care%2030%20Cap.IMG-20240330-WA0027.jpg",
  },
  {
    id: 8,
    name: "Thyroid Care 30 Cap.",
    price: 111,
    off: 39,
    p: " ",
    afterdiscount: 624,
    beforediscount: 170,
    save: 80,
    size: "100g",
    image:
      "https://www.shaakhiherbals.in/upload/Thyroid%20Care%2030%20Cap.IMG-20240330-WA0023.jpg",
  },
  {
    id: 9,
    name: "Calcium Tab. 30",
    price: 111,
    off: 39,
    p: " ",
    afterdiscount: 624,
    beforediscount: 170,
    save: 80,
    size: "100g",
    image:
      "https://www.shaakhiherbals.in/upload/Calcium%20Tab.%2030%20IMG-20240330-WA0026.jpg",
  },
  {
    id: 10,
    name: "Sea Backtron Juice 500 ML",
    price: 111,
    off: 39,
    p: " ",
    afterdiscount: 1245,
    beforediscount: 170,
    save: 80,
    size: "100g",
    image:
      "https://www.shaakhiherbals.in/upload/Sea%20Backtron%20Juice%20500%20MLIMG-20240330-WA0031.jpg",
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
