import React, { useState } from "react";
import { Link } from "react-router-dom";
const AuthPage = () => {
  const [activeTab, setActiveTab] = useState("login");
  const [isLoading, setIsLoading] = useState(false);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const [signupData, setSignupData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    sponsorId: "",
    panCard: "",
    position: "", // New field for Left/Right selection
  });
  const [errors, setErrors] = useState({});

  // Validation for Login Form
  const validateLogin = () => {
    const newErrors = {};

    if (!loginData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(loginData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!loginData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (loginData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Validation for Signup Form
  const validateSignup = () => {
    const newErrors = {};

    if (!signupData.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    }

    if (!signupData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(signupData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (
      signupData.sponsorId &&
      !/^[A-Z0-9]{6,10}$/i.test(signupData.sponsorId)
    ) {
      newErrors.sponsorId = "Invalid Sponsor ID format";
    }

    if (!signupData.panCard.trim()) {
      newErrors.panCard = "PAN Card number is required";
    } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(signupData.panCard)) {
      newErrors.panCard = "Invalid PAN Card format";
    }

    if (!signupData.position) {
      newErrors.position = "Please select a position (Left or Right)";
    }

    if (!signupData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (signupData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!signupData.confirmPassword.trim()) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (signupData.password !== signupData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Login Form Submission
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (validateLogin()) {
      setIsLoading(true);
      try {
        console.log("Login Submitted", loginData);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setLoginData({ email: "", password: "" });
        setErrors({});
      } catch (error) {
        setErrors({ general: "Login failed. Please try again." });
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Handle Signup Form Submission
  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    if (validateSignup()) {
      setIsLoading(true);
      try {
        console.log("Signup Submitted", signupData);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setSignupData({
          fullName: "",
          email: "",
          password: "",
          confirmPassword: "",
          sponsorId: "",
          panCard: "",
          position: "",
        });
        setErrors({});
      } catch (error) {
        setErrors({ general: "Signup failed. Please try again." });
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Handle Login Form Input Change
  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Handle Signup Form Input Change
  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    setSignupData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Main Container */}
      <div className="w-full lg:w-full flex flex-col">
        {/* Header */}
        <header className="">
          <div className="container mx-auto px-4 py-4 flex justify-center">
            <nav className="flex space-x-8 border-b-2 border-gray-200">
              <button
                onClick={() => setActiveTab("login")}
                className={`px-4 py-2 text-lg font-semibold ${
                  activeTab === "login"
                    ? "text-[rgb(250,149,39)] border-b-3 border-[rgb(250,149,39)]"
                    : "text-gray-600 hover:text-[rgb(250,149,39)]"
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setActiveTab("signup")}
                className={`px-4 py-2 text-lg font-semibold ${
                  activeTab === "signup"
                    ? "text-[rgb(250,149,39)] border-b-3 border-[rgb(250,149,39)]"
                    : "text-gray-600 hover:text-[rgb(250,149,39)]"
                }`}
              >
                Sign Up
              </button>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow flex  justify-center p-4 mt-5">
          <div className="bg-gray-100  rounded-lg w-full max-w-md p-8">
            {activeTab === "login" ? (
              // Login Form
              <form onSubmit={handleLoginSubmit}>
                <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
                {errors.general && (
                  <p className="text-red-500 text-sm text-center mb-4">
                    {errors.general}
                  </p>
                )}

                <div className="mb-4">
                  <label
                    htmlFor="login-email"
                    className="block text-gray-700 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="login-email"
                    name="email"
                    value={loginData.email}
                    onChange={handleLoginChange}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.email
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                    placeholder="Enter your email"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="login-password"
                    className="block text-gray-700 mb-2"
                  >
                    Password
                  </label>
                  <input
                    type="password"
                    id="login-password"
                    name="password"
                    value={loginData.password}
                    onChange={handleLoginChange}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.password
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                    placeholder="Enter your password"
                  />
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.password}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-2 rounded-md text-white transition duration-300 ${
                    isLoading
                      ? "bg-blue-400 cursor-not-allowed"
                      : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  {isLoading ? "Logging in..." : "Login"}
                </button>

                <p className="text-center mt-4 text-gray-600">
                  Forgot Password?{" "}
                 
                  <Link to="/ResetPassword" className="text-blue-600 hover:underline">Reset</Link>
                </p>
              </form>
            ) : (
              // Signup Form
              <form onSubmit={handleSignupSubmit}>
                <h2 className="text-2xl font-bold text-center mb-6">
                  Create Your Account
                </h2>
                {errors.general && (
                  <p className="text-red-500 text-sm text-center mb-4">
                    {errors.general}
                  </p>
                )}

                <div className="mb-4">
                  <label
                    htmlFor="signup-fullname"
                    className="block text-gray-700 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="signup-fullname"
                    name="fullName"
                    value={signupData.fullName}
                    onChange={handleSignupChange}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.fullName
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                    placeholder="Enter your full name"
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="signup-email"
                    className="block text-gray-700 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="signup-email"
                    name="email"
                    value={signupData.email}
                    onChange={handleSignupChange}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.email
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                    placeholder="Enter your email"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="signup-sponsor"
                    className="block text-gray-700 mb-2"
                  >
                    Sponsor ID (Optional)
                  </label>
                  <input
                    type="text"
                    id="signup-sponsor"
                    name="sponsorId"
                    value={signupData.sponsorId}
                    onChange={handleSignupChange}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.sponsorId
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                    placeholder="Enter Sponsor ID (if applicable)"
                  />
                  {errors.sponsorId && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.sponsorId}
                    </p>
                  )}
                </div>

                {/* Left/Right Radio Buttons */}
                <div className="mb-4">
                  <label className="block text-gray-700 mb-2">
                    Select Position
                  </label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="position"
                        value="left"
                        checked={signupData.position === "left"}
                        onChange={handleSignupChange}
                        className="mr-2"
                      />
                      Left
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="position"
                        value="right"
                        checked={signupData.position === "right"}
                        onChange={handleSignupChange}
                        className="mr-2"
                      />
                      Right
                    </label>
                  </div>
                  {errors.position && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.position}
                    </p>
                  )}
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="signup-pancard"
                    className="block text-gray-700 mb-2"
                  >
                    PAN Card Number
                  </label>
                  <input
                    type="text"
                    id="signup-pancard"
                    name="panCard"
                    value={signupData.panCard}
                    onChange={handleSignupChange}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.panCard
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                    placeholder="Enter your PAN Card number"
                    maxLength={10}
                  />
                  {errors.panCard && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.panCard}
                    </p>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    PAN Card format: ABCDE1234F
                  </p>
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="signup-password"
                    className="block text-gray-700 mb-2"
                  >
                    Password
                  </label>
                  <input
                    type="password"
                    id="signup-password"
                    name="password"
                    value={signupData.password}
                    onChange={handleSignupChange}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.password
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                    placeholder="Create a password"
                  />
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.password}
                    </p>
                  )}
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="signup-confirm-password"
                    className="block text-gray-700 mb-2"
                  >
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    id="signup-confirm-password"
                    name="confirmPassword"
                    value={signupData.confirmPassword}
                    onChange={handleSignupChange}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.confirmPassword
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                    placeholder="Confirm your password"
                  />
                  {errors.confirmPassword && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-2 rounded-md text-white transition duration-300 ${
                    isLoading
                      ? "bg-green-400 cursor-not-allowed"
                      : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  {isLoading ? "Creating Account..." : "Create Account"}
                </button>
              </form>
            )}
          </div>
        </main>
      </div>

      {/* Decorative Side Panel */}
      {/* <div className="hidden lg:flex lg:w-1/2 bg-[#66676c] items-center justify-center p-12 mt-1">
        <div className="text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Welcome to Our Platform</h2>
          <p className="text-xl mb-8">Join our community and unlock amazing opportunities!</p>
          <div className="bg-white/10 p-8 rounded-lg">
            <h3 className="text-2xl font-semibold mb-4">Why Join?</h3>
            <ul className="space-y-3 text-left">
              <li className="flex items-center">
                <svg
                  className="w-6 h-6 mr-3 text-green-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                Secure and Reliable
              </li>
              <li className="flex items-center">
                <svg
                  className="w-6 h-6 mr-3 text-green-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                Easy to Use
              </li>
              <li className="flex items-center">
                <svg
                  className="w-6 h-6 mr-3 text-green-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                Great Support
              </li>
            </ul>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default AuthPage;
