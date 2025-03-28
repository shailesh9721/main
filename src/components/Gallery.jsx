import React, { useState } from "react";

const Gallery = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);

  const images = [
    { src: "https://www.HerbalMedicNatureLeaves.in/upload/IMG-20240310-WA0007.jpg", alt: "Image 1", caption: "Image 1" },
    { src: "https://www.HerbalMedicNatureLeaves.in/upload/IMG-20240310-WA0046.jpg", alt: "Image 2", caption: "Image 2" },
    { src: "https://www.HerbalMedicNatureLeaves.in/upload/IMG-20240310-WA0037.jpg", alt: "Image 3", caption: "Image 3" },
    { src: "https://www.HerbalMedicNatureLeaves.in/upload/IMG-20240330-WA0040.jpg", alt: "Image 4", caption: "Image 4" },
    { src: "https://www.HerbalMedicNatureLeaves.in/upload/IMG-20240310-WA0049.jpg", alt: "Image 5", caption: "Image 5" },
    { src: "https://www.HerbalMedicNatureLeaves.in/upload/IMG-20240218-WA0020.jpg", alt: "Image 6", caption: "Image 6" },
    { src: "https://www.HerbalMedicNatureLeaves.in/upload/IMG-20240218-WA0049.jpg", alt: "Image 7", caption: "Image 7" },
    { src: "https://www.HerbalMedicNatureLeaves.in/upload/IMG-20240330-WA0049.jpg", alt: "Image 8", caption: "Image 8" },
  ];

  const handleImageClick = (image) => {
    setCurrentImage(image);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  return (
    <div className="bg-gray-100 min-h-screen py-10 px-4">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">Gallery</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map((image, index) => (
          <div
            key={index}
            className="relative group w-full h-64 overflow-hidden rounded-lg shadow-lg cursor-pointer"
            onClick={() => handleImageClick(image)}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover transform transition-all duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black opacity-40 group-hover:opacity-0 transition-opacity duration-300"></div>
            <div className="absolute bottom-4 left-4 text-white font-semibold text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {image.caption}
            </div>
          </div>
        ))}
      </div>

      {/* Modal for fullscreen image */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50">
          <div className="relative">
            <img
              src={currentImage.src}
              alt={currentImage.alt}
              className="max-w-full max-h-screen object-contain"
            />
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-black text-2xl font-bold hover:text-blue-700"
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
