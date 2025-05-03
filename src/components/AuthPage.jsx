import React, { useState, useEffect } from "react";
import { useNavigate,Link } from "react-router-dom";

const AuthPage = () => {
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState("login");
  const [isLoading, setIsLoading] = useState(false);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    age: "",
    phone: "",
    password: "",
    confirmpassword: "",
    pancardNumber: "",
    sponsorId: "",
    position: "",
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);


  // ✅ यूजर्स को फेच करें
  const fetchUsers = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/users");
      if (!response.ok) throw new Error("Failed to fetch users");
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      setMessage("❌ Failed to load users");
    }
  };

  // ✅ लॉगिन वैलिडेशन
  const validateLogin = () => {
    const newErrors = {};
    if (!loginData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(loginData.email))
      newErrors.email = "Email is invalid";
    if (!loginData.password.trim()) newErrors.password = "Password is required";
    else if (!/^\d{6}$/.test(loginData.password))
      newErrors.password = "Password must be exactly 6 digits";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ साइनअप वैलिडेशन
  const validateSignup = () => {
    const newErrors = {};

    if (!signupData.name.trim()) newErrors.name = "Name is required";
    if (!signupData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(signupData.email))
      newErrors.email = "Email is invalid";
    if (!signupData.age) newErrors.age = "Age is required";
    else if (isNaN(signupData.age) || signupData.age < 1)
      newErrors.age = "Age must be a valid number";
    if (!signupData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(signupData.phone))
      newErrors.phone = "Phone number must be exactly 10 digits";
    if (!signupData.password.trim()) newErrors.password = "Password is required";
    else if (!/^\d{6}$/.test(signupData.password))
      newErrors.password = "Password must be exactly 6 digits";
    if (!signupData.confirmpassword.trim())
      newErrors.confirmpassword = "Please confirm your password";
    else if (signupData.password !== signupData.confirmpassword)
      newErrors.confirmpassword = "Passwords do not match";
    if (!signupData.pancardNumber.trim())
      newErrors.pancardNumber = "PAN Card number is required";
    else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(signupData.pancardNumber))
      newErrors.pancardNumber = "Invalid PAN Card format";
    if (!signupData.sponsorId.trim())
      newErrors.sponsorId = "Sponsor ID is required";
    else if (!/^[a-zA-Z0-9]{6,12}$/.test(signupData.sponsorId))
      newErrors.sponsorId = "Sponsor ID must be alphanumeric (6-12 characters)";
    if (!signupData.position)
      newErrors.position = "Please select a position (Left or Right)";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ लॉगिन सबमिट हैंडलर
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    
    if (validateLogin()) {
      setIsLoading(true);
      try {
        const response = await fetch("http://localhost:5000/api/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(loginData),
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Login failed");
        }

        setMessage(data.message); // "✅ Login successful!"
        setLoginData({ email: "", password: "" });
        setErrors({});
        // यहाँ आप चाहें तो यूजर को किसी दूसरी स्क्रीन पर रीडायरेक्ट कर सकते हैं
      } catch (error) {
        setErrors({ general: error.message });
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify(formData));
    setIsLoggedIn(true); // Update parent App.jsx state
    alert("Registration Successful!");
    setFormData({ name: "", email: "", password: "" }); // Reset form
    navigate("/");
  };

  // ✅ साइनअप सबमिट हैंडलर
  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify(formData));
    setIsLoggedIn(true); // Update parent App.jsx state
    alert("Registration Successful!");
    setFormData({
      name: "",
      email: "",
      age: "",
      phone: "",
      password: "",
      confirmpassword: "",
      pancardNumber: "",
      sponsorId: "",
      position: "",
    }); // Reset form
    navigate("/");
    if (validateSignup()) {
      setIsLoading(true);
      try {
        const response = await fetch("http://localhost:5000/api/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(signupData),
        });
        const data = await response.json();
        setMessage(data.message || data.error);
        if (response.ok) {
          setSignupData({
            name: "",
            email: "",
            age: "",
            phone: "",
            password: "",
            confirmpassword: "",
            pancardNumber: "",
            sponsorId: "",
            position: "",
          });
          fetchUsers();
        }
      } catch (error) {
        setErrors({ general: "Signup failed. Please try again." });
      } finally {
        setIsLoading(false);
      }
    }
  };

  // ✅ लॉगिन इनपुट चेंज हैंडलर
  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSignupChange = (e) => {
    const { name, value, type } = e.target;
  
    // Updated with signupData spread (not preferred but works)
    setSignupData({
      ...signupData,
      [name]: value,
    });
  
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };
  

  
  return (
    <div className="min-h-screen bg-gray-100 flex">
      <div className="w-full flex flex-col">
        <header>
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

        <main className="flex-grow flex justify-center p-4 mt-5">
          <div className="bg-gray-100 rounded-lg w-full max-w-md p-8">
            {/* {message && (
              <p className="text-center text-red-500 mb-4">{message}</p>
            )} */}
            {isLoading && (
              <div className="flex justify-center mb-4">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-900"></div>
              </div>
            )}

            {activeTab === "login" ? (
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
                    placeholder="Enter your 6-digit password"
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
                  <Link
                    to="/ResetPassword"
                    className="text-blue-600 hover:underline"
                  >
                    Reset
                  </Link>
                </p>
              </form>
            ) : (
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
                    htmlFor="signup-name"
                    className="block text-gray-700 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="signup-name"
                    name="name"
                    value={signupData.name}
                    onChange={handleSignupChange}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.name
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                    placeholder="Enter your name"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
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
                    htmlFor="signup-age"
                    className="block text-gray-700 mb-2"
                  >
                    Age
                  </label>
                  <input
                    type="number"
                    id="signup-age"
                    name="age"
                    value={signupData.age}
                    onChange={handleSignupChange}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.age
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                    placeholder="Enter your age"
                  />
                  {errors.age && (
                    <p className="text-red-500 text-sm mt-1">{errors.age}</p>
                  )}
                </div>
                <div className="mb-4">
                  <label
                    htmlFor="signup-phone"
                    className="block text-gray-700 mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="text"
                    id="signup-phone"
                    name="phone"
                    value={signupData.phone}
                    onChange={handleSignupChange}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                    placeholder="Enter your 10-digit phone number"
                    maxLength={10}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                  )}
                </div>
                <div className="mb-4">
                  <label
                    htmlFor="signup-sponsor"
                    className="block text-gray-700 mb-2"
                  >
                    Sponsor ID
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
                    placeholder="Enter Sponsor ID (6-12 alphanumeric)"
                  />
                  {errors.sponsorId && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.sponsorId}
                    </p>
                  )}
                </div>
                <div className="mb-4">
                  <label className="block text-gray-700 mb-2">
                    Select Position
                  </label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="position"
                        value="Left"
                        checked={signupData.position === "Left"}
                        onChange={handleSignupChange}
                        className="mr-2"
                      />
                      Left
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="position"
                        value="Right"
                        checked={signupData.position === "Right"}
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
                    name="pancardNumber"
                    value={signupData.pancardNumber}
                    onChange={handleSignupChange}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.pancardNumber
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                    placeholder="Enter your PAN Card number"
                    maxLength={10}
                  />
                  {errors.pancardNumber && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.pancardNumber}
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
                    placeholder="Enter 6-digit password"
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
                    name="confirmpassword"
                    value={signupData.confirmpassword}
                    onChange={handleSignupChange}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      errors.confirmpassword
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-500"
                    }`}
                    placeholder="Confirm your 6-digit password"
                  />
                  {errors.confirmpassword && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.confirmpassword}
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
    </div>
  );
};

export default AuthPage;