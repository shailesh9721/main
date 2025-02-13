import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const products = [
  { id: 1, image: "https://images-eu.ssl-images-amazon.com/images/G/31/img18/Fresh/Feb24/All_vegetables.jpg", name: "Product 1" },
  { id: 2, image: "https://images-eu.ssl-images-amazon.com/images/G/31/img18/Fresh/SBCTILES/UPDATED/Atta_Rice__grains.jpg", name: "Product 2" },
  { id: 3, image: "https://images-eu.ssl-images-amazon.com/images/G/31/img18/Fresh/SBCTILES/UPDATED/Dals__Pulses.jpg", name: "Product 3" },
  { id: 4, image: "https://images-eu.ssl-images-amazon.com/images/G/31/img18/Fresh/SBCTILES/UPDATED/Oil__Ghee.jpg", name: "Product 4" },
];

const FeaturedProducts = () => {
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  return (
    <section className="text-center my-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Featured Products
      </h2>

      <div className="overflow-hidden relative w-full">
        <motion.div
          ref={scrollRef}
          className="flex space-x-6 p-4"
          animate={{ x: ["0%", "-100%"] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        >
          {[...products, ...products].map((product, index) => (
            <div key={index} className="min-w-[200px] flex-shrink-0">
              <div
                className="border border-gray-300 p-4 rounded-lg shadow-lg cursor-pointer"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-40 object-contain rounded"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 1 }}
                />
                <p className="mt-2 font-semibold">{product.name}</p>
                <Link to={`/product/${product.id}`}>View Details</Link>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
