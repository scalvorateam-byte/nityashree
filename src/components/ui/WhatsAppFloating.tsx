"use client";

import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";

interface WhatsAppFloatingProps {
  customMessage?: string;
  phoneNumber?: string;
}

export default function WhatsAppFloating({
  customMessage = "Hello Mityshree Concierge! I would like to inquire about corporate gifting solutions for my company.",
  phoneNumber = "917887508989",
}: WhatsAppFloatingProps) {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    customMessage
  )}`;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40 flex flex-col items-end">
      {/* Floating Prompt Bubble */}
      {isOpen && (
        <div className="mb-3 max-w-xs bg-navy-950 border border-gold-500/30 text-white p-4 rounded-2xl shadow-2xl shadow-navy-950/60 animate-in fade-in slide-in-from-bottom-3 duration-300">
          <div className="flex items-start justify-between gap-2 mb-2">
            <span className="text-xs uppercase tracking-wider text-gold-400 font-bold">
              Mityshree Concierge
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-cream-200/60 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-xs text-cream-100/90 leading-relaxed">
            Need Help Choosing The Perfect Gift? Connect directly with our Senior Gifting Specialist on WhatsApp for instant catalog & custom pricing.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center justify-center w-full py-2 px-3 bg-[#25D366] hover:bg-[#20b858] text-white text-xs font-semibold rounded-lg shadow-md transition-all gap-1.5"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      )}

      {/* Floating Action Pill */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="hidden md:flex items-center gap-2 bg-navy-900/90 hover:bg-navy-900 text-cream-100 border border-gold-500/30 px-3.5 py-2 rounded-full shadow-lg backdrop-blur-md text-xs font-medium hover:border-gold-400 transition-all duration-300"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>Need Help Choosing The Perfect Gift?</span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Contact us on WhatsApp"
          className="w-13 h-13 p-3.5 bg-[#25D366] hover:bg-[#20b858] text-white rounded-full shadow-xl shadow-emerald-950/30 flex items-center justify-center transition-all duration-300 hover:scale-110 group border-2 border-white/20"
        >
          <MessageCircle className="w-6 h-6 fill-current" />
        </a>
      </div>
    </div>
  );
}
