import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ 
  products = [], 
  toggleWishlist = () => {}, 
  addToCart = () => {}, 
  wishlist = new Set() 
}) => {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4">
      {products.map(p => {
        const pid = p._id || p.id;
        const inWishlist = wishlist && typeof wishlist.has === 'function' && pid ? wishlist.has(pid.toString()) : false;
        return (
          <ProductCard 
            key={pid} 
            product={p} 
            toggleWishlist={toggleWishlist} 
            addToCart={addToCart} 
            inWishlist={inWishlist} 
          />
        );
      })}
    </div>
  );
};

export default ProductGrid;

