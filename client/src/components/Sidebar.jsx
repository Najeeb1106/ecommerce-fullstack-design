import React from 'react';

const Sidebar = ({ currentCategory, setCategory }) => {
  const categories = [
    { id: 'all', label: '📱 Mobiles & Tablets', count: 245 },
    { id: 'electronics', label: '🎧 Audio & Headphones', count: 128 },
    { id: 'laptops', label: '💻 Laptops & PCs', count: 89 },
    { id: 'cameras', label: '📷 Cameras & DSLR', count: 74 },
    { id: 'watches', label: '⌚ Smartwatches', count: 53 },
    { id: 'home', label: '🏠 Home & Garden', count: 201 },
    { id: 'clothing', label: '👕 Clothing & Fashion', count: 450 },
    { id: 'shoes', label: '👟 Shoes & Footwear', count: 167 },
    { id: 'gaming', label: '🎮 Gaming', count: 92 },
    { id: 'books', label: '📚 Books & Stationery', count: 310 },
  ];

  return (
    <aside className="flex flex-col gap-4 max-lg:hidden">
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="text-[13px] font-bold text-gray-800 uppercase tracking-wide mb-3 pb-2 border-b-2 border-blue inline-block">
          Browse Categories
        </div>
        <div className="flex flex-col gap-0.5">
          {categories.map(cat => (
            <div 
              key={cat.id} 
              className={`flex justify-between items-center px-2 py-1.5 rounded-md text-[13px] text-gray-500 cursor-pointer transition-all ${currentCategory === cat.id ? 'bg-blue-light text-blue' : 'hover:bg-blue-light hover:text-blue'}`}
              onClick={() => setCategory(cat.id)}
            >
              {cat.label} <span className="text-[11px] text-gray-400">{cat.count}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <div className="text-[13px] font-bold text-gray-800 uppercase tracking-wide mb-3 pb-2 border-b-2 border-blue inline-block">
          Filters
        </div>
        
        <div className="mb-3.5">
          <span className="text-xs font-semibold text-gray-500 mb-2 block">Price Range ($)</span>
          <div className="flex flex-col gap-2">
            <input type="range" className="w-full accent-blue" min="0" max="2000" defaultValue="1000" />
            <div className="flex gap-1.5">
              <input type="text" className="flex-1 border border-gray-200 rounded-md px-2 py-1 text-xs" defaultValue="$0" />
              <input type="text" className="flex-1 border border-gray-200 rounded-md px-2 py-1 text-xs" defaultValue="$1000" />
            </div>
          </div>
        </div>

        <div className="mb-3.5">
          <span className="text-xs font-semibold text-gray-500 mb-2 block">Rating</span>
          <div className="flex flex-col gap-1">
            <label className="flex items-center gap-1.5 text-[13px] cursor-pointer">
              <input type="checkbox" /> <span className="text-orange text-xs">★★★★★</span> & up
            </label>
            <label className="flex items-center gap-1.5 text-[13px] cursor-pointer">
              <input type="checkbox" /> <span className="text-orange text-xs">★★★★</span> & up
            </label>
            <label className="flex items-center gap-1.5 text-[13px] cursor-pointer">
              <input type="checkbox" /> <span className="text-orange text-xs">★★★</span> & up
            </label>
          </div>
        </div>

        <div className="mb-3.5">
          <span className="text-xs font-semibold text-gray-500 mb-2 block">Brand</span>
          <div className="flex flex-col gap-1">
            {['Apple', 'Samsung', 'Sony', 'Canon', 'Bose'].map(brand => (
              <label key={brand} className="flex items-center gap-1.5 text-[13px] cursor-pointer">
                <input type="checkbox" /> {brand}
              </label>
            ))}
          </div>
        </div>

        <button className="w-full bg-blue text-white border-none rounded px-2.5 py-2 text-[13px] font-semibold cursor-pointer transition-colors hover:bg-blue-dark">
          Apply Filters
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
