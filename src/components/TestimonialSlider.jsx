import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    text: "Shaakhi Herbals products are good in quality. Experienced good results in practice.",
    author: "John Doe",
    location: "Work Shop, Delhi India",
  },
  {
    text: "Amazing products! They work wonders for my skin.",
    author: "Jane Smith",
    location: "Beauty Salon, Mumbai India",
  },
  {
    text: "I highly recommend these herbal products!",
    author: "Rajesh Kumar",
    location: "Health Store, Bangalore India",
  },
];

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);

  const prevTestimonial = () => {
    setIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
  };

  const nextTestimonial = () => {
    setIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
  };

  // Auto-slide every 6 seconds
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 6000);
    return () => clearInterval(interval);
  }, [index]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-green-300 px-6">
      <h2 className="text-4xl font-bold text-green-800 mb-8 text-center">What Our Customers Say</h2>

      {/* Testimonial Card with Glassmorphism Effect */}
      <div className="relative w-full max-w-2xl p-8 text-center bg-white/30 backdrop-blur-lg shadow-lg rounded-xl border border-white/40">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gray-700 text-lg md:text-xl italic leading-relaxed opacity-90">
              " {testimonials[index].text} "
            </p>
            <p className="mt-4 font-semibold text-green-900 text-lg">{testimonials[index].author}</p>
            <p className="text-gray-600 text-sm md:text-base">{testimonials[index].location}</p>
          </motion.div>
        </AnimatePresence>

        {/* Left & Right Buttons */}
        <div className="absolute inset-0 flex justify-between items-center px-4">
          <button
            onClick={prevTestimonial}
            className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-800 transition-transform transform hover:scale-110"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextTestimonial}
            className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-800 transition-transform transform hover:scale-110"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-6 space-x-2">
          {testimonials.map((_, i) => (
            <span
              key={i}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === index ? "bg-green-500 w-4" : "bg-gray-400"
              }`}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
}
