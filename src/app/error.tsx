'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h2 className="font-display text-3xl font-semibold">Something went wrong</h2>
      <p className="max-w-md text-muted-foreground">An unexpected error occurred while rendering this experience.</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}