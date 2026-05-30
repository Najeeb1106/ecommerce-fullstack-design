import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // Load cart from LocalStorage on mount
  useEffect(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem('shophub_cart') || '[]');
      setCart(savedCart);
    } catch (e) {
      console.error("Failed to parse cart local storage", e);
    }
  }, []);

  const saveCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem('shophub_cart', JSON.stringify(newCart));
  };

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const addToCart = (product, customQty = 1) => {
    // Standardize product properties between mock (id) and backend (_id)
    const pid = product._id || product.id;
    const existing = cart.find(x => (x._id || x.id) === pid);
    
    let newCart;
    if (existing) {
      newCart = cart.map(x => (x._id || x.id) === pid ? { ...x, qty: x.qty + customQty } : x);
    } else {
      newCart = [...cart, { ...product, id: pid, _id: pid, qty: customQty }];
    }
    saveCart(newCart);
    showToast(`"${product.name.slice(0, 30)}..." added to cart`);
  };

  const removeFromCart = (id) => {
    const newCart = cart.filter(x => (x._id || x.id) !== id);
    saveCart(newCart);
  };

  const changeQty = (id, delta) => {
    const item = cart.find(x => (x._id || x.id) === id);
    if (item) {
      const newQty = item.qty + delta;
      if (newQty <= 0) {
        removeFromCart(id);
      } else {
        const newCart = cart.map(x => (x._id || x.id) === id ? { ...x, qty: newQty } : x);
        saveCart(newCart);
      }
    }
  };

  const clearCart = () => {
    saveCart([]);
  };

  const toggleCart = () => setIsCartOpen(!isCartOpen);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * 0.08;
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 10;
  const total = subtotal + tax + shipping;

  return (
    <CartContext.Provider value={{
      cart,
      isCartOpen,
      toastMsg,
      cartCount,
      subtotal,
      tax,
      shipping,
      total,
      addToCart,
      removeFromCart,
      changeQty,
      clearCart,
      toggleCart,
      setIsCartOpen,
      showToast
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
