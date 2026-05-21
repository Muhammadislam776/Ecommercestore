import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ReviewStars } from '@/components/reviews/review-stars';
import { cn } from '@/lib/utils';
import type { ReviewSummary } from '@/types/reviews';

type ReviewSummaryProps = {
  summary: ReviewSummary;
};

function formatPercent(value: number) {
  return `${Math.max(0, Math.min(100, value))}%`;
}

function percentWidthClass(percent: number) {
  if (percent >= 95) return 'w-[95%]';
  if (percent >= 85) return 'w-[85%]';
  if (percent >= 75) return 'w-[75%]';
  if (percent >= 65) return 'w-[65%]';
  if (percent >= 55) return 'w-[55%]';
  if (percent >= 45) return 'w-[45%]';
  if (percent >= 35) return 'w-[35%]';
  if (percent >= 25) return 'w-[25%]';
  if (percent >= 15) return 'w-[15%]';
  return 'w-[5%]';
}

export function ReviewSummaryCard({ summary }: ReviewSummaryProps) {
  return (
    <Card className="border-border/70 bg-card/80 backdrop-blur-xl">
      <CardHeader className="space-y-2">
        <CardTitle className="text-xl">Customer reviews</CardTitle>
        <div className="flex items-end gap-4">
          <div className="text-5xl font-semibold tracking-tight">{summary.averageRating.toFixed(1)}</div>
          <div className="space-y-1 pb-1">
            <ReviewStars value={summary.averageRating} />
            <p className="text-sm text-muted-foreground">Based on {summary.totalReviews} reviews</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid gap-2">
          {[5, 4, 3, 2, 1].map((rating) => {
            const count = summary.ratingCounts[rating as 1 | 2 | 3 | 4 | 5];
            const percent = summary.totalReviews > 0 ? Math.round((count / summary.totalReviews) * 100) : 0;

            return (
              <div key={rating} className="flex items-center gap-3 text-sm">
                <span className="w-8 text-right font-medium">{rating}★</span>
                <div className="h-2 flex-1 rounded-full bg-muted">
                    <div className={cn('h-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400', percentWidthClass(percent))} />
                </div>
                <span className="w-10 text-right text-muted-foreground">{count}</span>
              </div>
            );
          })}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-background p-4">
            <div className="text-sm text-muted-foreground">Verified purchases</div>
            <div className="mt-1 text-2xl font-semibold">{summary.verifiedReviews}</div>
          </div>
          <div className="rounded-2xl border border-border bg-background p-4">
            <div className="text-sm text-muted-foreground">Recommended by customers</div>
            <div className="mt-1 text-2xl font-semibold">{summary.recommendedPercent}%</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}