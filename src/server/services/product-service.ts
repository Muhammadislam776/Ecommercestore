import { getFeaturedProducts, getProductBySlug, getProductSlugs, getProducts } from '@/data/products';

export async function listProducts() {
  return getProducts();
}

export async function listFeaturedProducts() {
  return getFeaturedProducts();
}

export async function fetchProductBySlug(slug: string) {
  return getProductBySlug(slug);
}

export async function listProductSlugs() {
  return getProductSlugs();
}