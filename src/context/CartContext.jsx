import { useEffect, useState } from 'react';
import { CartContext } from './contexts';
const readCart = () => {
  try { return JSON.parse(localStorage.getItem('myntra-cart') || '[]'); }
  catch { return []; }
};

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readCart);
  useEffect(() => localStorage.setItem('myntra-cart', JSON.stringify(cart)), [cart]);
  const addToCart = (product, selectedSize = product.sizes?.[0] || 'One size') => setCart((items) => {
    const found = items.find((item) => item.id === product.id && item.selectedSize === selectedSize);
    return found ? items.map((item) => item === found ? { ...item, quantity: item.quantity + 1 } : item) : [...items, { ...product, selectedSize, quantity: 1 }];
  });
  const removeFromCart = (id, selectedSize) => setCart((items) => items.filter((item) => !(item.id === id && item.selectedSize === selectedSize)));
  const updateQuantity = (id, selectedSize, quantity) => quantity < 1 ? removeFromCart(id, selectedSize) : setCart((items) => items.map((item) => item.id === id && item.selectedSize === selectedSize ? { ...item, quantity } : item));
  const clearCart = () => setCart([]);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  return <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartCount }}>{children}</CartContext.Provider>;
}
