import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import ProductGrid from '../components/ProductGrid';
import SkeletonCard from '../components/SkeletonCard';
import { productAPI } from '../api/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Products = () => {
  const { addToCart } = useCart();
  const { toggleWishlist, wishlist } = useWishlist();
  
  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get('category') || 'all';
  const urlSearch = searchParams.get('search') || '';

  const [currentCategory, setCategory] = useState(urlCategory);
  const [searchQuery, setSearchQuery] = useState(urlSearch);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [ratingFilter, setRatingFilter] = useState(null);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [sortBy, setSortBy] = useState('createdAt');

  const [productsList, setProductsList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Synchronize category and search from URL search parameters
  useEffect(() => {
    setCategory(urlCategory);
  }, [urlCategory]);

  useEffect(() => {
    setSearchQuery(urlSearch);
  }, [urlSearch]);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const params = {
        category: currentCategory !== 'all' ? currentCategory : undefined,
        search: searchQuery || undefined,
        sort: sortBy,
        minPrice: minPrice || undefined,
        maxPrice: maxPrice || undefined,
        rating: ratingFilter || undefined,
      };
      const res = await productAPI.getAll(params);
      if (res.data?.success) {
        let data = res.data.data;
        // Client-side brand filter fallback if selectedBrands is populated
        if (selectedBrands.length > 0) {
          data = data.filter(p => selectedBrands.includes(p.brand));
        }
        setProductsList(data);
      }
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [currentCategory, searchQuery, sortBy]);

  const applyFilters = () => {
    fetchProducts();
  };

  const handleCategoryChange = (catId) => {
    setCategory(catId);
    const newParams = new URLSearchParams(searchParams);
    if (catId === 'all') {
      newParams.delete('category');
    } else {
      newParams.set('category', catId);
    }
    setSearchParams(newParams);
  };

  const handleSortChange = (e) => {
    const val = e.target.value;
    if (val.includes('Low to High')) {
      setSortBy('price_asc');
    } else if (val.includes('High to Low')) {
      setSortBy('price_desc');
    } else if (val.includes('Customer Rating')) {
      setSortBy('rating');
    } else {
      setSortBy('createdAt');
    }
  };

  const handleClearFilters = () => {
    setCategory('all');
    setMinPrice('');
    setMaxPrice('');
    setRatingFilter(null);
    setSelectedBrands([]);
    setSortBy('createdAt');
    setSearchParams({});
  };

  return (
    <div className="max-w-[1280px] mx-auto px-5 py-8">
      <div className="mb-6 flex justify-between items-end border-b border-gray-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold font-syne text-gray-800">
            {currentCategory === 'all' ? 'All Products' : currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1)}
          </h1>
          <div className="text-sm text-gray-500 mt-1">Showing {productsList.length} results</div>
        </div>
        <select 
          value={
            sortBy === 'price_asc' ? 'Price: Low to High' :
            sortBy === 'price_desc' ? 'Price: High to Low' :
            sortBy === 'rating' ? 'Customer Rating' : 'Sort by: Featured'
          } 
          onChange={handleSortChange}
          className="border border-gray-200 rounded p-2 text-sm text-gray-700 bg-white cursor-pointer outline-none focus:border-blue"
        >
          <option value="Sort by: Featured">Sort by: Featured</option>
          <option value="Price: Low to High">Price: Low to High</option>
          <option value="Price: High to Low">Price: High to Low</option>
          <option value="Customer Rating">Customer Rating</option>
        </select>
      </div>

      <div className="grid grid-cols-[220px_1fr] gap-6 max-lg:grid-cols-1">
        <Sidebar 
          currentCategory={currentCategory} 
          setCategory={handleCategoryChange}
          minPrice={minPrice}
          setMinPrice={setMinPrice}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          ratingFilter={ratingFilter}
          setRatingFilter={setRatingFilter}
          selectedBrands={selectedBrands}
          setSelectedBrands={setSelectedBrands}
          applyFilters={applyFilters}
        />
        
        <main>
          {isLoading ? (
            <div className="grid grid-cols-3 max-xl:grid-cols-2 max-sm:grid-cols-1 gap-6">
              {[1, 2, 3, 4, 5, 6].map(n => <SkeletonCard key={n} />)}
            </div>
          ) : productsList.length > 0 ? (
            <ProductGrid 
              products={productsList} 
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
                onClick={handleClearFilters}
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
