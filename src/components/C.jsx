import React from 'react';
import { Link } from "react-router-dom";

// Slugify function to convert category to URL-safe path
const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/&/g, 'and')          // Replace & with 'and'
    .replace(/[^\w\s-]/g, '')      // Remove special characters
    .replace(/\s+/g, '-')          // Replace spaces with dashes
    .trim();

const C = () => {
    const items = [
        { id: 1, category: "Food & Nutrition", image: 'https://www.shaakhiherbals.in/upload/Piles%20Care%2030%20Cap.IMG-20240331-WA0006.jpg' },
        { id: 2, category: "Health & Wellness", image: 'https://www.shaakhiherbals.in/upload/Rice%20Brain%20OilIMG-20240331-WA0020.jpg ' },
        { id: 3, category: "Women's & Men's Wellness", image: 'https://www.shaakhiherbals.in/upload/JASMIN%20HAIR%20OILIMG-20240331-WA0022.jpg' },
        { id: 4, category: "Beauty & Personal Care", image: 'https://www.shaakhiherbals.in/upload/Shaakhi%20Beauty%20Soap%20IMG-20240331-WA0030.jpg' },
        { id: 5, category: "Herbal Food & Beverages", image: 'https://www.shaakhiherbals.in/upload/Shaakhi%20Aloe%20Neem%20ShopIMG-20240331-WA0024.jpg' },
        { id: 6, category: "Herbal Cleaning Products", image: 'https://www.shaakhiherbals.in/upload/Tooth%20Paste%20Screenshot_20240504_204009_Gallery.jpg' },
        { id: 7, category: "Herbal Cosmetics", image: 'https://www.shaakhiherbals.in/upload/Shaakhi%20Premium%20TeaIMG-20240331-WA0021.jpg' },
        { id: 8, category: "Herbal Remedies", image: 'https://www.shaakhiherbals.in/upload/Mirch%20PowderIMG-20240331-WA0026.jpg' },
        { id: 9, category: "Havan Samagri", image: 'https://www.shaakhiherbals.in/upload/Haldi%20powderIMG-20240331-WA0029.jpg' },
        { id: 10, category: "Herbal Skincare", image: 'https://www.shaakhiherbals.in/upload/Dhaniya%20powder%20IMG-20240331-WA0025.jpg' },
        { id: 11, category: "Ayurvedic Products", image: 'https://media.bighaat.com/wsfbanners/850dc729-a955-406c-8d71-2a6a3b8c2702.webp?w=1920&q=80' },
        { id: 12, category: "Herbal Oils", image: 'https://media.bighaat.com/wsfbanners/9180c473-bc2c-4d30-9823-e12ee56419d8.webp?w=1920&q=80' },
        { id: 13, category: "Essential Oils", image: 'https://media.bighaat.com/wsfbanners/d1e39f37-e3c4-4242-bdfb-14855ff6edd6.webp?w=1920&q=80' }
    ];

    return (
        <div className='pageTopSpacebg-white sectionShadow4GrayBg mt-1 p-8'>
            <div className='max-w-6xl mx-auto'>
                <h2 className='text-2xl font-normal text-black text-center pb-2.5 border-b border-gray-200'>Categories</h2>
                <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5 mt-5 justify-center'>
                    {items.map(item => (
                        <div key={item.id} className='flex flex-col items-center text-center'>
                            <div className='overflow-hidden transition duration-300 ease-in-out flex flex-col items-center'>
                                <Link to={`/${slugify(item.category)}`}>
                                    <img src={item.image} alt={item.category} className='rounded-full w-35 h-35 object-cover' />
                                    <h4 className='text-sm font-medium text-black mt-2'>{item.category}</h4>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default C;
