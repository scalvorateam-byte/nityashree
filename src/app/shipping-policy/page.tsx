import React from "react";
import Link from "next/link";
import { Truck, ShieldCheck, Clock } from "lucide-react";

export default function ShippingPolicyPage() {
  return (
    <div className="pt-28 pb-24 bg-cream-50 min-h-screen">
      <section className="bg-navy-950 text-white py-16 px-4 sm:px-6 border-b border-gold-500/20 text-center">
        <div className="max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold">
            Logistics & Transit Standards
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-white">
            Pan-India Shipping Policy
          </h1>
          <p className="text-xs sm:text-sm text-cream-200/80 font-light">
            Secure, insured, and timely delivery across 19,000+ PIN codes in India.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
        <div className="bg-white rounded-3xl border border-charcoal-800/10 p-8 sm:p-12 shadow-sm space-y-8 text-xs text-charcoal-800 leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-serif text-lg font-bold text-navy-950">
              1. Delivery Coverage & Logistics Partners
            </h2>
            <p>
              Mityshree Corporate Gifts delivers to corporate offices and private residences across all tier-1, tier-2, and tier-3 cities in India. We partner exclusively with premium logistics providers including Blue Dart, Delhivery Express, and DTDC to guarantee safe and insured transit.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-lg font-bold text-navy-950">
              2. Production & Dispatch Timelines
            </h2>
            <p>
              • <strong>Catalog Standard Orders:</strong> Dispatched within 24 to 48 business hours.<br />
              • <strong>Custom Branded Orders (with logo engraving / debossing):</strong> 3 to 6 business days from the date of digital mockup approval.<br />
              • <strong>Large Enterprise Batches (1,000+ units):</strong> Scheduled based on mutually agreed production contracts.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-lg font-bold text-navy-950">
              3. Multi-Destination Bulk Deliveries
            </h2>
            <p>
              For hybrid workforce onboarding or nationwide client appreciation programs, we offer seamless multi-address fulfillment. Our enterprise portal tracks every individual parcel and provides real-time delivery status reports to your procurement team.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-lg font-bold text-navy-950">
              4. Shipping Rates & Complimentary Freight
            </h2>
            <p>
              Complimentary standard Pan-India road shipping applies to all orders totaling ₹2,999 and above. For orders below this threshold, a flat nominal delivery fee of ₹150 applies. Priority Air Cargo is available on request.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
