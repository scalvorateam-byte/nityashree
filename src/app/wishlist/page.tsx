"use client";

import React from "react";
import Link from "next/link";
import { Heart, ShoppingBag, ArrowRight } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { PRODUCTS } from "@/data/mockData";
import ProductCard from "@/components/product/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useWishlist();

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="pt-28 pb-24 bg-cream-50 min-h-screen">
      {/* Banner */}
      <section className="bg-navy-950 text-white py-14 px-4 sm:px-6 border-b border-gold-500/20 mb-10 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-2 relative z-10">
          <span className="text-xs uppercase font-bold tracking-widest text-gold-400">
            Personal Saved Collection
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
            Your Gifting Wishlist
          </h1>
          <p className="text-xs sm:text-sm text-cream-200/75">
            {wishlistedProducts.length} items saved for upcoming celebrations and corporate milestones
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {wishlistedProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlistedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="max-w-md mx-auto p-12 text-center bg-white rounded-3xl border border-charcoal-800/10 shadow-sm space-y-4">
            <div className="w-16 h-16 rounded-full bg-cream-100 flex items-center justify-center mx-auto text-gold-600">
              <Heart className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-xl font-bold text-navy-950">
              Your Wishlist Is Empty
            </h2>
            <p className="text-xs text-charcoal-700/70 leading-relaxed">
              Explore our collection and click the heart icon on any gift to save it for your corporate gifting plan.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 bg-navy-950 text-gold-400 font-bold text-xs rounded-xl shadow-md"
            >
              <span>Explore Gifts Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
