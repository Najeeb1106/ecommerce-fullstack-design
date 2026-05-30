import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../api/api';
import ProductGrid from '../components/ProductGrid';
import SkeletonCard from '../components/SkeletonCard';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, wishlist } = useWishlist();
  const { isAuthenticated } = useAuth();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [qty, setQty] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isRelatedLoading, setIsRelatedLoading] = useState(true);

  // Review states
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');

  const fetchProductDetails = async () => {
    try {
      setIsLoading(true);
      const res = await productAPI.getById(id);
      if (res.data?.success) {
        const prod = res.data.data;
        setProduct(prod);
        fetchRelatedProducts(prod.category, prod._id || prod.id);
      }
    } catch (err) {
      console.error("Failed to fetch product detail:", err);
      setProduct(null);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchRelatedProducts = async (category, currentProductId) => {
    try {
      setIsRelatedLoading(true);
      const res = await productAPI.getAll({ category });
      if (res.data?.success) {
        const filtered = res.data.data.filter(
          p => (p._id || p.id).toString() !== currentProductId.toString()
        ).slice(0, 4);
        setRelatedProducts(filtered);
      }
    } catch (err) {
      console.error("Failed to load related products:", err);
    } finally {
      setIsRelatedLoading(false);
    }
  };

  useEffect(() => {
    fetchProductDetails();
    setQty(1);
    setReviewError('');
    setReviewSuccess('');
    setNewComment('');
    setNewRating(5);
  }, [id]);

  const stars = (rating) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
  };

  const handleAddToCart = () => {
    if (!product) return;
    for (let i = 0; i < qty; i++) {
      addToCart(product);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) {
      setReviewError("Please enter your comments.");
      return;
    }

    try {
      setReviewError('');
      setReviewSuccess('');
      const res = await productAPI.addReview(id, {
        rating: newRating,
        comment: newComment
      });

      if (res.data?.success) {
        setReviewSuccess("Your review has been successfully posted!");
        setNewComment('');
        setNewRating(5);
        // Refresh product details
        const refreshed = await productAPI.getById(id);
        if (refreshed.data?.success) {
          setProduct(refreshed.data.data);
        }
      }
    } catch (err) {
      setReviewError(err.response?.data?.message || "You have already reviewed this product or server error occurred.");
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 py-20 flex flex-col gap-6">
        <div className="h-6 w-48 bg-gray-200 rounded animate-pulse"></div>
        <div className="grid grid-cols-2 gap-8 max-md:grid-cols-1">
          <div className="bg-gray-100 rounded-xl aspect-square animate-pulse"></div>
          <div className="space-y-4">
            <div className="h-10 w-3/4 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-6 w-1/4 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-32 w-full bg-gray-200 rounded animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-[1280px] mx-auto px-5 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4 font-syne text-gray-800">Product Not Found</h2>
        <button onClick={() => navigate('/products')} className="bg-blue text-white px-5 py-2.5 rounded font-bold hover:bg-blue-dark transition-colors">
          ← Back to Products
        </button>
      </div>
    );
  }

  const pid = product._id || product.id;
  const inWish = wishlist.has(pid.toString());

  return (
    <div className="max-w-[1280px] mx-auto px-5 py-8">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-6">
        <span className="cursor-pointer hover:text-blue" onClick={() => navigate('/')}>Home</span> / 
        <span className="cursor-pointer hover:text-blue ml-1" onClick={() => navigate('/products')}>Products</span> / 
        <span className="text-gray-800 font-medium ml-1 capitalize">{product.name}</span>
      </div>

      {/* Product Detail Card */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-10 border border-gray-100">
        <div className="grid grid-cols-2 max-md:grid-cols-1">
          {/* Image Gallery */}
          <div className="p-8 bg-gray-50 flex items-center justify-center relative">
            {product.discount > 0 && (
              <div className="absolute top-5 left-5 bg-red text-white text-xs font-bold px-3 py-1 rounded">
                -{product.discount}%
              </div>
            )}
            <img 
              src={product.img} 
              alt={product.name} 
              className="max-h-[400px] object-contain drop-shadow-lg transition-transform duration-300 hover:scale-105"
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80'; }}
            />
          </div>

          {/* Details */}
          <div className="p-8 lg:p-10 flex flex-col justify-center">
            <h1 className="font-syne text-2xl md:text-3xl font-extrabold text-gray-800 mb-3">{product.name}</h1>
            
            <div className="flex items-center gap-2 mb-4">
              <span className="text-orange text-sm">{stars(product.rating || 0)}</span>
              <span className="text-sm text-gray-500">({product.ratingCount || 0} reviews)</span>
              <span className="text-gray-300">|</span>
              <span className={`text-sm font-semibold ${product.stock > 0 ? 'text-green' : 'text-red'}`}>
                {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
              </span>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold text-blue">${(product.price || 0).toFixed(2)}</span>
              {product.oldPrice && (
                <span className="text-lg text-gray-400 line-through">${product.oldPrice.toFixed(2)}</span>
              )}
            </div>

            <p className="text-gray-655 mb-8 leading-relaxed text-[15px]">
              {product.description || `Experience the perfect blend of style and performance with the ${product.name}. Designed for modern needs, this product delivers exceptional value and quality that stands out from the rest.`}
            </p>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                <button 
                  className="px-4 py-3 bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  disabled={product.stock <= 0}
                >
                  −
                </button>
                <div className="w-12 text-center font-semibold text-[15px]">{qty}</div>
                <button 
                  className="px-4 py-3 bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors"
                  onClick={() => setQty(Math.min(product.stock, qty + 1))}
                  disabled={product.stock <= 0}
                >
                  +
                </button>
              </div>
              <button 
                className="flex-1 bg-blue text-white font-bold py-3.5 rounded transition-colors hover:bg-blue-dark disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
              >
                {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
              </button>
              <button 
                className={`w-[50px] h-[50px] flex items-center justify-center border rounded transition-colors ${inWish ? 'border-red text-red bg-red/5' : 'border-gray-300 text-gray-500 hover:border-red hover:text-red'}`}
                onClick={() => toggleWishlist(pid)}
              >
                {inWish ? '❤️' : '🤍'}
              </button>
            </div>

            <div className="border-t border-gray-200 pt-6 mt-2 text-sm text-gray-500 flex flex-col gap-2">
              <div><span className="font-semibold text-gray-700">Category:</span> <span className="capitalize">{product.category}</span></div>
              {product.brand && <div><span className="font-semibold text-gray-700">Brand:</span> <span>{product.brand}</span></div>}
              <div><span className="font-semibold text-gray-700">Delivery:</span> Free standard shipping</div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews & Ratings Section */}
      <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100 mb-10">
        <h2 className="font-syne text-xl font-extrabold text-gray-800 mb-6 flex items-center gap-2 before:content-[''] before:w-1 before:h-5 before:bg-blue before:rounded-sm before:inline-block">
          Customer Reviews ({product.reviews?.length || 0})
        </h2>

        <div className="grid grid-cols-[250px_1fr] gap-8 max-md:grid-cols-1">
          {/* Review Stats Summarizer */}
          <div className="bg-gray-50 rounded-xl p-5 text-center flex flex-col justify-center items-center h-fit border border-gray-100">
            <h3 className="text-5xl font-extrabold text-gray-800 mb-2">{product.rating ? product.rating.toFixed(1) : '0.0'}</h3>
            <div className="text-orange text-lg mb-1.5">{stars(product.rating || 0)}</div>
            <p className="text-xs text-gray-500">Based on {product.ratingCount || 0} customer ratings</p>
          </div>

          {/* Review List & Form */}
          <div className="space-y-6">
            {/* Review List */}
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin">
              {product.reviews && product.reviews.length > 0 ? (
                product.reviews.map((rev) => (
                  <div key={rev._id} className="p-4 rounded-lg bg-gray-50 border border-gray-100">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="text-sm font-bold text-gray-800">{rev.name}</h4>
                        <span className="text-orange text-xs">{stars(rev.rating)}</span>
                      </div>
                      <span className="text-xs text-gray-400">
                        {new Date(rev.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                    <p className="text-sm text-gray-655 leading-relaxed">{rev.comment}</p>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-gray-400 text-sm">
                  No reviews yet. Be the first to review this product!
                </div>
              )}
            </div>

            {/* Write a Review Form */}
            <div className="border-t border-gray-150 pt-6">
              <h3 className="text-base font-bold text-gray-800 mb-4">Write a Customer Review</h3>
              
              {isAuthenticated ? (
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  {reviewError && (
                    <div className="p-3 bg-red/10 border border-red/20 text-red text-xs font-semibold rounded">
                      ⚠️ {reviewError}
                    </div>
                  )}
                  {reviewSuccess && (
                    <div className="p-3 bg-green/10 border border-green/20 text-green text-xs font-semibold rounded">
                      ✔ {reviewSuccess}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Rating</label>
                    <select 
                      value={newRating} 
                      onChange={(e) => setNewRating(Number(e.target.value))}
                      className="border border-gray-300 rounded p-2 text-sm text-gray-700 bg-white outline-none focus:border-blue min-w-[120px]"
                    >
                      <option value="5">5 Stars (Excellent)</option>
                      <option value="4">4 Stars (Good)</option>
                      <option value="3">3 Stars (Average)</option>
                      <option value="2">2 Stars (Poor)</option>
                      <option value="1">1 Star (Very Bad)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Review Comments</label>
                    <textarea 
                      rows="4"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Share your experience with this product..."
                      className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:border-blue outline-none resize-y"
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="bg-blue text-white font-bold px-6 py-2.5 rounded text-sm hover:bg-blue-dark transition-colors shadow-sm"
                  >
                    Submit Review
                  </button>
                </form>
              ) : (
                <div className="bg-blue-light/30 border border-blue/10 rounded-xl p-6 text-center">
                  <p className="text-sm text-gray-655 mb-3.5">You must be logged in to write reviews.</p>
                  <button 
                    onClick={() => navigate('/login')}
                    className="bg-blue text-white font-bold px-6 py-2 rounded text-xs uppercase tracking-wider hover:bg-blue-dark"
                  >
                    Sign In to Continue
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {isRelatedLoading ? (
        <div className="space-y-4">
          <div className="h-6 w-36 bg-gray-200 rounded animate-pulse"></div>
          <div className="grid grid-cols-4 max-xl:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 gap-5">
            {[1, 2, 3, 4].map(n => <SkeletonCard key={n} />)}
          </div>
        </div>
      ) : relatedProducts.length > 0 ? (
        <div>
          <div className="font-syne text-xl font-extrabold text-gray-800 flex items-center gap-2 mb-6 before:content-[''] before:w-1 before:h-5 before:bg-blue before:rounded-sm before:inline-block">
            Related Products
          </div>
          <ProductGrid 
            products={relatedProducts} 
            toggleWishlist={toggleWishlist} 
            addToCart={addToCart} 
            wishlist={wishlist} 
          />
        </div>
      ) : null}
    </div>
  );
};

export default ProductDetail;
