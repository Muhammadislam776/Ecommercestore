import { ProductCard } from '@/components/commerce/product-card';
import { listFeaturedProducts } from '@/server/services/product-service';

export async function FeaturedProductsSection() {
  const products = await listFeaturedProducts();

  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="container space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-sky-500">Curated selection</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Featured products</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">
            A small set of hero products that demonstrate the premium catalog treatment this system is built around.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}