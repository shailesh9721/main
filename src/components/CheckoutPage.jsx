import React, { useState } from 'react';

const CheckoutPage = ({ cart, setCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isChecked, setIsChecked] = useState(false);
 
  
  const productPrice = 999;
  const originalPrice = 1549;
  const discount = originalPrice - productPrice;
  const earnCoins = 47;
  const gst = 152;
  const totalAmount = productPrice + gst;
  
  const recommendedProducts = [
    { id: 1, name: 'Dia food Green Tea', price: 299, originalPrice: 399, discount: '25%', quantity: '450', image: '/api/placeholder/80/80' },
    { id: 2, name: 'Ashwagandha Gold Capsules', price: 399, originalPrice: 599, discount: '33%', quantity: '60 Caps', image: '/api/placeholder/80/80' },
    { id: 3, name: 'Dia free Juice', price: 299, originalPrice: 399, discount: '25%', quantity: '450', image: '/api/placeholder/80/80' },
  ];

  return (
    <div className="max-w-6xl mx-auto p-4 font-sans">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Section */}
        <div className="w-full lg:w-1/2">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold">Contact Details</h2>
              <div className="text-sm">
                Already have an account? 
                <span className="text-orange-600 font-bold ml-1">LOGIN</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
              <input type="text" placeholder="Phone No." className="border border-gray-200 rounded p-2 w-full" />
              <input type="email" placeholder="Email Address" className="border border-gray-200 rounded p-2 w-full" />
            </div>
            
            <input type="text" placeholder="Full Name" className="border border-gray-200 rounded p-2 w-full mb-4" />
          </div>
          
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-4">Delivery Address</h2>
            <input type="text" placeholder="Address (House No., Building, Street, Area)" className="border border-gray-200 rounded p-2 w-full mb-3" />
            
            <div className="grid grid-cols-3 gap-3 mb-4">
              <input type="text" placeholder="Pincode" className="border border-gray-200 rounded p-2" />
              <input type="text" placeholder="City" className="border border-gray-200 rounded p-2" />
              <input type="text" placeholder="State" className="border border-gray-200 rounded p-2" />
            </div>
            
            <div className="flex items-center mb-2">
              <input 
                type="checkbox" 
                id="sameAddress" 
                checked={isChecked}
                onChange={() => setIsChecked(!isChecked)}
                className="mr-2" 
              />
              <label htmlFor="sameAddress" className="text-sm">My billing address is the same as delivery address</label>
            </div>
            
            <div className="text-sm text-gray-600">
              Get shipping updates on WhatsApp/RCS/SMS & assistance through on-call free consultation.
            </div>
          </div>
          
          <div className="mb-6">
            <h2 className="text-lg font-bold mb-4">Choose Payment Method</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              <button 
                className={`border border-gray-200 rounded p-2 flex flex-col items-center justify-center h-16 ${paymentMethod === 'upi' ? 'border-green-500 bg-green-50' : ''}`}
                onClick={() => setPaymentMethod('upi')}
              >
                <span className="text-sm font-bold">UPI</span>
              </button>
              <button 
                className={`border border-gray-200 rounded p-2 flex flex-col items-center justify-center h-16 ${paymentMethod === 'card' ? 'border-green-500 bg-green-50' : ''}`}
                onClick={() => setPaymentMethod('card')}
              >
                <span className="text-xs">Credit/Debit</span>
                <span className="text-xs">Card</span>
              </button>
              <button 
                className={`border border-gray-200 rounded p-2 flex flex-col items-center justify-center h-16 ${paymentMethod === 'netbanking' ? 'border-green-500 bg-green-50' : ''}`}
                onClick={() => setPaymentMethod('netbanking')}
              >
                <span className="text-xs">NetBanking</span>
              </button>
              <button 
                className={`border border-gray-200 rounded p-2 flex flex-col items-center justify-center h-16 ${paymentMethod === 'wallet' ? 'border-green-500 bg-green-50' : ''}`}
                onClick={() => setPaymentMethod('wallet')}
              >
                <span className="text-xs">Mobile Wallet</span>
              </button>
              <button 
                className={`border border-gray-200 rounded p-2 flex flex-col items-center justify-center h-16 ${paymentMethod === 'cod' ? 'border-green-500 bg-green-50' : ''}`}
                onClick={() => setPaymentMethod('cod')}
              >
                <span className="text-xs">Cash On</span>
                <span className="text-xs">Delivery</span>
              </button>
            </div>
          </div>
          
          {paymentMethod === 'upi' && (
            <div className="mb-6">
              <p className="text-sm mb-2">Pay using UPI ID</p>
              <input type="text" placeholder="Enter your UPI ID" className="border border-gray-200 rounded p-2 w-full" />
            </div>
          )}
          
          <button className="bg-gray-600 text-white w-full py-3 rounded mb-6">
            Please fill your delivery details to proceed
          </button>
          
          <div className="flex flex-col items-center mb-6">
            <div className="text-xs font-bold text-center mb-2">100% SECURE PAYMENTS</div>
            <div className="flex justify-center gap-4">
              <div className="w-12 h-6 bg-gray-100"></div>
              <div className="w-12 h-6 bg-gray-100"></div>
              <div className="w-12 h-6 bg-gray-100"></div>
              <div className="w-12 h-6 bg-gray-100"></div>
            </div>
            
            <div className="grid grid-cols-4 gap-4 mt-4 text-xs text-center">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-gray-100 rounded-full mb-1"></div>
                <span>Free Shipping<br />above 699</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-gray-100 rounded-full mb-1"></div>
                <span>Hassle-free<br />returns</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-gray-100 rounded-full mb-1"></div>
                <span>All natural<br />products</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-gray-100 rounded-full mb-1"></div>
                <span>Trusted by 50L+<br />users</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Section */}
        <div className="w-full lg:w-1/2">
          <div className=" border-b-gray-200 pb-4 mb-4">
            <h2 className="text-lg font-bold mb-4">Order Summary</h2>
            {cart.map((item, index) => (
              <div key={item.id || index} className="flex border border-gray-200 rounded-md p-2 mb-2">
                <div className="mr-4">
                  <img src={item.image} alt={item.name} className="w-12 h-12" />
                </div>
                <div className="flex-grow">
                  <div className="font-medium">{item.name}</div>
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-bold">₹{item.price}</span>
                      <span className="text-gray-500 line-through text-xs ml-2">₹{item.afterdiscount}</span>
                    </div>
                    <div className="flex items-center border border-gray-200 rounded">
                      <button 
                        className="px-2 py-1" 
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      >
                        -
                      </button>
                      <span className="px-2">{quantity}</span>
                      <button 
                        className="px-2 py-1" 
                        onClick={() => setQuantity(quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {/* <div className="mb-4">
              <span className="text-sm">Earn </span>
              <span className="font-bold">47</span>
              <span className="text-sm"> Kapiva Coins</span>
            </div> */}
            
            {/* <div className="text-xs text-orange-600 mb-4">
              Redeem 1 in the app | Coin = Discount!
            </div> */}
          </div>
          
          <div className="border border-b-gray-200 pb-4 mb-4 border-x-0 border-t-0">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold">Coupons</h3>
              <span className="text-xs text-gray-500">(Save additional 5% with code)</span>
            </div>
            
            <div className="flex mb-4">
              <input type="text" placeholder="Enter coupon code" className="border border-gray-200 rounded-l p-2 flex-grow" />
              <button className="bg-green-500 text-white px-4 py-2 rounded-r">APPLY</button>
            </div>
            
            <div className="bg-gray-100 rounded-md p-2 flex justify-between items-center">
              <div className="flex items-center">
                <div className="bg-green-500 text-white text-xs p-1 rounded mr-2">
                  5% OFF
                </div>
                <div className="text-xs">
                  KAPIVA5 for 5% off
                </div>
              </div>
              <div className="text-xs text-orange-600">
                Buy more, save more
              </div>
            </div>
            
            <div className="text-xs text-center text-orange-600 mt-1">
              TAP TO APPLY
            </div>
          </div>
          
          <div className="border border-gray-200 pb-4 mb-4 text-gray-600">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold">Price Summary</h3>
              <span className="text-gray-400">▼</span>
            </div>
            
            <div className="text-sm">
              <div className="flex justify-between mb-1">
                <span>Total MRP</span>
                <span>₹{originalPrice}.00</span>
              </div>
              <div className="flex justify-between mb-1">
                <span>Discount on MRP</span>
                <span>-₹{discount}.00</span>
              </div>
              <div className="flex justify-between mb-1">
                <span>Coupon Discount</span>
                <span>₹0.00</span>
              </div>
              <div className="flex justify-between mb-1">
                <span>Other Discount</span>
                <span>₹49.95</span>
              </div>
              <div className="flex justify-between mb-1">
                <span>Shipping (Free Above ₹699)</span>
                <span>₹0.00</span>
              </div>
              <div className="flex justify-between mb-1">
                <span>GST (Included)</span>
                <span>₹{gst}.00</span>
              </div>
            </div>
          </div>
          
          <div className="flex justify-between items-center mb-4">
            <span className="font-bold">Grand Total:</span>
            <span className="font-bold">₹{totalAmount}.05</span>
          </div>
          
          <div className="bg-gray-100 rounded-md p-2 mb-6 flex items-center">
            <div className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center mr-2">✓</div>
            <span className="text-sm">You save <span className="font-bold">₹99.95</span> on this order</span>
          </div>
          
          <div className="mb-6">
            <h3 className="font-bold mb-2">Personalized products at lowest prices Limited time!</h3>
            <p className="text-xs text-gray-600 mb-4">Recommended for you to enhance results</p>
            
            <div className="grid grid-cols-3 gap-2">
              {recommendedProducts.map(product => (
                <div key={product.id} className="border border-gray-200 rounded-md p-2">
                  <div className="relative mb-2">
                    <img src={product.image} alt={product.name} className="w-full h-24 object-contain" />
                    <div className="absolute top-0 right-0 bg-green-500 text-white text-xs p-1 rounded">
                      {product.discount} OFF
                    </div>
                  </div>
                  <div className="text-xs mb-1">{product.name} - {product.quantity}</div>
                  <div className="flex justify-between items-center">
                    <div className="font-bold">₹{product.price}</div>
                    <button className="bg-gray-800 text-white text-xs px-3 py-1 rounded">ADD</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;