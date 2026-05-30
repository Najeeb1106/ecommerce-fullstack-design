import React, { useState } from 'react';

const Sidebar = ({ 
  currentCategory, 
  setCategory, 
  minPrice = '', 
  setMinPrice = () => {}, 
  maxPrice = '', 
  setMaxPrice = () => {}, 
  ratingFilter = null, 
  setRatingFilter = () => {},
  selectedBrands = [],
  setSelectedBrands = () => {},
  applyFilters = () => {} 
}) => {
  const categories = [
    { id: 'all', label: '📱 All Categories', count: '' },
    { id: 'electronics', label: '🎧 Audio & Headphones', count: '' },
    { id: 'mobiles', label: '📱 Mobiles & Tablets', count: '' },
    { id: 'laptops', label: '💻 Laptops & PCs', count: '' },
    { id: 'cameras', label: '📷 Cameras & DSLR', count: '' },
    { id: 'watches', label: '⌚ Smartwatches', count: '' },
    { id: 'home', label: '🏠 Home & Garden', count: '' },
    { id: 'clothing', label: '👕 Clothing & Fashion', count: '' },
    { id: 'shoes', label: '👟 Shoes & Footwear', count: '' },
    { id: 'gaming', label: '🎮 Gaming', count: '' },
    { id: 'books', label: '📚 Books & Stationery', count: '' },
  ];

  const safeSelectedBrands = Array.isArray(selectedBrands) ? selectedBrands : [];

  const handleBrandChange = (brand) => {
    if (safeSelectedBrands.includes(brand)) {
      setSelectedBrands(safeSelectedBrands.filter(b => b !== brand));
    } else {
      setSelectedBrands([...safeSelectedBrands, brand]);
    }
  };

  const handleRatingChange = (ratingVal) => {
    if (ratingFilter === ratingVal) {
      setRatingFilter(null); // Deselect if clicked again
    } else {
      setRatingFilter(ratingVal);
    }
  };

  return (
    <aside className="flex flex-col gap-4 max-lg:hidden">
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-150">
        <div className="text-[13px] font-bold text-gray-800 uppercase tracking-wide mb-3 pb-2 border-b-2 border-blue inline-block">
          Browse Categories
        </div>
        <div className="flex flex-col gap-0.5">
          {categories.map(cat => (
            <div 
              key={cat.id} 
              className={`flex justify-between items-center px-2.5 py-2 rounded-md text-[13px] font-semibold cursor-pointer transition-all ${currentCategory === cat.id ? 'bg-blue-light text-blue' : 'text-gray-500 hover:bg-blue-light hover:text-blue'}`}
              onClick={() => setCategory(cat.id)}
            >
              {cat.label} 
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-150 space-y-5">
        <div className="text-[13px] font-bold text-gray-800 uppercase tracking-wide pb-2 border-b-2 border-blue inline-block">
          Filter Options
        </div>
        
        {/* Price Range */}
        <div>
          <span className="text-xs font-bold text-gray-500 mb-2.5 block">Price Range ($)</span>
          <div className="flex flex-col gap-2">
            <div className="flex gap-2">
              <input 
                type="number" 
                placeholder="Min" 
                value={minPrice} 
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-1/2 border border-gray-350 rounded-lg px-2.5 py-1.5 text-xs focus:border-blue outline-none" 
              />
              <input 
                type="number" 
                placeholder="Max" 
                value={maxPrice} 
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-1/2 border border-gray-350 rounded-lg px-2.5 py-1.5 text-xs focus:border-blue outline-none" 
              />
            </div>
          </div>
        </div>

        {/* Rating filter */}
        <div>
          <span className="text-xs font-bold text-gray-500 mb-2.5 block">Minimum Rating</span>
          <div className="flex flex-col gap-1.5">
            {[5, 4, 3, 2].map(r => (
              <label key={r} className="flex items-center gap-2 text-[13px] font-semibold cursor-pointer text-gray-500 hover:text-blue">
                <input 
                  type="radio" 
                  name="ratingFilter"
                  checked={ratingFilter === r}
                  onChange={() => handleRatingChange(r)}
                  className="accent-blue w-3.5 h-3.5"
                /> 
                <span className="text-orange text-xs">
                  {'★'.repeat(r)}{'☆'.repeat(5-r)}
                </span> 
                & up
              </label>
            ))}
          </div>
        </div>

        {/* Brand filter */}
        <div>
          <span className="text-xs font-bold text-gray-500 mb-2.5 block">Popular Brands</span>
          <div className="flex flex-col gap-1.5">
            {['Apple', 'Samsung', 'Sony', 'Canon', 'Bose', 'Logitech'].map(brand => (
              <label key={brand} className="flex items-center gap-2 text-[13px] font-semibold cursor-pointer text-gray-500 hover:text-blue">
                <input 
                  type="checkbox" 
                  checked={safeSelectedBrands.includes(brand)}
                  onChange={() => handleBrandChange(brand)}
                  className="accent-blue w-3.5 h-3.5"
                /> 
                {brand}
              </label>
            ))}
          </div>
        </div>

        <button 
          onClick={applyFilters}
          className="w-full bg-blue text-white border-none rounded-lg py-2.5 text-[13px] font-bold cursor-pointer transition-colors hover:bg-blue-dark shadow-sm"
        >
          Apply Filters
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
