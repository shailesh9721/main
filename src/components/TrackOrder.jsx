// TrackOrder.js
import React, { useState, useEffect } from "react";
import { FaPhoneAlt, FaTimesCircle, FaMapMarkerAlt } from "react-icons/fa";

const TrackOrder = () => {
  const [orderStatus, setOrderStatus] = useState("Processing");
  const [trackingNumber, setTrackingNumber] = useState("123456789");
  const estimatedDelivery = "15th Feb 2025";
  const [timeLeft, setTimeLeft] = useState(3600);
  const [customerNote, setCustomerNote] = useState("");
  const [orderCanceled, setOrderCanceled] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const statusSteps = ["Processing", "Shipped", "Out for Delivery", "Delivered"];
  const currentStep = statusSteps.indexOf(orderStatus);

  const deliveryAgent = {
    name: "Rahul Sharma",
    contact: "+91 98765 43210",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  };

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft((prev) => Math.max(prev - 1, 0)), 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft]);

  useEffect(() => {
    if (currentStep < statusSteps.length - 1) {
      const statusTimer = setTimeout(() => {
        setOrderStatus(statusSteps[currentStep + 1]);
      }, 8000);
      return () => clearTimeout(statusTimer);
    }
  }, [orderStatus]);

  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min} min ${sec} sec`;
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-xl font-bold mb-4 text-center">Track Your Order</h2>
      {orderCanceled ? (
        <p className="text-red-500 text-center font-bold">Your order has been canceled.</p>
      ) : (
        <>
          <p className="text-gray-600 text-center">Tracking Number: {trackingNumber}</p>
          <p className="text-gray-600 text-center">Estimated Delivery: {estimatedDelivery}</p>
          <p className="text-red-500 text-center">Time Left: {formatTime(timeLeft)}</p>

          <div className="mt-6 flex flex-col space-y-4">
            {statusSteps.map((step, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg text-center font-semibold transition-all duration-500 ease-in-out ${
                  index <= currentStep ? "bg-green-500 text-white" : "bg-gray-200"
                }`}
              >
                {step}
              </div>
            ))}
          </div>

          {orderStatus !== "Delivered" && (
            <button
              className="mt-6 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
              onClick={() => setOrderStatus(statusSteps[currentStep + 1] || "Delivered")}
            >
              Update Status
            </button>
          )}

          {orderStatus !== "Delivered" && (
            <button
              className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg flex items-center justify-center hover:bg-red-600"
              onClick={() => setShowCancelConfirm(true)}
            >
              <FaTimesCircle className="mr-2" /> Cancel Order
            </button>
          )}

          {showCancelConfirm && (
            <div className="mt-4 p-4 bg-red-100 rounded-lg">
              <p className="text-red-600 font-bold text-center">Are you sure you want to cancel this order?</p>
              <div className="flex justify-between mt-2">
                <button className="bg-gray-300 px-4 py-2 rounded-lg" onClick={() => setShowCancelConfirm(false)}>No</button>
                <button className="bg-red-500 text-white px-4 py-2 rounded-lg" onClick={() => setOrderCanceled(true)}>Yes</button>
              </div>
            </div>
          )}

          <div className="mt-6 p-4 bg-gray-100 rounded-lg flex items-center">
            <img
              src={deliveryAgent.image}
              alt="Delivery Agent"
              className="w-12 h-12 rounded-full mr-4"
            />
            <div>
              <p className="font-bold">{deliveryAgent.name}</p>
              <p className="text-gray-600 flex items-center">
                <FaPhoneAlt className="mr-2" /> {deliveryAgent.contact}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center bg-gray-100 p-4 rounded-lg">
            <FaMapMarkerAlt className="text-red-500 text-xl mr-3" />
            <p className="text-gray-700">Your order is currently on the way!</p>
          </div>

          <div className="mt-4">
            <label className="block text-gray-700 font-bold mb-2">Add Delivery Instructions:</label>
            <textarea
              className="w-full p-2 border border-gray-300 rounded-md"
              placeholder="Leave a note for the delivery person..."
              value={customerNote}
              onChange={(e) => setCustomerNote(e.target.value)}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default TrackOrder;
