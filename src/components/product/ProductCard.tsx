"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Eye, ShoppingBag, Star, Check, Sparkles } from "lucide-react";
import { Product } from "@/types";
import { formatPrice, calculateDiscount } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useQuickView } from "@/context/QuickViewContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { openQuickView } = useQuickView();
  const [isAdded, setIsAdded] = useState(false);

  const discountPercent = calculateDiscount(product.price, product.originalPrice);
  const wishlisted = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    addToCart({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.images[0],
      quantity: product.minOrderQuantity || 1,
      customNotes: "Standard Executive Finish",
    });

    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1800);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleOpenQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView(product);
  };

  return (
    <div className="group relative rounded-2xl glass-white overflow-hidden shadow-sm hover:shadow-luxury-hover hover:border-gold-500 transition-all duration-500 hover:-translate-y-1 flex flex-col justify-between">
      {/* Image Gallery Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-100">
        <Link href={`/shop/${product.slug}`} className="block w-full h-full">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.badge && (
            <span className="px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase bg-navy-950/90 text-gold-400 border border-gold-500/30 rounded-full shadow-md backdrop-blur-sm">
              {product.badge}
            </span>
          )}
          {discountPercent && (
            <span className="px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase bg-gold-500 text-navy-950 rounded-full shadow-md">
              Save {discountPercent}%
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          aria-label="Add to wishlist"
          className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md shadow-md transition-all duration-300 ${
            wishlisted
              ? "bg-gold-500 text-navy-950"
              : "bg-white/80 text-charcoal-800 hover:bg-white hover:text-gold-600"
          }`}
        >
          <Heart
            className={`w-4 h-4 ${wishlisted ? "fill-navy-950" : ""}`}
          />
        </button>

        {/* Floating Quick Action Overlay */}
        <div className="absolute inset-x-0 bottom-3 px-3 flex gap-2 justify-center opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-10">
          <button
            onClick={handleOpenQuickView}
            className="flex-1 py-2 px-3 bg-navy-950/90 hover:bg-navy-950 text-cream-100 border border-gold-500/30 rounded-xl text-xs font-semibold backdrop-blur-md shadow-lg flex items-center justify-center gap-1.5 transition-all"
          >
            <Eye className="w-3.5 h-3.5 text-gold-400" />
            <span>Quick View</span>
          </button>
          <button
            onClick={handleQuickAdd}
            disabled={isAdded}
            className="flex-1 py-2 px-3 bg-gold-500 hover:bg-gold-400 text-navy-950 rounded-xl text-xs font-bold shadow-lg flex items-center justify-center gap-1.5 transition-all"
          >
            {isAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add ({product.minOrderQuantity || 1})</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Content */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between bg-transparent">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-600 truncate">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-gold-500 font-semibold text-xs">
              <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
              <span>{product.rating}</span>
              <span className="text-charcoal-700/40 text-[10px]">
                ({product.reviewsCount})
              </span>
            </div>
          </div>

          {/* Product Title */}
          <Link href={`/shop/${product.slug}`} className="block group-hover:text-navy-700">
            <h3 className="font-serif text-base font-bold text-navy-950 group-hover:text-gold-700 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          {/* Short Description */}
          <p className="text-xs text-charcoal-700/75 line-clamp-2 mt-1 font-light leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Price & MOQ */}
        <div className="mt-4 pt-3 border-t border-charcoal-800/10 flex items-baseline justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-base sm:text-lg font-bold text-navy-950">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-charcoal-700/40 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            {product.minOrderQuantity && product.minOrderQuantity > 1 && (
              <span className="text-[10px] text-charcoal-700/60 block mt-0.5">
                Min. Order: {product.minOrderQuantity} units
              </span>
            )}
          </div>

          {product.isCustomizable && (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-navy-900 bg-gold-500/15 border border-gold-500/30 px-2 py-0.5 rounded-full">
              <Sparkles className="w-2.5 h-2.5 text-gold-600" />
              Custom Logo
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
