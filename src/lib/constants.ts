export const siteConfig = {
  name: 'Aurelia Commerce',
  description: 'A premium eCommerce platform built for scale, speed, and conversion.',
  url: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
  links: {
    github: 'https://github.com',
    support: 'mailto:support@example.com'
  }
} as const;

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Cart', href: '/cart' },
  { label: 'Account', href: '/account' }
] as const;

export const trustSignals = [
  'Free shipping over $100',
  '30-day hassle-free returns',
  'Premium support 24/7'
] as const;

export const commerceHighlights = [
  { label: 'Avg. conversion lift', value: '+18%' },
  { label: 'First response time', value: '<2 min' },
  { label: 'Checkout success', value: '99.2%' }
] as const;