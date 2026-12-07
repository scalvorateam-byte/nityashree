import React from "react";
import { Award, Palette, Layers, Truck } from "lucide-react";

export default function TrustStrip() {
  const values = [
    {
      icon: Award,
      title: "Premium Quality Products",
      desc: "Carefully sourced materials crafted to luxury standards",
    },
    {
      icon: Palette,
      title: "Custom Branding Available",
      desc: "Precision laser engraving, gold foil & digital logo print",
    },
    {
      icon: Layers,
      title: "Bulk Order Solutions",
      desc: "Direct corporate tiered pricing with dedicated account support",
    },
    {
      icon: Truck,
      title: "Pan India Delivery",
      desc: "Reliable multi-location dispatch straight to employee doors",
    },
  ];

  return (
    <section className="relative z-20 bg-white border-y border-gold-500/20 py-8 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, idx) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="flex items-start gap-4 group p-2 rounded-xl transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-2xl bg-navy-950 border border-gold-500/40 flex items-center justify-center text-gold-400 flex-shrink-0 group-hover:scale-105 group-hover:bg-gold-500 group-hover:text-navy-950 transition-all duration-300 shadow-md">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-bold text-navy-950 group-hover:text-gold-700 transition-colors">
                    {v.title}
                  </h3>
                  <p className="text-xs text-charcoal-700/75 mt-1 font-light leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
