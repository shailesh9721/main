import React, { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Toggle menu visibility on mobile
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  // Toggle dropdown visibility
  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const closeDropdown = () => setIsDropdownOpen(false);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        closeDropdown();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      {/* ✅ Navbar - Stays Below Header */}
      <nav className="bg-white left-0 w-full shadow-md z-50 flex items-center justify-center sm:mt-[20px] md:mt-[20px] lg:mt-[5px]">

        
        {/* ✅ Mobile Hamburger Icon */}
        <div className="flex justify-between items-center p-4 md:hidden w-full">
          <div className="text-2xl font-semibold text-green-600">Logo</div>
          <button onClick={toggleMenu} className="text-2xl">
            {isMenuOpen ? "✖" : "☰"}
          </button>
        </div>

        {/* ✅ Navigation Links (Dropdown for Mobile) */}
        <ul className={`${
          isMenuOpen ? "block" : "hidden"
        } md:flex justify-center items-center space-x-6 py-2 text-green-600 w-full md:w-auto`}>

          {[ 
            { name: "Home", path: "/" },
            { name: "Product Page", path: "/ProductPage" },
            { name: "Bank Details", path: "/BankDetails" },
            { name: "Business Opportunity", path: "/BusinessOpportunity" },
            { name: "Blogs", path: "/BlogPage" },
            { name: "Gallery", path: "/Gallery" },
            { name: "Login", path: "/LoginPage" },
            { name: "Register", path: "/RegistrationForm" },
          ].map(({ name, path }) => (
            <li key={path}>
              <NavLink
                to={path}
                className={({ isActive }) =>
                  isActive
                    ? "flex items-center border border-transparent hover:bg-green-500 p-2 hover:text-white"
                    : "text-gray-600 hover:bg-green-500 p-2 hover:text-white text-[14px]"
                }
                onClick={closeMenu}
              >
                {name}
              </NavLink>
            </li>
          ))}

          {/* ✅ Dropdown Menu - Category */}
          <li className="relative" ref={dropdownRef}>
            <button
              onClick={toggleDropdown}
              className="flex items-center space-x-1 cursor-pointer text-gray-400 border border-transparent hover:bg-green-500 rounded-lg hover:text-white p-2"
            >
              <span>Category</span>
              <span>▼</span>
            </button>

            {/* ✅ Dropdown Content */}
            {isDropdownOpen && (
              <ul className="absolute left-0 w-48 bg-white border rounded-lg shadow-lg z-10 p-0">
                {[ 
                  { name: "Category 1", path: "/category1" },
                  { name: "Category 2", path: "/category2" },
                  { name: "Category 3", path: "/category3" },
                ].map(({ name, path }) => (
                  <li
                    key={path}
                    className="px-4 py-2 hover:bg-green-500 rounded-lg hover:text-white cursor-pointer"
                  >
                    <NavLink to={path} onClick={closeDropdown}>
                      {name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}
          </li>
        </ul>
      </nav>

      {/* ✅ Padding to Prevent Overlap */}
      
    </>
  );
};

export default Navbar;
