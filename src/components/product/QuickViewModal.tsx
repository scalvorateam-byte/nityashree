"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  X,
  Star,
  ShoppingBag,
  Upload,
  Check,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Truck,
} from "lucide-react";
import { useQuickView } from "@/context/QuickViewContext";
import { useCart } from "@/context/CartContext";
import { formatPrice, calculateDiscount } from "@/lib/utils";

export default function QuickViewModal() {
  const { quickViewProduct, closeQuickView } = useQuickView();
  const { addToCart } = useCart();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [customText, setCustomText] = useState("");
  const [selectedColor, setSelectedColor] = useState("Midnight Black");
  const [logoFileName, setLogoFileName] = useState<string | null>(null);
  const [logoPreviewUrl, setLogoPreviewUrl] = useState<string | null>(null);
  const [isAdded, setIsAdded] = useState(false);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const discountPercent = calculateDiscount(product.price, product.originalPrice);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFileName(file.name);
      setLogoPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.images[activeImageIdx] || product.images[0],
      quantity: quantity,
      customLogoName: logoFileName || undefined,
      customLogoUrl: logoPreviewUrl || undefined,
      customText: customText.trim() || undefined,
      customColor: selectedColor,
      customNotes: "Personalized corporate order",
    });

    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      closeQuickView();
    }, 1200);
  };

  const colors = [
    { name: "Midnight Black", bg: "bg-black" },
    { name: "Royal Navy", bg: "bg-navy-900" },
    { name: "Brushed Gold", bg: "bg-gold-500" },
    { name: "Glacier White", bg: "bg-white border border-gray-300" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={closeQuickView}
        className="fixed inset-0 bg-navy-950/85 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200 my-auto">
        <button
          onClick={closeQuickView}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/10 hover:bg-black/20 text-charcoal-900 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Gallery */}
          <div className="p-6 bg-cream-100 flex flex-col justify-between">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-white shadow-inner">
              <Image
                src={product.images[activeImageIdx] || product.images[0]}
                alt={product.name}
                fill
                className="object-cover object-center"
              />
              {/* Logo Preview Overlay if user uploaded a logo */}
              {logoPreviewUrl && (
                <div className="absolute bottom-4 right-4 p-2 bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-gold-500/40 flex items-center gap-2">
                  <div className="relative w-10 h-10">
                    <Image
                      src={logoPreviewUrl}
                      alt="Uploaded Logo Preview"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-navy-900">
                    Branding Preview
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex items-center gap-3 mt-4 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                      activeImageIdx === idx
                        ? "border-gold-500 shadow-md scale-105"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details & Customization Options */}
          <div className="p-6 sm:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
            <div>
              {/* Category & Rating */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
                  {product.category}
                </span>
                <div className="flex items-center gap-1 text-gold-500 text-xs font-semibold">
                  <Star className="w-3.5 h-3.5 fill-gold-500" />
                  <span>{product.rating}</span>
                  <span className="text-charcoal-700/50">
                    ({product.reviewsCount} reviews)
                  </span>
                </div>
              </div>

              {/* Title */}
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-navy-950 mb-2">
                {product.name}
              </h2>

              {/* Price & Discounts */}
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-2xl font-bold text-navy-950">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-charcoal-700/50 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {discountPercent && (
                  <span className="px-2 py-0.5 text-xs font-bold uppercase bg-gold-500 text-navy-950 rounded-md">
                    Save {discountPercent}%
                  </span>
                )}
              </div>

              <p className="text-xs text-charcoal-700/80 leading-relaxed mb-6">
                {product.shortDescription}
              </p>

              {/* Customization Section */}
              {product.isCustomizable && (
                <div className="p-4 rounded-2xl bg-cream-50 border border-gold-500/20 mb-6 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-950">
                    <Sparkles className="w-4 h-4 text-gold-600" />
                    <span>Complimentary Corporate Customization</span>
                  </div>

                  {/* Upload Logo */}
                  <div>
                    <label className="block text-[11px] font-semibold text-charcoal-800 mb-1.5">
                      Upload Company Logo (PNG / SVG / PDF)
                    </label>
                    <label className="flex items-center justify-center gap-2 p-2.5 border-2 border-dashed border-gold-500/40 hover:border-gold-500 rounded-xl cursor-pointer bg-white transition-colors">
                      <Upload className="w-4 h-4 text-gold-600" />
                      <span className="text-xs text-charcoal-700 truncate max-w-[200px]">
                        {logoFileName || "Click to upload company logo"}
                      </span>
                      <input
                        type="file"
                        accept="image/*,.pdf,.svg"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Engraving Text */}
                  <div>
                    <label className="block text-[11px] font-semibold text-charcoal-800 mb-1.5">
                      Custom Monogram or Engraving Text (Optional)
                    </label>
                    <input
                      type="text"
                      value={customText}
                      onChange={(e) => setCustomText(e.target.value)}
                      placeholder="e.g. Acme Corp 2026 or Recipient Name"
                      className="w-full px-3 py-2 text-xs rounded-xl border border-charcoal-800/20 focus:border-gold-500 focus:outline-none bg-white"
                    />
                  </div>

                  {/* Color Selector */}
                  <div>
                    <label className="block text-[11px] font-semibold text-charcoal-800 mb-1.5">
                      Selected Finish: <span className="text-gold-600 font-bold">{selectedColor}</span>
                    </label>
                    <div className="flex items-center gap-2">
                      {colors.map((c) => (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSelectedColor(c.name)}
                          className={`w-7 h-7 rounded-full ${c.bg} flex items-center justify-center transition-all ${
                            selectedColor === c.name
                              ? "ring-2 ring-gold-500 ring-offset-2 scale-110"
                              : "opacity-80 hover:opacity-100"
                          }`}
                        >
                          {selectedColor === c.name && (
                            <Check
                              className={`w-3.5 h-3.5 ${
                                c.name === "Glacier White"
                                  ? "text-black"
                                  : "text-white"
                              }`}
                            />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Quantity Controls & Bulk Note */}
              <div className="flex items-center gap-4 mb-6">
                <div>
                  <label className="block text-[11px] font-semibold text-charcoal-800 mb-1">
                    Quantity
                  </label>
                  <div className="flex items-center border border-charcoal-800/20 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 bg-cream-100 hover:bg-cream-200 text-xs font-bold"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 text-xs font-bold min-w-[36px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2 bg-cream-100 hover:bg-cream-200 text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-[11px] text-charcoal-700/70 pt-4">
                  <p>
                    Ordering for 50+ members?{" "}
                    <Link
                      href="/bulk-orders"
                      onClick={closeQuickView}
                      className="text-gold-600 font-bold underline hover:text-gold-700"
                    >
                      Get Tiered Bulk Pricing →
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="space-y-3 pt-4 border-t border-charcoal-800/10">
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={isAdded}
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-navy-950 font-bold rounded-xl text-sm shadow-xl shadow-gold-500/20 flex items-center justify-center gap-2 transition-all"
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Basket!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Basket ({quantity})</span>
                    </>
                  )}
                </button>
                <Link
                  href={`/shop/${product.slug}`}
                  onClick={closeQuickView}
                  className="py-3 px-4 rounded-xl border border-navy-900 text-navy-950 hover:bg-navy-950 hover:text-white text-xs font-bold flex items-center justify-center transition-colors"
                >
                  Full Details
                </Link>
              </div>

              <div className="flex items-center justify-between text-[11px] text-charcoal-700/60 pt-1">
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-gold-600" />
                  Pan-India Delivery
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-600" />
                  Enterprise GST Invoicing
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
