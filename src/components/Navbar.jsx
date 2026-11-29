import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaTimes } from "react-icons/fa";

const Navbar = ({ isMenuOpen, toggleMenu }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 1024);

  useEffect(() => {
    const handleResize = () => setIsSmallScreen(window.innerWidth < 1024);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isSmallScreen) {
      const handleClickOutside = (event) => {
        if (
          !event.target.closest(".dropdown-menu") &&
          !event.target.closest(".category-btn")
        ) {
          setIsDropdownOpen(false);
        }
      };
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [isSmallScreen]);

  const categories = [
    {
      title: "🌿Health & Wellness",
      items: [
        <Link to="/FoodAndNutrition">Food And Nutrition</Link>,
        "Immunity Boosters",
        "Digestive Health",
        "Joint & Bone Care",
      ],
    },
    {
      title: "🥦Food & Nutrition",
      items: [
        <Link to="/HealthAndWellness">Health & Wellness</Link>,
        <Link to="/HealthAndWellness">Health Drinks & Tonics</Link>,
        <Link to="/"></Link>,
        "Health Drinks & Tonics",
      ],
    },
    {
      title: "🌺 Women's & Men's Wellness",
      items: [<Link to="/WomensAndMensWellness">Womens And Mens Wellness</Link>, "Men's Vitality & Strength"],
    },
  ];

  return (
    <nav
      className={`relative top-0 w-full bg-white shadow-lg z-50 border border-gray-200 border-r-0 ${
        isMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      } transition-transform duration-300 ease-in-out`}
    >
      <ul className="flex flex-col md:flex-row items-center justify-center py-4 md:py-2 text-gray-500 space-y-4 md:space-y-0 md:space-x-6">
        {[
          { name: "Home", path: "/" },
          { name: "Product Page", path: "/FoodAndNutrition" },
          {
            name: (
              <div
                className="relative w-full md:w-auto flex justify-between"
                onMouseEnter={() => !isSmallScreen && setIsDropdownOpen(true)}
                onMouseLeave={() => !isSmallScreen && setIsDropdownOpen(false)}
              >
                <button
                  className="category-btn px-2 w-full md:w-auto text-left md:text-center"
                  onClick={(e) => {
                    if (isSmallScreen) {
                      e.stopPropagation();
                      setIsDropdownOpen(!isDropdownOpen);
                    }
                  }}
                >
                  Categories
                </button>

                {/* ⬇️ Fixed top: 35px for dropdown */}
                <div
                  className={`absolute md:fixed top-[33px] left-0 w-full bg-white shadow-lg border-t border-gray-200 z-50 dropdown-menu 
                    transition-opacity duration-300 ease-in-out 
                    ${isDropdownOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
                  onMouseEnter={() =>
                    !isSmallScreen && setIsDropdownOpen(true)
                  }
                >
                  <div className="mx-auto w-full lg:flex lg:justify-between border border-gray-200">
                    {categories.map((category, index) => (
                      <div
                        key={index}
                        className="mb-6 md:mb-0 md:flex-1 md:px-4"
                      >
                        <h3 className="font-semibold text-lg mb-2 hover:bg-gray-100 text-green-500">
                          {category.title}
                        </h3>
                        <ul className="space-y-1">
                          {category.items.map((item, i) => (
                            <li
                              key={i}
                              className="text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-md cursor-pointer"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Mobile Close Button */}
                  {isSmallScreen && (
                    <button
                      className="md:hidden fixed top-2 right-4 text-gray-600 text-2xl"
                      onClick={() => setIsDropdownOpen(false)}
                    >
                      <FaTimes />
                    </button>
                  )}
                </div>
              </div>
            ),
          },
          { name: "Bank Details", path: "/BankDetails" },
          { name: "Business Opportunity", path: "/BusinessOpportunity" },
          { name: "Blogs", path: "/BlogPage" },
          { name: "Gallery", path: "/Gallery" },
        ].map(({ name, path }) => (
          <li key={path || name} className="w-full md:w-auto">
            <NavLink
              to={path}
              className={({ isActive }) =>
                `block px-4 py-0 md:hover:text-green-500 rounded-md transition-colors ${
                  isActive ? "font-medium" : "text-gray-600"
                }`
              }
              onClick={toggleMenu}
            >
              {name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
