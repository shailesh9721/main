import React from "react";
import ProductCard from "./ProductCard";

const ProductCardsList = ({ addToCart, handleLike, likedItems }) => {
  const products = [
    { id: 1, name: "Product 1", price: 100, image: "/images/product1.jpg" },
    { id: 2, name: "Product 2", price: 150, image: "/images/product2.jpg" },
    { id: 3, name: "Product 3", price: 200, image: "/images/product3.jpg" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
          handleLike={handleLike}
          isLiked={likedItems[product.id] ? true : false} // ✅ Fixed
        />
      ))}
    </div>
  );
};

export default ProductCardsList;
