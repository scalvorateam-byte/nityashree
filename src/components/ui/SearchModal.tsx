"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X, TrendingUp, Sparkles, ArrowRight, CornerDownLeft } from "lucide-react";
import { PRODUCTS, CATEGORIES } from "@/data/mockData";
import { formatPrice } from "@/lib/utils";
import { Product } from "@/types";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const POPULAR_SEARCHES = [
  "Executive Gift Box",
  "Employee Welcome Kit",
  "Smart Tumbler",
  "Backpack",
  "Diwali Hampers",
  "Desk Mat",
];

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setQuery("");
      setResults([]);
    }
  }, [isOpen]);

  // Search logic
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const q = query.toLowerCase();
    const filtered = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
    setResults(filtered);
  }, [query]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      {/* Dark Luxury Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-navy-950/85 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-3xl bg-navy-900 border border-gold-500/30 rounded-2xl shadow-2xl shadow-navy-950/80 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* Search Header Bar */}
        <div className="flex items-center px-4 sm:px-6 py-4 border-b border-white/10">
          <Search className="w-6 h-6 text-gold-400 mr-3 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search luxury hampers, tumblers, welcome kits, backpacks..."
            className="w-full bg-transparent text-white placeholder-cream-200/50 text-base sm:text-lg focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 text-cream-200/60 hover:text-white mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 text-xs uppercase tracking-wider text-cream-200/60 hover:text-white border border-white/10 rounded-md hover:border-gold-500/40 transition-colors"
          >
            ESC
          </button>
        </div>

        {/* Search Body */}
        <div className="p-4 sm:p-6 max-h-[65vh] overflow-y-auto">
          {query.trim() ? (
            <div>
              <div className="flex items-center justify-between mb-4 text-xs font-semibold text-gold-400 uppercase tracking-wider">
                <span>Search Results ({results.length})</span>
                {results.length > 0 && (
                  <Link
                    href={`/shop?q=${encodeURIComponent(query)}`}
                    onClick={onClose}
                    className="hover:underline flex items-center gap-1 text-cream-200"
                  >
                    View in Shop <ArrowRight className="w-3 h-3" />
                  </Link>
                )}
              </div>

              {results.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/shop/${product.slug}`}
                      onClick={onClose}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-gold-500/40 transition-all group"
                    >
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-navy-950 flex-shrink-0">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] text-gold-400 font-semibold uppercase tracking-wider block truncate">
                          {product.category}
                        </span>
                        <h4 className="text-white text-sm font-medium truncate group-hover:text-gold-300 transition-colors">
                          {product.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-white font-bold text-xs">
                            {formatPrice(product.price)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-cream-200/50 line-through text-[11px]">
                              {formatPrice(product.originalPrice)}
                            </span>
                          )}
                        </div>
                      </div>
                      <CornerDownLeft className="w-4 h-4 text-cream-200/40 group-hover:text-gold-400 transition-colors" />
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center text-cream-200/70 space-y-2">
                  <p className="text-base font-serif text-white">
                    No gifts matching “{query}”
                  </p>
                  <p className="text-xs">
                    Try searching for “Executive”, “Tumbler”, “Backpack”, or “Welcome Kit”.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {/* Popular Searches */}
              <div>
                <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-gold-400 font-bold mb-3">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Trending Searches</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_SEARCHES.map((item) => (
                    <button
                      key={item}
                      onClick={() => setQuery(item)}
                      className="px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-gold-500/20 text-xs text-cream-100 hover:text-gold-300 border border-white/10 hover:border-gold-500/40 transition-colors flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3 h-3 text-gold-400" />
                      <span>{item}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Categories Quick Nav */}
              <div>
                <p className="text-xs uppercase tracking-wider text-gold-400 font-bold mb-3">
                  Explore Collections
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {CATEGORIES.slice(0, 8).map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/shop?category=${cat.slug}`}
                      onClick={onClose}
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-gold-500/30 text-xs text-cream-100 font-medium truncate block text-center transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Hint */}
        <div className="px-6 py-3 bg-navy-950/70 border-t border-white/5 flex items-center justify-between text-[11px] text-cream-200/50">
          <span>Tip: You can search by occasion, budget, or gift category</span>
          <span className="hidden sm:inline">Press ESC to close</span>
        </div>
      </div>
    </div>
  );
}
