import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { FaHeart } from "react-icons/fa"; // ❤️ Import Like Icon
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import BrandPage from "./components/BrandPage";
import About from "./components/About";
import ProductGrid from "./components/ProductGrid";
import VideoGrid from "./components/VideoGrid";
import ContactForm from "./components/ContactForm";
import Map from "./components/Map";
import Footer from "./components/Footer";
import ProductPage from "./components/ProductPage";
import BankDetails from "./components/BankDetails";
import BusinessOpportunity from "./components/BusinessOpportunity";
import RegistrationForm from "./components/RegistrationForm";
import LoginPage from "./components/LoginPage";
import Gallery from "./components/Gallery";
import BlogPage from "./components/BlogPage";
import TestimonialSlider from "./components/TestimonialSlider";
import AutoScrollSlider from "./components/AutoScrollSlider";
import CallingPage from "./components/CallingPage";
import { Contact } from "lucide-react";
import ContactPage from "./components/ContactPage";
import CareersPage from "./components/CareersPage";
import CartComponent from "./components/CartComponent";
import OrderTrackingPage from "./components/OrderTrackingPage";
import DetailsPage from "./components/DetailsPage";
import LoginScreen from "./components/LoginScreen";
import DropdounPage from "./components/DropdounPage";
import Bumperdeals from "./components/Bumperdeals";
import ResetPassword from "./components/ResetPassword";

import C from "./components/C";
import P from "./components/P";
import AuthPage from "./components/AuthPage";
import TermsAndConditions from "./components/TermsAndConditions";
import Wishlist from "./components/Wishlist";
import CheckoutPage from "./components/CheckoutPage";

const App = () => {
  const [cart, setCart] = useState([]); // Cart State
  const [likedItems, setLikedItems] = useState([]); // Liked Items State
  const [searchTerm, setSearchTerm] = useState(""); // Search Term State

  // Add to Cart Function
  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  // Handle Like Function
  const handleLike = (product) => {
    setLikedItems((prevLikedItems) => [...prevLikedItems,product]
      
      
    );
  };
  // const [likedItems, setLikedItems] = useState([...]);




  return (
    <Router>
      <div className="font-sans">
        <CallingPage />
        {/* Header & Navbar */}
        <Header
          cart={cart}
          likeCount={Object.values(likedItems).filter(Boolean).length}
          handleLike={handleLike}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
        <Navbar />

        {/* Routes Configuration */}
        <Routes>
          <Route
            path="/"
            element={
              <>
                <div className="flex items-center justify-center ml-2 mr-4">
                  <AutoScrollSlider />
                </div>
                <C />
                <P
                  addToCart={addToCart}
                  handleLike={handleLike}
                  likedItems={likedItems}
                  searchTerm={searchTerm}
                />
                
                <VideoGrid />
                <TestimonialSlider />
                <BlogPage />
                <ContactForm />
                <Map />
              </>
            }
          />
          <Route path="/BusinessOpportunity" element={<BusinessOpportunity />} />
          <Route path="/RegistrationForm" element={<RegistrationForm />} />
          <Route path="/AuthPage" element={<AuthPage />} />
          <Route path="/Gallery" element={<Gallery />} />
          <Route path="/BlogPage" element={<BlogPage />} />
          <Route path="/About" element={<About />} />
          <Route path="/LoginPage" element={<LoginPage />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/ContactPage" element={<ContactPage />} />
          <Route path="/BankDetails" element={<BankDetails />} />
          <Route path="/OrderTrackingPage" element={<OrderTrackingPage />} />
          <Route path="/LoginScreen" element={<LoginScreen />} />
          <Route path="/DetailsPage" element={<DetailsPage />} />
          <Route path="/ResetPassword" element={<ResetPassword />} />
          {/* <Route path="/CheckoutPage" element={<CheckoutPage />} /> */}
          <Route
            path="/P"
            element={
              <P
                addToCart={addToCart}
                handleLike={handleLike}
                likedItems={likedItems}
                searchTerm={searchTerm}
              />
            }
          />
          <Route
            path="/details/:id"
            element={
              <DetailsPage
                addToCart={addToCart}
                handleLike={handleLike}
                likedItems={likedItems}
              />
            }
          />
          <Route path="/DropdounPage" element={<DropdounPage />} />
          <Route path="/Bumperdeals" element={<Bumperdeals
          addToCart={addToCart}
          handleLike={handleLike}
          likedItems={likedItems}
          searchTerm={searchTerm}
          />} />
          <Route path="/TermsAndConditions" element={<TermsAndConditions />} />
          <Route path="/Wishlist" element={<Wishlist handleLike={handleLike} likedItems={likedItems} setLikedItems={setLikedItems} addToCart={addToCart} />} />
          <Route
            path="/CartComponent"
            element={<CartComponent cart={cart} setCart={setCart} />}
          />
          <Route
            path="/CheckoutPage"
            element={<CheckoutPage cart={cart} setCart={setCart} />}
          />
          <Route
            path="/ProductPage"
            element={<ProductPage addToCart={addToCart} setCart={setCart} />}
          />
        </Routes>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
};

export default App;