import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { CATEGORIES } from "@/data/mockData";

export default function CategorySection() {
  return (
    <section className="py-24 bg-cream-100 relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-gold-600 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-gold-500" />
              <span>Bespoke Collections</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950">
              Find The Perfect Gift
            </h2>
            <p className="text-sm text-charcoal-700/75 max-w-xl font-light">
              Explore thoughtfully curated gifting categories designed to reflect distinction, corporate gratitude, and timeless elegance.
            </p>
          </div>

          <Link
            href="/shop"
            className="mt-6 md:mt-0 inline-flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-navy-950 hover:text-gold-600 group transition-colors"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className="group relative h-80 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-charcoal-800/10 hover:border-gold-500 flex flex-col justify-end p-6"
            >
              {/* Background Image with Zoom */}
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />

              {/* Dark Luxury Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/10 opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

              {/* Animated Gold Inner Border Effect on Hover */}
              <div className="absolute inset-2 rounded-2xl border border-gold-500/0 group-hover:border-gold-500/60 transition-all duration-500 pointer-events-none" />

              {/* Card Content */}
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-gold-400">
                  {cat.itemCount} Designs Available
                </span>
                <h3 className="font-serif text-xl font-bold text-white group-hover:text-gold-300 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-cream-200/70 line-clamp-2 font-light leading-relaxed">
                  {cat.description}
                </p>
                <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-gold-400 group-hover:text-gold-300">
                  <span>Explore Collection</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
