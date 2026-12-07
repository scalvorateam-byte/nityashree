import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "@/components/layout/ClientLayout";

export const metadata: Metadata = {
  title: "Mityshree Corporate Gifts | Premium Corporate & Customized Gifts",
  description:
    "Discover premium corporate gifts, customized gifting solutions, employee welcome kits, client appreciation gifts and bulk corporate gifting solutions from Mityshree Corporate Gifts.",
  keywords: [
    "corporate gifts India",
    "custom employee welcome kits",
    "luxury corporate hampers",
    "personalized business gifts",
    "executive gift sets",
    "Diwali corporate gifting",
    "Mityshree Corporate Gifts",
  ],
  openGraph: {
    title: "Mityshree Corporate Gifts | Premium Corporate & Customized Gifts",
    description:
      "Thoughtful Gifts. Stronger Relationships. Luxury corporate gifts, beautifully customized for the people who matter to your business.",
    url: "https://mityshreegifts.com",
    siteName: "Mityshree Corporate Gifts",
    images: [
      {
        url: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "Mityshree Corporate Gifts Executive Collection",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-cream-100 text-charcoal-900 antialiased selection:bg-gold-500 selection:text-navy-950 font-sans">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
