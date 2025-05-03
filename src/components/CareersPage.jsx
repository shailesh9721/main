import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaHandshake, FaEnvelopeOpenText, FaUserTie } from "react-icons/fa";

const opportunityList = [
  { id: 1, title: "Team Leader", location: "Herbal Medic", type: "Full-time" },
  { id: 2, title: "Sales & Growth Partner", location: "Remote / On-field", type: "Flexible Hours" },
  { id: 3, title: "Business Development Coach", location: "Metro Cities", type: "Full-time" },
];

const CareersPage = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`flex flex-col items-center min-h-screen p-6 transition-all duration-500 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-r from-yellow-100 to-pink-200 text-gray-800'}`}>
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
        className={`p-8 rounded-lg shadow-xl max-w-3xl w-full transition-all duration-500 ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'}`}
      >
        <h1 className="text-4xl font-bold text-center mb-6">Start Your Growth Journey With Us 🚀</h1>
        <p className="text-center text-lg mb-6">We’re building a network of dreamers, doers, and leaders. Explore the opportunities below to grow personally and professionally.</p>
        
        <div className="space-y-6">
          {opportunityList.map((opportunity) => (
            <motion.div key={opportunity.id} 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.5 }} 
              className="p-4 border rounded-lg shadow-md hover:shadow-xl transition bg-gray-100 dark:bg-gray-700"
            >
              <h2 className="text-xl font-semibold flex items-center space-x-2">
                <FaUserTie className="text-green-600" /> <span>{opportunity.title}</span>
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-300">{opportunity.location} - {opportunity.type}</p>
              <button className="mt-2 bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition">Become a Partner</button>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <h2 className="text-2xl font-semibold">Why Choose Us?</h2>
          <p className="text-lg mt-2">Work on your own terms, build your dream life, and be part of a mission-driven team.</p>
          <div className="flex justify-center space-x-6 mt-4">
            <FaHandshake className="text-purple-600 text-3xl" />
            <FaEnvelopeOpenText className="text-pink-500 text-3xl" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CareersPage;
