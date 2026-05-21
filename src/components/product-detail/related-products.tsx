import { ProductCard } from '@/components/commerce/product-card';
import { listProducts } from '@/server/services/product-service';

type RelatedProductsProps = {
  currentProductId: string;
  category?: string;
};

export async function RelatedProducts({ currentProductId, category }: RelatedProductsProps) {
  const products = await listProducts();
  const related = products.filter((product) => product.id !== currentProductId && (!category || product.category === category)).slice(0, 3);

  if (related.length === 0) {
    return null;
  }

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-sky-500">Related products</p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">More pieces customers also love</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {related.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}