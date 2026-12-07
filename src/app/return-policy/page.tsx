import React from "react";
import Link from "next/link";
import { ShieldCheck, RefreshCw } from "lucide-react";

export default function ReturnPolicyPage() {
  return (
    <div className="pt-28 pb-24 bg-cream-50 min-h-screen">
      <section className="bg-navy-950 text-white py-16 px-4 sm:px-6 border-b border-gold-500/20 text-center">
        <div className="max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold">
            Quality Guarantee
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white">
            Replacement & Return Policy
          </h1>
          <p className="text-xs sm:text-sm text-cream-200/80 font-light">
            Our commitment to 100% defect-free luxury standards.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
        <div className="bg-white rounded-3xl border border-charcoal-800/10 p-8 sm:p-12 shadow-sm space-y-8 text-xs text-charcoal-800 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-serif text-lg font-bold text-navy-950">
              1. Custom Branded Merchandise Policy
            </h2>
            <p>
              Due to the bespoke nature of personalized items featuring corporate logos, recipient names, and custom-dyed packaging, custom branded products are non-refundable once the digital design mockup has been formally approved and production has commenced.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-lg font-bold text-navy-950">
              2. Transit Damage & Defect Replacement
            </h2>
            <p>
              In the unlikely event that any gift item arrives damaged in transit, defective, or divergent from the approved digital sample, Mityshree provides an immediate complimentary replacement. Please notify our concierge team within 7 days of delivery with photos or video of the affected items.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-lg font-bold text-navy-950">
              3. Uncustomized Catalog Items
            </h2>
            <p>
              Standard unbranded catalog products in their original luxury packaging may be returned or exchanged within 14 days of receipt, subject to standard inspection by our Quality Control atelier.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
