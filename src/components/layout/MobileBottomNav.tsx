"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, Heart, ShoppingBag, User } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { totalItems, setIsCartOpen } = useCart();
  const { totalWishlistItems } = useWishlist();

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Shop", href: "/shop", icon: Compass },
    {
      label: "Wishlist",
      href: "/wishlist",
      icon: Heart,
      badge: totalWishlistItems,
    },
    {
      label: "Cart",
      action: () => setIsCartOpen(true),
      icon: ShoppingBag,
      badge: totalItems,
    },
    { label: "Account", href: "/auth/login", icon: User },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-navy-950/95 backdrop-blur-lg border-t border-gold-500/20 py-2 px-3 safe-area-pb">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.href ? pathname === item.href : false;

          if (item.action) {
            return (
              <button
                key={item.label}
                onClick={item.action}
                className="flex flex-col items-center justify-center flex-1 py-1 relative text-cream-100 hover:text-gold-400 transition-colors"
              >
                <div className="relative">
                  <Icon className="w-5 h-5 text-cream-100" />
                  {item.badge && item.badge > 0 ? (
                    <span className="absolute -top-1.5 -right-2 bg-gold-500 text-navy-950 text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-md">
                      {item.badge}
                    </span>
                  ) : null}
                </div>
                <span className="text-[10px] mt-1 font-medium tracking-wide">
                  {item.label}
                </span>
              </button>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href!}
              className={`flex flex-col items-center justify-center flex-1 py-1 relative transition-colors ${
                isActive ? "text-gold-400 font-semibold" : "text-cream-100/70 hover:text-gold-300"
              }`}
            >
              <div className="relative">
                <Icon
                  className={`w-5 h-5 ${
                    isActive ? "text-gold-400" : "text-cream-100/70"
                  }`}
                />
                {item.badge && item.badge > 0 ? (
                  <span className="absolute -top-1.5 -right-2 bg-gold-500 text-navy-950 text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-md">
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <span className="text-[10px] mt-1 tracking-wide">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
