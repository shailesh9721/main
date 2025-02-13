import React, { useState } from "react";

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
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-lg w-96"
      >
        <h1 className="text-3xl font-bold text-center mb-6">Register</h1>

        {/* Name */}
        <div className="mb-4">
          <label htmlFor="name" className="block text-gray-700">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md"
            required
          />
        </div>

        {/* Sponsor ID (Left) */}
        <div className="mb-4 flex space-x-4">
          <div className="w-full">
            <label htmlFor="sponsorId" className="block text-gray-700">Sponsor ID</label>
            <input
              type="text"
              id="sponsorId"
              name="sponsorId"
              value={formData.sponsorId}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
            />
          </div>
          {/* Radio buttons for left / right */}
          <div className="flex items-center space-x-2">
            <label>
              <input
                type="radio"
                name="side"
                value="left"
                onChange={handleChange}
                className="form-radio"
              />
              Left
            </label>
            <label>
              <input
                type="radio"
                name="side"
                value="right"
                onChange={handleChange}
                className="form-radio"
              />
              Right
            </label>
          </div>
        </div>

        {/* Phone */}
        <div className="mb-4">
          <label htmlFor="phone" className="block text-gray-700">Phone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md"
            required
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label htmlFor="email" className="block text-gray-700">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md"
            required
          />
        </div>

        {/* Pancard */}
        <div className="mb-4">
          <label htmlFor="pancard" className="block text-gray-700">Pancard</label>
          <input
            type="text"
            id="pancard"
            name="pancard"
            value={formData.pancard}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md"
            required
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label htmlFor="password" className="block text-gray-700">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md"
            required
          />
        </div>

        {/* Confirm Password */}
        <div className="mb-4">
          <label htmlFor="confirmPassword" className="block text-gray-700">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md"
            required
          />
        </div>

        {/* Terms and Conditions Checkbox */}
        <div className="flex items-center mb-4">
          <input
            type="checkbox"
            id="terms"
            name="termsAccepted"
            checked={formData.termsAccepted}
            onChange={handleChange}
            className="form-checkbox"
          />
          <label htmlFor="terms" className="ml-2 text-gray-700">I accept the terms and conditions</label>
        </div>

        {/* Forget Password */}
        <div className="mb-4">
          <a href="/forgot-password" className="text-sm text-blue-500 hover:underline">
            Forgot Password?
          </a>
        </div>

        {/* Register Button */}
        <div className="mb-4">
          <button
            type="submit"
            className="w-full py-2 bg-blue-500 text-white font-bold rounded-md hover:bg-blue-600"
          >
            Register
          </button>
        </div>

        {/* Sign In and Home Links */}
        <div className="flex justify-between text-sm text-gray-600">
          <a href="/signin" className="hover:text-blue-500">Sign In</a>
          <a href="/" className="hover:text-blue-500">Home</a>
        </div>
      </form>
    </div>
  );
};

export default RegistrationForm;
