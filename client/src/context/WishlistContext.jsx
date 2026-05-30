import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { authAPI } from '../api/api';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  const [wishlist, setWishlist] = useState(new Set());

  // Load wishlist on startup or login
  useEffect(() => {
    const loadWishlist = () => {
      if (isAuthenticated && user?.wishlist) {
        // user.wishlist can be an array of objects or strings
        const ids = user.wishlist.map(item => typeof item === 'object' ? item._id : item);
        setWishlist(new Set(ids));
      } else {
        try {
          const savedWishlist = JSON.parse(localStorage.getItem('shophub_wishlist') || '[]');
          setWishlist(new Set(savedWishlist));
        } catch (e) {
          setWishlist(new Set());
        }
      }
    };

    loadWishlist();
  }, [isAuthenticated, user]);

  const toggleWishlist = async (productId) => {
    const pid = productId.toString();
    const updated = new Set(wishlist);

    if (isAuthenticated) {
      try {
        const res = await authAPI.toggleWishlist(pid);
        if (res.data?.success) {
          setWishlist(new Set(res.data.wishlist));
        }
      } catch (error) {
        console.error("Failed to toggle server wishlist:", error);
      }
    } else {
      if (updated.has(pid)) {
        updated.delete(pid);
      } else {
        updated.add(pid);
      }
      setWishlist(updated);
      localStorage.setItem('shophub_wishlist', JSON.stringify([...updated]));
    }
  };

  const inWishlist = (productId) => {
    if (!productId) return false;
    return wishlist.has(productId.toString());
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, inWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
