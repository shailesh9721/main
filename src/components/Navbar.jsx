import React, { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { FaTimes } from "react-icons/fa"; // ❌ Close Icon

const Navbar = ({ isMenuOpen, toggleMenu }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const closeDropdown = () => setIsDropdownOpen(false);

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
      <nav
        className={`fixed md:relative top-1 left-0 w-full md:w-auto h-full md:h-auto bg-white shadow-lg md:shadow-none transform lg:flex items-center justify-center ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } transition-transform duration-300 ease-in-out z-50 md:flex md:items-center md:space-x-6`}
      >
        {/* ❌ Close Button for Mobile */}
        <button
          className="absolute top-3 right-4 text-gray-600 text-2xl md:hidden"
          onClick={toggleMenu}
        >
          <FaTimes />
        </button>

        {/* ✅ Navigation Links */}
        <ul className="md:flex justify-center items-center space-x-6 py-2 text-green-600 w-full md:w-auto">
          {[
            { name: "Home", path: "/" },
            { name: "Product Page", path: "/ProductPage" },
            { name: "Bank Details", path: "/BankDetails" },
            { name: "Business Opportunity", path: "/Business Opportunity" },
            { name: "Blogs", path: "/BlogPage" },
            { name: "Gallery", path: "/Gallery" },
            { name: "Login", path: "/Login" },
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
                onClick={toggleMenu} // Close menu on link click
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
    </>
  );
};

export default Navbar;
