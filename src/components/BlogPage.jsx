import React, { useState } from "react";
import { Moon, Sun, ArrowLeft, ArrowRight } from "lucide-react";

const posts = [
  {
    id: 1,
    title: "shaakhi blogs",
    description: `Shaakhi Herbals Pvt. Ltd., established in April 2023, is a Delhi-based Ayurvedic company committed to integrating ancient wellness traditions into contemporary lifestyles. Recognized as a startup under the Startup India initiative, the company aims to make Ayurveda accessible and affordable for all. citeturn0search0

The company's product range includes Ayurvedic medications, herbal cosmetics, health supplements, single herbs, mixed spices, honey, and nutritious snacks, all crafted from premium natural ingredients sourced across India. Shaakhi Herbals emphasizes the holistic benefits of Ayurveda, striving to promote wellness and enhance quality of life through its offerings. citeturn0search0

With a mission to be a trusted name in Ayurvedic products, Shaakhi Herbals is dedicated to quality, affordability, and accessibility, helping individuals achieve optimal health through the wisdom of ancient healing practices. citeturn0search0

For more information or inquiries, contact Shaakhi Herbals at shaakhiherbals@gmail.com or call +91 9289363926. `,
    image: "https://images.pexels.com/photos/29145919/pexels-photo-29145919/free-photo-of-stunning-fall-landscape-in-huntsville-ontario.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 2,
    title: "shaakhi blogs",
    description: `Shaakhi Herbals Pvt. Ltd., established in April 2023, is a Delhi-based Ayurvedic company committed to integrating ancient wellness traditions into contemporary lifestyles. Recognized as a startup under the Startup India initiative, the company aims to make Ayurveda accessible and affordable for all.`,
    image: "https://images.pexels.com/photos/30464390/pexels-photo-30464390/free-photo-of-scenic-highway-drive-in-alberta-s-rockies.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 3,
    title: "shaakhi blogs",
    description: `Shaakhi Herbals Pvt. Ltd., established in April 2023, is a Delhi-based Ayurvedic company committed to integrating ancient wellness traditions into contemporary lifestyles. Recognized as a startup under the Startup India initiative, the company aims to make Ayurveda accessible and affordable for all. citeturn0search0

The company's product range includes Ayurvedic medications, herbal cosmetics, health supplements, single herbs, mixed spices, honey, and nutritious snacks, all crafted from premium natural ingredients sourced across India. Shaakhi Herbals emphasizes the holistic benefits of Ayurveda, striving to promote wellness and enhance quality of life through its offerings. citeturn0search0

With a mission to be a trusted name in Ayurvedic products, Shaakhi Herbals is dedicated to quality, affordability, and accessibility, helping individuals achieve optimal health through the wisdom of ancient healing practices. citeturn0search0

For more information or inquiries, contact Shaakhi Herbals at shaakhiherbals@gmail.com or call +91 9289363926. `,
    image: "https://media.istockphoto.com/id/895319448/photo/chinese-mount-huangshan-beautiful-sunrise-morning-and-distant-background.jpg?s=612x612&w=0&k=20&c=NeAsl5IwMdxPAmJrW7bgZYy-Cj51mWoaAQkoh-6RQo8=",
  },
];

export default function BlogPage() {
  const [selectedPostIndex, setSelectedPostIndex] = useState(null);
  const [expandedPosts, setExpandedPosts] = useState({});
  const [darkMode, setDarkMode] = useState(false);

  const toggleReadMore = (id) => {
    setExpandedPosts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"} min-h-screen p-6 transition-all`}>
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-5xl font-extrabold text-green-600">Shaakhi Blog</h1>
          <p className="text-gray-600 dark:text-gray-400">Insights and tutorials on Shaakhi Pvt Ltd</p>
        </div>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 bg-gray-300 dark:bg-gray-700 rounded-full shadow-lg"
        >
          {darkMode ? <Sun size={24} /> : <Moon size={24} />}
        </button>
      </header>
      
      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div 
            key={post.id} 
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 cursor-pointer"
          >
            <img src={post.image} alt={post.title} className="w-full h-40 object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-semibold">{post.title}</h2>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                {expandedPosts[post.id] ? post.description : `${post.description.slice(0, 100)}...`}
              </p>
              <button 
                className="mt-2 text-blue-600 dark:text-blue-400 font-medium hover:underline"
                onClick={() => toggleReadMore(post.id)}
              >
                {expandedPosts[post.id] ? "Show Less" : "Read More"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
