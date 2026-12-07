export interface Product {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  category: string;
  categoryId: string;
  isCustomizable: boolean;
  inStock: boolean;
  featured?: boolean;
  badge?: string;
  tags: string[];
  minOrderQuantity?: number;
  features?: string[];
  specifications?: Record<string, string>;
  bulkPricingTiers?: {
    minQty: number;
    maxQty?: number;
    discountPercent: number;
    pricePerUnit: number;
  }[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  itemCount: number;
  featured?: boolean;
}

export interface CartItem {
  id: string; // unique item instance id
  productId: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  quantity: number;
  customLogoUrl?: string;
  customLogoName?: string;
  customText?: string;
  customColor?: string;
  customNotes?: string;
  bulkDiscountPercent?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  comment: string;
  project: string;
}

export interface Occasion {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  tag: string;
  slug: string;
}

export interface BulkOrderFormData {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  quantity: string;
  productInterest: string;
  budget: string;
  message: string;
  logoFile?: File | null;
}

export interface CustomGiftingFormData {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  numberOfGifts: string;
  budgetRange: string;
  occasion: string;
  preferredProducts: string[];
  customMessage: string;
  logoFile?: File | null;
}

export interface CheckoutAddress {
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  addressLine: string;
  city: string;
  state: string;
  pincode: string;
}
