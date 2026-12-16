"use client";

import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "gift_studio_cart_items";

function parsePrice(rawPrice) {
  if (typeof rawPrice === "number") {
    return Number.isFinite(rawPrice) ? rawPrice : 0;
  }
  if (!rawPrice) return 0;
  const cleaned = String(rawPrice).replace(/[^0-9.]/g, "");
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : 0;
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Page load / mount par localStorage se saved cart items load karna
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCartItems(parsed);
        }
      }
    } catch (error) {
      // ignore storage read error
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Jab bhi cartItems update ho, localStorage mein save karna
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      // ignore storage write error
    }
  }, [cartItems, isHydrated]);

  function openCart() {
    setIsCartOpen(true);
  }

  function closeCart() {
    setIsCartOpen(false);
  }

  function addToCart(product, option = "Standard") {
    if (!product) return;

    const existingItem = cartItems.find(
      (item) => item.id === product.id && item.option === option
    );

    if (existingItem) {
      const updatedCart = cartItems.map((item) => {
        if (item.id === product.id && item.option === option) {
          return { ...item, qty: item.qty + 1 };
        }
        return item;
      });
      setCartItems(updatedCart);
    } else {
      setCartItems([...cartItems, { ...product, option, qty: 1 }]);
    }
  }

  function updateQty(id, option, delta) {
    const updatedCart = cartItems
      .map((item) => {
        if (item.id === id && item.option === option) {
          return { ...item, qty: item.qty + delta };
        }
        return item;
      })
      .filter((item) => item.qty > 0);

    setCartItems(updatedCart);
  }

  function removeFromCart(id, option) {
    const remainingItems = cartItems.filter(
      (item) => !(item.id === id && item.option === option)
    );
    setCartItems(remainingItems);
  }

  let totalCount = 0;
  let subtotal = 0;

  for (let i = 0; i < cartItems.length; i++) {
    const item = cartItems[i];
    const unitPrice = parsePrice(item.price ?? item.cost ?? item.amount);
    totalCount = totalCount + item.qty;
    subtotal = subtotal + unitPrice * item.qty;
  }

  function clearCart() {
    setCartItems([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      // ignore storage clear error
    }
  }
  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalCount,
        subtotal,
        isCartOpen,
        openCart,
        closeCart,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}