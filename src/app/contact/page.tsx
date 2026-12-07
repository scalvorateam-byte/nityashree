"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2, ShieldCheck } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "General Inquiry",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-24 bg-cream-50 min-h-screen">
      {/* Header */}
      <section className="bg-navy-950 text-white py-16 px-4 sm:px-6 border-b border-gold-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center space-y-4 relative z-10">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold">
            Corporate Concierge Desk
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white">
            Connect With Our Team
          </h1>
          <p className="text-base text-cream-200/80 font-light max-w-2xl mx-auto leading-relaxed">
            Have a custom requirement, upcoming summit, or festive gifting inquiry? Our corporate specialists are at your service.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details & Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-charcoal-800/10 p-6 sm:p-8 shadow-sm space-y-6">
              <h3 className="font-serif text-xl font-bold text-navy-950">
                Corporate Headquarters
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-navy-950 text-gold-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy-950 mb-0.5">Physical Atelier & Office</h4>
                    <p className="text-charcoal-700/80 leading-relaxed">
                      Katraj, Pune, Maharashtra 411046, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-navy-950 text-gold-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy-950 mb-0.5">Direct Telephones</h4>
                    <p className="text-charcoal-700/80 leading-relaxed">
                      +91 7420897008 (Direct Concierge)<br />
                      +91 0124 4982300 (Corporate Accounts)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-navy-950 text-gold-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy-950 mb-0.5">Official Inquiries</h4>
                    <p className="text-charcoal-700/80 leading-relaxed">
                      concierge@mityshreegifts.com<br />
                      sales@mityshreegifts.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-navy-950 text-gold-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy-950 mb-0.5">Atelier Hours</h4>
                    <p className="text-charcoal-700/80 leading-relaxed">
                      Monday to Saturday: 9:30 AM – 7:00 PM IST<br />
                      Sunday: Dedicated Account Manager Emergency Support
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Instant WhatsApp Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-navy-950 to-navy-900 border border-gold-500/30 text-white space-y-3">
              <span className="text-[10px] uppercase font-bold tracking-widest text-gold-400">
                Priority Enterprise Response
              </span>
              <h4 className="font-serif text-lg font-bold">
                WhatsApp VIP Concierge
              </h4>
              <p className="text-xs text-cream-200/80 leading-relaxed font-light">
                Need samples or catalog PDF immediately? Message our senior stylist directly for instantaneous pricing and dispatch slots.
              </p>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] hover:bg-[#20b858] text-white text-xs font-bold rounded-xl transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp (+91 7420897008)</span>
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-charcoal-800/10 p-6 sm:p-10 shadow-sm">
              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-navy-950">
                    Message Dispatched Successfully
                  </h3>
                  <p className="text-xs text-charcoal-700/80 max-w-md mx-auto leading-relaxed">
                    Thank you for contacting Mityshree Corporate Gifts. We have logged your request and our concierge will get in touch with you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl border border-charcoal-800/20 text-xs font-bold hover:border-gold-500"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-navy-950">
                      Send Us A Message
                    </h2>
                    <p className="text-xs text-charcoal-700/70 mt-1">
                      Our corporate team typically responds within 2-4 business hours.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Ananya Deshmukh"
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
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Vanguard Financial"
                        className="w-full px-4 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 7420897008"
                        className="w-full px-4 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50 cursor-pointer"
                    >
                      <option value="General Inquiry">General Corporate Inquiry</option>
                      <option value="Custom Hamper Curation">Custom Hamper Curation</option>
                      <option value="Sample Box Request">Sample Box Evaluation Request</option>
                      <option value="Bulk Order Quotation">Wholesale Bulk Quotation</option>
                      <option value="Order Tracking">Existing Order Support</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                      Message / Requirement Details *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="How can our corporate gifting team assist your organization today?"
                      className="w-full px-4 py-3 rounded-xl border border-charcoal-800/20 text-xs focus:border-gold-500 focus:outline-none bg-cream-50/50"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-navy-950 font-bold rounded-2xl text-sm shadow-xl shadow-gold-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message to Concierge</span>
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-charcoal-700/60 pt-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-gold-600" />
                    <span>Your corporate information is strictly confidential</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
