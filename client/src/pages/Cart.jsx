import React from 'react';
import { useNavigate } from 'react-router-dom';

const Cart = ({ cart, changeQty, removeFromCart }) => {
  const navigate = useNavigate();
  
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * 0.08; // 8% tax rate
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 10;
  const total = subtotal + tax + shipping;

  return (
    <div className="max-w-[1280px] mx-auto px-5 py-8">
      <h1 className="font-syne text-3xl font-extrabold text-gray-800 mb-8">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-xl font-bold text-gray-800 mb-3">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Looks like you haven't added anything to your cart yet.</p>
          <button 
            className="bg-blue text-white px-6 py-3 rounded font-bold hover:bg-blue-dark transition-colors"
            onClick={() => navigate('/products')}
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-[1fr_350px] gap-8 max-lg:grid-cols-1">
          {/* Cart Items List */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="grid grid-cols-[3fr_1fr_1fr_auto] gap-4 p-5 border-b border-gray-200 bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider max-md:hidden">
              <div>Product</div>
              <div className="text-center">Quantity</div>
              <div className="text-right">Subtotal</div>
              <div></div>
            </div>

            <div className="flex flex-col">
              {cart.map(item => (
                <div key={item.id} className="grid grid-cols-[3fr_1fr_1fr_auto] gap-4 p-5 border-b border-gray-200 items-center max-md:grid-cols-1 max-md:gap-3">
                  {/* Product Info */}
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 bg-gray-50 rounded flex items-center justify-center p-2 flex-shrink-0">
                      <img 
                        src={item.img} 
                        alt={item.name} 
                        className="max-h-full object-contain"
                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80'; }}
                      />
                    </div>
                    <div>
                      <div className="text-[15px] font-medium text-gray-800 mb-1">{item.name}</div>
                      <div className="text-sm font-bold text-gray-500">${item.price.toFixed(2)}</div>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center justify-center max-md:justify-start">
                    <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                      <button 
                        className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 transition-colors"
                        onClick={() => changeQty(item.id, -1)}
                      >−</button>
                      <div className="w-10 text-center text-sm font-medium">{item.qty}</div>
                      <button 
                        className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 transition-colors"
                        onClick={() => changeQty(item.id, 1)}
                      >+</button>
                    </div>
                  </div>

                  {/* Subtotal */}
                  <div className="text-right font-bold text-[15px] text-gray-800 max-md:text-left">
                    <span className="md:hidden text-gray-500 font-normal mr-2">Total:</span>
                    ${(item.price * item.qty).toFixed(2)}
                  </div>

                  {/* Remove */}
                  <div className="text-right max-md:absolute max-md:right-5 max-md:mt-2">
                    <button 
                      className="text-gray-400 hover:text-red transition-colors cursor-pointer bg-transparent border-none p-2"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2M10 11v6M14 11v6"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary Sidebar */}
          <div>
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-20">
              <h3 className="font-syne text-lg font-bold text-gray-800 mb-5 pb-4 border-b border-gray-200">Order Summary</h3>
              
              <div className="flex flex-col gap-3 mb-5 text-[15px]">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-800">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-gray-800">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Estimated Tax</span>
                  <span className="font-semibold text-gray-800">${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between items-end">
                  <span className="text-base font-bold text-gray-800">Total</span>
                  <span className="text-2xl font-extrabold text-blue">${total.toFixed(2)}</span>
                </div>
              </div>

              <button className="w-full bg-blue text-white font-bold py-3.5 rounded transition-colors hover:bg-blue-dark mb-3">
                Proceed to Checkout
              </button>
              
              <div className="text-center">
                <button 
                  className="text-sm text-blue hover:underline bg-transparent border-none cursor-pointer"
                  onClick={() => navigate('/products')}
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
