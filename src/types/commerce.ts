export type Role = 'CUSTOMER' | 'MERCHANT' | 'ADMIN';

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  createdAt?: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  category: string;
  accentFrom: string;
  accentTo: string;
  gradientClass: string;
  badge?: string;
  featured?: boolean;
  inventory?: number;
  rating?: number;
  reviewCount?: number;
  details: string[];
};

export type CartItem = {
  productId: string;
  variantKey?: string;
  name: string;
  slug: string;
  price: number;
  quantity: number;
  accentFrom: string;
  accentTo: string;
  size?: string;
  color?: string;
  variantLabel?: string;
};

export type CartState = {
  items: CartItem[];
  isOpen: boolean;
};