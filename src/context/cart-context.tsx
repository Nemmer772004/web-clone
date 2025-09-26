'use client';

import React, { createContext, useState, useEffect, useCallback } from 'react';
import type { CartItem } from '@/lib/types';

type CartContextType = {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
};

export const CartContext = createContext<CartContextType>({
  cart: [],
  addToCart: () => {},
  removeFromCart: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
});

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // This effect runs once on the client to indicate it's safe to use browser-specific APIs.
    setIsClient(true);
    
    // Load cart from localStorage only on the client.
    try {
      const storedCart = localStorage.getItem('cart');
      if (storedCart) {
        setCart(JSON.parse(storedCart));
      }
    } catch (e) {
      console.error("Failed to parse cart from localStorage", e);
      localStorage.removeItem('cart');
    }
  }, []);

  useEffect(() => {
    // Save cart to localStorage whenever it changes, but only on the client.
    if (isClient) {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  }, [cart, isClient]);
  
  const removeFromCart = useCallback((productId: string, size: string, color: string) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.size === size &&
            item.color === color
          )
      )
    );
  }, []);

  const addToCart = (newItem: CartItem) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) =>
          item.product.id === newItem.product.id &&
          item.size === newItem.size &&
          item.color === newItem.color
      );

      if (existingItemIndex > -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += newItem.quantity;
        return updatedCart;
      } else {
        return [...prevCart, newItem];
      }
    });
  };

  const updateQuantity = useCallback((productId: string, size: string, color: string, quantity: number) => {
    if (quantity < 1) {
        removeFromCart(productId, size, color);
        return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId &&
        item.size === size &&
        item.color === color
          ? { ...item, quantity }
          : item
      )
    );
  }, [removeFromCart]);
  
  const clearCart = () => {
    setCart([]);
  };
  
  const contextValue = { cart, addToCart, removeFromCart, updateQuantity, clearCart };

  // On the server or before the client has mounted, we can render nothing or a loading state.
  // Rendering the children only after the client has mounted and loaded the cart ensures no hydration mismatch.
  if (!isClient) {
    // You could return a loading skeleton here if you wanted.
    // Returning null is safe and prevents hydration errors.
    return null; 
  }

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};