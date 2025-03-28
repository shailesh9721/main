import React from "react";
import { HiPercentBadge } from "react-icons/hi2";
import { IoMdClose } from "react-icons/io";

const DropdounPage = () => {
  return (
    
    <div className="flex min-h-full items-center justify-center p-4 text-center bg-opacity-50">
     
      <div className="w-full max-w-md transform overflow-hidden rounded-3xl bg-white p-5 align-middle shadow-xl transition-all">
      <div className="flex items-start justify-end w-full mb-5">
  <p className="w-6 h-6 text-gray-300"><IoMdClose /></p>
</div>
        <div className="flex items-start justify-start mb-5">
          <img
            src="https://cdn.shopify.com/s/files/1/0722/2059/files/bayer-nativo-fungicide-file-9643.webp?v=1737473429&width=384"
            alt=""
            className="border border-gray-300 rounded-lg p-2 w-[120px] h-[120px]"
          />
          <div className="flex flex-col pl-2.5">
            <p className="text-sm font-bold text-black text-left">
              Nativo fungicide
            </p>
            <p className="text-sm font-normal text-disableText text-left mt-1">
              Bayer
            </p>
          </div>
        </div>
        <p className="text-sm font-bold text-black text-left mb-2.5">
          choose a size
        </p>

        <div className="border-b border-gray-200 py-2 flex items-center justify-between">
          <div className="w-8/12 pr-3">
            <p className="text-sm font-bold text-black text-left ">10g</p>
            <div className="flex items-center mt-1.5">
              <p className="text-sm font-bold text-black text-left ">110</p>
              <p className="text-sm font-normal text-disable Text line-through ms-2 text-gray-500">
                180
              </p>
              <p className="bg-[#fa9527] rounded-md text-xs font-normal text-white ml-2.5 px-1.5 py-1"> 
                39%OFF</p>
            </div>
            <div className="flex items-center">
              <HiPercentBadge className="text-green-500" />
              <p className="text-xs font-normal text-green-500  ms-1.5">
                save ₹70
              </p>
            </div>
          </div>
          <button className="bg-[#fa9527]  hover:bg-opacity-90 hover:border hover:border-opacity-90 text-sm font-medium text-white text-center rounded-md py-2.5 px-3 md:w-1/4 w-full">
  Add to cart
</button>
        </div>
        <div className="border-b border-gray-200 py-2 flex items-center justify-between">
          <div className="w-8/12 pr-3">
            <p className="text-sm font-bold text-black text-left ">10g</p>
            <div className="flex items-center mt-1.5">
              <p className="text-sm font-bold text-black text-left ">110</p>
              <p className="text-sm font-normal text-disable Text line-through ms-2 text-gray-500">
                180
              </p>
              <p className="bg-[#fa9527] rounded-md text-xs font-normal text-white ml-2.5 px-1.5 py-1"> 
                39%OFF</p>
            </div>
            <div className="flex items-center">
              <HiPercentBadge className="text-green-500" />
              <p className="text-xs font-normal text-green-500  ms-1.5">
                save ₹70
              </p>
            </div>
          </div>
          <button className="bg-[#fa9527]  hover:bg-opacity-90 hover:border hover:border-opacity-90 text-sm font-medium text-white text-center rounded-md py-2.5 px-3 md:w-1/4 w-full">
  Add to cart
</button>
        </div>
        <div className="border-b border-gray-200 py-2 flex items-center justify-between">
          <div className="w-8/12 pr-3">
            <p className="text-sm font-bold text-black text-left ">10g</p>
            <div className="flex items-center mt-1.5">
              <p className="text-sm font-bold text-black text-left ">110</p>
              <p className="text-sm font-normal text-disable Text line-through ms-2 text-gray-500">
                180
              </p>
              <p className="bg-[#fa9527] rounded-md text-xs font-normal text-white ml-2.5 px-1.5 py-1"> 
                39%OFF</p>
            </div>
            <div className="flex items-center">
              <HiPercentBadge className="text-green-500" />
              <p className="text-xs font-normal text-green-500  ms-1.5">
                save ₹70
              </p>
            </div>
          </div>
          <button className="bg-[#fa9527]  hover:bg-opacity-90 hover:border hover:border-opacity-90 text-sm font-medium text-white text-center rounded-md py-2.5 px-3 md:w-1/4 w-full">
  Add to cart
</button>
        </div>
        <div className="border-b border-gray-200 py-2 flex items-center justify-between">
          <div className="w-8/12 pr-3">
            <p className="text-sm font-bold text-black text-left ">10g</p>
            <div className="flex items-center mt-1.5">
              <p className="text-sm font-bold text-black text-left ">110</p>
              <p className="text-sm font-normal text-disable Text line-through ms-2 text-gray-500">
                180
              </p>
              <p className="bg-[#fa9527] rounded-md text-xs font-normal text-white ml-2.5 px-1.5 py-1"> 
                39%OFF</p>
            </div>
            <div className="flex items-center">
              <HiPercentBadge className="text-green-500" />
              <p className="text-xs font-normal text-green-500  ms-1.5">
                save ₹70
              </p>
            </div>
          </div>
          <button className="bg-[#fa9527]  hover:bg-opacity-90 hover:border hover:border-opacity-90 text-sm font-medium text-white text-center rounded-md py-2.5 px-3 md:w-1/4 w-full">
  Add to cart
</button>
        </div>
      </div>
    </div>
  );
};

export default DropdounPage;
