"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Filter,
  SlidersHorizontal,
  ChevronDown,
  X,
  Sparkles,
  Search,
} from "lucide-react";
import { PRODUCTS, CATEGORIES, OCCASIONS } from "@/data/mockData";
import ProductCard from "@/components/product/ProductCard";

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialSearch = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedOccasion, setSelectedOccasion] = useState<string>("all");
  const [priceRange, setPriceRange] = useState<number>(6000);
  const [onlyCustomizable, setOnlyCustomizable] = useState<boolean>(false);
  const [onlyInStock, setOnlyInStock] = useState<boolean>(true);
  const [sortBy, setSortBy] = useState<string>("popularity");
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Category filter
      if (selectedCategory !== "all") {
        const catObj = CATEGORIES.find((c) => c.slug === selectedCategory);
        if (catObj && product.category !== catObj.name) return false;
      }

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          product.name.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q) ||
          product.shortDescription.toLowerCase().includes(q) ||
          product.tags.some((t) => t.toLowerCase().includes(q));
        if (!matches) return false;
      }

      // Price filter
      if (product.price > priceRange) return false;

      // Customizable toggle
      if (onlyCustomizable && !product.isCustomizable) return false;

      // In Stock toggle
      if (onlyInStock && !product.inStock) return false;

      // Occasion filter
      if (selectedOccasion !== "all") {
        const occObj = OCCASIONS.find((o) => o.slug === selectedOccasion);
        if (occObj) {
          const occTag = occObj.title.split(" ")[0].toLowerCase();
          const matchesOcc = product.tags.some((t) =>
            t.toLowerCase().includes(occTag)
          );
          if (!matchesOcc) return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "newest") return b.reviewsCount - a.reviewsCount;
      return b.rating - a.rating; // default popularity
    });
  }, [
    selectedCategory,
    selectedOccasion,
    priceRange,
    onlyCustomizable,
    onlyInStock,
    sortBy,
    searchQuery,
  ]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedOccasion("all");
    setPriceRange(6000);
    setOnlyCustomizable(false);
    setOnlyInStock(true);
    setSearchQuery("");
    setSortBy("popularity");
  };

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedOccasion !== "all" ||
    priceRange < 6000 ||
    onlyCustomizable ||
    searchQuery.trim() !== "";

  return (
    <div className="pt-28 pb-20 bg-cream-50 min-h-screen">
      {/* Shop Hero Banner */}
      <div className="bg-navy-950 text-white py-14 px-4 sm:px-6 mb-10 border-b border-gold-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold">
            Catalog & Bespoke Collections
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Curated Corporate Gifts
          </h1>
          <p className="text-sm text-cream-200/80 max-w-2xl mx-auto font-light leading-relaxed">
            Discover precision-crafted hampers, monogrammed desk essentials, insulated smart drinkware, and executive tech tailored for your brand.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top Controls Bar */}
        <div className="bg-white p-4 rounded-2xl border border-charcoal-800/10 shadow-sm mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Mobile Filter Toggle Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 bg-navy-950 text-gold-400 rounded-xl text-xs font-bold"
            >
              <Filter className="w-4 h-4" />
              <span>Filters ({hasActiveFilters ? "Active" : "All"})</span>
            </button>

            <span className="text-xs font-semibold text-charcoal-700">
              Showing{" "}
              <strong className="text-navy-950 font-bold">
                {filteredProducts.length}
              </strong>{" "}
              curated gifts
            </span>

            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="text-xs text-red-500 hover:underline ml-2"
              >
                Reset All
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
            {/* Search Input */}
            <div className="relative flex-1 md:w-64">
              <Search className="w-3.5 h-3.5 text-charcoal-700/40 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by keyword..."
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-charcoal-800/20 focus:border-gold-500 focus:outline-none bg-cream-50"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-charcoal-700/60 hidden sm:inline">
                Sort by:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-1.5 text-xs font-semibold rounded-xl border border-charcoal-800/20 bg-white text-navy-950 focus:outline-none focus:border-gold-500 cursor-pointer"
              >
                <option value="popularity">Most Popular</option>
                <option value="newest">Newest Additions</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Layout: Left Sidebar Filters + Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Desktop Left Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-charcoal-800/10 shadow-sm space-y-6 sticky top-28">
              <div className="flex items-center justify-between pb-4 border-b border-charcoal-800/10">
                <div className="flex items-center gap-2 text-sm font-serif font-bold text-navy-950">
                  <SlidersHorizontal className="w-4 h-4 text-gold-600" />
                  <span>Refine Selection</span>
                </div>
                {hasActiveFilters && (
                  <button
                    onClick={resetFilters}
                    className="text-[11px] text-gold-700 hover:underline font-semibold"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Category Filter */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy-950 mb-3">
                  Categories
                </h4>
                <div className="space-y-1.5 text-xs">
                  <button
                    onClick={() => setSelectedCategory("all")}
                    className={`w-full text-left px-3 py-1.5 rounded-lg font-medium transition-colors ${
                      selectedCategory === "all"
                        ? "bg-navy-950 text-gold-400 font-bold"
                        : "text-charcoal-700 hover:bg-cream-100"
                    }`}
                  >
                    All Collections ({PRODUCTS.length})
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg font-medium transition-colors flex items-center justify-between ${
                        selectedCategory === cat.slug
                          ? "bg-navy-950 text-gold-400 font-bold"
                          : "text-charcoal-700 hover:bg-cream-100"
                      }`}
                    >
                      <span className="truncate">{cat.name}</span>
                      <span className="text-[10px] opacity-60">
                        {cat.itemCount}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Slider */}
              <div className="pt-4 border-t border-charcoal-800/10">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy-950">
                    Max Price Per Unit
                  </h4>
                  <span className="text-xs font-bold text-gold-700">
                    ₹{priceRange.toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="6000"
                  step="250"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-gold-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-charcoal-700/60 mt-1">
                  <span>₹1,000</span>
                  <span>₹6,000+</span>
                </div>
              </div>

              {/* Toggles: Customizable & In Stock */}
              <div className="pt-4 border-t border-charcoal-800/10 space-y-3">
                <label className="flex items-center gap-2.5 text-xs text-charcoal-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyCustomizable}
                    onChange={(e) => setOnlyCustomizable(e.target.checked)}
                    className="w-4 h-4 rounded text-navy-950 focus:ring-gold-500 border-gray-300 accent-gold-500"
                  />
                  <span className="font-medium">Customizable with Logo</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-charcoal-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyInStock}
                    onChange={(e) => setOnlyInStock(e.target.checked)}
                    className="w-4 h-4 rounded text-navy-950 focus:ring-gold-500 border-gray-300 accent-gold-500"
                  />
                  <span className="font-medium">Ready For Express Dispatch</span>
                </label>
              </div>

              {/* Bulk Help Card */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-navy-950 to-navy-900 text-white border border-gold-500/30">
                <p className="text-[10px] uppercase font-bold text-gold-400 tracking-wider">
                  Bulk Enterprise Order?
                </p>
                <p className="text-xs text-cream-200/80 mt-1">
                  Get customized samples and tiered quotes for 100+ units.
                </p>
                <a
                  href="/bulk-orders"
                  className="mt-3 inline-block w-full py-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-xs rounded-xl text-center transition-colors"
                >
                  Request Corporate Quote
                </a>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="lg:col-span-9">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="p-12 text-center bg-white rounded-3xl border border-charcoal-800/10 space-y-4">
                <div className="w-16 h-16 rounded-full bg-cream-100 flex items-center justify-center mx-auto text-gold-600">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-bold text-navy-950">
                  No gifts match your active filters
                </h3>
                <p className="text-xs text-charcoal-700/70 max-w-sm mx-auto">
                  Try adjusting the price slider or resetting categories to view our full collection.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-2.5 bg-navy-950 hover:bg-navy-900 text-gold-400 text-xs font-bold rounded-xl transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Slide-over Sheet */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            onClick={() => setIsMobileFilterOpen(false)}
            className="fixed inset-0 bg-navy-950/70 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-xs bg-white h-full p-6 overflow-y-auto z-10 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b">
                <h3 className="font-serif text-lg font-bold text-navy-950">
                  Filters
                </h3>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-1 text-charcoal-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Categories */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-2">
                  Category
                </h4>
                <div className="space-y-1 text-xs">
                  <button
                    onClick={() => {
                      setSelectedCategory("all");
                      setIsMobileFilterOpen(false);
                    }}
                    className={`block w-full text-left py-1.5 px-2 rounded ${
                      selectedCategory === "all"
                        ? "bg-navy-950 text-gold-400 font-bold"
                        : "text-charcoal-700"
                    }`}
                  >
                    All Collections
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.slug);
                        setIsMobileFilterOpen(false);
                      }}
                      className={`block w-full text-left py-1.5 px-2 rounded ${
                        selectedCategory === cat.slug
                          ? "bg-navy-950 text-gold-400 font-bold"
                          : "text-charcoal-700"
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsMobileFilterOpen(false)}
              className="w-full py-3 bg-navy-950 text-gold-400 font-bold text-xs rounded-xl"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center pt-28">
          <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
