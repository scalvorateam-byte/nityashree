"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  Upload,
  CheckCircle2,
  ShieldCheck,
  PhoneCall,
  Clock,
  Palette,
  Layers,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { CATEGORIES } from "@/data/mockData";

export default function CustomBrandingPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    numberOfGifts: "50-100",
    budgetRange: "₹2,000 - ₹5,000 per gift",
    occasion: "Employee Joining / Onboarding",
    preferredProducts: [] as string[],
    message: "",
  });

  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleProductToggle = (catName: string) => {
    setFormData((prev) => ({
      ...prev,
      preferredProducts: prev.preferredProducts.includes(catName)
        ? prev.preferredProducts.filter((p) => p !== catName)
        : [...prev.preferredProducts, catName],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate server action submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <div className="pt-28 pb-24 bg-cream-50 min-h-screen">
      {/* Luxury Hero Banner */}
      <section className="bg-navy-950 text-white py-16 px-4 sm:px-6 relative overflow-hidden border-b border-gold-500/20">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
            <span>Tailored Brand Experience</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Corporate Gifting, Designed Around Your Brand.
          </h1>
          <p className="text-base sm:text-lg text-cream-200/80 max-w-3xl mx-auto font-light leading-relaxed">
            Elevate every corporate touchpoint. Collaborate with our bespoke gifting atelier to curate signature presentation boxes, engraved executive tools, and branded apparel.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Form / Success state */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-charcoal-800/10 p-6 sm:p-10 shadow-sm">
              {isSubmitted ? (
                <div className="py-12 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-navy-950">
                    Bespoke Request Received!
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-700/80 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.fullName}</strong>. A Senior Gifting Consultant from Mityshree will review your requirements and share custom digital design mockups and pricing within 24 business hours.
                  </p>
                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href="https://wa.me/919876543210?text=Hi%20Mityshree,%20I%20just%20submitted%20a%20Custom%20Corporate%20Gifting%20form%20for%20my%20company."
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-3 bg-[#25D366] hover:bg-[#20b858] text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Expedite via WhatsApp</span>
                    </a>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-3 rounded-xl border border-charcoal-800/20 text-xs font-semibold hover:border-gold-500"
                    >
                      Submit Another Requirement
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-navy-950">
                      Request Your Custom Quote
                    </h2>
                    <p className="text-xs text-charcoal-700/70 mt-1">
                      Complete this form to receive a complimentary 3D product mockup and volume proposal.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        placeholder="e.g. Vikram Singhania"
                        className="w-full px-4 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) =>
                          setFormData({ ...formData, companyName: e.target.value })
                        }
                        placeholder="e.g. Acme Enterprises Ltd"
                        className="w-full px-4 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                        Official Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="name@company.com"
                        className="w-full px-4 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="+91 7420897008"
                        className="w-full px-4 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                        Number of Gifts
                      </label>
                      <select
                        value={formData.numberOfGifts}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            numberOfGifts: e.target.value,
                          })
                        }
                        className="w-full px-3 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50 cursor-pointer"
                      >
                        <option value="25-50">25 - 50 Gifts</option>
                        <option value="50-100">50 - 100 Gifts</option>
                        <option value="100-250">100 - 250 Gifts</option>
                        <option value="250-500">250 - 500 Gifts</option>
                        <option value="500+">500+ Enterprise Units</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                        Budget Range
                      </label>
                      <select
                        value={formData.budgetRange}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            budgetRange: e.target.value,
                          })
                        }
                        className="w-full px-3 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50 cursor-pointer"
                      >
                        <option value="Under ₹1,500">Under ₹1,500 / gift</option>
                        <option value="₹1,500 - ₹3,000">₹1,500 - ₹3,000 / gift</option>
                        <option value="₹3,000 - ₹5,000">₹3,000 - ₹5,000 / gift</option>
                        <option value="Above ₹5,000">Above ₹5,000 (Luxury Suite)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                        Occasion
                      </label>
                      <select
                        value={formData.occasion}
                        onChange={(e) =>
                          setFormData({ ...formData, occasion: e.target.value })
                        }
                        className="w-full px-3 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50 cursor-pointer"
                      >
                        <option value="Diwali Gifting">Diwali Gifting</option>
                        <option value="Employee Joining / Onboarding">
                          Employee Joining Kit
                        </option>
                        <option value="Client Appreciation">Client Appreciation</option>
                        <option value="Corporate Event / Summit">
                          Corporate Event / Summit
                        </option>
                        <option value="New Year Celebration">New Year</option>
                        <option value="Milestone / Anniversary">Milestone Anniversary</option>
                      </select>
                    </div>
                  </div>

                  {/* Preferred Products Checkboxes */}
                  <div>
                    <label className="block text-xs font-semibold text-charcoal-800 mb-2">
                      Preferred Categories of Interest (Select all that apply)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {CATEGORIES.map((cat) => (
                        <button
                          type="button"
                          key={cat.id}
                          onClick={() => handleProductToggle(cat.name)}
                          className={`p-2.5 rounded-xl border text-[11px] font-medium text-left transition-all ${
                            formData.preferredProducts.includes(cat.name)
                              ? "bg-navy-950 text-gold-400 border-navy-950 font-bold"
                              : "bg-cream-50 border-charcoal-800/10 text-charcoal-800 hover:bg-cream-100"
                          }`}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Logo Upload Box */}
                  <div>
                    <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                      Upload Company Logo for Instant Mockup (Optional)
                    </label>
                    <label className="flex items-center justify-between p-3.5 border-2 border-dashed border-gold-500/40 hover:border-gold-500 rounded-xl cursor-pointer bg-cream-50/50 transition-colors">
                      <div className="flex items-center gap-2 truncate">
                        <Upload className="w-4 h-4 text-gold-600 flex-shrink-0" />
                        <span className="text-xs text-charcoal-700 truncate">
                          {logoFile ? logoFile.name : "Attach PNG, SVG, AI, or Vector PDF"}
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-gold-700 uppercase tracking-wider px-2.5 py-1 bg-gold-50 border border-gold-200 rounded-lg">
                        Select File
                      </span>
                      <input
                        type="file"
                        accept="image/*,.pdf,.ai,.svg"
                        onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Specific Requirements Note */}
                  <div>
                    <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                      Specific Requirements / Notes
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tell us about required delivery dates, custom color themes, multi-location drops, or packaging preferences..."
                      className="w-full px-4 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-navy-950 font-bold rounded-2xl text-sm shadow-xl shadow-gold-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
                  >
                    {isSubmitting ? (
                      <span>Generating Custom Request...</span>
                    ) : (
                      <>
                        <span>Get Custom Quote</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-3 text-[11px] text-charcoal-700/60 pt-2">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-gold-600" />
                      Proposal within 24 Hours
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-gold-600" />
                      Confidential & Non-Disclosure Compliant
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Visual Showcase & Concierge Pillars */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/3] border border-gold-500/30">
              <Image
                src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1000&auto=format&fit=crop"
                alt="Bespoke Packaging by Mityshree"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <span className="text-[10px] uppercase font-bold text-gold-400 tracking-widest">
                  Atelier Excellence
                </span>
                <p className="font-serif text-lg font-bold">
                  Bespoke Gift Boxes Curated for Fortune 500 Brands
                </p>
              </div>
            </div>

            {/* Concierge Highlight Cards */}
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-white border border-charcoal-800/10 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-600 flex-shrink-0">
                  <Palette className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-navy-950">Pantone-Matched Packaging</h4>
                  <p className="text-[11px] text-charcoal-700/70 mt-0.5">We precision dye and foil-stamp presentation boxes to mirror your brand guidelines.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-charcoal-800/10 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-600 flex-shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-navy-950">Volume Tiered Advantages</h4>
                  <p className="text-[11px] text-charcoal-700/70 mt-0.5">Substantial cost efficiencies for recurring employee onboarding and annual festivities.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-charcoal-800/10 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-600 flex-shrink-0">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-navy-950">Direct WhatsApp Concierge</h4>
                  <p className="text-[11px] text-charcoal-700/70 mt-0.5">Have an urgent deadline? Connect instantly with our senior gifting stylists.</p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Callout */}
            <div className="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-950 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-emerald-900">Need immediate consultation?</p>
                <p className="text-[11px] text-emerald-800/80">Average response time: 5 minutes</p>
              </div>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-[#25D366] text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-1.5 hover:bg-[#20b858] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
