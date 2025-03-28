import React, { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import logo from "../assets/herbal.jpg"; 
import { Link } from 'react-router-dom';

const Footer = () => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    let newErrors = {};

    if (formData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      alert('Form submitted successfully!');
      setFormData({ name: '', email: '' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Branding & Contact Info */}
        <div className="space-y-4">
          <img src={logo} alt="Herbal Medic Nature Leaves Logo" className="w-32" />
          <p className="text-gray-400">Your Trusted Brand</p>
          <div className="flex items-center space-x-3">
            <FaMapMarkerAlt className="text-green-700" />
            <p>123 Herbal Medic Nature Leaves Street, India</p>
          </div>
          <div className="flex items-center space-x-3">
            <FaEnvelope className="text-green-700" />
            <p>HerbalMedicNatureLeaves@gmail.com</p>
          </div>
          <div className="flex items-center space-x-3">
            <FaPhone className="text-green-700" />
            <p>+91 98765 43210</p>
          </div>
        </div>

        {/* Subscription Form */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Subscribe for Updates</h3>
          {submitted ? (
            <p className="text-green-400">Thank you for subscribing!</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full p-2 border rounded-lg bg-gray-800 text-white focus:ring focus:ring-blue-300 ${
                  errors.name ? 'border-red-500' : 'border-gray-600'
                }`}
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full p-2 border rounded-lg bg-gray-800 text-white focus:ring focus:ring-blue-300 ${
                  errors.email ? 'border-red-500' : 'border-gray-600'
                }`}
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

              <button
                type="submit"
                className="w-full bg-[#298e4d] text-white font-bold py-2 rounded-lg hover:bg-green-300 transition duration-300"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>

        {/* Links & Policies */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li>
              <Link to="/TermsAndConditions" href="#" className="hover:text-white transition">Terms & Conditions</Link>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">Return Policy</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">Legal Documents</a>
            </li>
          </ul>

          <h3 className="text-xl font-semibold mt-4">Logins</h3>
          <ul className="space-y-2 text-gray-400">
            <li>
              <a href="#" className="hover:text-white transition">Business Member Login</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">Branch Login</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400">
        <p>© {new Date().getFullYear()} Herbal Medic Nature Leaves. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
