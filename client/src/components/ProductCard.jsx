import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product, toggleWishlist, addToCart, inWishlist = false }) => {
  const pid = product._id || product.id;

  // Simple stars helper
  const stars = (rating) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm transition-all duration-250 cursor-pointer relative hover:shadow-md hover:-translate-y-1 group">
      <div className="relative p-5 bg-gray-50 aspect-square flex items-center justify-center overflow-hidden">
        {product.discount && (
          <div className="absolute top-2.5 left-2.5 bg-red text-white text-[10px] font-bold px-2 py-1 rounded">
            -{product.discount}%
          </div>
        )}
        <button 
          className={`absolute top-2.5 right-2.5 bg-white border-none rounded-full w-8 h-8 flex items-center justify-center cursor-pointer shadow-sm transition-colors duration-200 z-10 ${inWishlist ? 'text-red' : 'text-gray-400 hover:text-red'}`}
          onClick={(e) => { e.stopPropagation(); toggleWishlist?.(pid); }}
        >
          {inWishlist ? '❤️' : '🤍'}
        </button>
        <Link to={`/product/${pid}`} className="block overflow-hidden max-w-full">
          <img 
            src={product.img} 
            alt={product.name} 
            className="max-w-[140px] max-h-[140px] object-contain transition-transform duration-300 group-hover:scale-105"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&q=80'; }}
            loading="lazy"
          />
        </Link>
      </div>
      <div className="p-3">
        <Link to={`/product/${pid}`} className="block text-[13px] font-medium text-gray-800 leading-tight mb-1.5 line-clamp-2 h-[34px] hover:text-blue transition-colors">
          {product.name}
        </Link>
        <div className="flex items-center gap-1 mb-1.5">
          <span className="text-orange text-[11px]">{stars(product.rating)}</span>
          <span className="text-[11px] text-gray-400">({product.ratingCount.toLocaleString()})</span>
        </div>
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span className="text-base font-bold text-gray-800">${product.price.toFixed(2)}</span>
          {product.oldPrice && (
            <span className="text-xs text-gray-400 line-through">${product.oldPrice.toFixed(2)}</span>
          )}
        </div>
        <button 
          className="w-full bg-blue text-white border-none rounded px-2 py-2 text-xs font-semibold cursor-pointer mt-2.5 transition-colors duration-200 hover:bg-blue-dark"
          onClick={(e) => { e.stopPropagation(); addToCart?.(product); }}
        >
          + Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
