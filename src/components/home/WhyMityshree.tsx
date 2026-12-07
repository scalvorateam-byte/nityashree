import React from "react";
import {
  ShieldCheck,
  Palette,
  Boxes,
  Truck,
  Headset,
  Sparkles,
} from "lucide-react";

export default function WhyMityshree() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: "Quality Products",
      desc: "Only carefully selected premium products that pass strict industrial and aesthetic durability checks.",
    },
    {
      icon: Palette,
      title: "Custom Solutions",
      desc: "Every gift can represent your brand with precision laser engraving, gold foil, and bespoke packaging.",
    },
    {
      icon: Boxes,
      title: "Bulk Order Expertise",
      desc: "Smooth handling of corporate-scale requirements with guaranteed tiered volume pricing and strict deadlines.",
    },
    {
      icon: Truck,
      title: "Reliable Delivery",
      desc: "Secure, tamper-evident packaging and timely insured delivery to offices or individual residences across India.",
    },
    {
      icon: Headset,
      title: "Dedicated Support",
      desc: "Personal assistance from concept design, sample approvals, and tracking every single gift consignment.",
    },
  ];

  return (
    <section className="py-24 bg-cream-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-500/10 text-gold-600 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-gold-500" />
            <span>The Mityshree Standard</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950">
            More Than A Gift. A Lasting Impression.
          </h2>
          <p className="text-sm sm:text-base text-charcoal-700/75 font-light leading-relaxed">
            We partner with leading enterprises to craft corporate gifts that reflect company heritage, honor achievements, and build enduring loyalty.
          </p>
        </div>

        {/* 5 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group p-6 rounded-2xl bg-white border border-charcoal-800/10 hover:border-gold-500 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-navy-950 border border-gold-500/30 flex items-center justify-center text-gold-400 mb-5 group-hover:bg-gold-500 group-hover:text-navy-950 transition-all duration-300 shadow-md">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-navy-950 mb-2 group-hover:text-gold-700 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-charcoal-700/75 leading-relaxed font-light">
                    {pillar.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-charcoal-800/5">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-gold-600">
                    Guaranteed Standard
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
