import React from "react";
import Link from "next/link";
import { HelpCircle, ArrowRight, PhoneCall } from "lucide-react";

export default function FAQsPage() {
  const faqs = [
    {
      q: "What is the Minimum Order Quantity (MOQ) for customized corporate gifts?",
      a: "Our standard MOQ starts from 15 to 25 units for most catalog items such as smart tumblers, backpacks, and executive pens. For custom luxury gift hampers, we can accommodate bespoke curations starting at 10 units.",
    },
    {
      q: "Can you deliver individual gifts to remote employee home addresses across India?",
      a: "Yes! We specialize in Pan-India multi-location doorstep fulfillment. You can simply share an address list in our Excel template, and we will package, individually label, and track each consignment with automated SMS updates to your recipients.",
    },
    {
      q: "Do you offer GST Invoicing for input tax credit?",
      a: "Yes, 100%. We provide formal B2B GST tax invoices with your company’s GSTIN and state code so you can claim full input tax credit.",
    },
    {
      q: "How does the digital mockup and sample approval process work?",
      a: "Upon receiving your logo in vector format (AI, EPS, SVG, or high-res PNG), our creative design team generates a 3D digital rendering within 24 hours. For large bulk orders (50+ units), we can also dispatch a physical pre-production sample.",
    },
    {
      q: "What branding techniques do you support?",
      a: "We support precision laser engraving, hot foil gold/silver debossing, UV digital printing, screen printing, embroidery (for bags and apparel), and custom full-color box sleeves.",
    },
    {
      q: "What are your payment terms for enterprise clients?",
      a: "We accept online payments via Razorpay (UPI, Credit/Debit cards, NetBanking), NEFT/RTGS bank transfers, and offer Net-15 or Net-30 invoicing for approved corporate accounts with valid Purchase Orders.",
    },
  ];

  return (
    <div className="pt-28 pb-24 bg-cream-50 min-h-screen">
      <section className="bg-navy-950 text-white py-16 px-4 sm:px-6 border-b border-gold-500/20 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold flex items-center justify-center gap-1.5">
            <HelpCircle className="w-4 h-4" />
            <span>Help Center</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white">
            Frequently Asked Questions
          </h1>
          <p className="text-xs sm:text-sm text-cream-200/80 font-light max-w-xl mx-auto">
            Everything you need to know about corporate gift customization, bulk pricing, and doorstep logistics.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-4">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="p-6 rounded-2xl bg-white border border-charcoal-800/10 shadow-sm space-y-2"
          >
            <h3 className="font-serif text-base font-bold text-navy-950">
              {faq.q}
            </h3>
            <p className="text-xs text-charcoal-700/80 leading-relaxed font-light">
              {faq.a}
            </p>
          </div>
        ))}

        <div className="mt-12 p-8 rounded-3xl bg-navy-950 text-white text-center border border-gold-500/30 space-y-4">
          <h3 className="font-serif text-xl font-bold">
            Still Have Questions?
          </h3>
          <p className="text-xs text-cream-200/80 max-w-md mx-auto">
            Connect directly with our senior gifting specialists for immediate assistance.
          </p>
          <div className="flex justify-center gap-3">
            <Link
              href="/contact"
              className="px-6 py-2.5 bg-gold-500 text-navy-950 font-bold text-xs rounded-xl"
            >
              Contact Concierge
            </Link>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-2.5 bg-white/10 text-white font-semibold text-xs rounded-xl hover:bg-white/20"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
