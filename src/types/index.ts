export type Language = 'en' | 'bn';
export type Currency = 'BDT' | 'USD';

export type ProductCategory =
  | 'bags'
  | 'accessories'
  | 'home-decor'
  | 'storage'
  | 'gift-packaging'
  | 'lifestyle';

export interface ProductVariant {
  id: string;
  size: string;
  color: string;
  colorHex: string;
  priceBdt: number;
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  name: {
    en: string;
    bn: string;
  };
  category: ProductCategory;
  priceBdt: number;
  compareAtPriceBdt?: number;
  variants: ProductVariant[];
  stock: number;
  images: string[];
  imagePosition?: string;
  shortDescription: {
    en: string;
    bn: string;
  };
  longDescription: {
    en: string;
    bn: string;
  };
  material: string;
  careInstructions: string;
  dimensions: string;
  tags: string[];
  rating: number;
  reviewCount: number;
  artisanName: string;
  artisanDistrict: string;
  featured?: boolean;
  bestseller?: boolean;
}

export interface ArtisanProfile {
  id: string;
  name: string;
  nameBn: string;
  role: string;
  district: string;
  yearsExperience: number;
  specialty: string;
  quote: string;
  story: string;
  image: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  authorName: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  isSample: boolean;
}

export interface JournalStory {
  id: string;
  slug: string;
  category: string;
  title: string;
  titleBn: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  content: string[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export type DeliveryZone = 'inside-dhaka' | 'outside-dhaka';
export type PaymentMethod = 'cod' | 'bkash' | 'nagad' | 'card';
export type OrderStatus = 'Placed' | 'Confirmed' | 'Packed' | 'Shipped' | 'Delivered';

export interface OrderCustomer {
  name: string;
  phone: string;
  email?: string;
  division: string;
  district: string;
  upazila: string;
  streetAddress: string;
  deliveryNote?: string;
}

export interface OrderItemSnapshot {
  productId: string;
  slug: string;
  nameEn: string;
  nameBn: string;
  variantLabel: string;
  unitPriceBdt: number;
  quantity: number;
  image: string;
}

export interface Order {
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  customer: OrderCustomer;
  deliveryZone: DeliveryZone;
  paymentMethod: PaymentMethod;
  items: OrderItemSnapshot[];
  subtotalBdt: number;
  discountBdt: number;
  deliveryFeeBdt: number;
  totalBdt: number;
  couponCode?: string;
  isDemo: true;
}

export interface ProductFilterParams {
  category?: ProductCategory | 'all';
  minPrice?: number;
  maxPrice?: number;
  color?: string;
  size?: string;
  material?: string;
  inStockOnly?: boolean;
  search?: string;
  sortBy?: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
}
