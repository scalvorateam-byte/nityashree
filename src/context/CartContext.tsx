"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { CartItem } from "@/types";

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "id">) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  totalItems: number;
  subtotal: number;
  discount: number;
  couponCode: string;
  appliedCoupon: string | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  shipping: number;
  totalAmount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponDiscountPercent, setCouponDiscountPercent] = useState(0);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("mityshree_cart");
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (e) {
      console.error("Failed to load cart from localStorage", e);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("mityshree_cart", JSON.stringify(cart));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  }, [cart]);

  const addToCart = (item: Omit<CartItem, "id">) => {
    setCart((prev) => {
      // Check if identical item (same product, same customization text and logo) exists
      const existingIndex = prev.findIndex(
        (i) =>
          i.productId === item.productId &&
          i.customText === item.customText &&
          i.customLogoName === item.customLogoName &&
          i.customColor === item.customColor
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += item.quantity;
        return updated;
      }

      const newItem: CartItem = {
        ...item,
        id: `cart-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      };
      return [...prev, newItem];
    });

    // Auto open drawer on add
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    setCouponDiscountPercent(0);
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const subtotal = cart.reduce((acc, item) => {
    // Check if bulk discount applies
    let itemPrice = item.price;
    if (item.bulkDiscountPercent) {
      itemPrice = itemPrice * (1 - item.bulkDiscountPercent / 100);
    }
    return acc + itemPrice * item.quantity;
  }, 0);

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === "WELCOME10") {
      setAppliedCoupon("WELCOME10");
      setCouponDiscountPercent(10);
      return { success: true, message: "10% Welcome Discount applied!" };
    }
    if (clean === "CORPORATE20") {
      if (subtotal < 10000) {
        return {
          success: false,
          message: "CORPORATE20 requires a minimum order value of ₹10,000",
        };
      }
      setAppliedCoupon("CORPORATE20");
      setCouponDiscountPercent(20);
      return { success: true, message: "20% Corporate Privilege Discount applied!" };
    }
    if (clean === "LUXURY5") {
      setAppliedCoupon("LUXURY5");
      setCouponDiscountPercent(5);
      return { success: true, message: "5% Luxury tier discount applied!" };
    }
    return { success: false, message: "Invalid coupon code. Try WELCOME10 or CORPORATE20" };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponDiscountPercent(0);
  };

  const discount = Math.round((subtotal * couponDiscountPercent) / 100);

  // Free shipping above ₹2,999, else ₹150
  const shipping = subtotal > 2999 || subtotal === 0 ? 0 : 150;

  const totalAmount = Math.max(0, subtotal - discount + shipping);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        totalItems,
        subtotal,
        discount,
        couponCode,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        shipping,
        totalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
