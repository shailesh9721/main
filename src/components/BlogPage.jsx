import React, { useState } from "react";
import { Moon, Sun, ArrowLeft, ArrowRight } from "lucide-react";

const posts = [
  {
    id: 1,
    title: "Ancient Wisdom for Modern Health",
    description: `Herbal Medic Nature Leaves Pvt. Ltd., established in April 2023, is a Delhi-based Ayurvedic company committed to integrating ancient wellness traditions into contemporary lifestyles. Recognized as a startup under the Startup India initiative, the company aims to make Ayurveda accessible and affordable for all.

The company's product range includes Ayurvedic medications, herbal cosmetics, health supplements, single herbs, mixed spices, honey, and nutritious snacks, all crafted from premium natural ingredients sourced across India. Herbal Medic Nature Leaves emphasizes the holistic benefits of Ayurveda, striving to promote wellness and enhance quality of life through its offerings.

With a mission to be a trusted name in Ayurvedic products, Herbal Medic Nature Leaves is dedicated to quality, affordability, and accessibility, helping individuals achieve optimal health through the wisdom of ancient healing practices.

For more information or inquiries, contact Herbal Medic Nature Leaves at HerbalMedicNatureLeaves@gmail.com or call +91 9289363926.`,
    image: "https://images.pexels.com/photos/29145919/pexels-photo-29145919/free-photo-of-stunning-fall-landscape-in-huntsville-ontario.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 2,
    title: "Ayurveda for Everyday Wellness",
    description: `Herbal Medic Nature Leaves Pvt. Ltd., established in April 2023, is a Delhi-based Ayurvedic company committed to integrating ancient wellness traditions into contemporary lifestyles. Recognized as a startup under the Startup India initiative, the company aims to make Ayurveda accessible and affordable for all.`,
    image: "https://images.pexels.com/photos/30464390/pexels-photo-30464390/free-photo-of-scenic-highway-drive-in-alberta-s-rockies.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 3,
    title: "Natural Ingredients, Powerful Results",
    description: `Herbal Medic Nature Leaves Pvt. Ltd., established in April 2023, is a Delhi-based Ayurvedic company committed to integrating ancient wellness traditions into contemporary lifestyles. Recognized as a startup under the Startup India initiative, the company aims to make Ayurveda accessible and affordable for all.

The company's product range includes Ayurvedic medications, herbal cosmetics, health supplements, single herbs, mixed spices, honey, and nutritious snacks, all crafted from premium natural ingredients sourced across India. Herbal Medic Nature Leaves emphasizes the holistic benefits of Ayurveda, striving to promote wellness and enhance quality of life through its offerings.

With a mission to be a trusted name in Ayurvedic products, Herbal Medic Nature Leaves is dedicated to quality, affordability, and accessibility, helping individuals achieve optimal health through the wisdom of ancient healing practices.

For more information or inquiries, contact Herbal Medic Nature Leaves at HerbalMedicNatureLeaves@gmail.com or call +91 9289363926.`,
    image: "https://media.istockphoto.com/id/895319448/photo/chinese-mount-huangshan-beautiful-sunrise-morning-and-distant-background.jpg?s=612x612&w=0&k=20&c=NeAsl5IwMdxPAmJrW7bgZYy-Cj51mWoaAQkoh-6RQo8=",
  },
];

export default function BlogPage() {
  const [expandedPosts, setExpandedPosts] = useState({});
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 3;

  // Calculate pagination
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(posts.length / postsPerPage);

  const toggleReadMore = (id) => {
    setExpandedPosts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className={`${darkMode ? "bg-gray-900 text-gray-100" : "bg-white text-gray-900"} min-h-screen transition-all`}>
      <div className="max-w-6xl mx-auto px-4 pb-0 mt-0 flex flex-col items-center mb-5">
        <header className="flex flex-col md:flex-row justify-between items-center p-5">
          <div className="flex flex-col items-center md:items-start text-center md:text-center mb-6 md:mb-0">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-green-600">Herbal Medic Nature Leaves Blog</h1>
            <p className={`mt-3 text-lg md:text-xl ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
              Insights and wisdom from Ayurvedic traditions
            </p>
          </div>
          
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-3 rounded-full shadow-lg ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-200 hover:bg-gray-300"} transition-colors`}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? <Sun size={24} /> : <Moon size={24} />}
          </button>
        </header>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentPosts.map((post) => (
            <div 
              key={post.id} 
              className={`rounded-lg shadow-lg overflow-hidden transition duration-300 hover:shadow-xl ${darkMode ? "bg-gray-800" : "bg-white"}`}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" 
                />
              </div>
              <div className="p-5">
                <h2 className="text-xl font-bold mb-3">{post.title}</h2>
                <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} mb-4 line-clamp-3`}>
                  {expandedPosts[post.id] 
                    ? post.description 
                    : post.description.length > 150 
                      ? `${post.description.slice(0, 150)}...` 
                      : post.description}
                </p>
                <button 
                  className={`font-medium ${darkMode ? "text-green-400 hover:text-green-300" : "text-green-600 hover:text-green-700"} focus:outline-none transition-colors`}
                  onClick={() => toggleReadMore(post.id)}
                >
                  {expandedPosts[post.id] ? "Show Less" : "Read More"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="flex justify-center mt-12">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`p-2 rounded-md mr-4 ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-green-100 dark:hover:bg-gray-700'}`}
            >
              <ArrowLeft size={20} />
            </button>
            <span className={`flex items-center ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
              Page {currentPage} of {totalPages}
            </span>
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`p-2 rounded-md ml-4 ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-green-100 dark:hover:bg-gray-700'}`}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}