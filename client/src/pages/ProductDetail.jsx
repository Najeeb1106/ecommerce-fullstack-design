import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data';
import ProductGrid from '../components/ProductGrid';
import SkeletonCard from '../components/SkeletonCard';

const ProductDetail = ({ addToCart, toggleWishlist, wishlist }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));
  const [qty, setQty] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <button onClick={() => navigate('/products')} className="text-blue hover:underline">← Back to Products</button>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const stars = (rating) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
  };

  const handleAddToCart = () => {
    // Add product qty times
    for (let i = 0; i < qty; i++) {
      addToCart(product);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-5 py-8">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-6">
        <span className="cursor-pointer hover:text-blue" onClick={() => navigate('/')}>Home</span> / 
        <span className="cursor-pointer hover:text-blue ml-1" onClick={() => navigate('/products')}>Products</span> / 
        <span className="text-gray-800 font-medium ml-1">{product.name}</span>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-10">
        <div className="grid grid-cols-2 max-md:grid-cols-1">
          {/* Image Gallery */}
          <div className="p-8 bg-gray-50 flex items-center justify-center relative">
            {product.discount && (
              <div className="absolute top-5 left-5 bg-red text-white text-xs font-bold px-3 py-1 rounded">
                -{product.discount}%
              </div>
            )}
            <img 
              src={product.img} 
              alt={product.name} 
              className="max-h-[400px] object-contain drop-shadow-lg"
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80'; }}
            />
          </div>

          {/* Details */}
          <div className="p-8 lg:p-10 flex flex-col justify-center">
            <h1 className="font-syne text-2xl md:text-3xl font-extrabold text-gray-800 mb-3">{product.name}</h1>
            
            <div className="flex items-center gap-2 mb-4">
              <span className="text-orange text-sm">{stars(product.rating)}</span>
              <span className="text-sm text-gray-500">({product.ratingCount} reviews)</span>
              <span className="text-gray-300">|</span>
              <span className="text-green text-sm font-semibold">In Stock</span>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-blue">${product.price.toFixed(2)}</span>
              {product.oldPrice && (
                <span className="text-lg text-gray-400 line-through">${product.oldPrice.toFixed(2)}</span>
              )}
            </div>

            <p className="text-gray-600 mb-8 leading-relaxed text-[15px]">
              Experience the perfect blend of style and performance with the {product.name}. 
              Designed for modern needs, this product delivers exceptional value and quality 
              that stands out from the rest.
            </p>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                <button 
                  className="px-4 py-3 bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                >
                  −
                </button>
                <div className="w-12 text-center font-semibold text-[15px]">{qty}</div>
                <button 
                  className="px-4 py-3 bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors"
                  onClick={() => setQty(qty + 1)}
                >
                  +
                </button>
              </div>
              <button 
                className="flex-1 bg-blue text-white font-bold py-3.5 rounded transition-colors hover:bg-blue-dark"
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>
              <button 
                className={`w-[50px] h-[50px] flex items-center justify-center border rounded transition-colors ${wishlist.has(product.id) ? 'border-red text-red bg-red/5' : 'border-gray-300 text-gray-500 hover:border-red hover:text-red'}`}
                onClick={() => toggleWishlist(product.id)}
              >
                {wishlist.has(product.id) ? '❤️' : '🤍'}
              </button>
            </div>

            <div className="border-t border-gray-200 pt-6 mt-2 text-sm text-gray-500 flex flex-col gap-2">
              <div><span className="font-semibold text-gray-700">Category:</span> <span className="capitalize">{product.category}</span></div>
              <div><span className="font-semibold text-gray-700">Delivery:</span> Free standard shipping</div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <div className="font-syne text-xl font-extrabold text-gray-800 flex items-center gap-2 mb-6 before:content-[''] before:w-1 before:h-5 before:bg-blue before:rounded-sm before:inline-block">
            Related Products
          </div>
          {isLoading ? (
            <div className="grid grid-cols-4 max-xl:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 gap-5">
              {[1, 2, 3, 4].map(n => <SkeletonCard key={n} />)}
            </div>
          ) : (
            <ProductGrid products={relatedProducts} toggleWishlist={toggleWishlist} addToCart={addToCart} wishlist={wishlist} />
          )}
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
