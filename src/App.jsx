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
import ProductDetails from "./components/ProductDetails";
import ProductCardsList from "./components/ProductCardsList";
import AutoScrollSlider from "./components/AutoScrollSlider";
import CallingPage from "./components/CallingPage";
import { Contact } from "lucide-react";
import ContactPage from "./components/ContactPage";
import CareersPage from "./components/CareersPage";
import CartComponent from "./components/CartComponen";
import TrackOrder from "./components/TrackOrder";




const App = () => {
 
  const [cart, setCart] = useState([]);

  
  const [likedItems, setLikedItems] = useState({});

  
  const addToCart = (product) => {
    setCart((prev) => [...cart, product]);
  };

  
  const handleLike = (product) => {
    setLikedItems((prevLikedItems) => ({
      ...prevLikedItems,
      [product.id]: !prevLikedItems[product.id], // Toggle Like
    }));
  };

  return (
    <Router>
      <div className="font-sans">
        <CallingPage />
        
        {/* 🏡 Header & Navbar */}
        <Header 
          cart={cart} 
          likeCount={Object.values(likedItems).filter(Boolean).length} 
          handleLike={handleLike} 
        />
        <Navbar />

        {/* 🔄 Routes Configuration */}
        <Routes>
          <Route
            path="/"
            element={
              <>
                <div className="flex items-center justify-center ml-2 mr-4">
                  <AutoScrollSlider />
                </div>
                <ProductCardsList addToCart={addToCart} handleLike={handleLike} likedItems={likedItems} />
                {/* <BrandPage /> */}
               
                <ProductGrid addToCart={addToCart} handleLike={handleLike} likedItems={likedItems} />
                <VideoGrid />
                <TestimonialSlider />
                <BlogPage />
                <ContactForm />
                <Map />
                

              </>
            }
          />
          <Route path="/productPage" element={<ProductPage addToCart={addToCart} />} />
          <Route path="/BankDetails" element={<BankDetails />} />
          <Route path="/BusinessOpportunity" element={<BusinessOpportunity />} />
          <Route path="/RegistrationForm" element={<RegistrationForm />} />
          <Route path="/Login" element={<LoginPage />} />
          <Route path="/Gallery" element={<Gallery />} />
          <Route path="/BlogPage" element={<BlogPage />} />
          <Route path="/About" element={<About />} />
          <Route path="/LoginPage" element={<LoginPage />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/call" element={<call />} />
          <Route path="/ContactPage" element={<ContactPage />} />
          <Route path="/CareersPage" element={<CareersPage />} />
          <Route path="/TrackOrder" element={<TrackOrder />} />
          
          
          <Route path="/CartComponent" element={<CartComponent cart={cart} setCart={setCart} />} />


          {/* <Route path="/cart" element={<Cart cart={cart} />} /> */}
          <Route path="/" element={<>
                <div className="flex items-center justify-center ml-2 mr-4">
                  <AutoScrollSlider />
                </div>
                <ProductCardsList addToCart={addToCart} handleLike={handleLike} likedItems={likedItems} />
                {/* <BrandPage /> */}
                
                <ProductGrid addToCart={addToCart} handleLike={handleLike} likedItems={likedItems} />
                <VideoGrid />
                <TestimonialSlider />
                <BlogPage />
                <ContactForm />
                <Map />
                

              </>} />
          
          <Route path="/ProductGrid" element={<ProductGrid addToCart={addToCart} handleLike={handleLike} likedItems={likedItems} />} />
          <Route path="/ProductPage" element={<ProductPage addToCart={addToCart} />} />
          <Route path="/ProductDetails" element={<ProductDetails addToCart={addToCart} handleLike={handleLike} likedItems={likedItems} />} />
          <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} handleLike={handleLike} likedItems={likedItems} />} />
        </Routes>

        {/* 📌 Footer */}
        <Footer />
      </div>
    </Router>
  );
};

export default App;