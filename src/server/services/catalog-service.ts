import { getProducts } from '@/data/products';
import type { Product } from '@/types/commerce';

export type ProductSort = 'featured' | 'price-asc' | 'price-desc' | 'popularity' | 'newest' | 'rating';

export type ProductCatalogQuery = {
  q?: string;
  categories?: string[];
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  availability?: 'all' | 'in-stock';
  sort?: ProductSort;
};

export type ProductFacet = {
  label: string;
  value: string;
  count: number;
};

export type CatalogResult = {
  products: Product[];
  suggestions: string[];
  categories: ProductFacet[];
  total: number;
};

const DEFAULT_MAX_PRICE = 30000;

function normalizeQuery(value?: string) {
  return value?.trim().toLowerCase() ?? '';
}

function isProductSort(value: string | undefined): value is ProductSort {
  return Boolean(value && ['featured', 'price-asc', 'price-desc', 'popularity', 'newest', 'rating'].includes(value));
}

export function parseCatalogQuery(searchParams: Record<string, string | string[] | undefined>): ProductCatalogQuery {
  const categoriesValue = searchParams.categories;
  const categories = Array.isArray(categoriesValue)
    ? categoriesValue.flatMap((entry) => entry.split(',')).filter(Boolean)
    : categoriesValue
      ? categoriesValue.split(',').filter(Boolean)
      : [];

  const sortValue = typeof searchParams.sort === 'string' ? searchParams.sort : undefined;

  const minPrice = typeof searchParams.minPrice === 'string' ? Number(searchParams.minPrice) : undefined;
  const maxPrice = typeof searchParams.maxPrice === 'string' ? Number(searchParams.maxPrice) : undefined;
  const minRating = typeof searchParams.minRating === 'string' ? Number(searchParams.minRating) : undefined;

  return {
    q: typeof searchParams.q === 'string' ? searchParams.q : undefined,
    categories,
    minPrice: Number.isFinite(minPrice ?? NaN) ? minPrice : undefined,
    maxPrice: Number.isFinite(maxPrice ?? NaN) ? maxPrice : undefined,
    minRating: Number.isFinite(minRating ?? NaN) ? minRating : undefined,
    availability: searchParams.availability === 'in-stock' ? 'in-stock' : 'all',
    sort: isProductSort(sortValue) ? sortValue : 'featured'
  };
}

function sortProducts(products: Product[], sort: ProductSort) {
  const sorted = [...products];

  if (sort === 'price-asc') {
    return sorted.sort((left, right) => left.price - right.price);
  }

  if (sort === 'price-desc') {
    return sorted.sort((left, right) => right.price - left.price);
  }

  if (sort === 'popularity') {
    return sorted.sort((left, right) => (right.reviewCount ?? 0) - (left.reviewCount ?? 0));
  }

  if (sort === 'newest') {
    return sorted.sort((left, right) => new Date(right.createdAt ?? 0).getTime() - new Date(left.createdAt ?? 0).getTime());
  }

  if (sort === 'rating') {
    return sorted.sort((left, right) => (right.rating ?? 0) - (left.rating ?? 0));
  }

  return sorted.sort((left, right) => Number(Boolean(right.featured)) - Number(Boolean(left.featured)));
}

function collectSuggestions(products: Product[], query: string) {
  const normalized = normalizeQuery(query);

  return products
    .filter((product) => {
      if (!normalized) {
        return true;
      }

      return [product.name, product.category, product.description].some((value) => value.toLowerCase().includes(normalized));
    })
    .map((product) => product.name)
    .slice(0, 6);
}

function collectFacets(products: Product[]) {
  const counts = new Map<string, number>();

  for (const product of products) {
    counts.set(product.category, (counts.get(product.category) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([label, count]) => ({ label, value: label, count }));
}

export function filterCatalogProducts(query: ProductCatalogQuery): CatalogResult {
  const products = getProducts();
  const normalizedQuery = normalizeQuery(query.q);
  const minPrice = Math.max(0, query.minPrice ?? 0);
  const maxPrice = Math.max(minPrice, query.maxPrice ?? DEFAULT_MAX_PRICE);
  const categories = new Set(query.categories ?? []);
  const activeRating = query.minRating ?? 0;

  const filtered = products.filter((product) => {
    const matchesQuery =
      !normalizedQuery ||
      [product.name, product.category, product.description].some((value) => value.toLowerCase().includes(normalizedQuery));
    const matchesCategory = categories.size === 0 || categories.has(product.category);
    const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
    const matchesRating = (product.rating ?? 0) >= activeRating;
    const matchesAvailability = query.availability !== 'in-stock' || (product.inventory ?? 0) > 0;

    return matchesQuery && matchesCategory && matchesPrice && matchesRating && matchesAvailability;
  });

  const sorted = sortProducts(filtered, query.sort ?? 'featured');

  return {
    products: sorted,
    suggestions: collectSuggestions(products, query.q ?? ''),
    categories: collectFacets(products),
    total: sorted.length
  };
}