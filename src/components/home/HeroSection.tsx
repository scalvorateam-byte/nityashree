"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, ArrowRight, ShieldCheck, ChevronDown, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-950 pt-28 pb-20">
      {/* Background Ambience & Radial Lighting */}
      <div className="absolute inset-0 bg-navy-radial opacity-90" />

      {/* Luxury Gold Atmospheric Glow Orbs */}
      <div className="absolute -top-32 -left-32 w-[550px] h-[550px] bg-gold-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-[600px] h-[600px] bg-gold-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Animated Subtle Floating Gold Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(14)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gold-400/40"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              top: `${Math.random() * 95}%`,
              left: `${Math.random() * 95}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Premium Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* VIP Brand Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-gold-500/30 text-gold-400 text-xs font-semibold tracking-wider uppercase backdrop-blur-md shadow-lg shadow-gold-500/5">
              <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
              <span>India’s Leading Corporate Gifting House</span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
              Gifts That Build{" "}
              <span className="gold-gradient-text block sm:inline">
                Stronger Relationships.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-cream-200/80 font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Premium corporate gifts, thoughtfully curated and beautifully
              customized for the employees, visionary clients, and key partners
              who matter to your business.
            </p>

            {/* Trust Highlights Checklist */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs text-cream-100 font-medium">
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Custom Logo Printing</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Tiered Bulk Pricing</span>
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <CheckCircle2 className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>Doorstep Multi-Shipping</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href="/shop"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-navy-950 font-bold text-sm tracking-wide rounded-2xl shadow-xl shadow-gold-500/25 flex items-center justify-center gap-2 transition-all duration-300 group hover:scale-[1.02] animate-shimmer relative overflow-hidden"
              >
                <span className="relative z-10">Explore Gifts</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 relative z-10" />
              </Link>

              <Link
                href="/custom-branding"
                className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm tracking-wide rounded-2xl border border-gold-500/40 hover:border-gold-400 flex items-center justify-center gap-2 backdrop-blur-md transition-all duration-300 hover:scale-[1.02]"
              >
                <span>Customize Your Order</span>
                <Sparkles className="w-4 h-4 text-gold-400" />
              </Link>
            </div>

            {/* Social Proof */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-6 border-t border-white/10">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-white font-serif">500+</p>
                <p className="text-[11px] uppercase tracking-wider text-cream-200/60">
                  Enterprise Clients
                </p>
              </div>
              <div className="h-8 w-[1px] bg-white/10" />
              <div>
                <p className="text-xl sm:text-2xl font-bold text-white font-serif">250,000+</p>
                <p className="text-[11px] uppercase tracking-wider text-cream-200/60">
                  Curated Gifts Delivered
                </p>
              </div>
              <div className="h-8 w-[1px] bg-white/10" />
              <div>
                <p className="text-xl sm:text-2xl font-bold text-gold-400 font-serif">4.9/5</p>
                <p className="text-[11px] uppercase tracking-wider text-cream-200/60">
                  Client Satisfaction
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hero Visual Luxury Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Luxury Frame Glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-gold-400 via-gold-500 to-navy-700 opacity-40 blur-xl group-hover:opacity-70 transition duration-1000" />

              {/* Main Visual Card */}
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-gold-500/30 shadow-2xl shadow-navy-950/80 bg-navy-900">
                <Image
                  src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1200&auto=format&fit=crop"
                  alt="Mityshree Luxury Corporate Gifting Suite"
                  fill
                  priority
                  className="object-cover object-center"
                />

                {/* Dark Luxury Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />

                {/* Floating Highlight Card 1 */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-6 left-6 p-3 bg-navy-950/85 backdrop-blur-md border border-gold-500/40 rounded-2xl shadow-xl flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400 font-bold">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gold-400 tracking-wider block">
                      Executive Grade
                    </span>
                    <span className="text-xs font-semibold text-white">
                      Bespoke Laser Monogramming
                    </span>
                  </div>
                </motion.div>

                {/* Floating Highlight Card 2 */}
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-6 right-6 p-3 bg-navy-950/85 backdrop-blur-md border border-gold-500/40 rounded-2xl shadow-xl flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400 font-bold">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gold-400 tracking-wider block">
                      Pan-India Dispatch
                    </span>
                    <span className="text-xs font-semibold text-white">
                      Doorstep Delivery Guaranteed
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-cream-200/50 flex flex-col items-center gap-1">
        <span className="text-[9px] uppercase tracking-[0.25em]">Scroll Down</span>
        <ChevronDown className="w-4 h-4 animate-bounce text-gold-400" />
      </div>
    </section>
  );
}
