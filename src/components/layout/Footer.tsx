import React from "react";
import Link from "next/link";
import Logo from "@/components/brand/Logo";
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Linkedin,
  MessageSquare,
  ShieldCheck,
  Truck,
  Award,
  Clock,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-gold-500/20 text-cream-100/80 pt-16 pb-28 md:pb-12 relative overflow-hidden">
      {/* Background Decorative Ambience */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-navy-700/20 rounded-full blur-3xl pointer-events-none" />

      {/* Trust Badges Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-12 pb-10 border-b border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 flex-shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-wider">
              Artisanal Craftsmanship
            </h4>
            <p className="text-[11px] text-cream-200/60 mt-0.5">
              Hand-finished luxury grade gifts
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 flex-shrink-0">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-wider">
              PAN-India Delivery
            </h4>
            <p className="text-[11px] text-cream-200/60 mt-0.5">
              To offices or employee doorsteps
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 flex-shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-wider">
              Guaranteed Satisfaction
            </h4>
            <p className="text-[11px] text-cream-200/60 mt-0.5">
              Strict multi-stage QC audit
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 flex-shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-white text-xs font-semibold uppercase tracking-wider">
              Express Dispatch
            </h4>
            <p className="text-[11px] text-cream-200/60 mt-0.5">
              Digital proof in 24 hours
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="light" size="md" />
            <p className="text-sm leading-relaxed text-cream-200/75 max-w-sm mt-4 font-light">
              Mityshree Corporate Gifts is India’s premier corporate gifting
              partner. We curate, craft, and personalize meaningful gift
              experiences that strengthen employee engagement, deepen client loyalty,
              and elevate brand prestige.
            </p>

            <div className="pt-2">
              <p className="text-xs uppercase tracking-[0.16em] text-gold-400 font-semibold mb-3">
                Connect With Us
              </p>
              <div className="flex items-center space-x-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-gold-500/50 hover:bg-gold-500/10 text-cream-100 hover:text-gold-400 flex items-center justify-center transition-all duration-300"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-gold-500/50 hover:bg-gold-500/10 text-cream-100 hover:text-gold-400 flex items-center justify-center transition-all duration-300"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-gold-500/50 hover:bg-gold-500/10 text-cream-100 hover:text-gold-400 flex items-center justify-center transition-all duration-300"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 hover:border-gold-500/50 hover:bg-gold-500/10 text-cream-100 hover:text-gold-400 flex items-center justify-center transition-all duration-300"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-serif text-base font-semibold tracking-wide mb-4 relative inline-block">
              Quick Links
              <span className="block h-[1.5px] w-8 bg-gold-400 mt-1"></span>
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/"
                  className="hover:text-gold-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="hover:text-gold-400 transition-colors"
                >
                  Shop All Gifts
                </Link>
              </li>
              <li>
                <Link
                  href="/corporate-gifting"
                  className="hover:text-gold-400 transition-colors"
                >
                  Corporate Gifting
                </Link>
              </li>
              <li>
                <Link
                  href="/custom-branding"
                  className="hover:text-gold-400 transition-colors"
                >
                  Custom Branding
                </Link>
              </li>
              <li>
                <Link
                  href="/occasions"
                  className="hover:text-gold-400 transition-colors"
                >
                  Shop By Occasion
                </Link>
              </li>
              <li>
                <Link
                  href="/bulk-orders"
                  className="hover:text-gold-400 transition-colors"
                >
                  Bulk Orders & Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-gold-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Support */}
          <div>
            <h3 className="text-white font-serif text-base font-semibold tracking-wide mb-4 relative inline-block">
              Client Support
              <span className="block h-[1.5px] w-8 bg-gold-400 mt-1"></span>
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link
                  href="/contact"
                  className="hover:text-gold-400 transition-colors"
                >
                  Contact Concierge
                </Link>
              </li>
              <li>
                <Link
                  href="/faqs"
                  className="hover:text-gold-400 transition-colors"
                >
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link
                  href="/shipping-policy"
                  className="hover:text-gold-400 transition-colors"
                >
                  Pan-India Shipping Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/return-policy"
                  className="hover:text-gold-400 transition-colors"
                >
                  Replacement & Return Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-gold-400 transition-colors"
                >
                  Privacy & Confidentiality
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-gold-400/80 hover:text-gold-300 transition-colors font-medium"
                >
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h3 className="text-white font-serif text-base font-semibold tracking-wide mb-4 relative inline-block">
              Corporate Office
              <span className="block h-[1.5px] w-8 bg-gold-400 mt-1"></span>
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Katraj, Pune, Maharashtra 411046, India
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a
                  href="tel:+919876543210"
                  className="hover:text-gold-400 transition-colors"
                >
                  +91 7420897008
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a
                  href="mailto:concierge@mityshreegifts.com"
                  className="hover:text-gold-400 transition-colors"
                >
                  concierge@mityshreegifts.com
                </a>
              </div>

              <div className="mt-4 p-3 rounded-lg bg-white/5 border border-gold-500/20">
                <p className="text-[11px] text-cream-200/80">
                  <span className="font-semibold text-gold-400">Business Hours:</span>{" "}
                  Mon - Sat, 9:30 AM - 7:00 PM IST
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream-200/60">
          <p>
            © 2026 Mityshree Corporate Gifts. All Rights Reserved. | “Thoughtful Gifts. Stronger Relationships.”
          </p>

          <div className="flex items-center gap-4 text-[11px]">
            <span>100% Secure Payment Architecture</span>
            <span className="text-white/20">|</span>
            <span className="text-gold-400 font-medium">Razorpay Verified</span>
            <span className="text-white/20">|</span>
            <span>UPI • NetBanking • Visa • Mastercard</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
