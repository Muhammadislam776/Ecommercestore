import type { Metadata } from 'next';
import { ProductCard } from '@/components/commerce/product-card';
import { ProductCatalogFilters } from '@/components/catalog/product-catalog-filters';
import { buildTitle } from '@/lib/seo';
import { filterCatalogProducts, parseCatalogQuery } from '@/server/services/catalog-service';

type ProductsPageProps = {
  searchParams: Record<string, string | string[] | undefined>;
};

export const metadata: Metadata = {
  title: buildTitle('Products'),
  description: 'Instantly search, filter, and sort premium products with responsive, URL-synced controls.'
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const query = parseCatalogQuery(searchParams);
  const { products, categories, suggestions, total } = filterCatalogProducts(query);

  return (
    <div className="container space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="max-w-2xl space-y-4">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-sky-500">Catalog</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Premium products designed to convert.</h1>
        <p className="text-muted-foreground">Search instantly, filter precisely, and move through the catalog with a fast server-rendered experience.</p>
      </div>

      <ProductCatalogFilters categories={categories} suggestions={suggestions} total={total} currentQuery={query} />

      <section className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Results</p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight">{total} products found</h2>
          </div>
        </div>

        {products.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-[2rem] border border-border bg-card/80 p-10 text-center shadow-glow backdrop-blur-xl">
            <h3 className="font-display text-2xl font-semibold tracking-tight">No products match your filters</h3>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-muted-foreground">Try removing a category, lowering the rating threshold, or widening the price range to reveal more items.</p>
          </div>
        )}
      </section>
    </div>
  );
}