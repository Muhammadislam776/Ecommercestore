import { auth } from '@/auth';
import { ProductReviewsClient } from '@/components/reviews/product-reviews-client';
import { getReviewSnapshotBySlug } from '@/server/services/review-service';

type ProductReviewsSectionProps = {
  productSlug: string;
};

export async function ProductReviewsSection({ productSlug }: ProductReviewsSectionProps) {
  const session = await auth();
  const initialData = await getReviewSnapshotBySlug({
    productSlug,
    page: 1,
    pageSize: 4,
    sort: 'newest',
    viewerUserId: session?.user?.id
  });

  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-sky-500">Reviews</p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">Ratings, feedback, and customer proof</h2>
      </div>

      <ProductReviewsClient productSlug={productSlug} initialData={initialData} canReview={Boolean(session?.user)} />
    </section>
  );
}