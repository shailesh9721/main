import React, { useState } from "react";
import { CiHeart } from "react-icons/ci";
import { HiPercentBadge } from "react-icons/hi2";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import { TiMinus } from "react-icons/ti";
import { RiDeleteBinLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Nativo Fungicide",
    price: 101,
    off: 39,
    p: " ",
    afterdiscount: 110,
    beforediscount: 180,
    save: 70,
    size: "10g",
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/bayer-nativo-fungicide-file-9643.webp?v=1737473429&width=384",
  },
  {
    id: 2,
    name: "Nativo Fungicide",
    price: 101,
    off: 39,
    p: " ",
    afterdiscount: 110,
    beforediscount: 180,
    save: 70,
    size: "10g",
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/katyayani-activated-humic-acid-fulvic-acid-plants-fertilizer-bio-enhancer-with-silicon-wetting-agent-100-organic-for-home-garden-agriculture-file-7836.png?v=1737438929&width=384",
  },
  {
    id: 3,
    name: "Nativo Fungicide",
    price: 111,
    off: 39,
    p: " ",
    afterdiscount: 120,
    beforediscount: 170,
    save: 80,
    size: "100g",
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/ipm-trap-file-6612.jpg?v=1737434798&width=384",
  },
  {
    id: 4,
    name: "Nativo Fungicide",
    price: 111,
    off: 39,
    p: " ",
    afterdiscount: 120,
    beforediscount: 170,
    save: 80,
    size: "100g",
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/mango-fruit-picker-fm01-file-3823.png?v=1737470517&width=384",
  },
  {
    id: 5,
    name: "Nativo Fungicide",
    price: 111,
    off: 39,
    p: " ",
    afterdiscount: 120,
    beforediscount: 170,
    save: 80,
    size: "100g",
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/HybridBrinjalSeeds_1_AadyaVarma.jpg?v=1740034079&width=384",
  },
  {
    id: 6,
    name: "Nativo Fungicide",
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
    name: "Nativo Fungicide",
    price: 111,
    off: 39,
    p: " ",
    afterdiscount: 120,
    beforediscount: 170,
    save: 80,
    size: "100g",
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/seacal-file-6296.jpg?v=1737432972&width=384",
  },
  {
    id: 8,
    name: "Nativo Fungicide",
    price: 111,
    off: 39,
    p: " ",
    afterdiscount: 120,
    beforediscount: 170,
    save: 80,
    size: "100g",
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/amino-emerald-file-6282.jpg?v=1737432940&width=384",
  },
  {
    id: 9,
    name: "Nativo Fungicide",
    price: 111,
    off: 39,
    p: " ",
    afterdiscount: 120,
    beforediscount: 170,
    save: 80,
    size: "100g",
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/uthkrishta-file-6283.jpg?v=1737432943&width=384",
  },
  {
    id: 10,
    name: "hello",
    price: 111,
    off: 39,
    p: " ",
    afterdiscount: 120,
    beforediscount: 170,
    save: 80,
    size: "100g",
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/antracol-file-659.jpg?v=1737430916&width=384",
  },
];

const Bumperdeals = ({ addToCart, handleLike, likedItems, searchTerm }) => {
  const navigate = useNavigate();
  const isAuthenticated = localStorage.getItem("userToken"); // Example: Check user login

  const [cartItems, setCartItems] = useState({}); // Object to store count for each product

  // Filtered data based on search term
  const filteredProducts = products.filter((item) =>
    item.name?.toLowerCase().includes(searchTerm?.toLowerCase() || "")
  );

  const updateCartCount = (productId, count) => {
    setCartItems((prev) => ({
      ...prev,
      [productId]: count >= 0 ? count : 0,
    }));
  };

  return (
    <div>
      <div className="pb-8   w-full bg-[#eaf5f1]">
      <div class="bg-gradient-to-tr from-[#298e4d] to-[rgb(250,149,39)] h-[120px] md:h-[160px] w-full flex items-center justify-center px-4">
            <h1 class="text-2xl md:text-4xl font-bold text-white text-center capitalize">Bumper Deals</h1>
            </div>
        <div className="max-w-6xl mx-auto">
          
          <div className="w-full flex justify-center mt-10">
            <div className="pe-0 grid grid-cols-1 bg-center sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-15">
              {filteredProducts.map((product) => {
                const count = cartItems[product.id] || 0;

                return (
                  <div
                    key={product.id}
                    className="w-56 relative max-w-xs overflow-hidden border border-gray-300 rounded-xl bg-white"
                  >
                    <div className="flex items-center justify-center relative p-2">
                      <p className="absolute left-0 top-0 bg-[rgb(250,149,39)] rounded-br-[24px] text-[10px] sm:text-xs text-white px-3 py-1.5">
                        {product.off}% OFF
                      </p>
                      <Link to={`/details/${product.id}`}>
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-40 w-40"
                        />
                      </Link>
                      <Link to="/AuthPage">
                        <div className="z-[9] right-3 top-2 absolute bg-halfwhite w-8 h-8 flex justify-center items-center"
                         onClick={() => {
                          handleLike(product);
                        }}
                        >
                          <CiHeart className="w-6 h-6 top-2 right-2" />
                        </div>
                      </Link>
                    </div>
                    <div className="px-3 pt-2.5">
                      <h5 className="line-clamp-1 text-sm font-medium text-black">
                        {product.name}
                      </h5>
                      <h6 className="line-clamp-1 text-xs font-normal text-disable Text">
                        {product.p}
                      </h6>
                      <div className="flex items-center">
                        <p className="text-base font-normal text-black">
                          ₹{product.afterdiscount}
                        </p>
                        <p className="text-sm font-normal text-disable Text line-through ms-2">
                          ₹{product.beforediscount}
                        </p>
                      </div>
                      <div className="flex items-center">
                        <HiPercentBadge className="text-green-500" />
                        <p className="text-xs font-normal text-green-500 ms-1.5">
                          save ₹{product.save}
                        </p>
                      </div>
                      <div className="px-0 pb-3 mt-1.5 flex justify-between">
                        {count === 0 ? (
                          <>
                            <div
                              onClick={() => {
                                updateCartCount(product.id, 1);
                                addToCart(product);
                                handleLike(product);
                              }}
                              className="border border-gray-200 rounded-sm px-2 py-1 bg-[#fa9527] text-white items-center cursor-pointer"
                            >
                              Add to Cart
                            </div>
                            <div className="border border-gray-200 rounded-sm px-2 py-1 bg-[#298e4d] text-white items-center cursor-pointer"
                            onClick={() => {
                              updateCartCount(product.id, 1);
                              addToCart(product);
                            }}>
                              <Link to="/CartComponent">Buy Now</Link>
                            </div>
                          </>
                        ) : (
                          <>
                            <div
                              onClick={() => updateCartCount(product.id, count - 1)}
                              className="text-sm border border-gray-300 rounded-l-md text-[#fcbd78] px-2 py-1 flex flex-center font-bold cursor-pointer"
                            >
                              {count > 1 ? (
                                <TiMinus />
                              ) : (
                                <RiDeleteBinLine className="h-4 w-4" />
                              )}
                            </div>
                            <span className="px-3 py-1 bg-[#298e4d] text-white font-bold">
                              {count}
                            </span>
                            <div
                              onClick={() => updateCartCount(product.id, count + 1)}
                              className="text-sm border border-gray-300 border-r-0 text-[#fcbd78] px-2 py-1 flex flex-center font-bold cursor-pointer"
                            >
                              <FaPlus className="h-4 w-4" />
                            </div>
                            <div className="bg-[#fa9527] flex items-center justify-center border
                             border-gray-200 hover:bg-opacity-90 hover:border hover:border-opacity-90
                              text-sm font-medium text-white text-center
                               rounded-r-md w-6/12 sm:w-32 px-2 py-1 cursor-pointer"
                               
                               >
                              <Link to="/CartComponent">Buy Now</Link>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="hidden md:flex w-full px-2 md:px-2 xl:px-0 py-2 md:py-3 bg-[#2f8b58] mb-0.5">
        <div className="w-full xl:w-[1200px] mx-auto flex items-center justify-center flex-wrap flex-row">
          <div className="px-1 md:px-2 w-1/2 md:w-1/3 lg:w-1/3 flex items-center justify-center my-1 md:my-0">
            <img
              alt=""
              loading="lazy"
              width="210"
              height="100"
              decoding="async"
              className="w-screen md:h-[70px] lg:h-[90px] xl:h-[100px]"
              style={{ color: "transparent" }}
              src="https://media.bighaat.com//wsfbanners/ce06fefc-d9d1-41e5-ae0b-2dc0b4d28d3b.webp?w=640&amp;q=80"
            />
          </div>
          <div className="px-1 md:px-2 w-1/2 md:w-1/3 lg:w-1/3 flex items-center justify-center my-1 md:my-0">
            <img
              alt="Discount Coupon"
              loading="lazy"
              width="210"
              height="100"
              decoding="async"
              className="w-screen md:h-[70px] lg:h-[90px] xl:h-[100px]"
              style={{ color: "transparent" }}
              src="https://media.bighaat.com//wsfbanners/fcd42a6d-fe65-4159-ab47-285a7ae1b54c.webp?w=640&amp;q=80"
            />
          </div>
          <div className="px-1 md:px-2 w-1/2 md:w-1/3 lg:w-1/3 flex items-center justify-center my-1 md:my-0">
            <img
              alt="Discount Coupon"
              loading="lazy"
              width="210"
              height="100"
              decoding="async"
              className="w-screen md:h-[70px] lg:h-[90px] xl:h-[100px]"
              style={{ color: "transparent" }}
              src="https://media.bighaat.com//wsfbanners/ae724dc8-c2c7-4312-8bd8-21c3313636e8.webp?w=640&amp;q=80"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bumperdeals;