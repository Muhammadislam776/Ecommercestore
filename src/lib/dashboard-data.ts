import type { OrderStatus } from '@prisma/client';

/* ─── Mock types (mirrors Prisma models) ─────────────── */

export type DashOrderItem = {
  id: string;
  name: string;
  slug: string;
  price: number;
  quantity: number;
  image?: string;
};

export type DashOrder = {
  id: string;
  createdAt: string;
  status: OrderStatus;
  total: number;
  subtotal: number;
  shipping: number;
  tax: number;
  tracking?: string;
  items: DashOrderItem[];
  shippingAddress?: DashAddress;
};

export type DashAddress = {
  id: string;
  label: string;
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
  phone?: string;
};

export type DashWishlistItem = {
  id: string;
  productId: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  inStock: boolean;
  addedAt: string;
};

export type DashNotification = {
  id: string;
  type: 'order' | 'promo' | 'security' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
};

export type DashStats = {
  totalOrders: number;
  totalSpent: number;
  wishlistCount: number;
  loyaltyPoints: number;
  ordersTrend: number;   // percentage change
  spentTrend: number;
};

/* ─── Mock data ───────────────────────────────────────── */

export const mockStats: DashStats = {
  totalOrders: 14,
  totalSpent: 189600,
  wishlistCount: 7,
  loyaltyPoints: 2340,
  ordersTrend: 12.5,
  spentTrend: 8.2
};

export const mockOrders: DashOrder[] = [
  {
    id: 'ord_k8m2p9',
    createdAt: '2026-05-18T14:32:00Z',
    status: 'SHIPPED',
    total: 34800,
    subtotal: 32000,
    shipping: 0,
    tax: 2800,
    tracking: '1Z999AA10123456784',
    items: [
      { id: '1', name: 'Apex Runner Pro', slug: 'apex-runner-pro', price: 18900, quantity: 1, image: '/placeholder.jpg' },
      { id: '2', name: 'Nova Carry Bag', slug: 'nova-carry-bag', price: 15900, quantity: 1, image: '/placeholder.jpg' }
    ],
    shippingAddress: {
      id: 'addr_1',
      label: 'Home',
      name: 'Alex Johnson',
      line1: '123 Maple Street',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'US',
      isDefault: true
    }
  },
  {
    id: 'ord_t4n7q1',
    createdAt: '2026-04-12T09:15:00Z',
    status: 'COMPLETED',
    total: 4200,
    subtotal: 4200,
    shipping: 0,
    tax: 0,
    items: [
      { id: '3', name: 'Studio Bottle', slug: 'studio-bottle', price: 4200, quantity: 1, image: '/placeholder.jpg' }
    ]
  },
  {
    id: 'ord_r6j3s8',
    createdAt: '2026-03-28T16:45:00Z',
    status: 'COMPLETED',
    total: 58500,
    subtotal: 54000,
    shipping: 0,
    tax: 4500,
    items: [
      { id: '4', name: 'Carbon Slim Wallet', slug: 'carbon-slim-wallet', price: 12500, quantity: 1, image: '/placeholder.jpg' },
      { id: '5', name: 'Meridian Watch', slug: 'meridian-watch', price: 45000, quantity: 1, image: '/placeholder.jpg' }
    ]
  },
  {
    id: 'ord_h2w5v6',
    createdAt: '2026-02-14T11:00:00Z',
    status: 'CANCELED',
    total: 9800,
    subtotal: 9800,
    shipping: 0,
    tax: 0,
    items: [
      { id: '6', name: 'Heritage Backpack', slug: 'heritage-backpack', price: 9800, quantity: 1, image: '/placeholder.jpg' }
    ]
  },
  {
    id: 'ord_y9c4f2',
    createdAt: '2026-01-03T08:30:00Z',
    status: 'COMPLETED',
    total: 21600,
    subtotal: 20000,
    shipping: 0,
    tax: 1600,
    items: [
      { id: '7', name: 'Pulse Earbuds Pro', slug: 'pulse-earbuds-pro', price: 20000, quantity: 1, image: '/placeholder.jpg' }
    ]
  }
];

export const mockWishlist: DashWishlistItem[] = [
  { id: 'w1', productId: 'p1', name: 'Meridian Watch Pro', slug: 'meridian-watch-pro', price: 89900, compareAtPrice: 109900, image: '/placeholder.jpg', inStock: true, addedAt: '2026-05-10T10:00:00Z' },
  { id: 'w2', productId: 'p2', name: 'Obsidian Duffel', slug: 'obsidian-duffel', price: 24500, image: '/placeholder.jpg', inStock: true, addedAt: '2026-05-08T10:00:00Z' },
  { id: 'w3', productId: 'p3', name: 'Matte Lens Kit', slug: 'matte-lens-kit', price: 34900, compareAtPrice: 42000, image: '/placeholder.jpg', inStock: false, addedAt: '2026-04-22T10:00:00Z' },
  { id: 'w4', productId: 'p4', name: 'Titanium Flask', slug: 'titanium-flask', price: 6500, image: '/placeholder.jpg', inStock: true, addedAt: '2026-04-15T10:00:00Z' },
  { id: 'w5', productId: 'p5', name: 'Ridge Sneakers', slug: 'ridge-sneakers', price: 17800, compareAtPrice: 22000, image: '/placeholder.jpg', inStock: true, addedAt: '2026-03-30T10:00:00Z' },
  { id: 'w6', productId: 'p6', name: 'Carbon Sleeve 15"', slug: 'carbon-sleeve-15', price: 8900, image: '/placeholder.jpg', inStock: false, addedAt: '2026-03-20T10:00:00Z' },
  { id: 'w7', productId: 'p7', name: 'Ember Ceramic Mug', slug: 'ember-ceramic-mug', price: 3200, image: '/placeholder.jpg', inStock: true, addedAt: '2026-03-10T10:00:00Z' }
];

export const mockAddresses: DashAddress[] = [
  { id: 'addr_1', label: 'Home', name: 'Alex Johnson', line1: '123 Maple Street', city: 'New York', state: 'NY', postalCode: '10001', country: 'US', isDefault: true, phone: '+1 555-0101' },
  { id: 'addr_2', label: 'Office', name: 'Alex Johnson', line1: '456 Commerce Ave', line2: 'Suite 800', city: 'San Francisco', state: 'CA', postalCode: '94107', country: 'US', isDefault: false, phone: '+1 555-0202' }
];

export const mockNotifications: DashNotification[] = [
  { id: 'n1', type: 'order', title: 'Order Shipped', message: 'Your order #ord_k8m2p9 has been shipped and is on its way!', read: false, createdAt: '2026-05-18T15:00:00Z' },
  { id: 'n2', type: 'promo', title: 'Flash Sale — 24hrs only', message: 'Up to 40% off selected items. Members get early access.', read: false, createdAt: '2026-05-17T09:00:00Z' },
  { id: 'n3', type: 'security', title: 'New sign-in detected', message: 'A sign-in from New York, US was detected on your account.', read: true, createdAt: '2026-05-15T08:30:00Z' },
  { id: 'n4', type: 'order', title: 'Order Delivered', message: 'Your order #ord_t4n7q1 has been delivered. Leave a review!', read: true, createdAt: '2026-04-14T12:00:00Z' },
  { id: 'n5', type: 'system', title: 'Profile updated', message: 'Your profile details were updated successfully.', read: true, createdAt: '2026-04-10T16:00:00Z' }
];

/* ─── Spend chart data (last 6 months) ───────────────── */
export const spendChartData = [
  { month: 'Dec', amount: 12000 },
  { month: 'Jan', amount: 21600 },
  { month: 'Feb', amount: 0 },
  { month: 'Mar', amount: 58500 },
  { month: 'Apr', amount: 4200 },
  { month: 'May', amount: 34800 }
];

/* ─── Status helpers ──────────────────────────────────── */
export const orderStatusConfig: Record<OrderStatus, { label: string; color: string; bg: string; border: string; dot: string }> = {
  PENDING:   { label: 'Pending',   color: 'text-amber-500',  bg: 'bg-amber-500/10',  border: 'border-amber-500/25',  dot: 'bg-amber-500' },
  PAID:      { label: 'Paid',      color: 'text-blue-400',   bg: 'bg-blue-500/10',   border: 'border-blue-500/25',   dot: 'bg-blue-400'  },
  SHIPPED:   { label: 'Shipped',   color: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/25', dot: 'bg-violet-400'},
  COMPLETED: { label: 'Delivered', color: 'text-emerald-400',bg: 'bg-emerald-500/10',border: 'border-emerald-500/25',dot: 'bg-emerald-400'},
  CANCELED:  { label: 'Canceled',  color: 'text-rose-400',   bg: 'bg-rose-500/10',   border: 'border-rose-500/25',   dot: 'bg-rose-400'  },
  REFUNDED:  { label: 'Refunded',  color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/25', dot: 'bg-orange-400'}
};
