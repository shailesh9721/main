import React, { useState } from "react";
import { RiDeleteBin6Line } from "react-icons/ri";

const Wishlist = ({ addToCart, likedItems, setLikedItems }) => {
  const [selectedItems, setSelectedItems] = useState([]);

  

  const removeItem = (id) => {
    setLikedItems((prev) => prev.filter((item) => item.id !== id));
    setSelectedItems((prev) => prev.filter((item) => item !== id));
  };

 
  return (
    <div className="container mx-auto p-4">
      {/* Header */}
      <div className="flex items-center justify-center mb-4">
        <span className="text-3xl font-semibold">My Wishlist</span>
      </div>

      {/* Wishlist Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2"></th>
              <th className="px-4 py-2 text-left">Product Name</th>
              <th className="px-4 py-2 text-left">Unit Price</th>
              <th className="px-4 py-2 text-left">Quantity</th>
              <th className="px-4 py-2 text-left"></th>
            </tr>
          </thead>
          <tbody>
            {likedItems
              .filter((item) => item && item.id) // 🔥 Empty products removed
              .map((item) => (
                <tr key={item.id} className="border-b border-gray-200">
                  <td className="px-4 py-2">
                    {/* <input
                      type="checkbox"
                      checked={selectedItems.includes(item.id)}
                      onChange={() => handleCheckboxChange(item.id)}
                    /> */}
                    <button  
                    onClick={() => removeItem(item.id)} >
                      <RiDeleteBin6Line className="h-5 w-5 text-[rgb(250,149,39)]" />
                    </button>
                  </td>
                  <td className="px-4 py-2 flex items-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="mr-2 w-30 h-30 object-cover"
                    />
                    <span>{item.name}</span>
                  </td>
                  <td className="px-4 py-2">₹{item.price}</td>
                  <td className="px-4 py-2">
                    <input
                      type="number"
                      value={item.quantity}
                      min="1"
                      className="w-16 border border-gray-300 rounded-md text-center"
                      onChange={(e) =>
                        setLikedItems((prev) =>
                          prev.map((i) =>
                            i.id === item.id
                              ? { ...i, quantity: Number(e.target.value) }
                              : i
                          )
                        )
                      }
                    />
                  </td>
                  <td className="px-4 py-2">
                    <button
                      className="bg-green-500 text-white rounded-full px-4 py-2"
                      onClick={() => addToCart(item)}
                    >
                      Add to Cart
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Wishlist;
