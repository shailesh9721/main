import React from "react";
import { FaStar, FaStarHalfAlt, FaWhatsapp, FaPlus } from "react-icons/fa";
import { HiPercentBadge } from "react-icons/hi2";
import { RiArrowDropRightLine, RiDeleteBinLine } from "react-icons/ri";
import { TbShieldLockFilled } from "react-icons/tb";
import { CiHeart, CiDeliveryTruck } from "react-icons/ci";
import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { TiMinus } from "react-icons/ti";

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

const DetailsPage = ({ addToCart, handleLike }) => {
  const [cartCount, setCartCount] = useState(0);
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return <p className="text-center py-4">Product not found</p>;
  }

  return (
    <div className="bg-[#f8f7f9] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row items-start py-4 md:py-6 gap-4 md:gap-6">
        {/* Image Section */}
        <div className="w-full md:w-1/2 bg-white">
          <div className="relative w-full h-64 sm:h-80 md:h-[600px] flex justify-center items-center">
            <img
              src={product.image}
              alt={product.name}
              className="object-contain w-full h-full"
            />
            <Link to="/LoginScreen">
              <CiHeart className="w-6 h-6 absolute top-2 right-2 text-gray-500 hover:text-red-500" />
            </Link>
            <FaWhatsapp className="w-6 h-6 absolute top-12 right-2 text-green-500" />
          </div>
        </div>

        {/* Product Details Section */}
        <div className="w-full md:w-1/2">
          <h1 className="text-lg sm:text-xl font-medium text-black">{product.name}</h1>
          <h3 className="text-sm sm:text-base font-normal text-gray-500">Bayer</h3>
          <div className="flex items-center mt-2">
            <div className="flex">
              <FaStar className="text-[#fa9527]" />
              <FaStar className="text-[#fa9527]" />
              <FaStar className="text-[#fa9527]" />
              <FaStar className="text-[#fa9527]" />
              <FaStarHalfAlt className="text-[#fa9527]" />
            </div>
            <span className="ml-2 text-xs bg-black text-white rounded-md px-2 py-1">
              {product.rating}
            </span>
            <p className="text-xs text-green-500 ml-2">{product.review}</p>
          </div>

          {/* Pricing */}
          <div className="flex flex-row items-center mt-4 gap-2">
            <h5 className="text-sm font-medium text-black">Price:</h5>
            <p className="text-xl sm:text-2xl font-normal text-black">
              ₹{product.afterdiscount}
            </p>
            <p className="text-sm sm:text-base font-normal text-gray-500 line-through">
              ₹{product.beforediscount}
            </p>
            <p className="bg-[#fa9527] rounded-md text-xs font-medium text-white px-2 py-1">
              {product.Off}% OFF
            </p>
          </div>
          <div className="flex items-center mt-1">
            <HiPercentBadge className="text-green-500" />
            <p className="text-sm sm:text-base font-normal text-green-500 ml-1">
              Save ₹{product.save}
            </p>
          </div>
          <p className="text-xs sm:text-sm font-medium text-black mt-1">
            Inclusive of all taxes
          </p>

          {/* Deal Button */}
          <button className="flex items-center text-sm font-semibold text-black py-2 px-3 bg-[#B7DDFF] rounded-md w-full sm:w-auto mt-2">
            <img
              src="https://media.bighaat.com/wsf-animations/PDP_SP_Deal.gif?w=16&q=80"
              alt="deal"
              className="w-4 h-4 mr-2"
            />
            <p>
              Get it for{" "}
              <span className="text-green-600">₹{product.extradiscount}</span> with deals{" "}
              <RiArrowDropRightLine className="inline w-5 h-5" />
            </p>
          </button>

          {/* Size */}
          <div className="flex flex-row items-center mt-4">
            <p className="text-sm font-normal text-black">{product.size}</p>
            <p className="text-sm sm:text-base font-medium text-black ml-1">gms</p>
          </div>

          {/* Additional Info */}
          <div className="mt-4 sm:mt-6 space-y-3">
            <div className="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="#a8c35d"
                className="w-5 h-5"
              >
                {/* SVG path remains unchanged */}
                <path d="M10.6,13.5c-0.7,0-1.5,0-2.2,0c-0.2,0-0.3,0-0.3,0.3c0.1,0.8,0.1,1.6,0.2,2.4c0,0.2,0.1,0.3,0.3,0.2 c0.9-0.1,1.7-0.1,2.6-0.1c0.6,0,1.2,0,1.8,0c0.4,0,0.4,0,0.5-0.3c0.1-0.7,0.2-1.3,0.2-2c0-0.3,0.2-0.6,0.5-0.5 c0.3,0,0.5,0.2,0.5,0.6c0,0.7-0.1,1.5-0.2,2.2c0,0.2,0,0.2,0.2,0.2c1,0.1,2,0.2,3,0.4c0.2,0,0.3,0,0.3-0.2c0.3-0.6,0.6-1.2,0.7-1.9 c0.1-0.3,0.2-0.5,0.5-0.5c0.3,0,0.6,0.3,0.5,0.6c-0.2,0.8-0.5,1.6-0.9,2.3c-1.5,2.6-3.7,4.2-6.7,4.6c-3.1,0.4-5.8-0.6-7.9-3 c-1.2-1.3-1.9-2.9-2.1-4.7c-0.3-2.7,0.4-5.1,2.2-7.1c1.3-1.5,2.9-2.4,4.8-2.8c0.6-0.1,1.2-0.2,1.7-0.2c0.2,0,0.4,0.1,0.5,0.3 c0.1,0.2,0,0.4-0.1,0.5C11.2,5,11.1,5.1,11,5.1c-0.4,0-0.8,0.3-1,0.6C9.5,6.2,9.3,6.7,9,7.4C8.9,7.7,8.8,8.1,8.7,8.5 c0,0.2,0,0.2,0.2,0.2c0.7,0,1.3,0,2,0c0.4,0,0.7,0.3,0.5,0.7c-0.1,0.2-0.3,0.3-0.5,0.3c-0.7,0-1.4,0-2.2,0c-0.3,0-0.3,0-0.3,0.3 c-0.1,0.7-0.2,1.5-0.2,2.3c0,0.3,0,0.3,0.3,0.3c1.4,0,2.8,0,4.2,0c0.1,0,0.2,0,0.3,0c0.3,0.1,0.4,0.3,0.4,0.5 c0,0.2-0.2,0.4-0.5,0.4C12.1,13.5,11.3,13.5,10.6,13.5C10.6,13.5,10.6,13.5,10.6,13.5z"></path>
              </svg>
              <p className="text-sm font-medium text-black ml-1">Country of Origin: India</p>
            </div>
            <div className="flex items-center">
              <TbShieldLockFilled className="text-[#a8c35d] w-5 h-5" />
              <p className="text-sm font-medium text-black ml-1">Secure Payments</p>
            </div>
            <div className="flex items-center">
              <CiDeliveryTruck className="text-[#a8c35d] w-5 h-5" />
              <p className="text-sm font-medium text-black ml-1">In stock, Ready to Ship</p>
            </div>
          </div>

          {/* Cart Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            {cartCount === 0 ? (
              <>
                <button
                  onClick={() => {
                    setCartCount(1);
                    addToCart(product);
                  }}
                  className="bg-[#fa9527] text-white text-sm font-medium rounded-md px-4 py-2 w-full sm:w-auto hover:bg-opacity-90"
                >
                  Add To Cart
                </button>
                <button
                  className="bg-[#298e4d] text-white text-sm font-medium rounded-md px-4 py-2 w-full sm:w-auto hover:bg-opacity-90"
                  onClick={() => addToCart(product)}
                >
                  <Link to="/CartComponent">Buy Now</Link>
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCartCount(cartCount - 1)}
                  className="border border-gray-300 rounded-l-md px-3 py-2 text-[#fcbd78]"
                >
                  {cartCount > 1 ? <TiMinus /> : <RiDeleteBinLine className="h-4 w-4" />}
                </button>
                <span className="px-4 py-2 bg-[#298e4d] text-white font-bold">
                  {cartCount}
                </span>
                <button
                  onClick={() => setCartCount(cartCount + 1)}
                  className="border border-gray-300 rounded-r-md px-3 py-2"
                >
                  <FaPlus />
                </button>
                <button
                  className="bg-[#298e4d] text-white text-sm font-medium rounded-md px-4 py-2 w-full sm:w-auto hover:bg-opacity-90"
                  onClick={() => addToCart(product)}
                >
                  <Link to="/CartComponent">Buy Now</Link>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsPage;