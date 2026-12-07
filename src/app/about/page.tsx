import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, ShieldCheck, Sparkles, Truck, Heart, ArrowRight } from "lucide-react";
import Logo from "@/components/brand/Logo";

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24 bg-cream-50 min-h-screen">
      {/* Hero */}
      <section className="bg-navy-950 text-white py-16 px-4 sm:px-6 border-b border-gold-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold">
            Our Heritage & Philosophy
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white">
            Thoughtful Gifts. Stronger Relationships.
          </h1>
          <p className="text-base text-cream-200/80 font-light max-w-2xl mx-auto leading-relaxed">
            At Mityshree Corporate Gifts, we believe that an exceptional gift is not a mere item—it is an enduring reflection of company pride and human connection.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-20">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 text-gold-700 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-gold-600" />
              <span>The Mityshree Story</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-950">
              Redefining Corporate Gifting in India
            </h2>

            <p className="text-sm text-charcoal-700/85 leading-relaxed font-light">
              Founded on the belief that ordinary merchandise diminishes brand stature, Mityshree Corporate Gifts was created to offer an alternative of unmatched refinement. We combine artisanal finishing with modern industrial design to curate items that professionals proudly keep on their desks and in their homes for years.
            </p>

            <p className="text-sm text-charcoal-700/85 leading-relaxed font-light">
              From our state-of-the-art branding atelier in Gurugram, we manage laser engraving, gold foil debossing, custom box fabrication, and multi-tier logistics for leading tech unicorns, financial institutions, and multinational corporations across India.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-charcoal-800/10 text-navy-950">
              <div>
                <p className="font-serif text-3xl font-bold text-gold-600">500+</p>
                <p className="text-xs text-charcoal-700/70 font-semibold uppercase tracking-wider mt-1">Enterprise Partners</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-gold-600">250k+</p>
                <p className="text-xs text-charcoal-700/70 font-semibold uppercase tracking-wider mt-1">Gifts Delivered</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-gold-500/30">
              <Image
                src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1200"
                alt="Mityshree Craftsmanship Atelier"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="bg-white rounded-3xl border border-charcoal-800/10 p-8 sm:p-14 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-navy-950">
              Our Uncompromising Standards
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-700/75 font-light">
              What sets every Mityshree gift box apart from standard promotional items.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-cream-50 border border-charcoal-800/5 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-navy-950 text-gold-400 flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-lg font-bold text-navy-950">Sensory Perfection</h4>
              <p className="text-xs text-charcoal-700/75 leading-relaxed font-light">
                From the crisp magnetic closure of our rigid boxes to the tactile feel of vegan leather, every touchpoint communicates prestige.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-cream-50 border border-charcoal-800/5 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-navy-950 text-gold-400 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-lg font-bold text-navy-950">Quality Without Compromise</h4>
              <p className="text-xs text-charcoal-700/75 leading-relaxed font-light">
                Every tumbler undergoes 24-hour thermal testing; every stationery set is inspected for perfect binding and zero ink bleeding.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-cream-50 border border-charcoal-800/5 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-navy-950 text-gold-400 flex items-center justify-center">
                <Heart className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-lg font-bold text-navy-950">Genuine Relationships</h4>
              <p className="text-xs text-charcoal-700/75 leading-relaxed font-light">
                We measure our success not by sales volume, but by the smiles and heartfelt gratitude experienced by the recipients.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="p-10 rounded-3xl bg-navy-950 text-white text-center border border-gold-500/30 space-y-6">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold">
            Ready to Elevate Your Corporate Gifting?
          </h3>
          <p className="text-xs sm:text-sm text-cream-200/80 max-w-xl mx-auto font-light">
            Consult with our brand specialists to craft an unforgettable gifting collection for your organization.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/shop"
              className="px-8 py-3.5 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 text-navy-950 font-bold text-xs rounded-xl shadow-lg"
            >
              Explore Catalog
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3.5 bg-white/5 border border-gold-500/40 text-white font-semibold text-xs rounded-xl hover:bg-white/10"
            >
              Contact Concierge
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
