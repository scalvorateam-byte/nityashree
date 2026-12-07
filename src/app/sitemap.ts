import { MetadataRoute } from "next";
import { PRODUCTS, CATEGORIES } from "@/data/mockData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://mityshreegifts.com";

  const staticRoutes = [
    "",
    "/shop",
    "/corporate-gifting",
    "/custom-branding",
    "/occasions",
    "/bulk-orders",
    "/about",
    "/contact",
    "/faqs",
    "/shipping-policy",
    "/return-policy",
    "/privacy-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const productRoutes = PRODUCTS.map((product) => ({
    url: `${baseUrl}/shop/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...productRoutes];
}
