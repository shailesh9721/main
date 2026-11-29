import React, { useState } from "react";
import { FaShoppingCart, FaHeart, FaSearch } from "react-icons/fa";
import { CiDeliveryTruck } from "react-icons/ci";
import { GoPerson } from "react-icons/go";
import { MdOutlineGroups } from "react-icons/md";
import { Link } from "react-router-dom";
import herbal from "../assets/herbal.jpg"; // Ensure the path is correct
import Navbar from "./Navbar"; // Import the Navbar component

  
  const Header = ({ cart, handleLike, likeCount,setSearchTerm,searchTerm}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false); // State to control Navbar visibility
  // const [searchTerm, setSearchTerm] = useState("");
  

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen); // Toggle Navbar visibility
  };
 
  

  return (
    <>
      {/* ✅ Header */}
      <header className=" mb-10 w-full h-18 bg-white shadow-md px-4 border-b-gray-500 z-50 justify-between ">
        <div className="container mx-auto flex items-center justify-between h-full">
          {/* 🔰 Logo */}
          <div className="flex items-center h-full">
            <Link to="/">
              <img
                src={herbal}
                alt=""
                className="h-12 md:h-14 lg:h-27  left-0 absolute z-500  top-7.5 "
              />
            </Link>
          </div>

          {/* 🔎 Search Bar */}
          <div className="flex-1 mx-10 md:mx-8 max-w-[440px] ">
            <div className="relative ">
              <input
                type="text"
                placeholder="Search for products"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                // onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-2 border border-gray-400 bg-gray-100 outline-none text-gray-700 rounded-sm pr-12"
              />
              <button className="absolute bg-[#fa9527] right-0 top-1/2 transform -translate-y-1/2 text-white px-4 py-3 rounded-r-sm">
                <FaSearch />
              </button>
            </div>
          </div>

          {/* 🖥️ Desktop Icons (Visible on Larger Screens) */}
          <div className="hidden md:flex space-x-6 items-center">
            <Link
              to="/OurTeam"
              className="flex items-center hover:bg-green-500 rounded-lg p-2 hover:text-white cursor-pointer"
            >
              <MdOutlineGroups className="text-2xl mr-1" />
              <span>Our Team</span>
            </Link>

            <Link
              to="/OrderTrackingPage"
              className="flex items-center hover:bg-green-500 rounded-lg p-2 hover:text-white cursor-pointer"
            >
              <CiDeliveryTruck className="text-xl mr-1" />
              <span>Track Order</span>
            </Link>

            <Link to="/AuthPage">
              <div className="flex items-center hover:bg-green-500 rounded-lg p-2 hover:text-white cursor-pointer">
                <GoPerson className="text-xl mr-1" />
                <span>Login</span>
              </div>
            </Link>

            {/* ❤️ Like Button */}
            <div
              className="relative cursor-pointer hover:scale-110 transition"
              onClick={handleLike}
            ><Link to="/Wishlist"><FaHeart className="text-2xl text-gray-700" /></Link>
             
              {/* {likeCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">
                  {likeCount}
                </span>
              )} */}
            </div>

            {/* 🛒 Cart */}
            <Link to="/CartComponent">
              <div className="relative cursor-pointer hover:scale-110 transition">
                <FaShoppingCart className="text-2xl text-gray-700" />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">
                    {cart.length}
                  </span>
                )}
              </div>
            </Link>
          </div>

          {/* 📱 Hamburger Menu Button (Mobile) */}
          <div className="md:hidden flex items-center ">
            <button onClick={toggleMenu} className="text-2xl ">
              {isMenuOpen ? "✖" : "☰"}
            </button>
          </div>
        </div>

        {/* 📱 Navbar (Mobile) */}
        <Navbar isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} />
      </header>

      {/* ✅ Bottom Section (Always Visible on Small Screens) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 p-2 flex justify-around items-center z-50 ">
        <Link
          to="/"
          className="flex flex-col items-center text-gray-700 hover:text-green-500"
        >
          <MdOutlineGroups className="text-2xl" />
          <span className="text-sm">Home</span>
        </Link>

        <Link
          to="/OrderTrackingPage"
          className="flex flex-col items-center text-gray-700 hover:text-green-500"
        >
          <CiDeliveryTruck className="text-2xl" />
          <span className="text-sm">Track Order</span>
        </Link>

        <Link
          to="/AuthPage"
          className="flex flex-col items-center text-gray-700 hover:text-green-500"
        >
          <GoPerson className="text-2xl" />
          <span className="text-sm">Login</span>
        </Link>

        {/* ❤️ Like Button */}
        <div
          className="relative flex flex-col items-center text-gray-700 hover:text-red-500 cursor-pointer"
          onClick={handleLike}
        >
          <FaHeart className="text-2xl" />
          {likeCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">
              {likeCount}
            </span>
          )}
          <span className="text-sm">Likes</span>
        </div>

        {/* 🛒 Cart */}

        <Link to="/CartComponent">
          <div className="relative flex flex-col items-center text-gray-700 hover:text-green-500 cursor-pointer">
            <FaShoppingCart className="text-2xl" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">
                {cart.length}
              </span>
            )}
            <span className="text-sm">Cart</span>
          </div>
        </Link>
      </div>
    </>
  );
};

export default Header;
