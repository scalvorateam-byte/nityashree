"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  CreditCard,
  Truck,
  CheckCircle2,
  Lock,
  ArrowRight,
  ArrowLeft,
  ShoppingBag,
  Building,
  User,
  MapPin,
  Sparkles,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, subtotal, discount, shipping, totalAmount, clearCart, appliedCoupon } = useCart();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState<string>("");

  // Form Fields
  const [formData, setFormData] = useState({
    // Step 1: Contact
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    gstin: "",

    // Step 2: Shipping
    addressLine: "",
    city: "",
    state: "Haryana",
    pincode: "",

    // Step 3: Delivery
    shippingMethod: "standard", // standard | express

    // Step 4: Payment
    paymentMethod: "RAZORPAY", // RAZORPAY | COD
  });

  if (cart.length === 0 && !orderComplete) {
    return (
      <div className="pt-36 pb-24 min-h-screen bg-cream-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-charcoal-800/10 text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-cream-100 flex items-center justify-center mx-auto text-gold-600">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-navy-950">
            Your Cart Is Currently Empty
          </h2>
          <p className="text-xs text-charcoal-700/70">
            Please add items to your cart before proceeding to corporate checkout.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-navy-950 text-gold-400 font-bold text-xs rounded-xl"
          >
            <span>Return to Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3 | 4);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePreviousStep = () => {
    if (step > 1) {
      setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4);
    }
  };

  const handleFinalPayment = async () => {
    setIsProcessing(true);

    try {
      // Simulate backend Razorpay order creation and verification
      const generatedOrderId = `MITY-${Date.now().toString().slice(-6)}`;

      setTimeout(async () => {
        // Trigger celebratory confetti
        if (typeof window !== "undefined") {
          try {
            const confetti = (await import("canvas-confetti")).default;
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 },
              colors: ["#C99A3B", "#10233F", "#E6C687"],
            });
          } catch (e) {
            // ignore
          }
        }

        setOrderId(generatedOrderId);
        setIsProcessing(false);
        setOrderComplete(true);
        clearCart();
      }, 1500);
    } catch (e) {
      setIsProcessing(false);
      alert("Payment processing error. Please retry.");
    }
  };

  return (
    <div className="pt-28 pb-24 bg-cream-50 min-h-screen">
      {/* Checkout Progress Strip */}
      <div className="bg-navy-950 text-white py-8 px-4 sm:px-6 border-b border-gold-500/20 mb-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-gold-400">
                Secure Corporate Checkout
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Finalize Your Order
              </h1>
            </div>

            {/* Stepper Dots */}
            {!orderComplete && (
              <div className="hidden sm:flex items-center gap-3 text-xs font-semibold">
                {[
                  { num: 1, label: "Contact" },
                  { num: 2, label: "Shipping" },
                  { num: 3, label: "Delivery" },
                  { num: 4, label: "Payment" },
                ].map((s) => (
                  <div key={s.num} className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                        step >= s.num
                          ? "bg-gold-500 text-navy-950 shadow-md"
                          : "bg-white/10 text-cream-200/50"
                      }`}
                    >
                      {step > s.num ? "✓" : s.num}
                    </div>
                    <span
                      className={
                        step >= s.num ? "text-gold-300" : "text-cream-200/40"
                      }
                    >
                      {s.label}
                    </span>
                    {s.num < 4 && <span className="text-white/20">→</span>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {orderComplete ? (
          /* Order Confirmation View */
          <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-charcoal-800/10 p-8 sm:p-12 shadow-sm text-center space-y-6 animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
                Order Confirmed
              </span>
              <h2 className="font-serif text-3xl font-bold text-navy-950">
                Thank You For Your Order!
              </h2>
              <p className="text-xs sm:text-sm text-charcoal-700/80 max-w-md mx-auto leading-relaxed">
                Order reference number: <strong className="text-navy-950 font-bold">{orderId}</strong>. A tax invoice with complete GST breakdown and delivery timeline has been sent to <strong>{formData.email}</strong>.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-cream-50 border border-charcoal-800/10 text-left text-xs space-y-2 max-w-md mx-auto">
              <div className="flex justify-between">
                <span className="text-charcoal-700/70">Recipient:</span>
                <span className="font-semibold text-navy-950">{formData.fullName} ({formData.companyName})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-700/70">Shipping To:</span>
                <span className="font-semibold text-navy-950 text-right">{formData.addressLine}, {formData.city} - {formData.pincode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal-700/70">Payment Status:</span>
                <span className="font-bold text-emerald-600">PAID via Razorpay</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/shop"
                className="w-full sm:w-auto px-8 py-3.5 bg-navy-950 text-gold-400 hover:text-white font-bold text-xs rounded-xl shadow-md transition-all"
              >
                Return to Collections
              </Link>
              <a
                href={`https://wa.me/919876543210?text=Hi%20Mityshree,%20inquiring%20about%20Order%20${orderId}`}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-charcoal-800/20 text-xs font-semibold hover:border-gold-500"
              >
                Track on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          /* Multi-Step Checkout Form & Sticky Summary */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Interactive Multi-Step Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-charcoal-800/10 p-6 sm:p-8 shadow-sm">
              {/* STEP 1: Contact Information */}
              {step === 1 && (
                <form onSubmit={handleNextStep} className="space-y-5">
                  <div className="flex items-center gap-2 pb-3 border-b">
                    <User className="w-5 h-5 text-gold-600" />
                    <h2 className="font-serif text-lg font-bold text-navy-950">
                      Step 1: Contact & Organization Details
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1">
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
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-charcoal-800/20 focus:border-gold-500 focus:outline-none bg-cream-50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1">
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
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-charcoal-800/20 focus:border-gold-500 focus:outline-none bg-cream-50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-charcoal-800 mb-1">
                      Official Work Email (For Invoicing & Tracking) *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="vikram@apextechnologies.com"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-charcoal-800/20 focus:border-gold-500 focus:outline-none bg-cream-50"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1">
                        Company Name (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.companyName}
                        onChange={(e) =>
                          setFormData({ ...formData, companyName: e.target.value })
                        }
                        placeholder="e.g. Apex Global Technologies"
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-charcoal-800/20 focus:border-gold-500 focus:outline-none bg-cream-50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1">
                        Company GSTIN (For 18% Tax Credit)
                      </label>
                      <input
                        type="text"
                        value={formData.gstin}
                        onChange={(e) =>
                          setFormData({ ...formData, gstin: e.target.value.toUpperCase() })
                        }
                        placeholder="07AAAAA0000A1Z5"
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-charcoal-800/20 focus:border-gold-500 focus:outline-none bg-cream-50 uppercase"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-navy-950 hover:bg-navy-900 text-gold-400 font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all mt-6 shadow-md"
                  >
                    <span>Proceed to Shipping Address</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              {/* STEP 2: Shipping Address */}
              {step === 2 && (
                <form onSubmit={handleNextStep} className="space-y-5">
                  <div className="flex items-center gap-2 pb-3 border-b">
                    <MapPin className="w-5 h-5 text-gold-600" />
                    <h2 className="font-serif text-lg font-bold text-navy-950">
                      Step 2: Shipping Destination
                    </h2>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-charcoal-800 mb-1">
                      Street Address / Office Tower / Floor *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.addressLine}
                      onChange={(e) =>
                        setFormData({ ...formData, addressLine: e.target.value })
                      }
                      placeholder="e.g. Building 10, Floor 5, DLF Cyber City Phase II"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-charcoal-800/20 focus:border-gold-500 focus:outline-none bg-cream-50"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) =>
                          setFormData({ ...formData, city: e.target.value })
                        }
                        placeholder="Gurugram"
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-charcoal-800/20 focus:border-gold-500 focus:outline-none bg-cream-50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1">
                        State *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.state}
                        onChange={(e) =>
                          setFormData({ ...formData, state: e.target.value })
                        }
                        placeholder="Haryana"
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-charcoal-800/20 focus:border-gold-500 focus:outline-none bg-cream-50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-charcoal-800 mb-1">
                        PIN Code *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.pincode}
                        onChange={(e) =>
                          setFormData({ ...formData, pincode: e.target.value })
                        }
                        placeholder="122002"
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-charcoal-800/20 focus:border-gold-500 focus:outline-none bg-cream-50"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={handlePreviousStep}
                      className="w-1/3 py-3 rounded-xl border border-charcoal-800/20 text-xs font-bold hover:bg-cream-100"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 py-3 bg-navy-950 hover:bg-navy-900 text-gold-400 font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md"
                    >
                      <span>Proceed to Delivery Method</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 3: Delivery Method */}
              {step === 3 && (
                <form onSubmit={handleNextStep} className="space-y-5">
                  <div className="flex items-center gap-2 pb-3 border-b">
                    <Truck className="w-5 h-5 text-gold-600" />
                    <h2 className="font-serif text-lg font-bold text-navy-950">
                      Step 3: Select Delivery Method
                    </h2>
                  </div>

                  <div className="space-y-3">
                    <label
                      className={`flex items-start justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                        formData.shippingMethod === "standard"
                          ? "border-gold-500 bg-gold-500/5 shadow-sm"
                          : "border-charcoal-800/10 hover:border-gold-500/50"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="shippingMethod"
                          checked={formData.shippingMethod === "standard"}
                          onChange={() =>
                            setFormData({ ...formData, shippingMethod: "standard" })
                          }
                          className="mt-1 accent-gold-500"
                        />
                        <div>
                          <p className="text-xs font-bold text-navy-950">
                            Complimentary Pan-India Road Express
                          </p>
                          <p className="text-[11px] text-charcoal-700/70 mt-0.5">
                            Estimated delivery within 4-5 business days. Safe, cushioned transit.
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-emerald-600">
                        {shipping === 0 ? "FREE" : formatPrice(shipping)}
                      </span>
                    </label>

                    <label
                      className={`flex items-start justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                        formData.shippingMethod === "express"
                          ? "border-gold-500 bg-gold-500/5 shadow-sm"
                          : "border-charcoal-800/10 hover:border-gold-500/50"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="shippingMethod"
                          checked={formData.shippingMethod === "express"}
                          onChange={() =>
                            setFormData({ ...formData, shippingMethod: "express" })
                          }
                          className="mt-1 accent-gold-500"
                        />
                        <div>
                          <p className="text-xs font-bold text-navy-950">
                            Priority Air Cargo & Multi-Destination Dispatch
                          </p>
                          <p className="text-[11px] text-charcoal-700/70 mt-0.5">
                            Guaranteed delivery within 48-72 hours via BlueDart Aviation.
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-navy-950">
                        ₹350
                      </span>
                    </label>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={handlePreviousStep}
                      className="w-1/3 py-3 rounded-xl border border-charcoal-800/20 text-xs font-bold hover:bg-cream-100"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 py-3 bg-navy-950 hover:bg-navy-900 text-gold-400 font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-md"
                    >
                      <span>Proceed to Payment</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 4: Payment */}
              {step === 4 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-2 pb-3 border-b">
                    <CreditCard className="w-5 h-5 text-gold-600" />
                    <h2 className="font-serif text-lg font-bold text-navy-950">
                      Step 4: Select Secure Payment Gateway
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {/* Razorpay Gateway Option */}
                    <label
                      className={`flex items-start justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                        formData.paymentMethod === "RAZORPAY"
                          ? "border-gold-500 bg-gold-500/5 shadow-sm"
                          : "border-charcoal-800/10"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={formData.paymentMethod === "RAZORPAY"}
                          onChange={() =>
                            setFormData({ ...formData, paymentMethod: "RAZORPAY" })
                          }
                          className="mt-1 accent-gold-500"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-navy-950">
                              Razorpay India (UPI, Cards, NetBanking, Wallets)
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-100 text-emerald-800">
                              Instant Approval
                            </span>
                          </div>
                          <p className="text-[11px] text-charcoal-700/70 mt-1">
                            Pay securely via Google Pay, PhonePe, Paytm, HDFC, ICICI, Axis, Credit/Debit cards with automatic tax invoice.
                          </p>
                        </div>
                      </div>
                    </label>

                    {/* Cash on Delivery / Corporate PO Option */}
                    <label
                      className={`flex items-start justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                        formData.paymentMethod === "COD"
                          ? "border-gold-500 bg-gold-500/5 shadow-sm"
                          : "border-charcoal-800/10"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={formData.paymentMethod === "COD"}
                          onChange={() =>
                            setFormData({ ...formData, paymentMethod: "COD" })
                          }
                          className="mt-1 accent-gold-500"
                        />
                        <div>
                          <span className="text-xs font-bold text-navy-950">
                            Corporate Purchase Order / Net 15 Invoicing
                          </span>
                          <p className="text-[11px] text-charcoal-700/70 mt-1">
                            Available for verified enterprise accounts with formal purchase orders.
                          </p>
                        </div>
                      </div>
                    </label>
                  </div>

                  {/* Security Notice */}
                  <div className="p-3.5 rounded-xl bg-cream-50 border border-gold-500/20 flex items-center gap-3 text-xs text-charcoal-700">
                    <Lock className="w-4 h-4 text-gold-600 flex-shrink-0" />
                    <span>256-Bit SSL Encrypted End-to-End Payment Session</span>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handlePreviousStep}
                      className="w-1/3 py-3.5 rounded-xl border border-charcoal-800/20 text-xs font-bold hover:bg-cream-100"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleFinalPayment}
                      disabled={isProcessing}
                      className="w-2/3 py-3.5 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-navy-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-xl shadow-gold-500/20 transition-all hover:scale-[1.01]"
                    >
                      {isProcessing ? (
                        <span>Connecting to Gateway...</span>
                      ) : (
                        <>
                          <span>Authorize & Pay {formatPrice(totalAmount)}</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right: Order Summary */}
            <div className="lg:col-span-5 bg-white rounded-3xl border border-charcoal-800/10 p-6 shadow-sm sticky top-28 space-y-4">
              <h3 className="font-serif text-base font-bold text-navy-950 pb-3 border-b">
                Order Summary ({cart.length} items)
              </h3>

              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-3 text-xs">
                    <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-cream-100 flex-shrink-0 border">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-navy-950 truncate">{item.name}</h4>
                      <p className="text-charcoal-700/60 text-[11px]">Qty: {item.quantity}</p>
                      {item.customText && (
                        <p className="text-[10px] text-gold-700 truncate">“{item.customText}”</p>
                      )}
                    </div>
                    <span className="font-bold text-navy-950">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t space-y-2 text-xs text-charcoal-700">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-navy-950">{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount ({appliedCoupon})</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-navy-950 pt-2 border-t">
                  <span>Total Payable</span>
                  <span className="text-gold-700 text-base">{formatPrice(totalAmount)}</span>
                </div>
              </div>

              <div className="p-3 bg-cream-50 rounded-xl text-[11px] text-charcoal-700/70 space-y-1">
                <p className="font-semibold text-navy-950">GST Compliance:</p>
                <p>An official GST tax invoice will be attached to your dispatch confirmation.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
