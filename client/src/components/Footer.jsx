import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-10">
      <div className="max-w-[1280px] mx-auto px-5 py-10 grid grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-8 max-lg:grid-cols-[1fr_1fr] max-sm:grid-cols-1">
        
        <div className="flex flex-col">
          <Link to="/" className="font-syne text-2xl font-extrabold text-white whitespace-nowrap flex items-center gap-1.5 mb-3">
            <span className="w-2 h-2 bg-orange rounded-full inline-block"></span>
            ShopHub
          </Link>
          <p className="text-[13px] text-gray-400 leading-relaxed mb-4">
            Your one-stop destination for electronics, fashion, and everything in between. Quality products, best prices.
          </p>
          <div className="flex gap-2.5">
            {['f', 't', 'in', 'ig'].map((icon, i) => (
              <div key={i} className="w-8.5 h-8.5 bg-white/10 rounded-full flex items-center justify-center text-sm cursor-pointer transition-colors hover:bg-blue">
                {icon}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <h4 className="text-sm font-bold text-white mb-3.5">My Account</h4>
          <ul className="flex flex-col gap-2">
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">User Login</Link></li>
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">Register</Link></li>
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">My Orders</Link></li>
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">My Wishlist</Link></li>
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">Track Order</Link></li>
          </ul>
        </div>

        <div className="flex flex-col">
          <h4 className="text-sm font-bold text-white mb-3.5">Helps</h4>
          <ul className="flex flex-col gap-2">
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">Payments</Link></li>
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">Shipping</Link></li>
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">Return Policy</Link></li>
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">FAQ</Link></li>
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">Contact Us</Link></li>
          </ul>
        </div>

        <div className="flex flex-col">
          <h4 className="text-sm font-bold text-white mb-3.5">Proxy</h4>
          <ul className="flex flex-col gap-2">
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">About Us</Link></li>
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">Shop</Link></li>
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">Product</Link></li>
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">Track Order</Link></li>
          </ul>
        </div>

        <div className="flex flex-col">
          <h4 className="text-sm font-bold text-white mb-3.5">Categories</h4>
          <ul className="flex flex-col gap-2">
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">Mobiles & Tablets</Link></li>
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">Electronics</Link></li>
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">Laptops & PCs</Link></li>
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">Home & Garden</Link></li>
            <li><Link to="#" className="text-[13px] text-gray-400 transition-colors hover:text-white">Clothing</Link></li>
          </ul>
        </div>

      </div>
      
      <div className="border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 py-4 flex justify-between items-center text-xs text-gray-400 flex-wrap gap-2.5">
          <span>© 2026 ShopHub. All rights reserved.</span>
          <div className="flex gap-2">
            {['VISA', 'MC', 'PayPal', 'Stripe'].map(pay => (
              <div key={pay} className="bg-white/10 px-2.5 py-1 rounded font-bold text-[11px]">{pay}</div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
