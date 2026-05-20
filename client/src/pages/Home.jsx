import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import ProductGrid from '../components/ProductGrid';
import ProductCard from '../components/ProductCard';
import { products } from '../data';
import SkeletonCard from '../components/SkeletonCard';

const Home = ({ toggleWishlist, addToCart, wishlist }) => {
  const [currentCategory, setCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [currentCategory]);

  const filtered = currentCategory === 'all' ? products : products.filter(p => p.category === currentCategory);
  const featured = currentCategory === 'all' ? products.slice(0, 8) : filtered.slice(0, 8);
  const dealItems = [...products].sort(() => Math.random() - 0.5).slice(0, 4);
  const homeItems = products.filter(p => p.category === 'home');
  const elItems = products.filter(p => p.category === 'electronics' || p.category === 'cameras');
  const recItems = [...products].sort(() => Math.random() - 0.5).slice(0, 6);

  return (
    <div className="max-w-[1280px] mx-auto px-5">
      <div className="grid grid-cols-[220px_1fr] gap-5 py-5 max-lg:grid-cols-1">
        <Sidebar currentCategory={currentCategory} setCategory={setCategory} />

        <main>
          {/* HERO */}
          <div className="bg-gradient-to-br from-[#1a7a6e] via-[#3dbda7] to-[#4ecdc4] rounded-xl overflow-hidden relative min-h-[260px] flex items-center p-8 mb-6 max-lg:min-h-[200px] transition-all duration-500 hover:shadow-lg group">
            <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
            <div className="relative z-10 max-w-[360px] bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-xl transition-transform duration-500 group-hover:-translate-y-1">
              <span className="bg-white/20 text-white text-[11px] font-bold tracking-wide uppercase px-2.5 py-1 rounded-full inline-block mb-2.5 shadow-sm">
                🔥 Latest Trending
              </span>
              <h1 className="font-syne text-[32px] font-extrabold text-white leading-[1.1] mb-4 drop-shadow-sm">
                Latest <span className="text-[#ffe066]">Electronic</span> Items
              </h1>
              <button 
                className="bg-white text-blue text-sm font-bold border-none rounded px-7 py-3 cursor-pointer transition-all duration-300 hover:bg-blue hover:text-white hover:shadow-lg hover:-translate-y-0.5"
                onClick={() => setCategory('electronics')}
              >
                Shop Now →
              </button>
            </div>
            <div className="absolute right-0 bottom-0 top-0 w-[55%] flex items-end justify-center gap-3 p-5 max-lg:hidden">
              <img 
                className="object-contain drop-shadow-2xl h-[200px]" 
                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80" 
                alt="iPhone" 
              />
              <img 
                className="object-contain drop-shadow-2xl h-[160px]" 
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80" 
                alt="Headphones" 
              />
            </div>
            <div className="absolute top-5 right-5 bg-orange text-white text-[11px] font-bold px-3.5 py-1.5 rounded-full">
              UP TO 50% OFF
            </div>
          </div>

          {/* MINI BANNERS */}
          <div className="grid grid-cols-3 gap-4 mb-6 max-md:grid-cols-1">
            <div className="rounded-xl p-5 relative overflow-hidden min-h-[120px] flex flex-col justify-end cursor-pointer transition-transform hover:-translate-y-0.5 hover:shadow-md bg-gradient-to-br from-[#1565D8] to-[#42A5F5]">
              <h3 className="text-[15px] font-bold text-white mb-1">Latest Smartphones</h3>
              <p className="text-xs text-white/80">iPhone 15, Galaxy S24 & more</p>
              <div className="text-xs font-bold text-[#ffe066] mt-1.5">Explore Now →</div>
            </div>
            <div className="rounded-xl p-5 relative overflow-hidden min-h-[120px] flex flex-col justify-end cursor-pointer transition-transform hover:-translate-y-0.5 hover:shadow-md bg-gradient-to-br from-[#2e7d32] to-[#66bb6a]">
              <h3 className="text-[15px] font-bold text-white mb-1">Home & Outdoor</h3>
              <p className="text-xs text-white/80">Refresh your living space</p>
              <div className="text-xs font-bold text-[#ffe066] mt-1.5">Shop Now →</div>
            </div>
            <div className="rounded-xl p-5 relative overflow-hidden min-h-[120px] flex flex-col justify-end cursor-pointer transition-transform hover:-translate-y-0.5 hover:shadow-md bg-gradient-to-br from-[#6a1b9a] to-[#ab47bc]">
              <h3 className="text-[15px] font-bold text-white mb-1">Fashion Week</h3>
              <p className="text-xs text-white/80">Up to 70% off clothing</p>
              <div className="text-xs font-bold text-[#ffe066] mt-1.5">View Deals →</div>
            </div>
          </div>

          {/* CATEGORY CARDS */}
          <div className="grid grid-cols-6 gap-3 mb-6 max-lg:grid-cols-4 max-sm:grid-cols-3">
            {[
              { id: 'mobiles', icon: '📱', name: 'Mobiles' },
              { id: 'electronics', icon: '🎧', name: 'Audio' },
              { id: 'laptops', icon: '💻', name: 'Laptops' },
              { id: 'cameras', icon: '📷', name: 'Cameras' },
              { id: 'watches', icon: '⌚', name: 'Watches' },
              { id: 'home', icon: '🏠', name: 'Home' },
            ].map(cat => (
              <div 
                key={cat.id} 
                className="bg-white rounded-xl py-4 px-3 text-center cursor-pointer transition-all shadow-sm hover:shadow-md hover:bg-blue-light hover:text-blue hover:-translate-y-0.5"
                onClick={() => setCategory(cat.id)}
              >
                <div className="text-[28px] mb-2">{cat.icon}</div>
                <div className="text-xs font-semibold">{cat.name}</div>
              </div>
            ))}
          </div>

          {/* FEATURED PRODUCTS */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="font-syne text-lg font-extrabold text-gray-800 flex items-center gap-2 before:content-[''] before:w-1 before:h-5 before:bg-blue before:rounded-sm before:inline-block">
                Featured Products
              </div>
              <div className="text-[13px] text-blue font-semibold cursor-pointer flex items-center gap-1 hover:underline transition-all hover:translate-x-1" onClick={() => setCategory('all')}>
                View All →
              </div>
            </div>
            {isLoading ? (
              <div className="grid grid-cols-4 max-xl:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 gap-5">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <SkeletonCard key={n} />)}
              </div>
            ) : (
              <ProductGrid products={featured} toggleWishlist={toggleWishlist} addToCart={addToCart} wishlist={wishlist} />
            )}
          </div>

          {/* DEALS */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="font-syne text-lg font-extrabold text-gray-800 flex items-center gap-2 before:content-[''] before:w-1 before:h-5 before:bg-blue before:rounded-sm before:inline-block">
                Deals & Offers
              </div>
              <div className="flex items-center gap-3">
                <span className="chip">⏰ Ends in: <span>05:42:17</span></span>
                <div className="text-[13px] text-blue font-semibold cursor-pointer hover:underline">View All →</div>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-sm:grid-cols-2">
              {dealItems.map(p => {
                const pct = Math.floor(Math.random() * 70) + 20;
                return (
                  <div key={p.id} className="bg-white rounded-xl p-4 shadow-sm flex flex-col items-center gap-2.5 text-center transition-all cursor-pointer hover:shadow-md hover:-translate-y-0.5">
                    <img className="w-[120px] h-[120px] object-contain" src={p.img} alt={p.name} />
                    <div className="bg-gray-800 text-white text-[11px] font-semibold px-2.5 py-[3px] rounded tracking-wide">Limited Deal</div>
                    <div className="text-[13px] font-semibold line-clamp-1">{p.name}</div>
                    <div className="text-lg font-extrabold text-blue">${p.price.toFixed(2)}</div>
                    {p.oldPrice && <small className="text-gray-400 line-through">${p.oldPrice.toFixed(2)}</small>}
                    <div className="w-full">
                      <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-orange rounded-full" style={{ width: `${pct}%` }}></div>
                      </div>
                      <div className="text-[11px] text-gray-400 mt-1">{pct}% sold</div>
                    </div>
                    <button className="w-full bg-blue text-white border-none rounded py-2 text-xs font-semibold mt-1 cursor-pointer hover:bg-blue-dark" onClick={(e) => { e.stopPropagation(); addToCart(p); }}>
                      Add to Cart
                    </button>
                  </div>
                )
              })}
            </div>
          </div>

          {/* BANNER CTA */}
          <div className="bg-gradient-to-br from-[#1565D8] via-[#1976D2] to-[#42A5F5] rounded-xl p-8 flex items-center justify-between gap-5 mb-6 max-sm:flex-col max-sm:text-center max-sm:p-6">
            <div>
              <h2 className="font-syne text-[22px] font-extrabold text-white mb-1.5">An Easy Way to Send Requests to All Suppliers</h2>
              <p className="text-[13px] text-white/80 max-w-[360px]">Save time by sending one sourcing request to multiple suppliers. Compare quotes and choose the best deal.</p>
            </div>
            <div className="flex gap-2.5 flex-wrap justify-center">
              <input className="bg-white/15 border border-white/30 text-white rounded px-4 py-2.5 text-[13px] min-w-[180px] outline-none placeholder:text-white/60" type="text" placeholder="What item are you looking for?" />
              <input className="bg-white/15 border border-white/30 text-white rounded px-4 py-2.5 text-[13px] min-w-[80px] max-w-[100px] outline-none placeholder:text-white/60" type="number" placeholder="Qty" />
              <button className="bg-white text-blue border-none rounded px-6 py-2.5 text-[13px] font-bold cursor-pointer whitespace-nowrap hover:bg-orange hover:text-white transition-colors">Send Inquiry</button>
            </div>
          </div>

          {/* HORIZONTAL SCROLL SECTIONS */}
          {[
            { title: 'Home & Outdoor', items: homeItems },
            { title: 'Consumer Electronics', items: elItems }
          ].map((section, idx) => (
            <div key={idx} className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="font-syne text-lg font-extrabold text-gray-800 flex items-center gap-2 before:content-[''] before:w-1 before:h-5 before:bg-blue before:rounded-sm before:inline-block">
                  {section.title}
                </div>
                <div className="text-[13px] text-blue font-semibold cursor-pointer hover:underline">View All →</div>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
                {section.items.map(p => (
                  <div key={p.id} className="flex-none w-[180px]">
                    <ProductCard product={p} toggleWishlist={toggleWishlist} addToCart={addToCart} inWishlist={wishlist.has(p.id)} />
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* RECOMMENDED */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="font-syne text-lg font-extrabold text-gray-800 flex items-center gap-2 before:content-[''] before:w-1 before:h-5 before:bg-blue before:rounded-sm before:inline-block">
                Recommended For You
              </div>
              <div className="text-[13px] text-blue font-semibold cursor-pointer hover:underline transition-all hover:translate-x-1">View All →</div>
            </div>
            {isLoading ? (
              <div className="grid grid-cols-4 max-xl:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 gap-5">
                {[1, 2, 3, 4].map(n => <SkeletonCard key={n} />)}
              </div>
            ) : (
              <ProductGrid products={recItems} toggleWishlist={toggleWishlist} addToCart={addToCart} wishlist={wishlist} />
            )}
          </div>

        </main>
      </div>
    </div>
  );
};

export default Home;
