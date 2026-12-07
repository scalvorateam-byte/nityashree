"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star, Quote, ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import { TESTIMONIALS } from "@/data/mockData";

export default function TestimonialsSection() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const prev = () => {
    setCurrentIdx((curr) =>
      curr === 0 ? TESTIMONIALS.length - 1 : curr - 1
    );
  };

  const next = () => {
    setCurrentIdx((curr) =>
      curr === TESTIMONIALS.length - 1 ? 0 : curr + 1
    );
  };

  const current = TESTIMONIALS[currentIdx];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.2em] text-gold-600 font-bold">
            Trusted By Industry Leaders
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950">
            What Our Corporate Partners Say
          </h2>
          <p className="text-sm sm:text-base text-charcoal-700/75 font-light leading-relaxed">
            Real stories from Human Resources executives, Marketing Leaders, and Founders who rely on Mityshree for enterprise gifting.
          </p>
        </div>

        {/* Testimonial Feature Card */}
        <div className="max-w-4xl mx-auto bg-cream-50 border border-gold-500/20 rounded-3xl p-8 sm:p-12 shadow-xl relative">
          <Quote className="w-16 h-16 text-gold-500/20 absolute top-8 right-8 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Avatar & Client Info */}
            <div className="md:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-gold-500/50 shadow-lg mb-4">
                <Image
                  src={current.avatar}
                  alt={current.name}
                  fill
                  className="object-cover"
                />
              </div>

              <h4 className="font-serif text-lg font-bold text-navy-950">
                {current.name}
              </h4>
              <p className="text-xs text-gold-600 font-semibold mt-0.5">
                {current.role}
              </p>
              <p className="text-xs text-charcoal-700/60 font-medium">
                {current.company}
              </p>

              <div className="mt-3 px-3 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-[10px] font-bold text-navy-950 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-gold-600" />
                <span>Verified Corporate Order</span>
              </div>
            </div>

            {/* Testimonial Copy & Stars */}
            <div className="md:col-span-8 space-y-4">
              {/* Star Rating */}
              <div className="flex items-center gap-1">
                {[...Array(current.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-gold-500 text-gold-500"
                  />
                ))}
              </div>

              <p className="font-serif text-lg sm:text-xl text-navy-950 leading-relaxed italic">
                “{current.comment}”
              </p>

              <div className="pt-2">
                <span className="text-xs text-charcoal-700/60 font-semibold uppercase tracking-wider block">
                  Project Delivered:
                </span>
                <span className="text-xs font-bold text-navy-900">
                  {current.project}
                </span>
              </div>
            </div>
          </div>

          {/* Carousel Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-charcoal-800/10">
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIdx(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIdx === i ? "w-8 bg-gold-500" : "w-2 bg-charcoal-800/20"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="p-2.5 rounded-full bg-white border border-charcoal-800/15 hover:border-gold-500 text-navy-950 hover:bg-gold-500 transition-colors shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="p-2.5 rounded-full bg-white border border-charcoal-800/15 hover:border-gold-500 text-navy-950 hover:bg-gold-500 transition-colors shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
