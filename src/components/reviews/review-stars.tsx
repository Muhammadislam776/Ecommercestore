'use client';

import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

type ReviewStarsProps = {
  value: number;
  className?: string;
};

export function ReviewStars({ value, className }: ReviewStarsProps) {
  return (
    <div className={cn('inline-flex items-center gap-1', className)} aria-label={`${value.toFixed(1)} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn('h-4 w-4', index < Math.round(value) ? 'fill-current text-amber-400' : 'text-muted-foreground/30')}
        />
      ))}
    </div>
  );
}

type ReviewStarInputProps = {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
};

export function ReviewStarInput({ value, onChange, disabled }: ReviewStarInputProps) {
  return (
    <div className="flex items-center gap-1" aria-label="Review rating">
      {Array.from({ length: 5 }).map((_, index) => {
        const starValue = index + 1;
        const active = starValue <= value;

        return (
          <button
            key={starValue}
            type="button"
            disabled={disabled}
            onClick={() => onChange(starValue)}
            className={cn(
              'rounded-full p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              active ? 'text-amber-400' : 'text-muted-foreground/40 hover:text-amber-400'
            )}
            aria-label={`${starValue} star${starValue > 1 ? 's' : ''}`}
          >
            <Star className={cn('h-6 w-6', active && 'fill-current')} />
          </button>
        );
      })}
    </div>
  );
}