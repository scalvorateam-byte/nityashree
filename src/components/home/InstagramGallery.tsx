import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Instagram, Eye, Heart, Sparkles } from "lucide-react";
import { INSTAGRAM_POSTS } from "@/data/mockData";

export default function InstagramGallery() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/10 text-gold-600 text-xs font-bold uppercase tracking-widest">
            <Instagram className="w-3.5 h-3.5" />
            <span>@MityshreeCorporateGifts</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950">
            Gifting Inspiration
          </h2>
          <p className="text-sm text-charcoal-700/75 font-light leading-relaxed">
            Follow our design journey as we create memorable unboxing moments for India’s finest enterprises.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {INSTAGRAM_POSTS.map((post) => (
            <div
              key={post.id}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-navy-950 shadow-sm hover:shadow-xl transition-all duration-300 border border-charcoal-800/10 hover:border-gold-500"
            >
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 16vw"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-navy-950/85 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5 text-white">
                <div className="flex justify-between items-center text-[10px] text-gold-400">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3 h-3 fill-gold-400" />
                    {post.likes}
                  </span>
                  <Instagram className="w-3 h-3 text-white/60" />
                </div>

                <div className="text-center space-y-1">
                  <p className="text-[11px] font-serif font-bold text-white line-clamp-1">
                    {post.title}
                  </p>
                  <p className="text-[9px] text-cream-200/70 truncate">
                    {post.client}
                  </p>
                  <div className="pt-1">
                    <Link
                      href="/shop"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold-500 text-navy-950 text-[10px] font-bold shadow-md hover:bg-gold-400 transition-colors"
                    >
                      <Eye className="w-3 h-3" />
                      <span>View Gift</span>
                    </Link>
                  </div>
                </div>

                <div className="h-2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
