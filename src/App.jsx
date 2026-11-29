import React, { useState, useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import Header from "./components/Header";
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
import { Contact } from "lucide-react";
import ContactPage from "./components/ContactPage";
import CareersPage from "./components/CareersPage";
import CartComponent from "./components/CartComponent";
import OrderTrackingPage from "./components/OrderTrackingPage";
import DetailsPage from "./components/DetailsPage";
import LoginScreen from "./components/LoginScreen";
import DropdounPage from "./components/DropdounPage";
import FoodAndNutrition from "./components/FoodAndNutrition";
import ResetPassword from "./components/ResetPassword";
import C from "./components/C";
import P from "./components/P";
import AuthPage from "./components/AuthPage";
import TermsAndConditions from "./components/TermsAndConditions";
import Wishlist from "./components/Wishlist";
import CheckoutPage from "./components/CheckoutPage";
import CallingPage from "./components/CallingPage";
import HealthAndWellness from "./components/HealthAndWellness";
import WomensAndMensWellness from "./components/WomensAndMensWellness"
import BeautyAndPersonalCare from "./components/BeautyAndPersonalCare";
import HerbalFoodAndBeverages from "./components/HerbalFoodAndBeverages";

const App = () => {
  const [cart, setCart] = useState([]);
  const [likedItems, setLikedItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // ✅ Signup Input Change Handler
  const handleSignupChange = (e) => {
    const { name, value } = e.target;

    setSignupData({
      ...signupData,
      [name]: value,
    });

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  useEffect(() => {
    const user = localStorage.getItem("user");
    setIsLoggedIn(!!user);
  }, []);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const handleLike = (product) => {
    if (!isLoggedIn) {
      navigate("/AuthPage");
      return;
    }
    setLikedItems((prev) =>
      prev.includes(product)
        ? prev.filter((id) => id !== product)
        : [...prev, product]
    );
  };

  return (
    <div className="font-sans">
      <CallingPage />
      <Header
        cart={cart}
        likeCount={likedItems.length}
        handleLike={handleLike}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <div className="flex items-center justify-center ml-2 mr-4">
                <AutoScrollSlider />
              </div>
              <C />
              <FoodAndNutrition
                addToCart={addToCart}
                handleLike={handleLike}
                likedItems={likedItems}
                searchTerm={searchTerm}
                isLoggedIn={isLoggedIn}
              />
              {/* <VideoGrid /> */}
              <TestimonialSlider />
              <BlogPage />
              <ContactForm />
              <Map />
            </>
          }
        />
        <Route path="/BusinessOpportunity" element={<BusinessOpportunity />} />
        <Route path="/RegistrationForm" element={<RegistrationForm />} />
        <Route
          path="/AuthPage"
          element={<AuthPage setIsLoggedIn={setIsLoggedIn} />}
        />
        <Route path="/Gallery" element={<Gallery />} />
        <Route path="/CareersPage" element={<CareersPage />} />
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
        <Route path="/FoodAndNutrition" element={<FoodAndNutrition addToCart={addToCart}
              handleLike={handleLike}
              likedItems={likedItems}
              searchTerm={searchTerm} />} />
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
        <Route
          path="/Food-And-Nutrition"
          element={
            <FoodAndNutrition
              addToCart={addToCart}
              handleLike={handleLike}
              likedItems={likedItems}
              searchTerm={searchTerm}
            />
          }
        />
        <Route
          path="/Beauty-And-Personal-Care"
          element={
            <BeautyAndPersonalCare
              addToCart={addToCart}
              handleLike={handleLike}
              likedItems={likedItems}
              searchTerm={searchTerm}
            />
          }
        />
        <Route
          path="/Womens-And-Mens-Wellness"
          element={
            <WomensAndMensWellness
              addToCart={addToCart}
              handleLike={handleLike}
              likedItems={likedItems}
              searchTerm={searchTerm}
            />
          }
        />
        <Route
          path="/WomensAndMensWellness"
          element={
            <WomensAndMensWellness
              addToCart={addToCart}
              handleLike={handleLike}
              likedItems={likedItems}
              searchTerm={searchTerm}
            />
          }
        />
        <Route
          path="/Health-And-Wellness"
          element={
            <HealthAndWellness
              addToCart={addToCart}
              handleLike={handleLike}
              likedItems={likedItems}
              searchTerm={searchTerm}
            />
          }
        />
        <Route
          path="/HealthAndWellness"
          element={
            <HealthAndWellness
              addToCart={addToCart}
              handleLike={handleLike}
              likedItems={likedItems}
              searchTerm={searchTerm}
            />
          }
        />
        <Route
          path="/Herbal-Food-And-Beverages"
          element={
            <HerbalFoodAndBeverages
              addToCart={addToCart}
              handleLike={handleLike}
              likedItems={likedItems}
              searchTerm={searchTerm}
            />
          }
        />
        <Route path="/TermsAndConditions" element={<TermsAndConditions />} />
        <Route
          path="/Wishlist"
          element={
            <Wishlist
              handleLike={handleLike}
              likedItems={likedItems}
              setLikedItems={setLikedItems}
              addToCart={addToCart}
            />
          }
        />
        <Route
          path="/CartComponent"
          element={<CartComponent cart={cart} setCart={setCart} />}
        />
        <Route
          path="/CheckoutPage"
          element={<CheckoutPage cart={cart} setCart={setCart} />}
        />
        <Route
          path="/FoodAndNutrition"
          element={<ProductPage addToCart={addToCart} setCart={setCart} />}
        />
      </Routes>

      <Footer />
    </div>
  );
};

// ✅ Only one Router here
import { BrowserRouter as Router } from "react-router-dom";
const WrappedApp = () => (
  <Router>
    <App />
  </Router>
);

export default WrappedApp;
