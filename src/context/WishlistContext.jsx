import { useEffect, useState } from 'react';
import { WishlistContext } from './contexts';
const readWishlist = () => {
  try { return JSON.parse(localStorage.getItem('myntra-wishlist') || '[]'); }
  catch { return []; }
};

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(readWishlist);
  useEffect(() => localStorage.setItem('myntra-wishlist', JSON.stringify(wishlist)), [wishlist]);
  const addToWishlist = (product) => setWishlist((items) => items.some((item) => item.id === product.id) ? items : [...items, product]);
  const removeFromWishlist = (id) => setWishlist((items) => items.filter((item) => item.id !== id));
  const toggleWishlist = (product) => setWishlist((items) => items.some((item) => item.id === product.id) ? items.filter((item) => item.id !== product.id) : [...items, product]);
  const isWishlisted = (id) => wishlist.some((item) => item.id === id);
  return <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, toggleWishlist, isWishlisted, wishlistCount: wishlist.length }}>{children}</WishlistContext.Provider>;
}
