import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, toggleWishlist, addToCart, wishlist }) => {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4">
      {products.map(p => (
        <ProductCard 
          key={p.id} 
          product={p} 
          toggleWishlist={toggleWishlist} 
          addToCart={addToCart} 
          inWishlist={wishlist.has(p.id)} 
        />
      ))}
    </div>
  );
};

export default ProductGrid;
