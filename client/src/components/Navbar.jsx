import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { cartCount, toggleCart } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  const categories = [
    { label: 'Home', value: 'home' },
    { label: 'Electronics', value: 'electronics' },
    { label: 'Mobiles', value: 'mobiles' },
    { label: 'Laptops', value: 'laptops' },
    { label: 'Cameras', value: 'cameras' },
    { label: 'Watches', value: 'watches' },
    { label: 'Clothing', value: 'clothing' },
    { label: 'Shoes', value: 'shoes' },
    { label: 'Gaming', value: 'gaming' },
    { label: 'Books', value: 'books' }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    let query = `/products?`;
    if (searchTerm) {
      query += `search=${encodeURIComponent(searchTerm)}&`;
    }
    if (selectedCategory !== 'All Categories') {
      query += `category=${selectedCategory.toLowerCase()}&`;
    }
    navigate(query.slice(0, -1));
  };

  const handleCategoryClick = (categoryVal) => {
    navigate(`/products?category=${categoryVal}`);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* TOP BAR */}
      <div className="bg-gray-800 text-gray-300 text-xs py-1.5">
        <div className="max-w-full px-6 flex justify-between items-center gap-2.5 flex-wrap">
          <div className="flex gap-4">
            {isAuthenticated ? (
              <span className="text-gray-400">Hi, <span className="text-white font-bold">{user?.name}</span></span>
            ) : (
              <Link to="/login" className="hover:text-white transition-colors">Hi, Sign in</Link>
            )}
            <Link to={isAuthenticated ? "/profile" : "/login"} className="hover:text-white transition-colors">My Account</Link>
            <Link to={isAuthenticated ? "/profile" : "/login"} className="hover:text-white transition-colors">My Wishlist ({wishlist.size})</Link>
          </div>
          <div className="flex gap-4">
            <span>🚚 Free shipping on orders over $50</span>
            <Link to="#" className="hover:text-white transition-colors">Track Order</Link>
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <nav className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-[100] border-b border-gray-200">
        <div className="max-w-full px-6 flex items-center gap-4 h-16 max-sm:gap-2.5 max-sm:h-auto max-sm:py-3 max-sm:flex-wrap">
          
          {/* Hamburger Menu Toggle (Mobile Only) */}
          <button 
            className="hidden max-md:flex items-center justify-center p-2 text-gray-600 hover:text-blue transition-colors cursor-pointer bg-transparent border-none"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <Link to="/" className="font-syne text-2xl font-extrabold text-blue whitespace-nowrap flex items-center gap-1.5 transition-transform hover:scale-105">
            <span className="w-2.5 h-2.5 bg-gradient-to-tr from-orange to-red-400 rounded-full inline-block shadow-sm"></span>
            ShopHub
          </Link>
          
          {/* Search Form */}
          <form onSubmit={handleSearch} className="flex-1 flex border-2 border-blue rounded overflow-hidden min-w-0">
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-gray-100 border-none border-r border-gray-200 px-3 text-[13px] text-gray-500 cursor-pointer whitespace-nowrap max-sm:hidden focus:outline-none"
            >
              <option>All Categories</option>
              {categories.map(c => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
            <input 
              className="flex-1 border-none px-3.5 text-sm outline-none min-w-0" 
              type="text" 
              placeholder="Search products, brands..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="search-btn bg-blue text-white border-none px-5 text-sm font-semibold cursor-pointer whitespace-nowrap transition-colors hover:bg-blue-dark">Search</button>
          </form>

          <div className="flex items-center gap-1.5">
            <button className="nav-icon-btn" onClick={toggleCart}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              <div className="absolute top-1 right-1 bg-red text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </div>
              Cart
            </button>

            <Link to={isAuthenticated ? "/profile" : "/login"} className="nav-icon-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
              </svg>
              <div className="absolute top-1 right-1 bg-teal text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlist.size}
              </div>
              Wishlist
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link to="/profile" className="flex items-center gap-2 px-3 py-1.5 rounded border border-gray-250 cursor-pointer text-[13px] text-gray-700 whitespace-nowrap hover:border-blue hover:text-blue transition-colors max-sm:hidden">
                  <div className="w-5 h-5 bg-blue-light text-blue rounded-full flex items-center justify-center font-bold text-[10px]">
                    {user?.name?.slice(0, 1).toUpperCase()}
                  </div>
                  My Account
                </Link>
                <button 
                  onClick={logout}
                  className="bg-transparent border-none text-[11px] font-bold text-red cursor-pointer hover:underline max-sm:hidden"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="flex items-center gap-2 px-3 py-1.5 rounded border border-gray-200 cursor-pointer text-[13px] text-gray-700 whitespace-nowrap hover:border-blue hover:text-blue transition-colors max-sm:hidden">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                Sign In
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* CATEGORY NAV (Desktop Only) */}
      <div className="bg-white border-b border-gray-200 max-md:hidden">
        <div className="max-w-full px-6 flex items-center gap-0 overflow-x-auto hide-scrollbar">
          <Link to="/products" className="px-4 py-2.5 text-[13px] font-medium whitespace-nowrap border-b-2 border-b-transparent transition-all cursor-pointer bg-blue text-white mr-1 rounded-t hover:bg-blue-dark">
            ☰ All Products
          </Link>
          {categories.map((cat, idx) => (
            <button 
              key={idx} 
              onClick={() => handleCategoryClick(cat.value)}
              className="px-4 py-2.5 text-[13px] font-medium whitespace-nowrap border-b-2 border-b-transparent hover:border-b-blue transition-all cursor-pointer text-gray-500 hover:text-blue bg-transparent"
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <div className={`fixed inset-0 bg-black/50 z-[200] transition-opacity duration-300 md:hidden ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMobileMenuOpen(false)} />
      
      {/* MOBILE MENU SIDEBAR */}
      <div className={`fixed left-0 top-0 bottom-0 w-[280px] bg-white z-[201] shadow-2xl transition-transform duration-300 flex flex-col md:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full invisible'}`}>
        <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
          <Link to="/" className="font-syne text-xl font-extrabold text-blue whitespace-nowrap flex items-center gap-1.5" onClick={() => setIsMobileMenuOpen(false)}>
            <span className="w-2.5 h-2.5 bg-gradient-to-tr from-orange to-red-400 rounded-full inline-block"></span>
            ShopHub
          </Link>
          <button className="bg-transparent border-none text-[22px] cursor-pointer text-gray-500 hover:text-red transition-colors" onClick={() => setIsMobileMenuOpen(false)}>✕</button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-5">
          <div className="mb-6">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Categories</h4>
            <div className="flex flex-col gap-2">
              {categories.map((cat, idx) => (
                <button 
                  key={idx} 
                  onClick={() => handleCategoryClick(cat.value)}
                  className="text-sm font-medium text-gray-700 py-2 border-b border-gray-100 cursor-pointer hover:text-blue transition-colors text-left bg-transparent"
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Account</h4>
            <div className="flex flex-col gap-2">
              {isAuthenticated ? (
                <>
                  <Link 
                    to="/profile" 
                    className="text-sm font-medium text-gray-700 py-2 border-b border-gray-100 cursor-pointer hover:text-blue transition-colors flex items-center gap-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    My Account ({user?.name})
                  </Link>
                  <button 
                    onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                    className="text-sm font-medium text-red py-2 border-b border-gray-100 cursor-pointer hover:underline text-left bg-transparent"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link 
                  to="/login" 
                  className="text-sm font-medium text-gray-700 py-2 border-b border-gray-100 cursor-pointer hover:text-blue transition-colors flex items-center gap-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
