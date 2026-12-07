"use client";

import React, { useState } from "react";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { QuickViewProvider } from "@/context/QuickViewContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import WhatsAppFloating from "@/components/ui/WhatsAppFloating";
import SearchModal from "@/components/ui/SearchModal";
import CartDrawer from "@/components/cart/CartDrawer";
import QuickViewModal from "@/components/product/QuickViewModal";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <CartProvider>
      <WishlistProvider>
        <QuickViewProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar onOpenSearch={() => setIsSearchOpen(true)} />
            <main className="flex-1">{children}</main>
            <Footer />
            <MobileBottomNav />
            <WhatsAppFloating />
            <SearchModal
              isOpen={isSearchOpen}
              onClose={() => setIsSearchOpen(false)}
            />
            <CartDrawer />
            <QuickViewModal />
          </div>
        </QuickViewProvider>
      </WishlistProvider>
    </CartProvider>
  );
}
