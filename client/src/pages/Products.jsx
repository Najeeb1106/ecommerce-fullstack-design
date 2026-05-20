import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import ProductGrid from '../components/ProductGrid';
import SkeletonCard from '../components/SkeletonCard';
import { products } from '../data';

const Products = ({ toggleWishlist, addToCart, wishlist }) => {
  const [currentCategory, setCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [currentCategory]);

  const filteredProducts = currentCategory === 'all' 
    ? products 
    : products.filter(p => p.category === currentCategory);

  return (
    <div className="max-w-[1280px] mx-auto px-5 py-8">
      <div className="mb-6 flex justify-between items-end border-b border-gray-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold font-syne text-gray-800">
            {currentCategory === 'all' ? 'All Products' : currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1)}
          </h1>
          <div className="text-sm text-gray-500 mt-1">Showing {filteredProducts.length} results</div>
        </div>
        <select className="border border-gray-200 rounded p-2 text-sm text-gray-700 bg-white cursor-pointer outline-none focus:border-blue">
          <option>Sort by: Featured</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Customer Rating</option>
        </select>
      </div>

      <div className="grid grid-cols-[220px_1fr] gap-6 max-lg:grid-cols-1">
        <Sidebar currentCategory={currentCategory} setCategory={setCategory} />
        
        <main>
          {isLoading ? (
            <div className="grid grid-cols-3 max-xl:grid-cols-2 max-sm:grid-cols-1 gap-6">
              {[1, 2, 3, 4, 5, 6].map(n => <SkeletonCard key={n} />)}
            </div>
          ) : filteredProducts.length > 0 ? (
            <ProductGrid 
              products={filteredProducts} 
              toggleWishlist={toggleWishlist} 
              addToCart={addToCart} 
              wishlist={wishlist} 
            />
          ) : (
            <div className="text-center py-20 text-gray-500">
              <div className="text-4xl mb-4">🔍</div>
              <h2 className="text-lg font-bold text-gray-700 mb-2">No products found</h2>
              <p>Try adjusting your filters or category selection.</p>
              <button 
                onClick={() => setCategory('all')}
                className="mt-4 bg-blue text-white px-4 py-2 rounded text-sm font-semibold hover:bg-blue-dark"
              >
                Clear Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Products;
