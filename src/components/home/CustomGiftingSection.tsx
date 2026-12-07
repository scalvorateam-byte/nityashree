import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Printer,
  Package,
  FileSignature,
  Layers,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function CustomGiftingSection() {
  const features = [
    {
      icon: Printer,
      title: "Precision Logo Printing & Engraving",
      desc: "Fiber laser etching, gold foil debossing, and pantone UV color matching.",
    },
    {
      icon: Package,
      title: "Custom Rigid Box Packaging",
      desc: "Tailored magnetic presentation boxes with custom EVA foam inserts.",
    },
    {
      icon: FileSignature,
      title: "Personalized Recipient Messages",
      desc: "Wax-sealed greetings, individual employee name monograms, and founder cards.",
    },
    {
      icon: Layers,
      title: "Tiered Bulk Orders",
      desc: "Smooth scaling from 25 to 25,000+ units with tiered corporate savings.",
    },
    {
      icon: Sparkles,
      title: "Curated Bespoke Hampers",
      desc: "Hand-selected combinations across electronics, gourmet treats, and stationery.",
    },
  ];

  return (
    <section className="py-24 bg-navy-950 relative overflow-hidden text-white">
      {/* Glow Effects */}
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-navy-700/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Split: Premium Visual Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-gold-500/30 shadow-2xl shadow-navy-950 aspect-[4/3] sm:aspect-square">
              <Image
                src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1200&auto=format&fit=crop"
                alt="Custom Corporate Gifting by Mityshree"
                fill
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />

              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-navy-900/90 backdrop-blur-md border border-gold-500/30 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase font-bold tracking-wider text-gold-400">
                    Bespoke Brand Studio
                  </p>
                  <p className="text-sm font-serif text-white">
                    Digital 3D Sample Mockup in 24 Hours
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Split: Content, Feature List & CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tailored Brand Experience</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Your Brand.{" "}
              <span className="gold-gradient-text block sm:inline">
                Beautifully Gifted.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-cream-200/80 font-light leading-relaxed">
              Turn everyday products into meaningful brand experiences. From
              personalized merchandise to complete corporate gifting solutions,
              we help your brand leave a lasting, distinguished impression.
            </p>

            {/* Features List */}
            <div className="space-y-3.5 pt-2">
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <div key={f.title} className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 flex-shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        {f.title}
                      </h4>
                      <p className="text-xs text-cream-200/60 font-light leading-relaxed">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Link
                href="/custom-branding"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-navy-950 font-bold text-sm tracking-wide rounded-2xl shadow-xl shadow-gold-500/25 transition-all duration-300 hover:scale-[1.02] group"
              >
                <span>Create Your Custom Gift</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
