'use client';

import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ReviewStars } from '@/components/reviews/review-stars';
import type { ReviewItem } from '@/types/reviews';
import { cn } from '@/lib/utils';

type ReviewCardProps = {
  review: ReviewItem;
  onHelpful: (reviewId: string) => void;
  isUpdatingHelpful?: boolean;
};

export function ReviewCard({ review, onHelpful, isUpdatingHelpful }: ReviewCardProps) {
  return (
    <Card className="border-border/70 bg-card/80 backdrop-blur-xl">
      <CardContent className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-muted text-sm font-semibold text-foreground">
                {review.authorImage ? (
                  <Image src={review.authorImage} alt={review.authorName} width={44} height={44} className="h-full w-full object-cover" />
                ) : (
                  review.authorName.charAt(0)
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium">{review.authorName}</p>
                  {review.verifiedPurchase ? <Badge className="bg-emerald-500 text-white">Verified purchase</Badge> : null}
                </div>
                <p className="text-xs text-muted-foreground">{new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(review.createdAt))}</p>
              </div>
            </div>
            <ReviewStars value={review.rating} />
          </div>

          <div className="text-right">
            <p className="text-sm font-semibold">{review.title}</p>
            <p className="text-xs text-muted-foreground">Helpful {review.helpfulVotesCount}</p>
          </div>
        </div>

        <p className="text-sm leading-7 text-muted-foreground">{review.body}</p>

        {review.images.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {review.images.map((image) => (
              <div key={image.id} className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-muted">
                <Image src={image.url} alt={image.alt ?? review.title} fill className="object-cover" />
              </div>
            ))}
          </div>
        ) : null}

        <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
          <Button
            type="button"
            variant={review.viewerHelpful ? 'accent' : 'outline'}
            size="sm"
            onClick={() => onHelpful(review.id)}
            disabled={isUpdatingHelpful}
            className={cn('rounded-full')}
          >
            {review.viewerHelpful ? 'Marked helpful' : 'Helpful'} · {review.helpfulVotesCount}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}