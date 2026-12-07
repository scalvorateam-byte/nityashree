"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Mail, ArrowRight, ShieldCheck, User } from "lucide-react";
import Logo from "@/components/brand/Logo";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push("/");
    }, 800);
  };

  const handleAdminDemo = () => {
    setEmail("admin@mityshreegifts.com");
    setPassword("admin123");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push("/admin");
    }, 600);
  };

  return (
    <div className="min-h-screen bg-navy-950 text-white flex items-center justify-center pt-24 pb-16 px-4 relative overflow-hidden">
      {/* Glow Orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-navy-700/30 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-navy-900 border border-gold-500/30 rounded-3xl p-8 sm:p-10 shadow-2xl relative z-10 space-y-6">
        <div className="text-center space-y-2">
          <Logo variant="light" size="md" className="justify-center" />
          <h2 className="font-serif text-2xl font-bold text-white pt-2">
            Client & Corporate Sign In
          </h2>
          <p className="text-xs text-cream-200/70">
            Access your orders, saved corporate designs, and bulk invoices.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-cream-100 mb-1.5">
              Corporate Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gold-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-cream-200/40 focus:border-gold-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-cream-100">
                Password
              </label>
              <a href="#" className="text-[11px] text-gold-400 hover:underline">
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-gold-400 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-cream-200/40 focus:border-gold-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-navy-950 font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-gold-500/20 transition-all"
          >
            {loading ? (
              <span>Signing In...</span>
            ) : (
              <>
                <span>Sign In to Portal</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Quick Admin Demo Button */}
        <div className="pt-2 border-t border-white/10 text-center space-y-3">
          <p className="text-[11px] text-cream-200/60">
            Evaluating the platform as an administrator?
          </p>
          <button
            type="button"
            onClick={handleAdminDemo}
            className="w-full py-2.5 px-4 bg-white/5 hover:bg-white/10 border border-gold-500/40 rounded-xl text-gold-400 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>One-Click Admin Demo Login</span>
          </button>
        </div>

        <div className="text-center text-xs text-cream-200/60">
          Don’t have a corporate account?{" "}
          <Link href="/auth/register" className="text-gold-400 font-bold hover:underline">
            Register Business
          </Link>
        </div>
      </div>
    </div>
  );
}
