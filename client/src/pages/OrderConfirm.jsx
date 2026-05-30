import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';

const OrderConfirm = () => {
  const location = useLocation();
  const order = location.state?.order;

  // If no order in state, redirect to Home
  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="max-w-[700px] mx-auto px-5 py-16 text-center bg-[#f5f6f8] min-h-[70vh] flex flex-col justify-center items-center">
      <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-lg border border-gray-100 w-full space-y-6">
        
        {/* Animated Checkmark */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green/10 text-green mb-2 animate-bounce">
          <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <div>
          <h1 className="text-3xl font-extrabold font-syne text-gray-800">
            Order Confirmed!
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            Thank you for your purchase. Your order has been placed successfully and is being processed.
          </p>
        </div>

        {/* Order Info Card */}
        <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 text-left space-y-4">
          <div className="flex justify-between border-b border-gray-200/60 pb-3 flex-wrap gap-2 text-sm font-semibold">
            <span className="text-gray-400">Order ID:</span>
            <span className="font-mono text-gray-800 select-all">{order._id}</span>
          </div>

          <div className="space-y-2.5 text-xs font-semibold text-gray-500">
            <div className="flex justify-between">
              <span>Total Price:</span>
              <span className="text-blue text-sm font-bold">${order.total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Payment Mode:</span>
              <span className="text-gray-800 font-bold">Cash on Delivery</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Status:</span>
              <span className="text-yellow-600 bg-yellow-50 border border-yellow-200 px-2 py-0.5 rounded capitalize">{order.status}</span>
            </div>
          </div>

          <div className="border-t border-gray-200/60 pt-3 text-xs font-semibold text-gray-500">
            <div className="font-bold text-gray-700 mb-1.5">Shipping Address:</div>
            <p className="text-gray-500 leading-relaxed">
              <span className="font-bold text-gray-800 block mb-0.5">{order.shippingAddress.fullName}</span>
              {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.postalCode}, {order.shippingAddress.country}
              {order.shippingAddress.phone && <span className="block mt-1">📞 {order.shippingAddress.phone}</span>}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            to="/profile"
            className="flex-1 bg-blue hover:bg-blue-dark text-white font-bold py-3 px-5 rounded-lg text-sm shadow-md transition-colors text-center"
          >
            Track Order Details
          </Link>
          <Link
            to="/products"
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-5 rounded-lg text-sm transition-colors text-center border border-gray-200"
          >
            Continue Shopping
          </Link>
        </div>

      </div>
    </div>
  );
};

export default OrderConfirm;
