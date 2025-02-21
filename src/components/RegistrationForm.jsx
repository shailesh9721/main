import React, { useState } from "react";
import { motion } from "framer-motion";

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    sponsorId: "",
    phone: "",
    email: "",
    pancard: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false,
  });
  const [darkMode, setDarkMode] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
    } else {
      alert("Registration successful!");
    }
  };

  return (
    <div className={`flex justify-center items-center min-h-screen p-6 transition-all duration-500 ${darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-r from-green-400 to-blue-500 text-gray-800'}`}>
      <div className="absolute top-4 right-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full shadow-md transition-all duration-300 focus:outline-none bg-gray-300 dark:bg-gray-700"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`p-8 rounded-lg shadow-xl w-96 transition-all duration-500 ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'}`}
      >
        <h1 className="text-3xl font-bold text-center mb-6">Register</h1>

        <div className="space-y-4">
          {["name", "sponsorId", "phone", "email", "pancard", "password", "confirmPassword"].map((id) => (
            <div key={id}>
              <label htmlFor={id} className="block font-semibold">
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </label>
              <input
                type={id.includes("password") ? "password" : "text"}
                id={id}
                name={id}
                value={formData[id]}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none bg-transparent"
                required
              />
            </div>
          ))}

          <div className="flex items-center space-x-4">
            {["Left", "Right"].map((side) => (
              <label key={side} className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="side"
                  value={side.toLowerCase()}
                  onChange={handleChange}
                  className="form-radio text-green-500"
                />
                <span>{side}</span>
              </label>
            ))}
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              id="terms"
              name="termsAccepted"
              checked={formData.termsAccepted}
              onChange={handleChange}
              className="form-checkbox text-green-500"
            />
            <label htmlFor="terms" className="ml-2">
              I accept the terms and conditions
            </label>
          </div>
        </div>

        <div className="mt-6 flex flex-col space-y-4">
          <button
            type="submit"
            className="w-full py-2 bg-green-500 text-white font-bold rounded-md hover:bg-green-600 transition"
          >
            Register
          </button>

          <div className="flex justify-between text-sm">
            <a href="/signin" className="hover:text-green-500">Sign In</a>
            <a href="/" className="hover:text-green-500">Home</a>
          </div>
        </div>
      </motion.form>
    </div>
  );
};

export default RegistrationForm;
