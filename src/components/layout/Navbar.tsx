"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  Sparkles,
  PhoneCall,
  ArrowRight,
} from "lucide-react";
import Logo from "@/components/brand/Logo";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onOpenSearch: () => void;
}

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Shop Gifts", href: "/shop" },
  { name: "Corporate Gifting", href: "/corporate-gifting" },
  { name: "Custom Branding", href: "/custom-branding" },
  { name: "Occasions", href: "/occasions" },
  { name: "Bulk Orders", href: "/bulk-orders" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar({ onOpenSearch }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { totalItems, setIsCartOpen } = useCart();
  const { totalWishlistItems } = useWishlist();

  // Determine if on homepage with full-bleed dark hero
  const isHomePage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Navbar appearance based on scroll and page
  const navBgClass = isScrolled
    ? "glass-navy shadow-luxury-card py-3 transition-all duration-500"
    : isHomePage
    ? "bg-gradient-to-b from-navy-950/90 via-navy-950/50 to-transparent py-5 transition-all duration-500"
    : "glass-navy border-b border-gold-500/10 py-4 transition-all duration-500";

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${navBgClass}`}>
        {/* Top VIP Announcement Strip */}
        <div className={`hidden md:flex justify-between items-center max-w-7xl mx-auto px-6 mb-2 pb-2 border-b border-white/10 text-[11px] text-cream-200/80 transition-all duration-300 ${isScrolled ? "opacity-0 h-0 overflow-hidden m-0 p-0 border-none" : "opacity-100"}`}>
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
            <span className="font-medium tracking-wide">
              PAN-India Direct Delivery | Complimentary Custom Logo Engraving on 50+ Units
            </span>
          </div>
          <div className="flex items-center gap-4 text-cream-100">
            <Link
              href="/bulk-orders"
              className="hover:text-gold-400 transition-colors flex items-center gap-1 font-medium"
            >
              Corporate Inquiries <ArrowRight className="w-3 h-3" />
            </Link>
            <span className="text-white/20">|</span>
            <a
              href="tel:+919876543210"
              className="hover:text-gold-400 transition-colors flex items-center gap-1"
            >
              <PhoneCall className="w-3 h-3 text-gold-400" />
              +91 7420897008
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo
              variant="light"
              size={isScrolled ? "sm" : "md"}
              showTagline={!isScrolled}
            />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-3 py-1.5 text-xs xl:text-sm font-medium tracking-wide rounded-md transition-all duration-200 ${
                    isActive
                      ? "text-gold-400 font-semibold"
                      : "text-cream-100/90 hover:text-gold-300 hover:bg-white/5"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              aria-label="Search corporate gifts"
              className="p-2 text-cream-100 hover:text-gold-400 hover:bg-white/5 rounded-full transition-colors relative group"
            >
              <Search className="w-5 h-5 transition-transform group-hover:scale-110" />
            </button>

            {/* Wishlist Icon */}
            <Link
              href="/wishlist"
              aria-label="View Wishlist"
              className="p-2 text-cream-100 hover:text-gold-400 hover:bg-white/5 rounded-full transition-colors relative group hidden sm:inline-flex"
            >
              <Heart className="w-5 h-5 transition-transform group-hover:scale-110" />
              {totalWishlistItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold-500 text-navy-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-md animate-scale-in">
                  {totalWishlistItems}
                </span>
              )}
            </Link>

            {/* Shopping Cart Drawer Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Open Shopping Cart"
              className="p-2 text-cream-100 hover:text-gold-400 hover:bg-white/5 rounded-full transition-colors relative group"
            >
              <ShoppingBag className="w-5 h-5 transition-transform group-hover:scale-110" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold-500 text-navy-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-md animate-scale-in">
                  {totalItems}
                </span>
              )}
            </button>

            {/* User Account / Login */}
            <Link
              href="/auth/login"
              aria-label="Account Login"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold tracking-wider uppercase text-gold-400 border border-gold-500/40 rounded-full hover:bg-gold-500 hover:text-navy-950 transition-all duration-300 shadow-sm shadow-gold-500/10"
            >
              <User className="w-3.5 h-3.5" />
              <span>Login</span>
            </Link>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="p-2 text-cream-100 hover:text-gold-400 hover:bg-white/5 rounded-lg lg:hidden transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-gold-400" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Animated Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 bg-navy-950/98 backdrop-blur-xl pt-24 pb-12 px-6 flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <div className="space-y-4">
              <div className="border-b border-gold-500/20 pb-4 mb-4">
                <p className="text-xs uppercase tracking-[0.2em] text-gold-400 font-semibold mb-1">
                  Mityshree Navigation
                </p>
                <p className="text-xs text-cream-200/70">
                  Thoughtful Gifts. Stronger Relationships.
                </p>
              </div>

              <div className="flex flex-col space-y-2">
                {NAV_LINKS.map((link, idx) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center justify-between py-2.5 px-3 rounded-lg text-base font-medium tracking-wide transition-colors ${
                          isActive
                            ? "bg-gold-500/10 text-gold-400 border border-gold-500/30"
                            : "text-cream-100 hover:text-gold-300 hover:bg-white/5"
                        }`}
                      >
                        <span>{link.name}</span>
                        <ArrowRight className="w-4 h-4 opacity-40" />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Mobile Footer CTAs */}
            <div className="pt-6 border-t border-gold-500/20 space-y-3">
              <Link
                href="/bulk-orders"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-3 px-4 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 text-navy-950 font-bold rounded-xl text-center text-sm shadow-lg shadow-gold-500/20 flex items-center justify-center gap-2"
              >
                <span>Request Corporate Bulk Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="grid grid-cols-2 gap-2 text-center text-xs">
                <Link
                  href="/auth/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-2.5 px-3 border border-white/10 rounded-lg text-cream-100 hover:border-gold-500/50"
                >
                  My Account
                </Link>
                <Link
                  href="/wishlist"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-2.5 px-3 border border-white/10 rounded-lg text-cream-100 hover:border-gold-500/50 flex items-center justify-center gap-1"
                >
                  <Heart className="w-3.5 h-3.5 text-gold-400" />
                  Wishlist ({totalWishlistItems})
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
