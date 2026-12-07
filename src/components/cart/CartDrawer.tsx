"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ShieldCheck,
  Tag,
  Check,
  Sparkles,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

export default function CartDrawer() {
  const router = useRouter();
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    shipping,
    discount,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    totalAmount,
    totalItems,
  } = useCart();

  const [couponInput, setCouponInput] = useState("");
  const [couponMsg, setCouponMsg] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    if (res.success) {
      setCouponMsg({ text: res.message, isError: false });
      setCouponInput("");
    } else {
      setCouponMsg({ text: res.message, isError: true });
    }
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    router.push("/checkout");
  };

  // Free shipping progress calculation (threshold ₹2,999)
  const freeShippingThreshold = 2999;
  const progressPercent = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Dark Luxury Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-navy-950/80 backdrop-blur-sm transition-opacity duration-300"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-navy-900 border-l border-gold-500/30 text-white flex flex-col shadow-2xl shadow-navy-950 animate-in slide-in-from-right duration-300">
          {/* Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between bg-navy-950/60">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold tracking-wide">
                  Corporate Gift Basket
                </h3>
                <p className="text-[11px] text-cream-200/60">
                  {totalItems} {totalItems === 1 ? "item" : "items"} selected
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-lg text-cream-200/60 hover:text-white hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="px-5 py-3 bg-navy-950/80 border-b border-white/5 text-xs">
            {remainingForFreeShipping > 0 ? (
              <p className="text-cream-200/90 mb-1.5 flex items-center justify-between">
                <span>
                  Add{" "}
                  <strong className="text-gold-400 font-semibold">
                    {formatPrice(remainingForFreeShipping)}
                  </strong>{" "}
                  more for <strong className="text-white">Complimentary Pan-India Shipping</strong>
                </span>
                <span className="text-gold-400 font-bold">{progressPercent}%</span>
              </p>
            ) : (
              <p className="text-emerald-400 font-medium flex items-center gap-1.5 mb-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>You unlocked Complimentary Express Pan-India Shipping!</span>
              </p>
            )}
            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-white/5 border border-gold-500/20 mx-auto flex items-center justify-center text-gold-400/60">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-lg font-semibold text-white">
                  Your Gift Basket Is Empty
                </h4>
                <p className="text-xs text-cream-200/60 max-w-xs mx-auto">
                  Explore our curated collections of luxury hampers, smart tumblers, and executive essentials.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-bold rounded-xl transition-all"
                >
                  <span>Explore Curated Gifts</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-white/5 border border-white/5 hover:border-gold-500/30 transition-all space-y-2.5"
                >
                  <div className="flex gap-3">
                    <div className="relative w-18 h-18 rounded-lg overflow-hidden bg-navy-950 flex-shrink-0 border border-white/10">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-1">
                        <h4 className="text-xs font-semibold text-white truncate">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-cream-200/50 hover:text-red-400 transition-colors p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-gold-400 font-bold text-xs mt-1">
                        {formatPrice(item.price)}
                        <span className="text-[10px] text-cream-200/50 font-normal ml-1">
                          / unit
                        </span>
                      </p>

                      {/* Customization Details */}
                      {(item.customLogoName || item.customText || item.customColor) && (
                        <div className="mt-1.5 p-1.5 rounded bg-black/30 text-[10px] space-y-0.5 border border-white/5">
                          {item.customLogoName && (
                            <p className="text-gold-300 truncate">
                              <strong>Logo:</strong> {item.customLogoName}
                            </p>
                          )}
                          {item.customText && (
                            <p className="text-cream-200/80 truncate">
                              <strong>Engraving:</strong> “{item.customText}”
                            </p>
                          )}
                          {item.customColor && (
                            <p className="text-cream-200/80">
                              <strong>Color:</strong> {item.customColor}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quantity & Subtotal for this item */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/5 text-xs">
                    <div className="flex items-center gap-2 border border-white/10 rounded-lg px-2 py-1 bg-navy-950/60">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="text-cream-200/60 hover:text-white transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-semibold text-white min-w-[20px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="text-cream-200/60 hover:text-white transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="font-bold text-white">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Coupon Code & Summary Footer */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-white/10 bg-navy-950/80 space-y-4">
              {/* Coupon Form */}
              <div>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-gold-500/10 border border-gold-500/40 text-xs">
                    <div className="flex items-center gap-1.5 text-gold-400">
                      <Tag className="w-3.5 h-3.5" />
                      <span>
                        Coupon <strong>{appliedCoupon}</strong> Applied
                      </span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-red-400 hover:text-red-300 text-[11px] underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-gold-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="Coupon (e.g. WELCOME10)"
                        className="w-full pl-9 pr-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-white placeholder-cream-200/40 focus:outline-none focus:border-gold-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-3 py-2 bg-white/10 hover:bg-gold-500 hover:text-navy-950 text-xs font-semibold rounded-lg transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponMsg && (
                  <p
                    className={`text-[10px] mt-1 ${
                      couponMsg.isError ? "text-red-400" : "text-emerald-400"
                    }`}
                  >
                    {couponMsg.text}
                  </p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-cream-200/80">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white font-medium">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Privilege Discount</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping & Handling</span>
                  <span>
                    {shipping === 0 ? (
                      <span className="text-emerald-400 font-semibold uppercase text-[10px]">
                        FREE
                      </span>
                    ) : (
                      formatPrice(shipping)
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-white/10">
                  <span>Estimated Total</span>
                  <span className="text-gold-400">{formatPrice(totalAmount)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <button
                  onClick={handleProceedToCheckout}
                  className="w-full py-3.5 px-4 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-navy-950 font-bold rounded-xl text-sm shadow-xl shadow-gold-500/20 flex items-center justify-center gap-2 transition-all duration-300 group"
                >
                  <span>Proceed To Corporate Checkout</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-2 text-center text-xs text-cream-200/70 hover:text-white transition-colors"
                >
                  Continue Shopping
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[10px] text-cream-200/50 pt-1">
                <ShieldCheck className="w-3 h-3 text-gold-400" />
                <span>GST Invoicing & Multi-Location Delivery Available</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
