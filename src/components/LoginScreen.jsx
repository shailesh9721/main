import React, { useState } from 'react';

const LoginScreen = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const validateMobileNumber = (number) => {
    // Basic validation - checking if it's a valid number format
    // This regex matches 10-digit numbers (can be customized for different country formats)
    const regex = /^[0-9]{10}$/;
    return regex.test(number);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    
    // Validate mobile number
    if (!mobileNumber.trim()) {
      setError('Please enter a mobile number');
      return;
    }
    
    if (!validateMobileNumber(mobileNumber)) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    
    // Simulating OTP sending
    setIsSubmitting(true);
    
    // Mock API call
    setTimeout(() => {
      console.log(`OTP sent successfully to ${mobileNumber}`);
      setIsSubmitting(false);
      setSuccess(true);
      // You could redirect to OTP verification page here
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Main content area */}
      <div className="flex-1 flex items-center justify-center">
        <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">
          <h1 className="text-2xl font-semibold text-center text-gray-800 mb-6">Login</h1>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <input
                type="tel"
                placeholder="Enter mobile number"
                className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 ${
                  error ? 'border-red-500' : 'border-gray-300'
                }`}
                value={mobileNumber}
                onChange={(e) => {
                  const input = e.target.value;
                  // Allow only numbers
                  if (/^\d*$/.test(input) || input === '') {
                    setMobileNumber(input);
                    if (error) setError('');
                  }
                }}
                maxLength={10}
                disabled={isSubmitting}
              />
              {error && <p className="mt-1 text-red-500 text-sm">{error}</p>}
            </div>
            
            <button
              type="submit"
              className={`w-full font-medium py-3 px-4 rounded-md transition duration-200 ${
                isSubmitting 
                  ? 'bg-green-400 cursor-not-allowed' 
                  : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send OTP'}
            </button>
            
            {success && (
              <div className="mt-4 p-3 bg-green-100 border border-green-200 text-green-700 rounded-md text-sm">
                OTP sent successfully! Check your mobile phone.
              </div>
            )}
          </form>
        </div>
      </div>
      
      {/* Grass decoration at the bottom */}
      <div className="h-16 bg-lime-100 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0">
          {/* First row of grass */}
          <div className="flex justify-between px-2">
            {[...Array(8)].map((_, i) => (
              <div key={`large-grass-${i}`} className="w-16 h-12 bg-green-700 rounded-t-full"></div>
            ))}
          </div>
          
          {/* Second row of smaller grass */}
          <div className="flex justify-around -mt-6 px-4">
            {[...Array(7)].map((_, i) => (
              <div key={`small-grass-${i}`} className="w-10 h-8 bg-green-600 rounded-t-full"></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;