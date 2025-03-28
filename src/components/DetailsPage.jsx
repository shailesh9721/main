import React from "react";
import { FaStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";
import { HiPercentBadge } from "react-icons/hi2";
import { RiArrowDropRightLine } from "react-icons/ri";
import { TbShieldLockFilled } from "react-icons/tb";
import { CiHeart } from "react-icons/ci";
import { FaWhatsapp } from "react-icons/fa";
import { CiDeliveryTruck } from "react-icons/ci";
import { Link } from "react-router-dom";
import { useState } from "react";
import { button, div } from "framer-motion/client";
import C from "./C";
import { RiDeleteBinLine } from "react-icons/ri";
import { FaPlus } from "react-icons/fa";
import { TiMinus } from "react-icons/ti";
import { useParams } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Nativo Fungicide",
    description: "Nativo Fungicide",
    price: 110,
    size: 10,
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/bayer-nativo-fungicide-file-9643.webp?v=1737473429&width=384",
    rating: 4.5,
    review: "",
    quantity: 1,
    isLiked: false,
    Off: 39,
    afterdiscount: 110,
    beforediscount: 180,
    save: 70,
    extradiscount: 106,
  },
  {
    id: 2,
    name: "Nativo Fungicide",
    description: "Nativo Fungicide",
    price: 115,
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/katyayani-activated-humic-acid-fulvic-acid-plants-fertilizer-bio-enhancer-with-silicon-wetting-agent-100-organic-for-home-garden-agriculture-file-7836.png?v=1737438929&width=384",
    rating: 4.5,
    review: "",
    quantity: 1,
    isLiked: false,
    Off: 39,
    afterdiscount: 115,
    beforediscount: 180,
    save: 70,
    extradiscount: 106,
  },
  {
    id: 3,
    name: "Nativo Fungicide",
    description: "Nativo Fungicide",
    price: 125,
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/ipm-trap-file-6612.jpg?v=1737434798&width=384",
    rating: 4.5,
    review: "",
    quantity: 1,
    isLiked: false,
    Off: 39,
    afterdiscount: 125,
    beforediscount: 180,
    save: 70,
    extradiscount: 106,
  },
  {
    id: 4,
    name: "Nativo Fungicide",
    description: "Nativo Fungicide",
    price: 125,
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/mango-fruit-picker-fm01-file-3823.png?v=1737470517&width=384",
    rating: 4.5,
    review: "",
    quantity: 1,
    isLiked: false,
    Off: 39,
    afterdiscount: 125,
    beforediscount: 180,
    save: 70,
    extradiscount: 106,
  },
  {
    id: 5,
    name: "Nativo Fungicide",
    description: "Nativo Fungicide",
    price: 135,
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/HybridBrinjalSeeds_1_AadyaVarma.jpg?v=1740034079&width=384",
    rating: 4.5,
    review: "",
    quantity: 1,
    isLiked: false,
    Off: 39,
    afterdiscount: 135,
    beforediscount: 180,
    save: 70,
    extradiscount: 106,
  },
  {
    id: 6,
    name: "Nativo Fungicide",
    description: "Nativo Fungicide",
    price: 135,
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/jump-wg-file-708.jpg?v=1737430980&width=384",
    rating: 4.5,
    review: "",
    quantity: 1,
    isLiked: false,
    Off: 39,
    afterdiscount: 135,
    beforediscount: 180,
    save: 70,
    extradiscount: 106,
  },
  {
    id: 7,
    name: "Nativo Fungicide",
    description: "Nativo Fungicide",
    price: 135,
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/seacal-file-6296.jpg?v=1737432972&width=384",
    rating: 4.5,
    review: "",
    quantity: 1,
    isLiked: false,
    Off: 39,
    afterdiscount: 135,
    beforediscount: 180,
    save: 70,
    extradiscount: 106,
  },
  {
    id: 8,
    name: "Nativo Fungicide",
    description: "Nativo Fungicide",
    price: 135,
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/amino-emerald-file-6282.jpg?v=1737432940&width=384",
    rating: 4.5,
    review: "",
    quantity: 1,
    isLiked: false,
    Off: 39,
    afterdiscount: 135,
    beforediscount: 180,
    save: 70,
    extradiscount: 106,
  },
  {
    id: 9,
    name: "Nativo Fungicide",
    description: "Nativo Fungicide",
    price: 110,
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/uthkrishta-file-6283.jpg?v=1737432943&width=384",
    rating: 4.5,
    review: "",
    quantity: 1,
    isLiked: false,
    Off: 39,
    afterdiscount: 110,
    beforediscount: 180,
    save: 70,
    extradiscount: 106,
  },
  {
    id: 10,
    name: "Nativo Fungicide",
    description: "Nativo Fungicide",
    price: 110,
    image:
      "https://cdn.shopify.com/s/files/1/0722/2059/files/antracol-file-659.jpg?v=1737430916&width=384",
    rating: 4.5,
    review: "",
    quantity: 1,
    isLiked: false,
    Off: 39,
    afterdiscount: 110,
    beforediscount: 180,
    save: 70,
    extradiscount: 106,
  },
];

const DetailsPage = ({ addToCart, handleLike }) => {
  const [cartCount, setCartCount] = useState(0);
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return <p>Product not found</p>;
  }

  return (
    <div className="bg-[#f8f7f9] max-w-6xl mx-auto ">
      <div className="flex flex-col md:flex-row items-start py-4 md:pb-8 md:pt-6">
        <div className="w-full md:w-1/2 lg:w-1/2 bg-white">
          <div className="carousel-root sm:w-full m-0 box-border relative">
            <div className="slide selected previous bg-white h-full">
              <div className="w-full h-80 lg:h-[600px]  flex justify-center items-center relative">
                <img
                  src={product.image}
                  alt="Bayer Nativo Fungicide"
                  className="object-contain"
                />
                <Link to="/LoginScreen">
                  {" "}
                  <CiHeart className="w-6 h-6 top-2 right-2 absolute text-gray-500 font-extrabold" />
                </Link>

                <FaWhatsapp className="w-6 h-6 top-20 right-2 absolute text-green-500" />
              </div>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 lg:w-1/2 md:px-5 mt-5 md:mt-0">
          <h1 className="text-xl font-medium text-black">{product.name}</h1>
          <h3 className="text-base font-normal text-disableText">Bayer</h3>
          <div className="flex items-center cursor-pointer">
            <FaStar className="text-[#fa9527]" />
            <FaStar className="text-[#fa9527]" />
            <FaStar className="text-[#fa9527]" />
            <FaStar className="text-[#fa9527]" />
            <FaStarHalfAlt className="text-[#fa9527]" />
            <span className="ml-2 text-xs py-[2px] px-[6px] p-1 bg-black text-white rounded-md">
              {product.rating}
            </span>
            <p className="text-xs text-green-500 ml-2"> {product.review}</p>
          </div>
          <div className="flex flex-row items-center mt-4">
            <h5 className="text-sm font-medium text-black">price:</h5>
            <p className="text-2xl font-normal text-black">
              {" "}
              {product.afterdiscount}
            </p>
            <p className="text-base font-normal text-disableText ml-2.5 line-through">
              {product.beforediscount}
            </p>
            <p className="bg-[#fa9527] rounded-md text-xs font-medium text-whiteml-4 px-1.5 py-1">
              {product.Off}%OFF
            </p>
          </div>
          <div className="flex items-center">
            <HiPercentBadge className="text-green-500" />
            <p className="text-base font-normal text-green-500  ml-1.5">
              save ₹ {product.save}
            </p>
          </div>
          <p className="tesxt-sm font-medium text-black mt-1">
            Inclusive of all taxes
          </p>
          <button className="flex items-center text-sm font-semibold text-white py-2 px-3rounded-md w-full md:w-fit bg-[#B7DDFF] rounded-md !px-2 !mt-2">
            <img
              src="https://media.bighaat.com/wsf-animations/PDP_SP_Deal.gif?w=16&q=80"
              alt=""
            />
            <div className="w-full flex items-center justify-between">
              <p className="text-base font-semibold text-black">
                get it for{" "}
                <span className="text-green-600">
                  ₹ {product.extradiscount}
                </span>{" "}
                with deals <RiArrowDropRightLine />
              </p>
            </div>
          </button>
          <div className="flex flex-row items-center mt-5">
            <p className="text-sm font-normal text-black">{product.size}</p>
            <p className="text-base font-medium text-black ml-1.5">
              {product.gms}gms
            </p>
          </div>
          {/* <h6>Variente</h6> */}
          {/* <div className="flex overflow-x-auto scroll-smooth-no-scrollba xl:flex-wrap items-start mt-1.5 col-span-3"> */}
          {/* <div className="grid grid-cols-3 gap-5 mr-5">
            <button className="border-[] xl:hover:mediumGreenQtr hover:border hover:border-green-500 px-3 rounded-2xl mb-4 mr-5 border bg-[#c4e0d2] ">
              <div className="w-[28vw] xl:w-[140px] flex items-center flex-col">
                <div className="bg-[#fa9527] px-2 xl:px-2.5 py-0.5 rounded-es-xl rounde-ee-xl">
                  <p className="text-xs font-medium text-white"> {product.Off}%OFF</p>
                </div>
                <p className="text-base font-medium mt-1.5 line-clamp-1">
                  {product.gms}gms
                </p>
                <div className="flex  items-center py-2">
                  <p className="text-base font-bold text-black">₹{product.afterdiscount}</p>
                  <p className="text-sm font-medium text-disableText line-through ml-1.5">
                    ₹{product.beforediscount}
                  </p>
                </div>
                
              </div>
            </button>
            <button className="border-[] xl:hover:mediumGreenQtr hover:border hover:border-green-500 px-3 rounded-2xl mb-4 mr-3 border hover:bg-[#c4e0d2] ">
              <div className="w-[28vw] xl:w-[140px] flex items-center flex-col">
                <div className="bg-[#fa9527] px-2 xl:px-2.5 py-0.5 rounded-es-xl rounde-ee-xl">
                  <p className="text-xs font-medium text-white"> {product.Off}%OFF</p>
                </div>
                <p className="text-base font-medium mt-1.5 line-clamp-1">
                   {product.gms}gms
                </p>
                <div className="flex  items-center py-2">
                  <p className="text-base font-bold text-black">₹ {product.afterdiscount}</p>
                  <p className="text-sm font-medium text-disableText line-through ml-1.5">
                    ₹ {product.beforediscount}
                  </p>
                </div>
                
              </div>
            </button>
            <button className="border-[] xl:hover:mediumGreenQtr hover:border hover:border-green-500 px-3 rounded-2xl mb-4 mr-3 border hover:bg-[#c4e0d2] ">
              <div className="w-[28vw] xl:w-[140px] flex items-center flex-col">
                <div className="bg-[#fa9527] px-2 xl:px-2.5 py-0.5 rounded-es-xl rounde-ee-xl">
                  <p className="text-xs font-medium text-white">{product.Off}%OFF</p>
                </div>
                <p className="text-base font-medium mt-1.5 line-clamp-1">
                  {product.gms}gms
                </p>
                <div className="flex  items-center py-2">
                  <p className="text-base font-bold text-black">₹{product.afterdiscount}</p>
                  <p className="text-sm font-medium text-disableText line-through ml-1.5">
                    ₹{product.beforediscount}
                  </p>
                </div>
               
              </div>
            </button>
            <button className="border-[] xl:hover:mediumGreenQtr hover:border hover:border-green-500 px-3 rounded-2xl mb-4 mr-3 border hover:bg-[#c4e0d2] ">
              <div className="w-[28vw] xl:w-[140px] flex items-center flex-col">
                <div className="bg-[#fa9527] px-2 xl:px-2.5 py-0.5 rounded-es-xl rounde-ee-xl">
                  <p className="text-xs font-medium text-white">{product.Off}%OFF</p>
                </div>
                <p className="text-base font-medium mt-1.5 line-clamp-1">
                  {product.gms}gms
                </p>
                <div className="flex  items-center py-2">
                  <p className="text-base font-bold text-black">₹{product.afterdiscount}</p>
                  <p className="text-sm font-medium text-disableText line-through ml-1.5">
                    ₹{product.beforediscount}
                  </p>
                </div>
               
                
              </div>
            </button>
            <button className="border-[] xl:hover:mediumGreenQtr hover:border hover:border-green-500 px-3 rounded-2xl mb-4 mr-3 border hover:bg-[#c4e0d2] ">
              <div className="w-[28vw] xl:w-[140px] flex items-center flex-col">
                <div className="bg-[#fa9527] px-2 xl:px-2.5 py-0.5 rounded-es-xl rounde-ee-xl">
                  <p className="text-xs font-medium text-white">{product.Off}%OFF</p>
                </div>
                <p className="text-base font-medium mt-1.5 line-clamp-1">
                  {product.gms}gms
                </p>
                <div className="flex  items-center py-2">
                  <p className="text-base font-bold text-black">₹{product.afterdiscount}</p>
                  <p className="text-sm font-medium text-disableText line-through ml-1.5">
                    ₹{product.beforediscount}
                  </p>
                </div>
                
              </div>
            </button>
            <button className="border-[] xl:hover:mediumGreenQtr hover:border hover:border-green-500 px-3 rounded-2xl mb-4 mr-3 border hover:bg-[#c4e0d2] ">
              <div className="w-[28vw] xl:w-[140px] flex items-center flex-col">
                <div className="bg-[#fa9527] px-2 xl:px-2.5 py-0.5 rounded-es-xl rounde-ee-xl">
                  <p className="text-xs font-medium text-white">{product.Off}%OFF</p>
                </div>
                <p className="text-base font-medium mt-1.5 line-clamp-1">
                  {product.gms}gms
                </p>
                <div className="flex  items-center py-2">
                  <p className="text-base font-bold text-black">₹{product.afterdiscount}</p>
                  <p className="text-sm font-medium text-disableText line-through ml-1.5">
                    ₹{product.beforediscount}
                  </p>
                </div>
                
              </div>
            </button>
          </div> */}
          <div className="mt-2 md:mt-8">
            {/* Country of Origin */}
            <div className="flex items-center mb-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="#a8c35d"
                strokeWidth="0"
                className="w-6 h-6 cursor-pointer"
              >
                <g>
                  <path d="M10.6,13.5c-0.7,0-1.5,0-2.2,0c-0.2,0-0.3,0-0.3,0.3c0.1,0.8,0.1,1.6,0.2,2.4c0,0.2,0.1,0.3,0.3,0.2 c0.9-0.1,1.7-0.1,2.6-0.1c0.6,0,1.2,0,1.8,0c0.4,0,0.4,0,0.5-0.3c0.1-0.7,0.2-1.3,0.2-2c0-0.3,0.2-0.6,0.5-0.5 c0.3,0,0.5,0.2,0.5,0.6c0,0.7-0.1,1.5-0.2,2.2c0,0.2,0,0.2,0.2,0.2c1,0.1,2,0.2,3,0.4c0.2,0,0.3,0,0.3-0.2c0.3-0.6,0.6-1.2,0.7-1.9 c0.1-0.3,0.2-0.5,0.5-0.5c0.3,0,0.6,0.3,0.5,0.6c-0.2,0.8-0.5,1.6-0.9,2.3c-1.5,2.6-3.7,4.2-6.7,4.6c-3.1,0.4-5.8-0.6-7.9-3 c-1.2-1.3-1.9-2.9-2.1-4.7c-0.3-2.7,0.4-5.1,2.2-7.1c1.3-1.5,2.9-2.4,4.8-2.8c0.6-0.1,1.2-0.2,1.7-0.2c0.2,0,0.4,0.1,0.5,0.3 c0.1,0.2,0,0.4-0.1,0.5C11.2,5,11.1,5.1,11,5.1c-0.4,0-0.8,0.3-1,0.6C9.5,6.2,9.3,6.7,9,7.4C8.9,7.7,8.8,8.1,8.7,8.5 c0,0.2,0,0.2,0.2,0.2c0.7,0,1.3,0,2,0c0.4,0,0.7,0.3,0.5,0.7c-0.1,0.2-0.3,0.3-0.5,0.3c-0.7,0-1.4,0-2.2,0c-0.3,0-0.3,0-0.3,0.3 c-0.1,0.7-0.2,1.5-0.2,2.3c0,0.3,0,0.3,0.3,0.3c1.4,0,2.8,0,4.2,0c0.1,0,0.2,0,0.3,0c0.3,0.1,0.4,0.3,0.4,0.5 c0,0.2-0.2,0.4-0.5,0.4C12.1,13.5,11.3,13.5,10.6,13.5C10.6,13.5,10.6,13.5,10.6,13.5z"></path>
                </g>
              </svg>
              <p className="text-sm font-medium text-black ml-1.5">
                Country of Origin: India
              </p>
            </div>

            {/* Secure Payments */}
            <div className="flex items-center mb-3">
              <TbShieldLockFilled className="text-[#a8c35d] w-6 h-6" />
              <p className="text-sm font-medium text-black ml-1.5">
                Secure Payments
              </p>
            </div>

            {/* In Stock */}
            <div className="flex items-center">
              <CiDeliveryTruck className="text-[#a8c35d] w-6 h-6" />
              <p className="text-sm font-medium text-black ml-1.5">
                In stock, Ready to Ship
              </p>
            </div>
          </div>

          <div className="hidden md:w-full md:flex md:flex-row md:items-center mt-5">
            {cartCount === 0 ? (
              <>
                <button
                  // onClick={()=>setCartCount(1)}
                  onClick={() => {
                    setCartCount(1);
                    addToCart(product); // Add to Cart
                  }}
                  className="bg-[#fa9527] border border-[] hover:bg-opacity-90 hover:border hover:border-opacity-90 text-sm font-medium text-white text-center rounded-md w-6/12 sm:w-32 px-3 py-2.5 mr-4"
                >
                  {" "}
                  Add To Cart
                </button>
                <button
                  // onClick={() => setCartCount(1)}
                  className="bg-[#298e4d] border border-[#00FF00] hover:bg-opacity-90 hover:border hover:border-opacity-90 text-sm font-medium text-white text-center rounded-md w-6/12 sm:w-32 px-3 py-2.5 mr-4"
                  type="button"
                  Buy
                  Now
                  //  A
                  onClick={() => {
                    // setCartCount(1);
                    addToCart(product); // Add to Cart
                  }}
                >
                  <Link to="/CartComponent">Buy Now </Link>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setCartCount(cartCount - 1)}
                  className="text-sm  border border-gray-300 rounded-l-lg text-[#fcbd78] px-4 py-3 font-bold  flex flex-center font-bold"
                >
                  {cartCount > 1 ? (
                    <TiMinus />
                  ) : (
                    <RiDeleteBinLine className="h-4 w-4" />
                  )}
                </button>
                {/* Counter Display */}
                <span className="px-4 py-2 bg-[#298e4d] text-white font-bold">
                  {cartCount}
                </span>
                {/* Plus Button */}
                <button
                  onClick={() => setCartCount(cartCount + 1)}
                  className="text-sm  border border-gray-300 rounded-r-lg px-4 py-3 font-bold  flex flex-center"
                >
                  <FaPlus />
                </button>
                {/* Add to Cart remains when count is 1 or more */}
                <button
                  onClick={() => addToCart(product)}
                  className="bg-[#298e4d] border border-[] hover:bg-opacity-90 hover:border hover:border-opacity-90 text-sm font-medium text-white text-center rounded-md w-6/12 sm:w-32 px-3 py-2.5 mr-4"
                >
                  <Link to="/CartComponent">Buy Now </Link>
                </button>
              </>
            )}

            {/* <button className="bg-[#00FF00] border border-[#00FF00] hover:bg-[#00FF00] hover:border hover:border-[#00FF00] text-sm font-medium text-white text-center py-2.5 px-3 rounded-md animate-btnHeartBeat w-6/12 sm:w-32 md:32"type="button"Buy Now></button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsPage;
