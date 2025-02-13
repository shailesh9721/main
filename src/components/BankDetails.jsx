import React from "react";

const BankDetails = () => {
  // State to toggle the visibility of the QR code section
 

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg text-center">
        {/* Bank Details Header */}
        <h1 className="text-3xl font-bold mb-6">Bank Details</h1>
         {/* QR Code Section with clickable heading */}
         <div>
          <h2 
           
            className="text-2xl font-semibold text-blue-500 cursor-pointer mb-4"
          >
            QR CODE
          </h2>

          {/* Show QR code if clicked */}
          <div className="mb-6">
              <img src="https://en.wikipedia.org/wiki/QR_code#/media/File:QR_code_for_mobile_English_Wikipedia.svg" alt="" />
            </div>
        </div>

        {/* Bank Details Box */}
        <div className="space-y-4 mb-6">
          <div className="text-xl font-semibold">Account Holder: Shaakhi Herble Pvt Ltd</div>
          <div className="text-lg">A/C No: 10136681901</div>
          <div className="text-lg">Bank Name: IDFC Bank</div>
          <div className="text-lg">IFSC Code: IDFB0012345</div>
        </div>

        

        {/* Footer (optional) */}
        <div className="mt-4 text-sm text-gray-500">
          <p>Your secure banking details. For inquiries, please contact us.</p>
        </div>
      </div>
    </div>
  );
};

export default BankDetails;
