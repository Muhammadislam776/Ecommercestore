import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/constants';
import { getProductSlugs } from '@/data/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['/', '/products', '/cart', '/checkout', '/account', '/sign-in', '/sign-up'].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '/' ? 1 : 0.8
  }));

  const productRoutes = getProductSlugs().map((slug) => ({
    url: `${siteConfig.url}/products/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7
  }));

  return [...staticRoutes, ...productRoutes];
}