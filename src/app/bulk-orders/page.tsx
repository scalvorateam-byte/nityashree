"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Boxes,
  Truck,
  Palette,
  Package,
  Headset,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";

function BulkOrderContent() {
  const searchParams = useSearchParams();
  const prefilledProduct = searchParams.get("product") || "";

  const [formData, setFormData] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    quantity: "100-250",
    productInterest: prefilledProduct || "Curated Hampers & Tumblers",
    budget: "₹2,50,000 - ₹5,00,000",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const advantages = [
    {
      icon: Boxes,
      title: "Special Bulk Pricing",
      desc: "Direct manufacturer pricing tiers with up to 35% discount on large order volumes.",
    },
    {
      icon: Headset,
      title: "Dedicated Account Support",
      desc: "Single point of contact for project management, custom samples, and tracking.",
    },
    {
      icon: Palette,
      title: "Custom Branding",
      desc: "Laser engraving, gold debossing, and pantone-accurate UV color logos.",
    },
    {
      icon: Package,
      title: "Custom Packaging",
      desc: "Branded magnetic gift boxes, custom printed ribbons, and personalized cards.",
    },
    {
      icon: Truck,
      title: "Nationwide Delivery",
      desc: "Multi-branch shipping to offices or direct drops to hundreds of employee doorsteps.",
    },
  ];

  return (
    <div className="pt-28 pb-24 bg-cream-50 min-h-screen">
      {/* Banner */}
      <section className="bg-navy-950 text-white py-16 px-4 sm:px-6 border-b border-gold-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold">
            Large Scale Enterprise Procurement
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white">
            Bulk Gifting Made Simple.
          </h1>
          <p className="text-base text-cream-200/80 font-light max-w-2xl mx-auto leading-relaxed">
            Smooth corporate fulfillment for 50 to 50,000+ units. Tailored catalogs, guaranteed production schedules, and wholesale pricing.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {/* Value Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-14">
          {advantages.map((adv) => {
            const Icon = adv.icon;
            return (
              <div
                key={adv.title}
                className="p-5 rounded-2xl bg-white border border-charcoal-800/10 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-navy-950 border border-gold-500/30 flex items-center justify-center text-gold-400 mb-3 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-sm font-bold text-navy-950 mb-1">
                    {adv.title}
                  </h3>
                  <p className="text-xs text-charcoal-700/70 font-light leading-relaxed">
                    {adv.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Form Container */}
        <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-charcoal-800/10 p-6 sm:p-12 shadow-sm">
          {isSubmitted ? (
            <div className="py-12 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-navy-950">
                Bulk Order Inquiry Logged
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-700/80 max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{formData.contactPerson}</strong>. Our enterprise sales desk for <strong>{formData.companyName}</strong> will furnish a formal wholesale quotation with tiered pricing within 12 business hours.
              </p>
              <div className="pt-4 flex items-center justify-center gap-3">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 bg-[#25D366] hover:bg-[#20b858] text-white text-xs font-bold rounded-xl shadow-md flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Connect with Enterprise Lead</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-navy-950">
                  Bulk Order & Pricing Inquiry
                </h2>
                <p className="text-xs text-charcoal-700/70 mt-1">
                  Fill in your requirements below for wholesale volume discounts and custom branding options.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    placeholder="e.g. Tata Consultancy Services"
                    className="w-full px-4 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                    Contact Person *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.contactPerson}
                    onChange={(e) =>
                      setFormData({ ...formData, contactPerson: e.target.value })
                    }
                    placeholder="e.g. Radhika Sharma"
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
                    placeholder="radhika@company.com"
                    className="w-full px-4 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                    Phone / Mobile *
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
                    Expected Quantity
                  </label>
                  <select
                    value={formData.quantity}
                    onChange={(e) =>
                      setFormData({ ...formData, quantity: e.target.value })
                    }
                    className="w-full px-3 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50 cursor-pointer"
                  >
                    <option value="50-100">50 - 100 Units</option>
                    <option value="100-250">100 - 250 Units</option>
                    <option value="250-500">250 - 500 Units</option>
                    <option value="500-1000">500 - 1,000 Units</option>
                    <option value="1000+">1,000+ Units (Enterprise Tier)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                    Product Interest
                  </label>
                  <input
                    type="text"
                    value={formData.productInterest}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        productInterest: e.target.value,
                      })
                    }
                    placeholder="e.g. Welcome Kits / Tumblers"
                    className="w-full px-3 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                    Estimated Budget
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) =>
                      setFormData({ ...formData, budget: e.target.value })
                    }
                    className="w-full px-3 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50 cursor-pointer"
                  >
                    <option value="₹1,00,000 - ₹2,50,000">₹1,00,000 - ₹2,50,000</option>
                    <option value="₹2,50,000 - ₹5,00,000">₹2,50,000 - ₹5,00,000</option>
                    <option value="₹5,00,000 - ₹10,00,000">₹5,00,000 - ₹10,00,000</option>
                    <option value="Above ₹10,00,000">Above ₹10,00,000</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                  Timeline & Special Packaging Instructions
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Mention delivery target dates, logo branding, individual recipient courier drops, etc."
                  className="w-full px-4 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-navy-950 font-bold rounded-2xl text-sm shadow-xl shadow-gold-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
              >
                {isSubmitting ? (
                  <span>Processing Request...</span>
                ) : (
                  <>
                    <span>Submit Bulk Quotation Request</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-4 text-[11px] text-charcoal-700/60 pt-2">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-600" />
                  Official Quotation with GST Breakdown
                </span>
                <span>•</span>
                <span>PAN-India Doorstep Logistics</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BulkOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center pt-28">
          <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <BulkOrderContent />
    </Suspense>
  );
}
