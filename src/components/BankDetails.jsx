import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaRegCopy } from "react-icons/fa";

const BankDetails = () => {
  const [showQR, setShowQR] = useState(false);
  const accountDetails = {
    accountHolder: "Herbal Medic Nature Leaves Pvt Ltd",
    accountNumber: "10136681901",
    bankName: "IDFC Bank",
    ifscCode: "IDFB0012345",
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 p-6">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative bg-white/10 backdrop-blur-lg p-8 rounded-xl shadow-2xl w-full max-w-md text-center border border-gray-600"
      >
        <h1 className="text-3xl font-bold text-white mb-6 drop-shadow-lg">💳 Bank Details</h1>

        <div className="space-y-4 text-white text-lg">
          <div className="flex justify-between items-center">
            <span>Account Holder:</span> 
            <span className="font-semibold">{accountDetails.accountHolder}</span>
          </div>
          <div className="flex justify-between items-center">
            <span>A/C No:</span> 
            <span className="font-semibold flex items-center">
              {accountDetails.accountNumber} 
              <FaRegCopy 
                className="ml-2 cursor-pointer hover:text-green-400 transition" 
                onClick={() => copyToClipboard(accountDetails.accountNumber)}
              />
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span>Bank Name:</span> 
            <span className="font-semibold">{accountDetails.bankName}</span>
          </div>
          <div className="flex justify-between items-center">
            <span>IFSC Code:</span> 
            <span className="font-semibold flex items-center">
              {accountDetails.ifscCode} 
              <FaRegCopy 
                className="ml-2 cursor-pointer hover:text-green-400 transition" 
                onClick={() => copyToClipboard(accountDetails.ifscCode)}
              />
            </span>
          </div>
        </div>

        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="mt-6 bg-green-500 px-6 py-2 text-white font-semibold rounded-lg shadow-lg hover:bg-green-600 transition"
          onClick={() => setShowQR(!showQR)}
        >
          {showQR ? "Hide QR Code" : "Show QR Code"}
        </motion.button>

        {showQR && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-6 p-4 bg-white rounded-lg shadow-md"
          >
            <img src="https://www.shaakhiherbals.in/market/images1/qr.jpeg" alt="QR Code" className="w-40 mx-auto" />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default BankDetails;
