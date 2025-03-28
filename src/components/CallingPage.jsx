import React from 'react';
import { Link } from "react-router-dom";

const CallingPage = () => {
  return (
    <div className='bg-[#254e40]  text-white h-7 flex items-center justify-center md:justify-end px-4 gap-4 text-xs md:text-sm'>

      <Link to="/CareersPage" className="hover:text-green-400 transition">Careers</Link>
      <span className='text-green-500'>|</span>
      <Link to="/ContactPage" className="hover:text-green-400 transition">Contact</Link>
      <span className='text-green-500'>|</span>

      <Link to="/About" className="hover:text-green-400 transition">About</Link>
      <span className='text-green-500'>|</span>

      <Link to="/call">
        <div className='bg-[#fa9527] px-3 py-0.5 rounded-md text-white font-medium hover:bg-orange-500 transition'>
          +1800-558384
        </div>
      </Link>

    </div>
  );
}

export default CallingPage;
