import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Calendar } from "lucide-react";
import { OCCASIONS, PRODUCTS } from "@/data/mockData";
import ProductCard from "@/components/product/ProductCard";

export default function OccasionsPage() {
  return (
    <div className="pt-28 pb-24 bg-cream-50 min-h-screen">
      {/* Header */}
      <section className="bg-navy-950 text-white py-16 px-4 sm:px-6 border-b border-gold-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold flex items-center justify-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>Corporate Milestones & Festivals</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white">
            Curated For Every Occasion
          </h1>
          <p className="text-base text-cream-200/80 font-light max-w-2xl mx-auto leading-relaxed">
            Whether celebrating festive triumphs or welcoming visionary talent, our themed collections convey prestige and meaningful appreciation.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-20">
        {OCCASIONS.map((occ, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <div
              key={occ.id}
              id={occ.slug}
              className="scroll-mt-32 rounded-3xl bg-white border border-charcoal-800/10 overflow-hidden shadow-sm p-6 sm:p-10"
            >
              <div
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Visual */}
                <div
                  className={`lg:col-span-6 relative aspect-[16/10] sm:aspect-[4/3] rounded-2xl overflow-hidden border border-gold-500/30 shadow-md ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Image
                    src={occ.image}
                    alt={occ.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-navy-950/80 border border-gold-500/40 text-gold-400 text-xs font-bold uppercase tracking-wider rounded-full backdrop-blur-sm">
                    {occ.tag}
                  </span>
                </div>

                {/* Content */}
                <div
                  className={`lg:col-span-6 space-y-5 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <span className="text-xs uppercase font-bold tracking-widest text-gold-600">
                    Collection Highlight
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-950">
                    {occ.title}
                  </h2>
                  <p className="text-sm text-charcoal-700/80 leading-relaxed font-light">
                    {occ.subtitle}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      href={`/shop?category=all`}
                      className="px-6 py-3 bg-navy-950 hover:bg-navy-900 text-cream-100 font-bold text-xs rounded-xl border border-gold-500/40 shadow-md flex items-center gap-2 transition-all"
                    >
                      <span>Explore {occ.title} Gifts</span>
                      <ArrowRight className="w-4 h-4 text-gold-400" />
                    </Link>

                    <Link
                      href={`/bulk-orders?product=${encodeURIComponent(occ.title)}`}
                      className="px-6 py-3 rounded-xl border border-charcoal-800/20 text-navy-950 font-bold text-xs hover:border-gold-500 transition-colors bg-cream-50"
                    >
                      Request Occasion Quote
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
