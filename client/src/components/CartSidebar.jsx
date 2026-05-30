import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartSidebar = () => {
  const { cart, isCartOpen, toggleCart, removeFromCart, changeQty, total, cartCount } = useCart();

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[200] transition-opacity duration-300 ${isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} 
        onClick={toggleCart} 
      />
      
      {/* Sidebar */}
      <div 
        className={`fixed top-0 right-0 bottom-0 w-[400px] max-w-[90vw] bg-white/95 backdrop-blur-md z-[201] shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col ${isCartOpen ? 'translate-x-0' : 'translate-x-full invisible'}`}
      >
        <div className="p-5 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-base font-bold">🛒 Shopping Cart ({cartCount})</h3>
          <button className="bg-transparent border-none text-[22px] cursor-pointer text-gray-500" onClick={toggleCart}>✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {cart.length === 0 ? (
            <div className="text-center text-gray-400 py-10">
              <div className="text-5xl mb-3">🛒</div>
              <p>Your cart is empty</p>
            </div>
          ) : (
            cart.map(item => {
              const pid = item._id || item.id;
              return (
                <div key={pid} className="flex gap-3 items-center p-3 bg-gray-50 rounded">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-15 h-15 object-contain bg-white rounded p-1 flex-shrink-0"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80'; }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-bold text-gray-800 mb-1 whitespace-nowrap overflow-hidden text-ellipsis">{item.name}</div>
                    <div className="text-sm font-bold text-blue">${(item.price * item.qty).toFixed(2)}</div>
                    <div className="flex items-center gap-2 text-[13px] mt-1">
                      <button className="w-6 h-6 border border-gray-200 rounded flex items-center justify-center bg-white cursor-pointer" onClick={() => changeQty(pid, -1)}>−</button>
                      {item.qty}
                      <button className="w-6 h-6 border border-gray-200 rounded flex items-center justify-center bg-white cursor-pointer" onClick={() => changeQty(pid, 1)}>+</button>
                    </div>
                  </div>
                  <button className="bg-transparent border-none text-gray-400 cursor-pointer text-base hover:text-red" onClick={() => removeFromCart(pid)}>🗑</button>
                </div>
              );
            })
          )}
        </div>

        <div className="p-4 border-t border-gray-200">
          <div className="flex justify-between text-base font-bold mb-3.5">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <Link to="/cart" onClick={toggleCart} className="block w-full bg-blue text-white text-center border-none rounded p-3.5 text-[15px] font-bold cursor-pointer transition-colors hover:bg-blue-dark shadow-sm">
            View Cart & Checkout →
          </Link>
        </div>
      </div>
    </>
  );
};

export default CartSidebar;
