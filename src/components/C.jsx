import React from 'react';
import { Link } from "react-router-dom";

const C = () => {
    const items = [
        { id: 1, category:"Food & Nutrition", image: 'https://www.shaakhiherbals.in/upload/Piles%20Care%2030%20Cap.IMG-20240331-WA0006.jpg' },
        { id: 2,category:"Health & Wellness", image: 'https://media.bighaat.com/wsfbanners/767fddb7-201c-423f-bd22-98f582bc86b5.webp?w=1920&q=80' },
        { id: 3,category:"", image: 'https://media.bighaat.com/wsfbanners/fcade91c-c775-43bd-9aca-593d83ef7e7e.webp?w=1920&q=80' },
        { id: 4,category:"", image: 'https://media.bighaat.com/wsfbanners/f1c6caaa-847e-41e9-b8ff-2fe16538a1f3.webp?w=1920&q=80' },
        { id: 5,category:"", image: 'https://media.bighaat.com/wsfbanners/12af989a-3a08-4269-a15b-b77c7366d535.webp?w=1920&q=80' },
        { id: 6,category:"", image: 'https://media.bighaat.com/wsfbanners/8c335da7-3fe0-4d68-9c68-896cd1020039.webp?w=1920&q=80' },
        { id: 7,category:"", image: 'https://media.bighaat.com/wsfbanners/4d35911a-e808-499a-97c0-b7231524d015.webp?w=1920&q=80' },
        { id: 8,category:"", image: 'https://media.bighaat.com/wsfbanners/c4ffb4b8-4a6a-4eb1-aa06-27de961aafee.webp?w=1920&q=80' },
        { id: 9,category:"", image: 'https://media.bighaat.com/wsfbanners/612b0084-90c6-4cf3-998d-5cda9afcd227.webp?w=1920&q=80' },
        { id: 10,category:"",image: 'https://media.bighaat.com/wsfbanners/850dc729-a955-406c-8d71-2a6a3b8c2702.webp?w=1920&q=80' },
        { id: 10,category:"",image: 'https://media.bighaat.com/wsfbanners/850dc729-a955-406c-8d71-2a6a3b8c2702.webp?w=1920&q=80' },
        { id: 11,category:"",image: 'https://media.bighaat.com/wsfbanners/9180c473-bc2c-4d30-9823-e12ee56419d8.webp?w=1920&q=80' },
        { id: 12,category:"",image: 'https://media.bighaat.com/wsfbanners/d1e39f37-e3c4-4242-bdfb-14855ff6edd6.webp?w=1920&q=80' }
       
    ];
  
    return (
        <div className='pageTopSpacebg-white sectionShadow4GrayBg mt-1 p-8'>
            <div className='max-w-6xl mx-auto'>
                <h2 className='text-2xl font-normal text-black text-center pb-2.5 border-b border-gray-200'>Categories</h2>
                 
                <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5 mt-5 justify-center'>
                
                    {items.map(item => (
                        <div
                            key={item.id} 
                            href="#" 
                            className='flex flex-col items-center text-center'
                        >
                            <div className='overflow-hidden transition duration-300 ease-in-out flex flex-col items-center'>
                               <Link to="/Bumperdeals"> <img src={item.image} alt="Category" className='rounded-full w-35 h-35 object-cover' />
                                <h4 className='text-sm font-medium text-black mt-2'>{item.category}</h4>
                                </Link>
                            </div>
                        </div>
                    ))}
                 </div>
               
               
                
            </div>
        </div>
    );
}

export default C;
