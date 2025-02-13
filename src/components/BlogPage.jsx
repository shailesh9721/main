import React, { useState } from "react";

const posts = [
  {
    id: 1,
    title: "Understanding React Hooks",
    description: "A deep dive into useState, useEffect, and more.",
    image: "https://images.pexels.com/photos/29145919/pexels-photo-29145919/free-photo-of-stunning-fall-landscape-in-huntsville-ontario.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 2,
    title: "Tailwind CSS Best Practices",
    description: "Learn how to efficiently style your components.",
    image: "https://images.pexels.com/photos/30464390/pexels-photo-30464390/free-photo-of-scenic-highway-drive-in-alberta-s-rockies.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 3,
    title: "State Management in React",
    description: "Choosing between Context API, Redux, or Recoil.",
    image: "https://media.istockphoto.com/id/895319448/photo/chinese-mount-huangshan-beautiful-sunrise-morning-and-distant-background.jpg?s=612x612&w=0&k=20&c=NeAsl5IwMdxPAmJrW7bgZYy-Cj51mWoaAQkoh-6RQo8=",
  },
];

export default function BlogPage() {
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-800">Shaakhi Blog</h1>
        <p className="text-gray-600">Insights and tutorials on Shaakhi Pvt Ltd</p>
       
      </header>
      
      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div 
            key={post.id} 
            className="bg-white rounded-lg shadow-md overflow-hidden transform transition duration-300 hover:scale-105 cursor-pointer"
            onClick={() => setSelectedPost(post)}
          >
            <img src={post.image} alt={post.title} className="w-full h-40 object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-gray-900">{post.title}</h2>
              <p className="text-gray-600 mt-2">{post.description}</p>
              <button className="mt-4 text-blue-600 font-medium hover:underline">
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedPost && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4" 
          onClick={() => setSelectedPost(null)}
        >
          <div className="bg-white rounded-lg p-6 max-w-lg w-full shadow-lg">
            <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-60 object-cover rounded-md" />
            <h2 className="text-2xl font-bold text-gray-900 mt-4">{selectedPost.title}</h2>
            <p className="text-gray-700 mt-2">{selectedPost.description}About Shaakhi Herbals (from the code):
SHAAKHI HERBALS Pvt.
 Ltd. 
 is an ayurvedic company incorporated in 2023, 
 founded with the mission of bringing ancient wisdom to modern lives.

As a recognized startup under the Startup India initiative,
 our mission is to bring Ayurveda to everyone through high-quality, 
 affordable, and accessible products.
  Ayurveda has the power to transform lives,
   and we strive to make it available to as many people as possible.

We provide a selection of Ayurvedic Medications,
 Herbal Cosmetics, Health Supplements, Spices, Honey,
  and Snacks made from the finest natural ingredients sourced from across India.
   We believe that the natural and organic nature of Ayurveda is the key to good health,
    and we strive to make this available to everyone.

At SHAAKHI HERBALS, we are committed to promoting wellness 
and helping people live their best lives.
 Our vision is to be a trusted name in Ayurvedic products,
  known for our commitment to quality, affordability, and accessibility.

We are proud to be part of the growing Ayurvedic
 industry and to be helping people achieve optimal health and wellness through the wisdom of this ancient healing art.
  Join us on this journey, and experience the power of SHAAKHI HERBALS Ayurveda.</p>
            <button 
              className="mt-4 bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
              onClick={() => setSelectedPost(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
