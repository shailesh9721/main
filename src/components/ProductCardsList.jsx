import React, { useState } from "react";
import ProductCard from "./ProductCard";
import { useParams } from "react-router-dom";
const ProductCardsList = ({ addToCart, handleLike }) => {
  const [cartItems, setCartItems] = useState({});
   const totalCartCount = Object.values(cartItems).reduce((a, b) => a + b, 0);

  const updateCart = (productId, quantity) => {
    setCartItems((prev) => ({ ...prev, [productId]: Math.max(0, quantity) }));
  };

  const products = [
    // { id: 1, name: "Product 1", price: 100, image: "https://www.shaakhiherbals.in/upload/Sea%20Backtron%20Juice%20500%20MLIMG-20240330-WA0031.jpg" },
    { id: 2, name: "Product 2", price: 150, image: "https://www.shaakhiherbals.in/upload/JASMIN%20HAIR%20OILIMG-20240331-WA0022.jpg" },
    { id: 2, name: "Product 2", price: 150, image: "https://www.shaakhiherbals.in/upload/JASMIN%20HAIR%20OILIMG-20240331-WA0022.jpg" },
    { id: 2, name: "Product 2", price: 150, image: "https://www.shaakhiherbals.in/upload/JASMIN%20HAIR%20OILIMG-20240331-WA0022.jpg" },
    { id: 3, name: "Product 3", price: 200, image: "https://www.shaakhiherbals.in/upload/AMLA%20HAIR%20OILIMG-20240331-WA0003.jpg" },
    { id: 3, name: "Product 3", price: 200, image: "https://www.shaakhiherbals.in/upload/AMLA%20HAIR%20OILIMG-20240331-WA0003.jpg" },
    { id: 3, name: "Product 3", price: 200, image: "https://www.shaakhiherbals.in/upload/AMLA%20HAIR%20OILIMG-20240331-WA0003.jpg" },
    { id: 3, name: "Product 3", price: 200, image: "https://www.shaakhiherbals.in/upload/AMLA%20HAIR%20OILIMG-20240331-WA0003.jpg" },
    { id: 3, name: "Product 3", price: 200, image: "https://www.shaakhiherbals.in/upload/AMLA%20HAIR%20OILIMG-20240331-WA0003.jpg" },
    { id: 4, name: "Product 4", price: 300, image: "https://www.shaakhiherbals.in/upload/Shaakhi%20Aloe%20Neem%20ShopIMG-20240331-WA0024.jpg" },
    { id: 5, name: "Product 5", price: 400, image: "https://www.shaakhiherbals.in/upload/Mirch%20PowderIMG-20240331-WA0026.jpg" },
    
  ];

  return (
    <div>
      <div className="flex justify-end p-4">
        
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 ml-10 mt-10 mr-10 items-center ">
        {products.map((product) => (
          <ProductCard
          
            key={product.id}
            product={product}
            handleLike={handleLike}

            addToCart={addToCart}
            cartItems={cartItems}
            updateCart={updateCart}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductCardsList;
