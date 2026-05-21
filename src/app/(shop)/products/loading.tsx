import { ProductGridSkeleton } from '@/components/commerce/product-grid-skeleton';

export default function Loading() {
  return (
    <div className="container px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <ProductGridSkeleton />
    </div>
  );
}