import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState(new Set());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem('shophub_cart') || '[]');
      const savedWishlist = new Set(JSON.parse(localStorage.getItem('shophub_wishlist') || '[]'));
      setCart(savedCart);
      setWishlist(savedWishlist);
    } catch(e) {}
  }, []);

  const saveCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem('shophub_cart', JSON.stringify(newCart));
  };

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const addToCart = (product) => {
    const existing = cart.find(x => x.id === product.id);
    if (existing) {
      saveCart(cart.map(x => x.id === product.id ? { ...x, qty: x.qty + 1 } : x));
    } else {
      saveCart([...cart, { ...product, qty: 1 }]);
    }
    showToast(`"${product.name.slice(0, 30)}..." added to cart`);
  };

  const removeFromCart = (id) => {
    saveCart(cart.filter(x => x.id !== id));
  };

  const changeQty = (id, delta) => {
    const item = cart.find(x => x.id === id);
    if (item) {
      const newQty = item.qty + delta;
      if (newQty <= 0) {
        removeFromCart(id);
      } else {
        saveCart(cart.map(x => x.id === id ? { ...x, qty: newQty } : x));
      }
    }
  };

  const toggleWishlist = (id) => {
    const newWishlist = new Set(wishlist);
    if (newWishlist.has(id)) {
      newWishlist.delete(id);
    } else {
      newWishlist.add(id);
      showToast('Added to wishlist ❤️');
    }
    setWishlist(newWishlist);
    localStorage.setItem('shophub_wishlist', JSON.stringify([...newWishlist]));
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans bg-[#f5f6f8] text-gray-800">
        <Navbar cartCount={cart.reduce((sum, item) => sum + item.qty, 0)} toggleCart={() => setIsCartOpen(!isCartOpen)} />
        
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home toggleWishlist={toggleWishlist} addToCart={addToCart} wishlist={wishlist} />} />
            <Route path="/products" element={<Products toggleWishlist={toggleWishlist} addToCart={addToCart} wishlist={wishlist} />} />
            <Route path="/product/:id" element={<ProductDetail toggleWishlist={toggleWishlist} addToCart={addToCart} wishlist={wishlist} />} />
            <Route path="/cart" element={<Cart cart={cart} changeQty={changeQty} removeFromCart={removeFromCart} />} />
          </Routes>
        </div>

        <Footer />
        <CartSidebar 
          cart={cart} 
          isOpen={isCartOpen} 
          toggleCart={() => setIsCartOpen(!isCartOpen)} 
          removeFromCart={removeFromCart} 
          changeQty={changeQty} 
        />

        {/* TOAST */}
        <div className={`fixed bottom-6 right-6 bg-gray-800 text-white px-5 py-3 rounded text-sm shadow-xl transition-all duration-300 z-[300] flex items-center gap-2 pointer-events-none ${toastMsg ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          <span className="text-green text-base">✔</span>
          <span>{toastMsg}</span>
        </div>
      </div>
    </Router>
  );
}

export default App;
