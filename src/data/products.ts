import type { Product } from '@/types/commerce';

export const products: Product[] = [
  {
    id: 'prod_01',
    name: 'Apex Runner Pro',
    slug: 'apex-runner-pro',
    description: 'Lightweight performance runner engineered for long sessions and premium comfort.',
    createdAt: '2026-05-01T10:00:00.000Z',
    price: 18900,
    compareAtPrice: 22900,
    currency: 'USD',
    category: 'Footwear',
    accentFrom: '#0f172a',
    accentTo: '#38bdf8',
    gradientClass: 'bg-gradient-to-br from-slate-950 via-slate-800 to-sky-500',
    badge: 'Best Seller',
    featured: true,
    inventory: 42,
    rating: 4.9,
    reviewCount: 184,
    details: ['Fly-knit upper', 'Carbon-infused midsole', 'Precision traction outsole']
  },
  {
    id: 'prod_02',
    name: 'Nova Carry Bag',
    slug: 'nova-carry-bag',
    description: 'Structured carry bag with weather-resistant shell and magnetic closure.',
    createdAt: '2026-04-22T10:00:00.000Z',
    price: 15900,
    compareAtPrice: 17900,
    currency: 'USD',
    category: 'Accessories',
    accentFrom: '#1f2937',
    accentTo: '#f97316',
    gradientClass: 'bg-gradient-to-br from-slate-900 via-zinc-800 to-orange-500',
    featured: true,
    inventory: 24,
    rating: 4.8,
    reviewCount: 96,
    details: ['Expandable storage', 'Padded device sleeve', 'Premium hardware']
  },
  {
    id: 'prod_03',
    name: 'Orbit Tech Jacket',
    slug: 'orbit-tech-jacket',
    description: 'Adaptive shell jacket built for all-weather layering and minimal silhouettes.',
    createdAt: '2026-05-12T10:00:00.000Z',
    price: 24900,
    currency: 'USD',
    category: 'Apparel',
    accentFrom: '#111827',
    accentTo: '#a78bfa',
    gradientClass: 'bg-gradient-to-br from-slate-950 via-slate-800 to-violet-500',
    badge: 'New Arrival',
    inventory: 18,
    rating: 4.7,
    reviewCount: 61,
    details: ['Water-resistant finish', 'Thermal lining', 'Hidden zip pocket system']
  },
  {
    id: 'prod_04',
    name: 'Studio Bottle',
    slug: 'studio-bottle',
    description: 'Insulated bottle with matte finish and refined ergonomic profile.',
    createdAt: '2026-03-30T10:00:00.000Z',
    price: 4200,
    currency: 'USD',
    category: 'Lifestyle',
    accentFrom: '#0f766e',
    accentTo: '#14b8a6',
    gradientClass: 'bg-gradient-to-br from-teal-900 via-teal-700 to-cyan-400',
    inventory: 120,
    rating: 4.9,
    reviewCount: 328,
    details: ['24-hour cold retention', 'Leak proof cap', 'Soft-touch coating']
  },
  {
    id: 'prod_05',
    name: 'Forge Training Tee',
    slug: 'forge-training-tee',
    description: 'Breathable performance tee with drape that moves with every rep.',
    createdAt: '2026-05-16T10:00:00.000Z',
    price: 6800,
    currency: 'USD',
    category: 'Apparel',
    accentFrom: '#7f1d1d',
    accentTo: '#f43f5e',
    gradientClass: 'bg-gradient-to-br from-rose-950 via-rose-800 to-pink-500',
    inventory: 71,
    rating: 4.6,
    reviewCount: 154,
    details: ['Sweat-wicking knit', 'Anti-chafe seams', 'Relaxed athletic cut']
  },
  {
    id: 'prod_06',
    name: 'Aura Desk Lamp',
    slug: 'aura-desk-lamp',
    description: 'Minimal desk lamp with warm diffusion and touchless brightness control.',
    createdAt: '2026-04-12T10:00:00.000Z',
    price: 9700,
    currency: 'USD',
    category: 'Home',
    accentFrom: '#27272a',
    accentTo: '#eab308',
    gradientClass: 'bg-gradient-to-br from-zinc-950 via-zinc-800 to-amber-400',
    featured: true,
    inventory: 33,
    rating: 4.8,
    reviewCount: 82,
    details: ['2700K to 5000K temperature range', 'Aluminum body', 'USB-C powered']
  }
];

export function getProducts() {
  return products;
}

export function getFeaturedProducts() {
  return products.filter((product) => product.featured);
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductSlugs() {
  return products.map((product) => product.slug);
}