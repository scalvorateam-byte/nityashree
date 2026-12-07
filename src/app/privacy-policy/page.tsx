import React from "react";
import Link from "next/link";
import { Lock, ShieldCheck } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 pb-24 bg-cream-50 min-h-screen">
      <section className="bg-navy-950 text-white py-16 px-4 sm:px-6 border-b border-gold-500/20 text-center">
        <div className="max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold flex items-center justify-center gap-1.5">
            <Lock className="w-4 h-4" />
            <span>Confidentiality & Security</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white">
            Privacy & Corporate Confidentiality
          </h1>
          <p className="text-xs sm:text-sm text-cream-200/80 font-light">
            How Mityshree protects your corporate assets, employee data, and brand identity.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
        <div className="bg-white rounded-3xl border border-charcoal-800/10 p-8 sm:p-12 shadow-sm space-y-8 text-xs text-charcoal-800 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-serif text-lg font-bold text-navy-950">
              1. Corporate Data & Recipient Privacy
            </h2>
            <p>
              We treat all corporate client data—including employee home addresses, recipient phone numbers, company financial details, and upcoming unannounced product launches—with strict confidentiality. Employee delivery lists are purged from our active logistics servers after fulfillment is completed.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-lg font-bold text-navy-950">
              2. Intellectual Property & Brand Assets
            </h2>
            <p>
              Your company logos, vector graphics, and trademarked designs remain your exclusive intellectual property. We do not use your brand imagery in public marketing or social media portfolios without explicit written consent.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-lg font-bold text-navy-950">
              3. Secure Payment & Invoicing
            </h2>
            <p>
              Payment processing is executed through RBI-regulated and PCI-DSS Level 1 compliant payment gateways (Razorpay). Mityshree does not store sensitive card credentials or bank account passwords on our servers.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
