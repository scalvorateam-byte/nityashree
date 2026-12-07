"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  TrendingUp,
  Package,
  ShoppingBag,
  Clock,
  Layers,
  FileText,
  Users,
  Search,
  Plus,
  Trash2,
  CheckCircle,
  Eye,
  AlertCircle,
  Sparkles,
  Phone,
  Mail,
  ChevronRight,
} from "lucide-react";
import { PRODUCTS, CATEGORIES } from "@/data/mockData";
import { formatPrice } from "@/lib/utils";

interface MockOrder {
  id: string;
  orderNumber: string;
  client: string;
  company: string;
  itemsCount: number;
  total: number;
  status: "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED";
  date: string;
}

interface MockLead {
  id: string;
  company: string;
  contact: string;
  email: string;
  phone: string;
  quantity: string;
  product: string;
  status: "NEW" | "CONTACTED" | "QUOTED" | "CLOSED";
  date: string;
}

const INITIAL_ORDERS: MockOrder[] = [
  {
    id: "ord-1",
    orderNumber: "MITY-849201",
    client: "Vikram Singhania",
    company: "Apex Global",
    itemsCount: 45,
    total: 138555,
    status: "PROCESSING",
    date: "2026-09-03",
  },
  {
    id: "ord-2",
    orderNumber: "MITY-738192",
    client: "Ananya Deshmukh",
    company: "Vanguard Financial",
    itemsCount: 200,
    total: 559800,
    status: "SHIPPED",
    date: "2026-09-02",
  },
  {
    id: "ord-3",
    orderNumber: "MITY-629104",
    client: "Rohan Mehra",
    company: "Lumina Cloud",
    itemsCount: 80,
    total: 247920,
    status: "DELIVERED",
    date: "2026-08-30",
  },
  {
    id: "ord-4",
    orderNumber: "MITY-518290",
    client: "Preeti Kashyap",
    company: "FinTech Prime",
    itemsCount: 15,
    total: 52485,
    status: "PENDING",
    date: "2026-09-04",
  },
];

const INITIAL_LEADS: MockLead[] = [
  {
    id: "lead-1",
    company: "Tata Digital",
    contact: "Sandeep Verma",
    email: "sandeep.v@tatadigital.com",
    phone: "+91 98112 34567",
    quantity: "500-1000",
    product: "Diwali Hampers + Smart Tumblers",
    status: "NEW",
    date: "2026-09-04",
  },
  {
    id: "lead-2",
    company: "Deloitte India",
    contact: "Megha Singhal",
    email: "megha.s@deloitte.com",
    phone: "+91 98223 45678",
    quantity: "250-500",
    product: "Day-One Onboarding Kits",
    status: "QUOTED",
    date: "2026-09-03",
  },
  {
    id: "lead-3",
    company: "Zomato Ltd",
    contact: "Aakash Roy",
    email: "aakash@zomato.com",
    phone: "+91 99334 56789",
    quantity: "100-250",
    product: "Executive Wireless Chargers",
    status: "CONTACTED",
    date: "2026-09-01",
  },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"overview" | "products" | "orders" | "leads">("overview");
  const [productsList, setProductsList] = useState(PRODUCTS);
  const [ordersList, setOrdersList] = useState(INITIAL_ORDERS);
  const [leadsList, setLeadsList] = useState(INITIAL_LEADS);

  // New Product Modal Mock State
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [newProductName, setNewProductName] = useState("");
  const [newProductPrice, setNewProductPrice] = useState("");
  const [newProductCategory, setNewProductCategory] = useState(CATEGORIES[0].name);

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName.trim() || !newProductPrice) return;

    const newProd = {
      id: `prod-${Date.now()}`,
      name: newProductName,
      slug: newProductName.toLowerCase().replace(/ /g, "-"),
      shortDescription: "Handcrafted luxury corporate item.",
      description: "Custom corporate gift curated with fine materials and precision branding.",
      price: Number(newProductPrice),
      rating: 4.9,
      reviewsCount: 1,
      images: [
        "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800",
      ],
      category: newProductCategory,
      categoryId: "cat-1",
      isCustomizable: true,
      inStock: true,
      tags: ["New", "Custom"],
    };

    setProductsList([newProd, ...productsList]);
    setNewProductName("");
    setNewProductPrice("");
    setIsAddProductOpen(false);
  };

  const handleDeleteProduct = (id: string) => {
    setProductsList(productsList.filter((p) => p.id !== id));
  };

  const updateOrderStatus = (orderId: string, newStatus: MockOrder["status"]) => {
    setOrdersList(
      ordersList.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  const updateLeadStatus = (leadId: string, newStatus: MockLead["status"]) => {
    setLeadsList(
      leadsList.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l))
    );
  };

  // Metrics
  const totalRevenue = ordersList.reduce((acc, o) => acc + o.total, 0);
  const pendingOrders = ordersList.filter((o) => o.status === "PENDING" || o.status === "PROCESSING").length;
  const newLeads = leadsList.filter((l) => l.status === "NEW").length;

  return (
    <div className="pt-28 pb-24 bg-cream-50 min-h-screen">
      {/* Top Admin Bar */}
      <div className="bg-navy-950 text-white py-6 px-4 sm:px-8 border-b border-gold-500/20 mb-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-500/20 border border-gold-500/40 flex items-center justify-center text-gold-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-gold-400">
                Enterprise Command Center
              </span>
              <h1 className="font-serif text-xl sm:text-2xl font-bold">
                Mityshree Executive Admin
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-cream-200/80">Live Production System</span>
            <Link
              href="/"
              className="ml-4 px-3 py-1.5 rounded-lg border border-white/20 text-xs font-semibold hover:border-gold-500 text-cream-100"
            >
              View Public Site →
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Navigation Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-6 border-b border-charcoal-800/10 text-xs font-bold">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2.5 rounded-xl transition-all ${
              activeTab === "overview"
                ? "bg-navy-950 text-gold-400 shadow-md"
                : "bg-white text-charcoal-700 hover:bg-cream-100 border border-charcoal-800/10"
            }`}
          >
            Dashboard Analytics
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === "orders"
                ? "bg-navy-950 text-gold-400 shadow-md"
                : "bg-white text-charcoal-700 hover:bg-cream-100 border border-charcoal-800/10"
            }`}
          >
            <span>Orders Management</span>
            {pendingOrders > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[9px] bg-gold-500 text-navy-950 font-bold">
                {pendingOrders}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab("products")}
            className={`px-4 py-2.5 rounded-xl transition-all ${
              activeTab === "products"
                ? "bg-navy-950 text-gold-400 shadow-md"
                : "bg-white text-charcoal-700 hover:bg-cream-100 border border-charcoal-800/10"
            }`}
          >
            Products & Inventory ({productsList.length})
          </button>
          <button
            onClick={() => setActiveTab("leads")}
            className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === "leads"
                ? "bg-navy-950 text-gold-400 shadow-md"
                : "bg-white text-charcoal-700 hover:bg-cream-100 border border-charcoal-800/10"
            }`}
          >
            <span>Corporate Leads & Custom Requests</span>
            {newLeads > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[9px] bg-red-500 text-white font-bold">
                {newLeads}
              </span>
            )}
          </button>
        </div>

        {/* TAB 1: OVERVIEW ANALYTICS */}
        {activeTab === "overview" && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-3xl bg-white border border-charcoal-800/10 shadow-sm space-y-2">
                <div className="flex justify-between items-center text-xs text-charcoal-700/60 font-semibold uppercase tracking-wider">
                  <span>Gross Sales (MTD)</span>
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                </div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-navy-950">
                  {formatPrice(totalRevenue)}
                </p>
                <span className="text-[11px] text-emerald-600 font-semibold block">
                  ↑ +28.4% vs previous month
                </span>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-charcoal-800/10 shadow-sm space-y-2">
                <div className="flex justify-between items-center text-xs text-charcoal-700/60 font-semibold uppercase tracking-wider">
                  <span>Corporate Orders</span>
                  <ShoppingBag className="w-4 h-4 text-gold-600" />
                </div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-navy-950">
                  {ordersList.length} Invoices
                </p>
                <span className="text-[11px] text-charcoal-700/70 block">
                  {pendingOrders} active in dispatch pipeline
                </span>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-charcoal-800/10 shadow-sm space-y-2">
                <div className="flex justify-between items-center text-xs text-charcoal-700/60 font-semibold uppercase tracking-wider">
                  <span>Bulk Enterprise Leads</span>
                  <Users className="w-4 h-4 text-gold-600" />
                </div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-navy-950">
                  {leadsList.length} Inquiries
                </p>
                <span className="text-[11px] text-emerald-600 font-semibold block">
                  {newLeads} awaiting initial quotation
                </span>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-charcoal-800/10 shadow-sm space-y-2">
                <div className="flex justify-between items-center text-xs text-charcoal-700/60 font-semibold uppercase tracking-wider">
                  <span>Avg Order Value</span>
                  <Package className="w-4 h-4 text-gold-600" />
                </div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-navy-950">
                  {formatPrice(Math.round(totalRevenue / (ordersList.length || 1)))}
                </p>
                <span className="text-[11px] text-gold-600 font-semibold block">
                  High-tier executive hampers
                </span>
              </div>
            </div>

            {/* Recent Orders Overview */}
            <div className="bg-white rounded-3xl border border-charcoal-800/10 p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-navy-950">
                  Recent Corporate Consignments
                </h3>
                <button
                  onClick={() => setActiveTab("orders")}
                  className="text-xs text-gold-700 font-bold hover:underline"
                >
                  View All Orders →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-cream-50 text-charcoal-700 uppercase tracking-wider font-semibold border-y border-charcoal-800/10">
                    <tr>
                      <th className="p-3">Order Ref</th>
                      <th className="p-3">Company & Recipient</th>
                      <th className="p-3">Units</th>
                      <th className="p-3">Total (INR)</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-charcoal-800/5">
                    {ordersList.slice(0, 4).map((ord) => (
                      <tr key={ord.id} className="hover:bg-cream-50/50">
                        <td className="p-3 font-mono font-bold text-navy-950">{ord.orderNumber}</td>
                        <td className="p-3">
                          <span className="font-bold text-navy-950 block">{ord.company}</span>
                          <span className="text-charcoal-700/60 text-[11px]">{ord.client}</span>
                        </td>
                        <td className="p-3">{ord.itemsCount} pcs</td>
                        <td className="p-3 font-bold text-navy-950">{formatPrice(ord.total)}</td>
                        <td className="p-3">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              ord.status === "DELIVERED"
                                ? "bg-emerald-100 text-emerald-800"
                                : ord.status === "SHIPPED"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {ord.status}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => setActiveTab("orders")}
                            className="text-gold-700 hover:underline font-semibold"
                          >
                            Manage
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTS MANAGEMENT */}
        {activeTab === "products" && (
          <div className="bg-white rounded-3xl border border-charcoal-800/10 p-6 sm:p-8 shadow-sm space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-navy-950">
                  Product Catalog & Customization Matrix
                </h3>
                <p className="text-xs text-charcoal-700/70">
                  Manage product pricing, SKU availability, and branding options.
                </p>
              </div>

              <button
                onClick={() => setIsAddProductOpen(!isAddProductOpen)}
                className="px-5 py-2.5 bg-navy-950 text-gold-400 hover:bg-navy-900 font-bold rounded-xl text-xs flex items-center gap-2 shadow-md transition-all self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>{isAddProductOpen ? "Close Form" : "Add New Product"}</span>
              </button>
            </div>

            {/* Quick Add Product Inline Form */}
            {isAddProductOpen && (
              <form onSubmit={handleCreateProduct} className="p-5 rounded-2xl bg-cream-50 border border-gold-500/30 space-y-4">
                <h4 className="font-serif text-sm font-bold text-navy-950">
                  Add New Catalog Product
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-charcoal-800 mb-1">
                      Product Name
                    </label>
                    <input
                      type="text"
                      required
                      value={newProductName}
                      onChange={(e) => setNewProductName(e.target.value)}
                      placeholder="e.g. Royal Heritage Leather Valet Box"
                      className="w-full px-3 py-2 text-xs rounded-xl border bg-white focus:outline-none focus:border-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-charcoal-800 mb-1">
                      Price (INR)
                    </label>
                    <input
                      type="number"
                      required
                      value={newProductPrice}
                      onChange={(e) => setNewProductPrice(e.target.value)}
                      placeholder="2999"
                      className="w-full px-3 py-2 text-xs rounded-xl border bg-white focus:outline-none focus:border-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-charcoal-800 mb-1">
                      Category
                    </label>
                    <select
                      value={newProductCategory}
                      onChange={(e) => setNewProductCategory(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-xl border bg-white focus:outline-none focus:border-gold-500 cursor-pointer"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold rounded-xl text-xs"
                >
                  Save to Storefront
                </button>
              </form>
            )}

            {/* Products Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-cream-50 text-charcoal-700 uppercase tracking-wider font-semibold border-y">
                  <tr>
                    <th className="p-3">Product</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Rating</th>
                    <th className="p-3">Branding</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal-800/5">
                  {productsList.map((product) => (
                    <tr key={product.id} className="hover:bg-cream-50/50">
                      <td className="p-3 flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-cream-100 flex-shrink-0">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <span className="font-bold text-navy-950 block truncate max-w-xs">{product.name}</span>
                          <span className="text-charcoal-700/60 text-[10px]">Min {product.minOrderQuantity || 1} units</span>
                        </div>
                      </td>
                      <td className="p-3 text-charcoal-800">{product.category}</td>
                      <td className="p-3 font-bold text-navy-950">{formatPrice(product.price)}</td>
                      <td className="p-3 font-semibold text-gold-600">★ {product.rating}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-gold-50 text-gold-800 border border-gold-200">
                          Custom Logo
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-2">
                        <Link
                          href={`/shop/${product.slug}`}
                          className="p-1.5 text-charcoal-700 hover:text-navy-950 inline-block"
                          title="View Live Product"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDeleteProduct(product.id)}
                          className="p-1.5 text-red-500 hover:text-red-700 inline-block"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS MANAGEMENT */}
        {activeTab === "orders" && (
          <div className="bg-white rounded-3xl border border-charcoal-800/10 p-6 sm:p-8 shadow-sm space-y-6 animate-in fade-in duration-200">
            <div>
              <h3 className="font-serif text-xl font-bold text-navy-950">
                Corporate Orders Pipeline
              </h3>
              <p className="text-xs text-charcoal-700/70">
                Update production milestones and track carrier dispatches.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-cream-50 text-charcoal-700 uppercase tracking-wider font-semibold border-y">
                  <tr>
                    <th className="p-3">Order Number</th>
                    <th className="p-3">Company & Recipient</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Quantity</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Update Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal-800/5">
                  {ordersList.map((ord) => (
                    <tr key={ord.id} className="hover:bg-cream-50/50">
                      <td className="p-3 font-mono font-bold text-navy-950">{ord.orderNumber}</td>
                      <td className="p-3">
                        <strong className="text-navy-950 block">{ord.company}</strong>
                        <span className="text-charcoal-700/60 text-[11px]">{ord.client}</span>
                      </td>
                      <td className="p-3 text-charcoal-700/70">{ord.date}</td>
                      <td className="p-3">{ord.itemsCount} units</td>
                      <td className="p-3 font-bold text-navy-950">{formatPrice(ord.total)}</td>
                      <td className="p-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            ord.status === "DELIVERED"
                              ? "bg-emerald-100 text-emerald-800"
                              : ord.status === "SHIPPED"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {ord.status}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <select
                          value={ord.status}
                          onChange={(e) =>
                            updateOrderStatus(ord.id, e.target.value as MockOrder["status"])
                          }
                          className="px-2 py-1 text-xs rounded border border-charcoal-800/20 bg-white cursor-pointer font-semibold"
                        >
                          <option value="PENDING">PENDING</option>
                          <option value="PROCESSING">PROCESSING</option>
                          <option value="SHIPPED">SHIPPED</option>
                          <option value="DELIVERED">DELIVERED</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: BULK LEADS & CUSTOM REQUESTS */}
        {activeTab === "leads" && (
          <div className="bg-white rounded-3xl border border-charcoal-800/10 p-6 sm:p-8 shadow-sm space-y-6 animate-in fade-in duration-200">
            <div>
              <h3 className="font-serif text-xl font-bold text-navy-950">
                Corporate Quotations & Lead Inquiries
              </h3>
              <p className="text-xs text-charcoal-700/70">
                Inquiries captured from Custom Branding and Bulk Order request forms.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-cream-50 text-charcoal-700 uppercase tracking-wider font-semibold border-y">
                  <tr>
                    <th className="p-3">Company Name</th>
                    <th className="p-3">Contact Person</th>
                    <th className="p-3">Direct Contact</th>
                    <th className="p-3">Scale</th>
                    <th className="p-3">Product Requirements</th>
                    <th className="p-3">Lead Status</th>
                    <th className="p-3 text-right">Quick Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal-800/5">
                  {leadsList.map((lead) => (
                    <tr key={lead.id} className="hover:bg-cream-50/50">
                      <td className="p-3 font-bold text-navy-950">{lead.company}</td>
                      <td className="p-3 text-charcoal-800">{lead.contact}</td>
                      <td className="p-3 text-[11px]">
                        <a href={`mailto:${lead.email}`} className="text-gold-700 hover:underline block flex items-center gap-1">
                          <Mail className="w-3 h-3" /> {lead.email}
                        </a>
                        <span className="text-charcoal-700/60 block flex items-center gap-1 mt-0.5">
                          <Phone className="w-3 h-3" /> {lead.phone}
                        </span>
                      </td>
                      <td className="p-3 font-semibold">{lead.quantity} units</td>
                      <td className="p-3 text-charcoal-700/80 max-w-xs">{lead.product}</td>
                      <td className="p-3">
                        <select
                          value={lead.status}
                          onChange={(e) =>
                            updateLeadStatus(lead.id, e.target.value as MockLead["status"])
                          }
                          className="px-2 py-1 text-[11px] rounded border border-charcoal-800/20 bg-white font-semibold cursor-pointer"
                        >
                          <option value="NEW">NEW LEAD</option>
                          <option value="CONTACTED">CONTACTED</option>
                          <option value="QUOTED">PROPOSAL SENT</option>
                          <option value="CLOSED">CLOSED / WON</option>
                        </select>
                      </td>
                      <td className="p-3 text-right">
                        <a
                          href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-2.5 py-1 bg-emerald-600 text-white rounded text-[11px] font-semibold hover:bg-emerald-700 inline-flex items-center gap-1"
                        >
                          <span>WhatsApp</span>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
