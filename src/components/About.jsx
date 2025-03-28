import React from "react";

const About = () => {
  return (
    <section className="container mx-auto px-6 py-12">
      {/* Title */}
      <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">
        <span className="border-b-4 border-green-500 pb-1">About Us</span>
      </h2>

      {/* Main Content Section */}
      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* Image Section */}
        <div className="w-full md:w-1/2">
          <img
            src="https://www.shaakhiherbals.in/market/img/about.jpg"
            alt="About Us"
            className="rounded-lg shadow-lg w-full"
          />
        </div>

        {/* Text Content */}
        <div className="w-full md:w-1/2 text-gray-700 text-lg leading-relaxed">
          <p>
            <strong>AYURVEDIC MEDICATIONS HERBALS Pvt. Ltd.</strong> is an ayurvedic company 
            incorporated in 2023, founded with the mission of bringing ancient wisdom 
            to modern lives.
          </p>
          <p className="mt-4">
            As a recognized startup under the <strong>Startup India initiative</strong>, 
            our mission is to bring Ayurveda to everyone through high-quality, 
            affordable, and accessible products.
          </p>
          <p className="mt-4">
            We offer a range of <strong>Ayurvedic Medications, Herbal Cosmetics, 
            Health Supplements, Spices, Honey, and Snacks</strong> made from the finest 
            natural ingredients.
          </p>
          <p className="mt-4">
            At AYURVEDIC MEDICATIONS HERBALS, we are committed to promoting wellness and helping people live their best lives.
          </p>
        </div>
      </div>

      {/* Button Section */}
      <div className="flex justify-center mt-8">
        <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg transition duration-300">
          Learn More
        </button>
      </div>

      {/* Additional Images Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
     
      <div className="bg-white shadow-lg rounded-lg p-4 cursor-pointer transform hover:scale-105 transition w-full sm:w-60">
       
        
        <img
          src="https://images-eu.ssl-images-amazon.com/images/G/31/img18/Fresh/SBCTILES/UPDATED/Atta_Rice__grains.jpg"
          alt="Vegetables"
          className=""
        />
      </div>
      <div className="bg-white shadow-lg rounded-lg p-4 cursor-pointer transform hover:scale-105 transition w-full sm:w-60">
       
        
        <img
          src="https://images-eu.ssl-images-amazon.com/images/G/31/img18/Fresh/SBCTILES/UPDATED/Atta_Rice__grains.jpg"
          alt="Vegetables"
          className=""
        />
      </div>
      <div className="bg-white shadow-lg rounded-lg p-4 cursor-pointer transform hover:scale-105 transition w-full sm:w-60">
       
        
        <img
          src="https://images-eu.ssl-images-amazon.com/images/G/31/img18/Fresh/SBCTILES/UPDATED/Atta_Rice__grains.jpg"
          alt="Vegetables"
          className=""
        />
      </div>
      <div className="bg-white shadow-lg rounded-lg p-4 cursor-pointer transform hover:scale-105 transition w-full sm:w-60">
       
        
        <img
          src="https://images-eu.ssl-images-amazon.com/images/G/31/img18/Fresh/SBCTILES/UPDATED/Atta_Rice__grains.jpg"
          alt="Vegetables"
          className=""
        />
      </div>
      
      </div>
    </section>
  );
};

export default About;
