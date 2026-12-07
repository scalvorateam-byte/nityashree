"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import {
  Star,
  ShoppingBag,
  Heart,
  Upload,
  Check,
  ShieldCheck,
  Truck,
  Sparkles,
  ArrowRight,
  HelpCircle,
  Clock,
  Layers,
  PhoneCall,
  CheckCircle2,
} from "lucide-react";
import { PRODUCTS } from "@/data/mockData";
import { formatPrice, calculateDiscount, getEstimatedDelivery } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import ProductCard from "@/components/product/ProductCard";

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const router = useRouter();
  const product = PRODUCTS.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [quantity, setQuantity] = useState(product.minOrderQuantity || 1);
  const [customText, setCustomText] = useState("");
  const [selectedColor, setSelectedColor] = useState("Midnight Black");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreviewUrl, setLogoPreviewUrl] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"specs" | "branding" | "shipping" | "faqs">("specs");
  const [isAdded, setIsAdded] = useState(false);

  const discountPercent = calculateDiscount(product.price, product.originalPrice);
  const wishlisted = isInWishlist(product.id);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      setLogoPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.images[activeImgIdx] || product.images[0],
      quantity: quantity,
      customLogoName: logoFile ? logoFile.name : undefined,
      customLogoUrl: logoPreviewUrl || undefined,
      customText: customText.trim() || undefined,
      customColor: selectedColor,
      customNotes: "Custom branded corporate delivery",
    });

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/checkout");
  };

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).concat(PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category)).slice(0, 4);

  const colors = [
    { name: "Midnight Black", bg: "bg-black" },
    { name: "Royal Navy", bg: "bg-navy-900" },
    { name: "Brushed Gold", bg: "bg-gold-500" },
    { name: "Glacier White", bg: "bg-white border border-gray-300" },
  ];

  return (
    <div className="pt-28 pb-24 bg-cream-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-charcoal-700/60 mb-8 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-gold-700">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-gold-700">Shop Gifts</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.categoryId}`} className="hover:text-gold-700">{product.category}</Link>
          <span>/</span>
          <span className="text-navy-950 font-bold truncate">{product.name}</span>
        </nav>

        {/* Top Product Presentation */}
        <div className="bg-white rounded-3xl border border-charcoal-800/10 shadow-sm p-6 sm:p-10 mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Left: Gallery & Zoom Display */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-cream-100 border border-charcoal-800/10 shadow-inner group">
                <Image
                  src={product.images[activeImgIdx] || product.images[0]}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />

                {/* Floating Logo Mockup on the Product */}
                {logoPreviewUrl && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-3 bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl border border-gold-500/50 flex flex-col items-center gap-1 pointer-events-none">
                    <div className="relative w-16 h-16">
                      <Image
                        src={logoPreviewUrl}
                        alt="Your Logo Mockup"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <span className="text-[9px] font-bold text-navy-950 uppercase tracking-wider">
                      Preview on Product
                    </span>
                  </div>
                )}

                {/* Wishlist Button */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Wishlist toggle"
                  className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md shadow-md transition-colors ${
                    wishlisted
                      ? "bg-gold-500 text-navy-950"
                      : "bg-white/80 text-charcoal-800 hover:bg-white"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? "fill-navy-950" : ""}`} />
                </button>
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImgIdx(idx)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                        activeImgIdx === idx
                          ? "border-gold-500 shadow-md scale-105"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} thumb ${idx}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Guarantees Strip */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-charcoal-800/10 text-center">
                <div className="p-2.5 rounded-xl bg-cream-50 border border-charcoal-800/5">
                  <ShieldCheck className="w-4 h-4 text-gold-600 mx-auto mb-1" />
                  <span className="text-[11px] font-bold text-navy-950 block">ISO Certified</span>
                  <span className="text-[9px] text-charcoal-700/60">Strict 3-Tier QC</span>
                </div>
                <div className="p-2.5 rounded-xl bg-cream-50 border border-charcoal-800/5">
                  <Truck className="w-4 h-4 text-gold-600 mx-auto mb-1" />
                  <span className="text-[11px] font-bold text-navy-950 block">Pan-India Transit</span>
                  <span className="text-[9px] text-charcoal-700/60">Insured Delivery</span>
                </div>
                <div className="p-2.5 rounded-xl bg-cream-50 border border-charcoal-800/5">
                  <Sparkles className="w-4 h-4 text-gold-600 mx-auto mb-1" />
                  <span className="text-[11px] font-bold text-navy-950 block">Custom Branded</span>
                  <span className="text-[9px] text-charcoal-700/60">Digital Proof 24h</span>
                </div>
              </div>
            </div>

            {/* Right: Product Details, Customization & Actions */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                {/* Category & Badge */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
                    {product.category}
                  </span>
                  {product.badge && (
                    <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-navy-950 text-gold-400 rounded-full">
                      {product.badge}
                    </span>
                  )}
                </div>

                <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-950 leading-tight">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center gap-1 text-gold-500 font-bold text-sm">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
                    ))}
                    <span className="ml-1 text-navy-950">{product.rating}</span>
                  </div>
                  <span className="text-charcoal-700/40 text-xs">|</span>
                  <span className="text-xs text-charcoal-700/70">
                    {product.reviewsCount} Corporate Client Reviews
                  </span>
                </div>
              </div>

              {/* Price Block */}
              <div className="p-4 rounded-2xl bg-cream-50 border border-gold-500/20 flex items-baseline justify-between">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold text-navy-950">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-base text-charcoal-700/50 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                    {discountPercent && (
                      <span className="px-2.5 py-1 text-xs font-bold uppercase bg-gold-500 text-navy-950 rounded-lg">
                        {discountPercent}% OFF
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-charcoal-700/60 block mt-1">
                    Inclusive of all applicable GST. Free shipping on orders over ₹2,999.
                  </span>
                </div>

                {product.minOrderQuantity && (
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-charcoal-700/60 block">
                      Min. Batch
                    </span>
                    <span className="text-xs font-bold text-navy-950">
                      {product.minOrderQuantity} units
                    </span>
                  </div>
                )}
              </div>

              {/* Short Description */}
              <p className="text-sm text-charcoal-700/80 leading-relaxed font-light">
                {product.description}
              </p>

              {/* Tiered Bulk Pricing Tiers Table */}
              {product.bulkPricingTiers && (
                <div className="border border-charcoal-800/10 rounded-2xl p-4 bg-white space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-navy-950">
                    <span className="flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-gold-600" />
                      Tiered Bulk Corporate Savings
                    </span>
                    <Link href="/bulk-orders" className="text-gold-700 underline text-[11px]">
                      Larger quantities?
                    </Link>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-center text-xs pt-1">
                    {product.bulkPricingTiers.map((tier, i) => (
                      <div
                        key={i}
                        className={`p-2 rounded-xl border ${
                          quantity >= tier.minQty && (!tier.maxQty || quantity <= tier.maxQty)
                            ? "bg-gold-500/15 border-gold-500 font-bold"
                            : "bg-cream-50 border-charcoal-800/10"
                        }`}
                      >
                        <span className="block text-[10px] text-charcoal-700/70">
                          {tier.maxQty ? `${tier.minQty}-${tier.maxQty} pcs` : `${tier.minQty}+ pcs`}
                        </span>
                        <span className="font-bold text-navy-950 text-xs">
                          {formatPrice(tier.pricePerUnit)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Customization Options Box */}
              {product.isCustomizable && (
                <div className="p-5 rounded-2xl bg-cream-50 border border-gold-500/30 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-navy-950 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-gold-600" />
                      Corporate Branding Customization
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      Complimentary
                    </span>
                  </div>

                  {/* Logo Upload */}
                  <div>
                    <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                      Upload Company Logo (PNG, SVG, AI, PDF)
                    </label>
                    <label className="flex items-center justify-between p-3 border-2 border-dashed border-gold-500/40 hover:border-gold-500 rounded-xl cursor-pointer bg-white transition-colors">
                      <div className="flex items-center gap-2 truncate">
                        <Upload className="w-4 h-4 text-gold-600 flex-shrink-0" />
                        <span className="text-xs text-charcoal-700 truncate">
                          {logoFile ? logoFile.name : "Select or drag corporate logo file"}
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-gold-700 uppercase tracking-wider px-2 py-1 bg-gold-50 rounded-lg">
                        Browse
                      </span>
                      <input
                        type="file"
                        accept="image/*,.pdf,.ai,.svg"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Custom Engraving Text */}
                  <div>
                    <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                      Custom Laser Text or Recipient Monogram (Optional)
                    </label>
                    <input
                      type="text"
                      value={customText}
                      onChange={(e) => setCustomText(e.target.value)}
                      placeholder="e.g. Acme Corporation • Annual Summit 2026"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-charcoal-800/20 focus:border-gold-500 focus:outline-none bg-white"
                    />
                  </div>

                  {/* Color Finish */}
                  <div>
                    <label className="block text-xs font-semibold text-charcoal-800 mb-1.5">
                      Select Finish / Color: <strong className="text-gold-700">{selectedColor}</strong>
                    </label>
                    <div className="flex items-center gap-3">
                      {colors.map((c) => (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSelectedColor(c.name)}
                          className={`w-8 h-8 rounded-full ${c.bg} flex items-center justify-center transition-all ${
                            selectedColor === c.name
                              ? "ring-2 ring-gold-500 ring-offset-2 scale-110"
                              : "opacity-75 hover:opacity-100"
                          }`}
                        >
                          {selectedColor === c.name && (
                            <Check
                              className={`w-4 h-4 ${
                                c.name === "Glacier White" ? "text-black" : "text-white"
                              }`}
                            />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="flex items-center gap-4">
                <div>
                  <label className="block text-xs font-semibold text-charcoal-800 mb-1">
                    Quantity (Units)
                  </label>
                  <div className="flex items-center border border-charcoal-800/20 rounded-xl overflow-hidden bg-white">
                    <button
                      onClick={() =>
                        setQuantity(Math.max(product.minOrderQuantity || 1, quantity - 5))
                      }
                      className="px-3.5 py-2.5 bg-cream-100 hover:bg-cream-200 text-xs font-bold"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      min={product.minOrderQuantity || 1}
                      onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                      className="w-16 py-2 text-center text-xs font-bold text-navy-950 focus:outline-none"
                    />
                    <button
                      onClick={() => setQuantity(quantity + 5)}
                      className="px-3.5 py-2.5 bg-cream-100 hover:bg-cream-200 text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="pt-5 text-xs text-charcoal-700/70">
                  <span>
                    Estimated dispatch by{" "}
                    <strong className="text-navy-950 font-bold">
                      {getEstimatedDelivery(5)}
                    </strong>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleAddToCart}
                    disabled={isAdded}
                    className="py-4 px-6 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-navy-950 font-bold rounded-2xl text-sm shadow-xl shadow-gold-500/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-5 h-5" />
                        <span>Added to Cart!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-5 h-5" />
                        <span>Add To Basket ({quantity})</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleBuyNow}
                    className="py-4 px-6 bg-navy-950 hover:bg-navy-900 text-white font-bold rounded-2xl text-sm border border-gold-500/40 hover:border-gold-400 shadow-xl shadow-navy-950/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
                  >
                    <span>Instant Checkout</span>
                    <ArrowRight className="w-4 h-4 text-gold-400" />
                  </button>
                </div>

                <Link
                  href={`/bulk-orders?product=${encodeURIComponent(product.name)}`}
                  className="w-full py-3 px-4 rounded-xl border border-charcoal-800/20 text-charcoal-800 hover:border-gold-500 text-xs font-bold flex items-center justify-center gap-2 transition-colors bg-white"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-gold-600" />
                  <span>Request Custom Bulk Quotation for 100+ units</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs (Specs, Branding, Shipping, FAQs) */}
        <div className="bg-white rounded-3xl border border-charcoal-800/10 shadow-sm p-6 sm:p-10 mb-16">
          <div className="flex border-b border-charcoal-800/10 overflow-x-auto gap-8 text-sm font-serif font-bold">
            <button
              onClick={() => setActiveTab("specs")}
              className={`pb-4 transition-colors relative whitespace-nowrap ${
                activeTab === "specs"
                  ? "text-navy-950 border-b-2 border-gold-500"
                  : "text-charcoal-700/60 hover:text-navy-950"
              }`}
            >
              Product Specifications
            </button>
            <button
              onClick={() => setActiveTab("branding")}
              className={`pb-4 transition-colors relative whitespace-nowrap ${
                activeTab === "branding"
                  ? "text-navy-950 border-b-2 border-gold-500"
                  : "text-charcoal-700/60 hover:text-navy-950"
              }`}
            >
              Custom Branding Guidelines
            </button>
            <button
              onClick={() => setActiveTab("shipping")}
              className={`pb-4 transition-colors relative whitespace-nowrap ${
                activeTab === "shipping"
                  ? "text-navy-950 border-b-2 border-gold-500"
                  : "text-charcoal-700/60 hover:text-navy-950"
              }`}
            >
              Pan-India Shipping & Fulfilment
            </button>
            <button
              onClick={() => setActiveTab("faqs")}
              className={`pb-4 transition-colors relative whitespace-nowrap ${
                activeTab === "faqs"
                  ? "text-navy-950 border-b-2 border-gold-500"
                  : "text-charcoal-700/60 hover:text-navy-950"
              }`}
            >
              Corporate FAQs
            </button>
          </div>

          <div className="py-8">
            {activeTab === "specs" && (
              <div className="space-y-6">
                <h3 className="font-serif text-lg font-bold text-navy-950">
                  Detailed Craftsmanship & Material Inclusions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.specifications ? (
                    Object.entries(product.specifications).map(([key, val]) => (
                      <div
                        key={key}
                        className="flex justify-between p-3 rounded-xl bg-cream-50 text-xs border border-charcoal-800/5"
                      >
                        <span className="font-semibold text-charcoal-700">{key}</span>
                        <span className="text-navy-950 font-bold">{val}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-charcoal-700">Standard specifications apply.</p>
                  )}
                </div>

                {product.features && (
                  <div className="pt-4">
                    <h4 className="text-xs uppercase font-bold tracking-wider text-gold-600 mb-3">
                      Key Highlights
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-charcoal-800">
                      {product.features.map((f, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-gold-600 flex-shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {activeTab === "branding" && (
              <div className="space-y-4 max-w-2xl text-xs text-charcoal-800 leading-relaxed">
                <h3 className="font-serif text-lg font-bold text-navy-950">
                  Logo & Monogramming Capabilities
                </h3>
                <p>
                  We offer precision corporate customization for every batch. Once you place an order or inquiry, our dedicated graphics team generates a 3D digital mockup within 24 business hours for formal sign-off.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-cream-50 border border-charcoal-800/10">
                    <h4 className="font-bold text-navy-950 mb-1">Laser Engraving</h4>
                    <p className="text-charcoal-700/70 text-[11px]">Permanent etched metallic finish on drinkware, pens, and metal emblems.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-cream-50 border border-charcoal-800/10">
                    <h4 className="font-bold text-navy-950 mb-1">Gold Foil Debossing</h4>
                    <p className="text-charcoal-700/70 text-[11px]">Tactile metallic foil heat-pressed onto journals, boxes, and leather sleeves.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-cream-50 border border-charcoal-800/10">
                    <h4 className="font-bold text-navy-950 mb-1">Pantone UV Printing</h4>
                    <p className="text-charcoal-700/70 text-[11px]">Full multi-color brand logo printing matched directly to your brand guidelines.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="space-y-4 max-w-2xl text-xs text-charcoal-800 leading-relaxed">
                <h3 className="font-serif text-lg font-bold text-navy-950">
                  Logistics & PAN-India Fulfillment
                </h3>
                <p>
                  Mityshree operates tied-up freight channels with BlueDart, Delhivery, and DTDC. Whether you require delivery to a single corporate headquarters or individual gift drops to 1,000+ remote employee homes, we handle complete dispatch tracking.
                </p>
                <div className="p-4 rounded-xl bg-cream-50 border border-gold-500/20 space-y-2">
                  <p className="font-bold text-navy-950">Bulk Address Upload Feature</p>
                  <p className="text-charcoal-700/80 text-[11px]">
                    Have an Excel sheet with hundreds of employee or client addresses? Email it to our concierge team and we manage individual doorstep tracking with automated SMS notifications.
                  </p>
                </div>
              </div>
            )}

            {activeTab === "faqs" && (
              <div className="space-y-3 max-w-3xl text-xs">
                <div className="p-4 rounded-xl bg-cream-50 border border-charcoal-800/10">
                  <p className="font-bold text-navy-950 text-sm mb-1">Can I get a physical sample before placing the full bulk order?</p>
                  <p className="text-charcoal-700/80">Yes, for orders of 50+ units, we dispatch a physical sample box with your company branding for evaluation.</p>
                </div>
                <div className="p-4 rounded-xl bg-cream-50 border border-charcoal-800/10">
                  <p className="font-bold text-navy-950 text-sm mb-1">Do you provide GST invoicing for corporate tax credit?</p>
                  <p className="text-charcoal-700/80">Absolutely. You can enter your company GSTIN during checkout or inquiry to receive a 100% tax compliant B2B tax invoice.</p>
                </div>
                <div className="p-4 rounded-xl bg-cream-50 border border-charcoal-800/10">
                  <p className="font-bold text-navy-950 text-sm mb-1">What is the turnaround time for customized corporate gifts?</p>
                  <p className="text-charcoal-700/80">Digital mockups are delivered in 24 hours. Standard production and dispatch take 3-6 business days depending on order size.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Section */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-950">
              Related Executive Gifts
            </h2>
            <Link href="/shop" className="text-xs font-bold text-gold-700 hover:underline flex items-center gap-1">
              View Entire Collection <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
