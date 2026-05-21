'use client';

import { useState, useTransition } from 'react';
import { ChevronLeft, ChevronRight, Loader2, ShieldCheck } from 'lucide-react';
import { ReviewComposer } from '@/components/reviews/review-composer';
import { ReviewCard } from '@/components/reviews/review-card';
import { ReviewSummaryCard } from '@/components/reviews/review-summary';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { ReviewItem, ReviewPage, ReviewSort, ReviewSummary } from '@/types/reviews';

type ProductReviewsClientProps = {
  productSlug: string;
  initialData: ReviewPage;
  canReview: boolean;
};

const sortLabels: Record<ReviewSort, string> = {
  newest: 'Newest',
  helpful: 'Most helpful',
  highest: 'Highest rating',
  lowest: 'Lowest rating'
};

export function ProductReviewsClient({ productSlug, initialData, canReview }: ProductReviewsClientProps) {
  const [data, setData] = useState(initialData);
  const [page, setPage] = useState(initialData.page);
  const [sort, setSort] = useState<ReviewSort>(initialData.sort);
  const [activeHelpful, setActiveHelpful] = useState<Record<string, boolean>>({});
  const [helpfulPending, setHelpfulPending] = useState<Record<string, boolean>>({});
  const [isPending, startTransition] = useTransition();
  const [loadingPage, setLoadingPage] = useState(false);

  const fetchPage = async (nextPage: number, nextSort = sort) => {
    setLoadingPage(true);

    try {
      const response = await fetch(`/api/products/${productSlug}/reviews?page=${nextPage}&pageSize=${data.pageSize}&sort=${nextSort}`);
      const payload = (await response.json()) as ReviewPage;
      setData(payload);
      setPage(payload.page);
      setSort(payload.sort);
    } finally {
      setLoadingPage(false);
    }
  };

  const handleSortChange = (nextSort: ReviewSort) => {
    startTransition(() => {
      void fetchPage(1, nextSort);
    });
  };

  const handleHelpful = async (reviewId: string) => {
    const target = data.reviews.find((review) => review.id === reviewId);

    if (!target) {
      return;
    }

    const nextHelpful = !activeHelpful[reviewId];
    const previousCount = target.helpfulVotesCount;

    setActiveHelpful((state) => ({ ...state, [reviewId]: nextHelpful }));
    setHelpfulPending((state) => ({ ...state, [reviewId]: true }));
    setData((state) => ({
      ...state,
      reviews: state.reviews.map((review) =>
        review.id === reviewId
          ? {
              ...review,
              helpfulVotesCount: Math.max(0, review.helpfulVotesCount + (nextHelpful ? 1 : -1)),
              viewerHelpful: nextHelpful
            }
          : review
      )
    }));

    try {
      const response = await fetch(`/api/reviews/${reviewId}/helpful`, { method: 'POST' });
      const payload = (await response.json()) as { helpfulVotesCount?: number; isHelpful?: boolean; error?: string };

      if (!response.ok || typeof payload.helpfulVotesCount !== 'number' || typeof payload.isHelpful !== 'boolean') {
        throw new Error(payload.error ?? 'Unable to update vote.');
      }

      setData((state) => ({
        ...state,
        reviews: state.reviews.map((review) =>
          review.id === reviewId
            ? {
                ...review,
                helpfulVotesCount: payload.helpfulVotesCount ?? review.helpfulVotesCount,
                viewerHelpful: payload.isHelpful
              }
            : review
        )
      }));
    } catch {
      setActiveHelpful((state) => ({ ...state, [reviewId]: !nextHelpful }));
      setData((state) => ({
        ...state,
        reviews: state.reviews.map((review) =>
          review.id === reviewId
            ? {
                ...review,
                helpfulVotesCount: previousCount,
                viewerHelpful: !nextHelpful
              }
            : review
        )
      }));
      } finally {
        setHelpfulPending((state) => ({ ...state, [reviewId]: false }));
    }
  };

  const handleSubmitted = (review: ReviewItem, summary: ReviewSummary) => {
    setData((state) => ({
      ...state,
      reviews: [review, ...state.reviews].slice(0, state.pageSize),
      summary,
      total: state.total + 1,
      totalPages: Math.max(1, Math.ceil((state.total + 1) / state.pageSize)),
      hasMore: state.pageSize < state.total + 1
    }));
    setPage(1);
    setSort('newest');
  };

  return (
    <section className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <ReviewSummaryCard summary={data.summary} />

        <div className="space-y-4">
          <Card className="border-border/70 bg-card/80 backdrop-blur-xl">
            <CardContent className="flex items-center justify-between gap-4 p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Sort reviews</p>
                <div className="mt-1 flex flex-wrap gap-2">
                  {(Object.keys(sortLabels) as ReviewSort[]).map((option) => (
                    <Button
                      key={option}
                      type="button"
                      size="sm"
                      variant={sort === option ? 'default' : 'outline'}
                      className="rounded-full"
                      onClick={() => handleSortChange(option)}
                      disabled={loadingPage}
                    >
                      {sortLabels[option]}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="hidden items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground sm:flex">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                Secure, moderated reviews
              </div>
            </CardContent>
          </Card>

          <ReviewComposer productSlug={productSlug} canReview={canReview} onSubmitted={handleSubmitted} />
        </div>
      </div>

      <div className="space-y-4">
        {data.reviews.length > 0 ? (
          data.reviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              onHelpful={handleHelpful}
              isUpdatingHelpful={Boolean(helpfulPending[review.id])}
            />
          ))
        ) : (
          <Card className="border-border/70 bg-card/80 backdrop-blur-xl">
            <CardContent className="p-8 text-center text-sm text-muted-foreground">No reviews have been posted yet. Be the first to share feedback.</CardContent>
          </Card>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Page {page} of {Math.max(1, data.totalPages)}
        </p>

        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" size="sm" className="rounded-full" disabled={page <= 1 || loadingPage} onClick={() => void fetchPage(page - 1)}>
            <ChevronLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>
          <Button type="button" variant="outline" size="sm" className="rounded-full" disabled={page >= data.totalPages || loadingPage} onClick={() => void fetchPage(page + 1)}>
            Next
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
          {loadingPage ? <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" /> : null}
        </div>
      </div>
    </section>
  );
}