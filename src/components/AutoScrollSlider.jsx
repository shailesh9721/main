import React, { useState, useEffect } from "react";

const images = [
  "https://media.bighaat.com/wsfbanners/ffe76e55-c557-4eea-a87d-8c90fdb06d5c.webp?w=1920&q=80",
  "https://media.bighaat.com/wsfbanners/16b862fa-681b-44a3-92bc-77551ce11f06.webp?w=1920&q=80",
  "https://media.bighaat.com/wsfbanners/ffe76e55-c557-4eea-a87d-8c90fdb06d5c.webp?w=1920&q=80",
  "https://media.bighaat.com/wsfbanners/ffe76e55-c557-4eea-a87d-8c90fdb06d5c.webp?w=1920&q=80",
];

const AutoScrollSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // Auto-scroll every 3 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  return (
    <div className="relative w-full overflow-hidden">
      {/* Image Wrapper */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((img, index) => (
          <a
            href={img}
            key={index}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex-shrink-0"
          >
            <img
              src={img}
              alt={`Slide ${index + 1}`}
              className="w-full h-[50vh] min-h-[200px] max-h-[600px] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] object-cover cursor-pointer"
            />
          </a>
        ))}
      </div>

      {/* Indicators (Dots) */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full ${
              index === currentIndex ? "bg-green-500" : "bg-gray-300"
            }`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default AutoScrollSlider;
