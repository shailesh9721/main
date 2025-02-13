import React, { useState } from "react";
import { FaShoppingCart, FaHeart, FaSearch, FaBars, FaTimes } from "react-icons/fa";
import { CiDeliveryTruck } from "react-icons/ci";
import { GoPerson } from "react-icons/go";
import { MdOutlineGroups } from "react-icons/md";
import { Link } from "react-router-dom";
import logo from "../assets/herbal.jpg"; // Make sure this path is correct



const Header = ({ cart, handleLike, likeCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full h-18 bg-white shadow-md px-4 border-b-gray-500">
      <div className="container mx-auto flex items-center justify-between h-full">
        {/* 🔰 Logo */}
        <div className="flex items-center h-full">
          <img src={logo} alt="Shaakhi Herbals" className="h-12 md:h-14 lg:h-16" />
        </div>

        {/* 🔎 Search Bar */}
        <div className="flex-1 mx-4 md:mx-8 max-w-[500px]">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for products"
              className="w-full p-2 border border-gray-400 bg-gray-100 outline-none text-gray-700 rounded-lg pr-12"
            />
            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-500 text-white px-4 py-2 rounded-lg">
              <FaSearch />
            </button>
          </div>
        </div>

        {/* 🖥️ Desktop Icons */}
        <div className="hidden md:flex space-x-6 items-center">
          <Link to="/productDetails" className="flex items-center hover:bg-green-500 rounded-lg p-2 hover:text-white cursor-pointer">
            <MdOutlineGroups className="text-2xl mr-1" />
            <span>Our Team</span>
          </Link>
          <div className="flex items-center hover:bg-green-500 rounded-lg p-2 hover:text-white cursor-pointer">
            <CiDeliveryTruck className="text-xl mr-1" />
            <span>Track Order</span>
          </div>
          <div className="flex items-center hover:bg-green-500 rounded-lg p-2 hover:text-white cursor-pointer">
            <GoPerson className="text-xl mr-1" />
            <span>Login</span>
          </div>

          {/* ❤️ Like Button */}
          <div className="relative cursor-pointer hover:scale-110 transition" onClick={handleLike}>
            <FaHeart className="text-2xl text-gray-700" />
            {likeCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">
                {likeCount}
              </span>
            )}
          </div>

          {/* 🛒 Cart */}
          <div className="relative cursor-pointer hover:scale-110 transition">
            <FaShoppingCart className="text-2xl text-gray-700" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">
                {cart.length}
              </span>
            )}
          </div>
        </div>

        {/* 📱 Mobile Menu Button */}
        <button className="md:hidden text-2xl text-gray-700" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* 📱 Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg rounded-lg p-4 mt-2">
          <div className="flex flex-col space-y-4">
            <Link to="/productDetails" className="flex items-center hover:bg-green-500 rounded-lg p-2 hover:text-white cursor-pointer">
              <MdOutlineGroups className="text-2xl mr-1" />
              <span>Our Team</span>
            </Link>
            <div className="flex items-center hover:bg-green-500 rounded-lg p-2 hover:text-white cursor-pointer">
              <CiDeliveryTruck className="text-xl mr-1" />
              <span>Track Order</span>
            </div>
            <div className="flex items-center hover:bg-green-500 rounded-lg p-2 hover:text-white cursor-pointer">
              <GoPerson className="text-xl mr-1" />
              <span>Login</span>
            </div>
            <div className="relative cursor-pointer hover:scale-110 transition" onClick={handleLike}>
              <FaHeart className="text-2xl text-gray-700" />
              {likeCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">
                  {likeCount}
                </span>
              )}
            </div>
            <div className="relative cursor-pointer hover:scale-110 transition">
              <FaShoppingCart className="text-2xl text-gray-700" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">
                  {cart.length}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
