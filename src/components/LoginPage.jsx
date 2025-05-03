import React, { useState } from "react";

const LoginPage = () => {
  const[users, SetUsers] = useState([]);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    captcha: "",
    rememberMe: false,
  });
  const [message, setMessage] = useState('');

    //useEfect Hook(when the components load) for data Fetch
  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/users');
      if (!response.ok) throw new Error('Failed to fetch users');
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      setMessage('❌ Failed to load users');
    }
  };

  const [captcha, setCaptcha] = useState(generateCaptcha());

  // Function to generate a simple CAPTCHA string
  function generateCaptcha() {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let captchaString = "";
    for (let i = 0; i < 6; i++) {
      captchaString += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return captchaString;
  }

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Handle CAPTCHA refresh
  const handleRefreshCaptcha = () => {
    setCaptcha(generateCaptcha());
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.captcha !== captcha) {
      alert("Captcha is incorrect!");
    } else {
      alert("Login successful!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center "
    //  style={{ backgroundImage: "url('https://www.HerbalMedicNatureLeaves.in/market/business.jpg')"  }}
     >
      <div className="bg-white bg-opacity-80 p-8 rounded-lg shadow-lg w-96">
        <h1 className="text-3xl font-bold text-center mb-6">Login</h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Username */}
          <div>
            <label htmlFor="username" className="block text-gray-700">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          {/* Password */}
          <div>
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

          {/* CAPTCHA */}
          <div className="flex items-center space-x-2">
            <div className="bg-gray-200 p-2 rounded-md font-semibold">{captcha}</div>
            <button
              type="button"
              onClick={handleRefreshCaptcha}
              className="bg-green-500 text-white py-1 px-4 rounded-md hover:bg-green-400"
            >
              Refresh
            </button>
          </div>

          <div>
            <label htmlFor="captcha" className="block text-gray-700">Enter CAPTCHA</label>
            <input
              type="text"
              id="captcha"
              name="captcha"
              value={formData.captcha}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          {/* Remember Me Checkbox */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="rememberMe"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
              className="form-checkbox"
            />
            <label htmlFor="rememberMe" className="ml-2 text-gray-700">Remember me</label>
          </div>

          {/* Sign In Button */}
          <div>
            <button
              type="submit"
              className="w-full py-2 bg-green-500 text-white font-bold rounded-md hover:bg-green-400"
            >
              Sign In
            </button>
          </div>

          {/* Links */}
          <div className="flex justify-between text-sm text-gray-600">
            <a href="/" className="hover:text-blue-500">Go to Home</a>
            <a href="/signup" className="hover:text-blue-500">Sign Up</a>
          </div>
        </form>
       
      </div>
      <div><img src="https://www.bighaat.com/_next/image?url=%2Fimages%2FloginIllustration.png&w=3840&q=75" alt="" /></div>
    </div>
  );
};

export default LoginPage;
