import React, { useState } from 'react';

const ShoppingCart = ({ cart, setCart }) => {
  const [items, setItems] = useState([]);
  
  const [orderNotes, setOrderNotes] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  
  const handleRemoveItem = (itemId) => {
    setItems(items.filter(item => item.id !== itemId));
  };
  
  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setItems(items.map(item => 
      item.id === itemId ? { ...item, quantity: newQuantity } : item
    ));
  };
  
  const calculateSubtotal = () => {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };
  
  return (
    <div className="bg-white shadow-lg max-w-md mx-auto rounded-md">
      <div className="flex justify-between items-center p-4 border-b">
        <div className="flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <h2 className="text-lg font-semibold">Cart ({items.length} Items)</h2>
        </div>
        <button className="text-gray-500 hover:text-gray-700">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <div className="p-4">
        {cart.map(item => (
          <div key={item.id} className="flex border-b pb-4 mb-4">
            <div className="flex-shrink-0 w-16 h-16 border rounded overflow-hidden">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="ml-4 flex-grow">
              <h3 className="font-semibold text-gray-800">{item.name}</h3>
              <p className="text-gray-600 text-sm">{item.brand}</p>
              <div className="mt-1">
                <span className="text-sm">Size {item.size}</span>
              </div>
              <div className="flex items-center mt-1">
                <span className="font-semibold mr-2">Price ₹ {item.price}</span>
                <span className="line-through text-gray-500 text-sm">₹{item.originalPrice}</span>
              </div>
            </div>
            
            <div className="flex flex-col items-end space-y-2">
              <div className="flex items-center">
                <button 
                  className="text-gray-500 hover:text-red-500"
                  onClick={() => handleRemoveItem(item.id)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
                
                <div className="flex items-center ml-4 border rounded-md">
                  <button 
                    className="px-2 py-1 text-green-600 hover:bg-gray-100"
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className="w-8 text-center bg-green-600 text-white py-1">{item.quantity}</span>
                  <button 
                    className="px-2 py-1 text-green-600 hover:bg-gray-100"
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                
                <button className="ml-2 px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded text-sm">
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="px-4 pb-4">
        <div className="flex items-center text-gray-700">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span>Add order notes</span>
          <button className="ml-auto text-orange-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
        </div>
      </div>
      
      <div className="border-t border-b py-4 px-4">
        <div className="flex justify-between">
          <span className="text-gray-700">Sub Total</span>
          <span className="font-semibold">₹{calculateSubtotal().toFixed(2)}</span>
        </div>
      </div>
      
      <div className="p-4 bg-gray-100">
        <div className="flex items-center mb-4">
          <div className="flex items-center h-5">
            <input
              id="terms"
              type="checkbox"
              className="h-4 w-4 text-green-600 border-gray-300 rounded"
              checked={acceptTerms}
              onChange={() => setAcceptTerms(!acceptTerms)}
            />
          </div>
          <div className="ml-2 text-sm">
            <label htmlFor="terms" className="font-medium text-gray-700">
              I accept the 
              <span className="text-orange-500 ml-1 cursor-pointer">terms and conditions</span>
            </label>
          </div>
        </div>
        
        <div className="text-sm text-gray-600 mb-4">
          By clicking on proceed, I agree to BigHaat's 
          <span className="text-orange-500 ml-1 cursor-pointer">return & refund policies</span> and 
          <span className="text-orange-500 ml-1 cursor-pointer">privacy policy</span>
        </div>
        
        <button 
          className={`w-full py-3 rounded-md text-white text-center font-medium ${
            acceptTerms ? 'bg-green-600 hover:bg-green-700' : 'bg-green-600 opacity-70 cursor-not-allowed'
          }`}
          disabled={!acceptTerms}
        >
          Proceed
        </button>
        
        <p className="text-sm text-gray-600 mt-4 text-center">
          Shipping, taxes and discount codes calculated at checkout.
        </p>
      </div>
    </div>
  );
};

export default ShoppingCart;