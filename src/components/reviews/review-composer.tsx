'use client';

import type { ChangeEvent, FormEvent } from 'react';
import { useEffect, useMemo, useState, useTransition } from 'react';
import { ImagePlus, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { ReviewStarInput } from '@/components/reviews/review-stars';
import type { ReviewItem, ReviewSummary } from '@/types/reviews';

type ReviewComposerProps = {
  productSlug: string;
  canReview: boolean;
  onSubmitted: (review: ReviewItem, summary: ReviewSummary) => void;
};

export function ReviewComposer({ productSlug, canReview, onSubmitted }: ReviewComposerProps) {
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const canSubmit = canReview && title.trim().length >= 3 && body.trim().length >= 20;

  const fileSummary = useMemo(() => `${files.length} image${files.length === 1 ? '' : 's'}`, [files.length]);

  useEffect(() => {
    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previewUrls]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    previewUrls.forEach((url) => URL.revokeObjectURL(url));
    const nextFiles = Array.from(event.target.files ?? []).slice(0, 4);
    setFiles(nextFiles);
    setPreviewUrls(nextFiles.map((file) => URL.createObjectURL(file)));
  };

  const resetForm = () => {
    setRating(5);
    setTitle('');
    setBody('');
    setFiles([]);
    setPreviewUrls([]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!canReview) {
      setError('Sign in to post a review.');
      return;
    }

    startTransition(async () => {
      const formData = new FormData();
      formData.set('rating', String(rating));
      formData.set('title', title);
      formData.set('body', body);
      files.forEach((file) => formData.append('images', file));

      const response = await fetch(`/api/products/${productSlug}/reviews`, {
        method: 'POST',
        body: formData
      });

      const payload = (await response.json()) as { error?: string; review?: ReviewItem; summary?: ReviewSummary };

      if (!response.ok || !payload.review || !payload.summary) {
        setError(payload.error ?? 'Unable to submit review.');
        return;
      }

      onSubmitted(payload.review, payload.summary);
      resetForm();
    });
  };

  return (
    <Card className="border-border/70 bg-card/80 backdrop-blur-xl">
      <CardHeader>
        <CardTitle className="text-xl">Write a review</CardTitle>
      </CardHeader>
      <CardContent>
        {canReview ? (
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Your rating</label>
              <ReviewStarInput value={rating} onChange={setRating} disabled={isPending} />
            </div>

            <div className="grid gap-4">
              <div className="space-y-2">
                <label htmlFor="review-title" className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Title</label>
                <Input id="review-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Summarize your experience" maxLength={80} />
              </div>

              <div className="space-y-2">
                <label htmlFor="review-body" className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Review</label>
                <Textarea id="review-body" value={body} onChange={(event) => setBody(event.target.value)} placeholder="Tell other customers what stood out, how it fits, and what you think of the quality." maxLength={1000} />
              </div>

              <div className="space-y-2">
                <label htmlFor="review-images" className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Images</label>
                <label className="flex cursor-pointer items-center justify-between rounded-3xl border border-dashed border-border bg-background px-4 py-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2"><ImagePlus className="h-4 w-4" /> Upload up to 4 images</span>
                  <span>{fileSummary}</span>
                  <input id="review-images" type="file" accept="image/*" multiple className="sr-only" onChange={handleFileChange} />
                </label>
              </div>

              {previewUrls.length > 0 ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {previewUrls.map((url) => (
                    <div key={url} className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-muted">
                      <img src={url} alt="Review upload preview" className="h-full w-full object-cover" />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            {error ? <p className="text-sm text-rose-500">{error}</p> : null}

            <Button type="submit" disabled={!canSubmit || isPending} className="rounded-full">
              <Send className="mr-2 h-4 w-4" />
              {isPending ? 'Submitting…' : 'Publish review'}
            </Button>
          </form>
        ) : (
          <div className="rounded-3xl border border-border bg-background p-6 text-sm leading-7 text-muted-foreground">
            Sign in to leave a review, add photos, and unlock the verified purchase badge after an eligible order.
          </div>
        )}
      </CardContent>
    </Card>
  );
}