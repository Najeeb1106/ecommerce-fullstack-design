import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { orderAPI } from '../api/api';

const Checkout = () => {
  const { cart, subtotal, tax, shipping, total, clearCart } = useCart();
  const navigate = useNavigate();

  // Form State
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If cart is empty, redirect back to products
    if (cart.length === 0) {
      navigate('/products');
    }
  }, [cart, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName || !address || !city || !postalCode || !country) {
      setErrorMsg('Please fill in all required shipping details');
      return;
    }

    setLoading(true);

    try {
      // Prepare request data matching backend expectations
      const items = cart.map(item => ({
        product: item._id || item.id,
        qty: item.qty
      }));

      const shippingAddress = {
        fullName,
        address,
        city,
        postalCode,
        country,
        phone
      };

      const res = await orderAPI.create({ items, shippingAddress });
      if (res.data?.success) {
        const order = res.data.data;
        clearCart();
        navigate('/order-confirm', { state: { order } });
      } else {
        setErrorMsg(res.data?.message || 'Failed to place order');
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'An unexpected error occurred during checkout');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-5 py-10 bg-[#f5f6f8]">
      <h1 className="text-3xl font-bold font-syne text-gray-800 mb-8">Checkout</h1>

      {errorMsg && (
        <div className="bg-red-50 border-l-4 border-red text-red p-4 rounded text-sm mb-6 flex items-center gap-3 animate-pulse">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-[1fr_420px] gap-8 max-lg:grid-cols-1">
        {/* LEFT: Shipping Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-6">
          <div>
            <h2 className="text-lg font-bold font-syne text-gray-800 border-b border-gray-100 pb-3 mb-5">
              1. Shipping Address
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-gray-600 mb-1.5">Full Name <span className="text-red">*</span></label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue/50 focus:border-blue sm:text-sm transition-all"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-gray-600 mb-1.5">Street Address <span className="text-red">*</span></label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street name, apartment, unit, suite"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue/50 focus:border-blue sm:text-sm transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1.5">City <span className="text-red">*</span></label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. New York"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue/50 focus:border-blue sm:text-sm transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1.5">Postal Code <span className="text-red">*</span></label>
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="e.g. 10001"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue/50 focus:border-blue sm:text-sm transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1.5">Country <span className="text-red">*</span></label>
                <input
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="e.g. United States"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue/50 focus:border-blue sm:text-sm transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +1 555-0199"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue/50 focus:border-blue sm:text-sm transition-all"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <h2 className="text-lg font-bold font-syne text-gray-800 pb-3 mb-5">
              2. Payment Method
            </h2>
            <div className="bg-blue-light/50 border border-blue/20 rounded-xl p-4 flex items-center gap-3">
              <input
                type="radio"
                defaultChecked
                className="accent-blue w-4 h-4 cursor-pointer"
              />
              <div>
                <span className="text-sm font-bold text-gray-800 block">Cash on Delivery / Pay on Receipt</span>
                <span className="text-xs text-gray-500 block">Pay cash when the order gets delivered to your doorstep.</span>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue hover:bg-blue-dark text-white py-3.5 px-4 rounded-lg text-base font-bold shadow-md cursor-pointer disabled:opacity-50 transition-colors flex justify-center items-center"
            >
              {loading ? (
                <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                `Place Order — $${total.toFixed(2)}`
              )}
            </button>
          </div>
        </form>

        {/* RIGHT: Order Summary */}
        <aside className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 h-fit space-y-6">
          <h3 className="text-base font-bold font-syne text-gray-800 border-b border-gray-100 pb-3">
            Order Summary
          </h3>
          
          <div className="divide-y divide-gray-100 max-h-[300px] overflow-y-auto pr-2 flex flex-col gap-3">
            {cart.map(item => (
              <div key={item.id} className="flex gap-3 py-3 first:pt-0 items-center">
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-12 h-12 object-contain bg-gray-50 border border-gray-100 rounded p-1 flex-shrink-0"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80'; }}
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[13px] font-bold text-gray-800 truncate block">{item.name}</span>
                  <span className="text-xs text-gray-400 block">{item.qty} × ${item.price.toFixed(2)}</span>
                </div>
                <span className="text-xs font-bold text-gray-700 whitespace-nowrap">
                  ${(item.price * item.qty).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 pt-4 space-y-2 text-sm text-gray-500 font-medium">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="text-gray-800">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              {shipping === 0 ? (
                <span className="text-green font-bold">FREE</span>
              ) : (
                <span className="text-gray-800">${shipping.toFixed(2)}</span>
              )}
            </div>
            <div className="flex justify-between">
              <span>Estimated Tax (8%):</span>
              <span className="text-gray-800">${tax.toFixed(2)}</span>
            </div>
            
            <div className="border-t border-gray-150 pt-3 flex justify-between text-base font-extrabold text-gray-800">
              <span>Total:</span>
              <span className="text-blue">${total.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
