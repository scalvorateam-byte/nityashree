import React from "react";
import Link from "next/link";

interface LogoProps {
  variant?: "light" | "dark" | "gold";
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function Logo({
  variant = "light",
  showTagline = true,
  size = "md",
  className = "",
}: LogoProps) {
  const isLight = variant === "light"; // For dark navy backgrounds
  const isDark = variant === "dark";   // For light cream/white backgrounds

  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl sm:text-4xl",
  };

  const emblemSizes = {
    sm: "w-7 h-7",
    md: "w-9 h-9",
    lg: "w-12 h-12",
  };

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 transition-transform duration-300 hover:scale-[1.01] ${className}`}
    >
      {/* Luxury Crest Icon */}
      <div className={`relative flex items-center justify-center rounded-lg border border-gold-500/40 bg-gradient-to-br from-navy-900 to-navy-950 p-2 shadow-md shadow-gold-500/10 ${emblemSizes[size]}`}>
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Outer Diamond/Crown Geometry */}
          <rect
            x="20"
            y="3"
            width="24"
            height="24"
            rx="4"
            transform="rotate(45 20 3)"
            stroke="url(#goldGrad)"
            strokeWidth="1.5"
            strokeDasharray="1 1"
          />
          {/* Inner Monogram / Gift Ribbon */}
          <path
            d="M20 7L20 33M10 20L30 20"
            stroke="url(#goldGrad)"
            strokeWidth="1.2"
          />
          {/* Stylized 'M' */}
          <path
            d="M13 27L13 15L20 22L27 15L27 27"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Little Top Star */}
          <circle cx="20" cy="11" r="1.5" fill="#E6C687" />
          <defs>
            <linearGradient
              id="goldGrad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#F5DF9E" />
              <stop offset="50%" stopColor="#C99A3B" />
              <stop offset="100%" stopColor="#8A641D" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif tracking-[0.14em] font-bold ${
            sizeClasses[size]
          } ${
            isDark
              ? "text-navy-900"
              : isLight
              ? "text-white"
              : "gold-gradient-text"
          }`}
        >
          MITYSHREE
        </span>
        <span
          className={`text-[9px] sm:text-[10px] tracking-[0.26em] uppercase font-semibold mt-0.5 ${
            isDark ? "text-gold-600" : "text-gold-400"
          }`}
        >
          CORPORATE GIFTS
        </span>
        {showTagline && (
          <span
            className={`hidden sm:block text-[8px] tracking-[0.08em] mt-1 font-light italic ${
              isDark ? "text-charcoal-700/70" : "text-cream-200/60"
            }`}
          >
            Thoughtful Gifts. Stronger Relationships.
          </span>
        )}
      </div>
    </Link>
  );
}
