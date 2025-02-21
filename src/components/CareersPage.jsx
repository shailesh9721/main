import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaBriefcase, FaEnvelope, FaUsers } from "react-icons/fa";

const jobListings = [
  { id: 1, title: "Software Engineer", location: "Mumbai, India", type: "Full-time" },
  { id: 2, title: "Marketing Specialist", location: "Remote", type: "Part-time" },
  { id: 3, title: "Product Designer", location: "Bangalore, India", type: "Full-time" },
];

const CareersPage = () => {
  const [darkMode, setDarkMode] = useState(false);
  return (
    <div className={`flex flex-col items-center min-h-screen p-6 transition-all duration-500 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-r from-purple-400 to-blue-500 text-gray-800'}`}>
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
        <h1 className="text-4xl font-bold text-center mb-6">Join Our Team</h1>
        <p className="text-center text-lg mb-6">We’re looking for passionate individuals to be part of our journey. Check out our openings below:</p>
        
        <div className="space-y-6">
          {jobListings.map((job) => (
            <motion.div key={job.id} 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.5 }} 
              className="p-4 border rounded-lg shadow-md hover:shadow-xl transition bg-gray-100 dark:bg-gray-700"
            >
              <h2 className="text-xl font-semibold flex items-center space-x-2">
                <FaBriefcase className="text-blue-500" /> <span>{job.title}</span>
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-300">{job.location} - {job.type}</p>
              <button className="mt-2 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition">Apply Now</button>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <h2 className="text-2xl font-semibold">Why Join Us?</h2>
          <p className="text-lg mt-2">We are a fast-growing company committed to innovation, teamwork, and professional growth.</p>
          <div className="flex justify-center space-x-6 mt-4">
            <FaUsers className="text-yellow-500 text-3xl" />
            <FaEnvelope className="text-red-500 text-3xl" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CareersPage;
