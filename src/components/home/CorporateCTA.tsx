import React from "react";
import Link from "next/link";
import { ArrowRight, PhoneCall, Sparkles, MessageSquare } from "lucide-react";

export default function CorporateCTA() {
  return (
    <section className="py-24 bg-navy-950 text-white relative overflow-hidden">
      {/* Background Decorative Gold Orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-navy-700/30 rounded-full blur-3xl pointer-events-none" />

      {/* Decorative Gold Crest Border Pattern */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="relative rounded-3xl bg-gradient-to-b from-navy-900 via-navy-900 to-navy-950 border border-gold-500/30 p-10 sm:p-16 text-center shadow-2xl overflow-hidden">
          {/* Subtle Shimmer Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold-500/10 via-transparent to-transparent pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
            <span>Corporate Enterprise Concierge</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            Planning Gifts For Your Team Or Clients?
          </h2>

          <p className="text-base sm:text-lg text-cream-200/80 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Let us help you create something truly memorable. Connect with our senior gifting specialists for custom catalogs, tiered enterprise quotes, and physical sample boxes.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/bulk-orders"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-navy-950 font-bold text-sm tracking-wide rounded-2xl shadow-xl shadow-gold-500/25 flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] group"
            >
              <span>Request Bulk Quote</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <a
              href="https://wa.me/919876543210?text=Hi%20Mityshree,%20I%20would%20like%20to%20talk%20to%20a%20Gifting%20Expert%20for%20an%20upcoming%20corporate%20order."
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm tracking-wide rounded-2xl border border-gold-500/40 hover:border-gold-400 flex items-center justify-center gap-2 backdrop-blur-md transition-all duration-300 hover:scale-[1.02]"
            >
              <PhoneCall className="w-4 h-4 text-gold-400" />
              <span>Talk To Our Gifting Expert</span>
            </a>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs text-cream-200/60">
            <span>• Rapid 24-Hour Digital Mockup</span>
            <span>• Dedicated Key Account Manager</span>
            <span>• GST Input Credit Invoicing</span>
            <span>• 100% On-Time Delivery Guarantee</span>
          </div>
        </div>
      </div>
    </section>
  );
}
