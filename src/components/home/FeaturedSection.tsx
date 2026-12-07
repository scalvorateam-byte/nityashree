import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PRODUCTS } from "@/data/mockData";
import ProductCard from "@/components/product/ProductCard";

export default function FeaturedSection() {
  const featuredProducts = PRODUCTS.slice(0, 8);

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/10 text-gold-600 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-gold-500" />
            <span>Curated For Excellence</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950">
            Premium Gifts, Made Memorable
          </h2>
          <p className="text-sm sm:text-base text-charcoal-700/75 font-light leading-relaxed">
            From handcrafted executive gift boxes to high-utility tech essentials, discover the benchmark of Indian corporate gifting.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Products CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-3 px-8 py-4 bg-navy-950 hover:bg-navy-900 text-cream-100 font-bold text-sm tracking-wide rounded-2xl border border-gold-500/40 hover:border-gold-500 shadow-xl shadow-navy-950/20 transition-all duration-300 group hover:scale-[1.02]"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
