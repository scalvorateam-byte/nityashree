import React from "react";
import { MessageSquare, ShoppingBag, Palette, CheckCircle2, Truck } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: MessageSquare,
      title: "Tell Us Your Requirement",
      desc: "Share your budget, recipient count, desired occasion, and timeline.",
    },
    {
      number: "02",
      icon: ShoppingBag,
      title: "Choose Your Products",
      desc: "Select from our signature catalog or let our stylists build a bespoke set.",
    },
    {
      number: "03",
      icon: Palette,
      title: "Customize Your Branding",
      desc: "Upload your company logo, choose Pantone colors, and custom messaging.",
    },
    {
      number: "04",
      icon: CheckCircle2,
      title: "Approve Your Design",
      desc: "Review a photorealistic digital proof or receive a physical sample.",
    },
    {
      number: "05",
      icon: Truck,
      title: "We Deliver The Experience",
      desc: "Seamless, on-time delivery to multiple branches or employee homes across India.",
    },
  ];

  return (
    <section className="py-24 bg-cream-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.2em] text-gold-600 font-bold">
            Effortless Gifting Concierge
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950">
            How It Works
          </h2>
          <p className="text-sm sm:text-base text-charcoal-700/75 font-light leading-relaxed">
            From creative ideation to doorstep fulfillment, our structured 5-step process ensures a flawless gifting experience for your corporate brand.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="relative">
          {/* Subtle Desktop Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-12 right-12 h-[2px] bg-gradient-to-r from-gold-500/20 via-gold-500/60 to-gold-500/20 -translate-y-8 z-0 pointer-events-none" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="group flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-charcoal-800/10 hover:border-gold-500 hover:shadow-xl transition-all duration-300 relative"
                >
                  {/* Step Number Tag */}
                  <div className="w-16 h-16 rounded-2xl bg-navy-950 border border-gold-500/40 flex items-center justify-center text-gold-400 mb-4 group-hover:scale-110 group-hover:bg-gold-500 group-hover:text-navy-950 transition-all duration-300 shadow-md">
                    <Icon className="w-7 h-7" />
                  </div>

                  <span className="text-xs font-mono font-bold text-gold-600 tracking-wider mb-1">
                    STEP {step.number}
                  </span>

                  <h3 className="font-serif text-base font-bold text-navy-950 mb-2">
                    {step.title}
                  </h3>

                  <p className="text-xs text-charcoal-700/75 leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
