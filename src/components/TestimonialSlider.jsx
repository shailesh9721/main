import React,{ useState } from "react";


import { ChevronLeft, ChevronRight } from "lucide-react";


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

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">What Our Buyer Says</h2>
      <div className="relative bg-white shadow-lg rounded-lg p-6 max-w-lg text-center">
        <p className="italic text-gray-700">" {testimonials[index].text} "</p>
        <p className="mt-4 font-semibold text-gray-900">{testimonials[index].author}</p>
        <p className="text-gray-500">{testimonials[index].location}</p>
        <div className="flex justify-between mt-6">
          <button onClick={prevTestimonial} className="bg-red-500 text-white p-2 rounded-full shadow">
            <ChevronLeft size={20} />
          </button>
          <button onClick={nextTestimonial} className="bg-red-500 text-white p-2 rounded-full shadow">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
