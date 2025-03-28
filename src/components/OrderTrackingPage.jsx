import React from 'react';

const OrderTrackingPage = () => {
    // Mock Data (Replace with actual data from your API)
    const orderData = {
        orderPlaced: "14 Jan.",
        total: "85.99 €",
        shipTo: "Emily Morgan",
        orderNumber: "#1008",
        orderStatus: "Shipped",
        estimatedDeliveryDate: "17 Jan. - 19 Jan.",
        shippingInformation: {
            address: "Ann Arbor, MI\n507 Dexter Rd\nEmily Morgan\nNew Castle County",
            courier: "USPS",
            trackingLink: "https://example.com/tracking" // Replace with a real tracking link
        },
        timeline: [
            { status: "Order Placed", date: "14 Jan.", isCompleted: true },
            { status: "Dispatched", date: "14 Jan.", isCompleted: true },
            { status: "Delivered", date: "17 Jan. - 19 Jan.", isCompleted: false }
        ]
    };

    return (
        <div className="bg-gray-100 min-h-screen py-12">
            <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">
                {/* Header */}
                <h1 className="text-2xl font-semibold text-gray-700 mb-6">Order Tracking Page</h1>

                {/* Order Summary */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div>
                        <p className="text-gray-500 text-sm">Order Placed</p>
                        <p className="font-medium">{orderData.orderPlaced}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Total</p>
                        <p className="font-medium">{orderData.total}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Ship To</p>
                        <p className="font-medium">{orderData.shipTo}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm">Order #</p>
                        <p className="font-medium">{orderData.orderNumber}</p>
                    </div>
                </div>

                {/* Order Status */}
                <div className="mb-8">
                    <h2 className="text-xl font-semibold text-green-600 mb-2">Order Status: {orderData.orderStatus}</h2>
                    <p className="text-gray-600">Estimated Delivery Date: {orderData.estimatedDeliveryDate}</p>
                </div>

                {/* Timeline */}
                <div className="flex items-center justify-between mb-8 relative">
                    {orderData.timeline.map((item, index) => (
                        <div key={index} className="text-center">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto z-10 ${item.isCompleted ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-500'}`}>
                                {item.isCompleted ? '✓' : '#'}
                            </div>
                            <p className="text-gray-500 text-sm mt-2">{item.status}</p>
                            <p className="text-gray-500 text-xs">{item.date}</p>
                        </div>
                    ))}
                    <div className="absolute top-4 left-0 w-full h-0.5 bg-gray-300">
                      <div className="bg-green-500 h-0.5" style={{width: `${(orderData.timeline.filter(t => t.isCompleted).length / orderData.timeline.length) * 100}%`}}></div>
                    </div>
                </div>

                {/* Shipping Information */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Shipping Information</h3>
                    <div className="text-gray-600 whitespace-pre-line">{orderData.shippingInformation.address}</div>
                    <p className="text-gray-600">Courier: {orderData.shippingInformation.courier}</p>
                    <a href={orderData.shippingInformation.trackingLink} className="text-blue-500 hover:underline">Track Your Order</a>
                </div>

                {/* Map (Placeholder) */}
                <div className="mt-8">
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Delivery Map</h3>
                    <div className="h-48 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400">
                        Map Placeholder (Integrate Google Maps or similar here)
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderTrackingPage;
