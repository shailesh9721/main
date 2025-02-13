import React from "react";

const BrandPage = () => {
  return (
    <div className="text-center p-6">
      <h1 className="text-3xl font-bold">Shaakhi Herbals</h1>
      <img 
        src="https://www.shaakhiherbals.in/logo.png" 
        alt="Shaakhi Herbals Logo" 
        className="w-48 mx-auto my-4"
      />
      <p className="text-gray-700">
        Welcome to Shaakhi Herbals! Explore our wide range of ayurvedic products.
      </p>
    </div>
  );
};

export default BrandPage;
