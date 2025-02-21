import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

const ContactPage = () => {
  const [darkMode, setDarkMode] = useState(false);
  
  return (
    <div className={`flex flex-col items-center min-h-screen p-6 transition-all duration-500 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-r from-blue-400 to-green-500 text-gray-800'}`}>
      <div className="absolute top-4 right-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full shadow-md transition-all duration-300 focus:outline-none bg-gray-300 dark:bg-gray-700"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: -50 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5 }} 
        className={`p-8 rounded-lg shadow-xl max-w-2xl w-full transition-all duration-500 ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'}`}
      >
        <h1 className="text-4xl font-bold text-center mb-6">Contact Us</h1>
        <p className="text-center text-lg mb-6">We'd love to hear from you! Reach out to us through any of the following ways:</p>
        
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <FaPhone className="text-green-500 text-xl" />
            <span className="text-lg">+91 12345 67890</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <FaEnvelope className="text-blue-500 text-xl" />
            <span className="text-lg">contact@shaakhiherbals.com</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <FaMapMarkerAlt className="text-red-500 text-xl" />
            <span className="text-lg">123 Ayurvedic Street, Mumbai, India</span>
          </div>
        </div>
        
        <div className="flex justify-center space-x-6 mt-6">
          <FaFacebook className="text-blue-700 text-2xl cursor-pointer hover:scale-110 transition" />
          <FaTwitter className="text-blue-400 text-2xl cursor-pointer hover:scale-110 transition" />
          <FaInstagram className="text-pink-500 text-2xl cursor-pointer hover:scale-110 transition" />
        </div>
      </motion.div>
    </div>
  );
};

export default ContactPage;
